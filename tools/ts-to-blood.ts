#!/usr/bin/env node
/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
// TypeScript to Blood, for the pure subset that src/kernel/ is written in.
//
//   node tools/ts-to-blood.ts <out-dir> <file.ts>...
//
// It knows exported functions over u64, string and boolean, and what is listed in
// the switches below. Anything else is refused with its place in the source: a
// translation that guesses would be worse than none.
//
// Where the two languages still differ, and what the caller has to respect:
// - u64: JavaScript is exact up to Number.MAX_SAFE_INTEGER, Blood up to 2^64 - 1.
//   Below zero, or dividing by zero, JavaScript goes on; Blood stops the program.
// - string: JavaScript counts UTF-16 units, Blood bytes. Equal for ASCII only.
//   charAt() outside the text gives "" in JavaScript and stops the program in Blood.
import fs from "node:fs";
import path from "node:path";
import {
  type Block,
  type Expression,
  type FunctionDeclaration,
  type Node,
  type SourceFile,
  type Statement,
  type SwitchStatement,
  SyntaxKind,
  type TypeNode,
} from "typescript/ast";
import * as is from "typescript/ast/is";
import { API } from "typescript/sync";

type BloodType = "u64" | "str" | "bool";
interface Typed {
  code: string;
  type: BloodType;
}
interface Local {
  type: BloodType;
  /** A parameter is borrowed in Blood, a const is const in TypeScript: neither is assigned to. */
  writable: boolean;
}
interface Signature {
  params: { name: string; type: BloodType }[];
  returns: BloodType;
}
export interface Source {
  name: string;
  text: string;
}

export class Refusal extends Error {}

// REUSE-IgnoreStart: this is the header of the generated file
const HEADER = `// SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
// SPDX-License-Identifier: Apache-2.0
// Repository: https://github.com/Sarverott/skriptonus
`;
// REUSE-IgnoreEnd

const JOIN = `
// "a + b" on strings
priv fn joined_(left: str, right: str) -> str {
    let out: str = left.clone()
    out.push(right)
    return out
}
`;

const ARITHMETIC = new Map<SyntaxKind, string>([
  [SyntaxKind.PlusToken, "+"],
  [SyntaxKind.MinusToken, "-"],
  [SyntaxKind.AsteriskToken, "*"],
  [SyntaxKind.PercentToken, "%"],
]);
const ORDER = new Map<SyntaxKind, string>([
  [SyntaxKind.LessThanToken, "<"],
  [SyntaxKind.LessThanEqualsToken, "<="],
  [SyntaxKind.GreaterThanToken, ">"],
  [SyntaxKind.GreaterThanEqualsToken, ">="],
]);
const EQUALITY = new Map<SyntaxKind, string>([
  [SyntaxKind.EqualsEqualsEqualsToken, "=="],
  [SyntaxKind.ExclamationEqualsEqualsToken, "!="],
]);
const LOGIC = new Map<SyntaxKind, string>([
  [SyntaxKind.AmpersandAmpersandToken, "&&"],
  [SyntaxKind.BarBarToken, "||"],
]);
const COMPOUND = new Map<SyntaxKind, string>([
  [SyntaxKind.PlusEqualsToken, "+="],
  [SyntaxKind.MinusEqualsToken, "-="],
  [SyntaxKind.AsteriskEqualsToken, "*="],
  [SyntaxKind.PercentEqualsToken, "%="],
]);

class Translator {
  readonly signatures = new Map<string, Signature>();
  private file!: SourceFile;
  private scopes: Map<string, Local>[] = [];
  private returns: BloodType = "u64";

  refuse(node: Node, why: string): never {
    const { line, character } = this.file.getLineAndCharacterOfPosition(node.getStart(this.file));
    throw new Refusal(`${this.file.fileName}:${line + 1}:${character + 1}: ${why}`);
  }

  // camelCase to snake_case; one to one, because no name may bring its own underscore
  name(node: Node, text: string): string {
    if (!/^[a-z][a-zA-Z0-9]*$/.test(text)) {
      this.refuse(node, `name "${text}" is not plain camelCase`);
    }
    return text.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
  }

  type(node: TypeNode | undefined, owner: Node): BloodType {
    if (node?.kind === SyntaxKind.StringKeyword) {
      return "str";
    }
    if (node?.kind === SyntaxKind.BooleanKeyword) {
      return "bool";
    }
    if (node && node.getText(this.file) === "u64") {
      return "u64";
    }
    return this.refuse(node ?? owner, "type must be written as u64, string or boolean");
  }

  /** First pass: signatures, so that functions may call each other in any order. */
  declare(file: SourceFile): FunctionDeclaration[] {
    this.file = file;
    const functions: FunctionDeclaration[] = [];
    for (const statement of file.statements) {
      if (is.isImportDeclaration(statement)) {
        continue; // all files share one namespace; a name from elsewhere is refused at its call
      }
      if (statement.getText(file) === "export type u64 = number;") {
        continue;
      }
      if (!is.isFunctionDeclaration(statement) || !statement.name || !statement.body) {
        this.refuse(statement, "only functions can stand at the top of a file");
      }
      const modifiers = statement.modifiers?.map((m) => m.getText(file)).join(" ");
      if (modifiers !== "export" || statement.asteriskToken || statement.typeParameters) {
        this.refuse(statement, "only plain exported functions");
      }
      const name = statement.name.text;
      if (this.signatures.has(name)) {
        this.refuse(statement, `function "${name}" is declared twice`);
      }
      this.signatures.set(name, {
        params: statement.parameters.map((p) => {
          if (!is.isIdentifier(p.name) || p.questionToken || p.initializer || p.dotDotDotToken) {
            this.refuse(p, "only plain parameters");
          }
          return { name: p.name.text, type: this.type(p.type, p) };
        }),
        returns: this.type(statement.type, statement),
      });
      functions.push(statement);
    }
    return functions;
  }

  function(node: FunctionDeclaration, file: SourceFile): string {
    this.file = file;
    const name = node.name?.text ?? "";
    const signature = this.signatures.get(name) as Signature;
    this.returns = signature.returns;
    this.scopes = [
      new Map(signature.params.map((p) => [p.name, { type: p.type, writable: false }])),
    ];
    const params = signature.params.map((p) => `${this.name(node, p.name)}: ${p.type}`).join(", ");
    const body = this.block(node.body as Block, 1);
    return `pub fn ${this.name(node, name)}(${params}) -> ${signature.returns} {\n${body}}\n`;
  }

  find(node: Node, name: string): Local {
    const local = this.scopes.findLast((scope) => scope.has(name))?.get(name);
    return local ?? this.refuse(node, `unknown name "${name}"`);
  }

  block(node: Statement, depth: number): string {
    this.scopes.push(new Map());
    const statements = is.isBlock(node) ? node.statements : [node];
    const out = statements.map((s) => this.statement(s, depth)).join("");
    this.scopes.pop();
    return out;
  }

  statement(node: Statement, depth: number): string {
    const pad = "    ".repeat(depth);
    if (is.isVariableStatement(node)) {
      return this.declarations(node.declarationList, node, pad);
    }
    if (is.isReturnStatement(node)) {
      if (!node.expression) {
        this.refuse(node, "return needs a value");
      }
      return `${pad}return ${this.owned(node.expression, this.returns)}\n`;
    }
    if (is.isExpressionStatement(node)) {
      return `${pad}${this.assignment(node.expression)}\n`;
    }
    if (is.isIfStatement(node)) {
      const then = `if ${this.expect(node.expression, "bool")} {\n${this.block(node.thenStatement, depth + 1)}${pad}}`;
      const otherwise = node.elseStatement
        ? ` else {\n${this.block(node.elseStatement, depth + 1)}${pad}}`
        : "";
      return `${pad}${then}${otherwise}\n`;
    }
    if (is.isWhileStatement(node)) {
      return `${pad}while ${this.expect(node.expression, "bool")} {\n${this.block(node.statement, depth + 1)}${pad}}\n`;
    }
    if (is.isForStatement(node)) {
      const { initializer, condition, incrementor } = node;
      if (
        !initializer ||
        !is.isVariableDeclarationList(initializer) ||
        !condition ||
        !incrementor
      ) {
        this.refuse(node, "for needs a declaration, a condition and a step");
      }
      // there is no `continue` in the subset, so the step can stand at the end of the body
      this.scopes.push(new Map());
      const inner = `${pad}    `;
      const out = [
        `${pad}{\n`,
        this.declarations(initializer, node, inner),
        `${inner}while ${this.expect(condition, "bool")} {\n`,
        this.block(node.statement, depth + 2),
        `${inner}    ${this.assignment(incrementor)}\n${inner}}\n${pad}}\n`,
      ].join("");
      this.scopes.pop();
      return out;
    }
    if (is.isSwitchStatement(node)) {
      return this.switch(node, depth);
    }
    return this.refuse(node, `${SyntaxKind[node.kind]} is outside the subset`);
  }

  declarations(
    list: Extract<Parameters<typeof is.isVariableDeclarationList>[0], Node>,
    owner: Node,
    pad: string,
  ): string {
    if (!is.isVariableDeclarationList(list)) {
      return this.refuse(owner, "expected a declaration");
    }
    const keyword = list.getText(this.file).split(/\s/, 1)[0];
    if (keyword !== "let" && keyword !== "const") {
      this.refuse(owner, "declare with let or const");
    }
    return list.declarations
      .map((d) => {
        if (!is.isIdentifier(d.name) || !d.initializer) {
          return this.refuse(d, "a local needs a plain name and a first value");
        }
        const type = d.type ? this.type(d.type, d) : this.expression(d.initializer).type;
        const value = this.owned(d.initializer, type);
        const name = this.name(d, d.name.text);
        if (this.scopes.some((scope) => scope.has((d.name as { text: string }).text))) {
          this.refuse(d, `"${d.name.text}" hides another name`);
        }
        this.scopes.at(-1)?.set(d.name.text, { type, writable: keyword === "let" });
        return `${pad}let ${name}: ${type} = ${value}\n`;
      })
      .join("");
  }

  assignment(node: Expression): string {
    if (is.isPostfixUnaryExpression(node) && is.isIdentifier(node.operand)) {
      const step = node.operator === SyntaxKind.PlusPlusToken ? "+=" : "-=";
      return `${this.target(node.operand, "u64")} ${step} 1`;
    }
    if (!is.isBinaryExpression(node) || !is.isIdentifier(node.left)) {
      return this.refuse(node, "only assignments to a local can stand alone");
    }
    const operator = node.operatorToken.kind;
    const { type } = this.find(node.left, node.left.text);
    const target = this.target(node.left, type);
    if (operator === SyntaxKind.EqualsToken) {
      return `${target} = ${this.owned(node.right, type)}`;
    }
    if (operator === SyntaxKind.PlusEqualsToken && type === "str") {
      return `${target}.push(${this.expect(node.right, "str")})`;
    }
    const compound = COMPOUND.get(operator);
    if (compound && type === "u64") {
      return `${target} ${compound} ${this.expect(node.right, "u64")}`;
    }
    return this.refuse(node, "this assignment is outside the subset");
  }

  target(node: Expression & { text: string }, type: BloodType): string {
    const local = this.find(node, node.text);
    if (!local.writable) {
      this.refuse(node, `"${node.text}" cannot be assigned to`);
    }
    if (local.type !== type) {
      this.refuse(node, `expected ${type}, found ${local.type}`);
    }
    return this.name(node, node.text);
  }

  // Every clause has to return: then falling through means only sharing labels.
  switch(node: SwitchStatement, depth: number): string {
    const pad = "    ".repeat(depth);
    const subject = this.expect(node.expression, "str");
    const arms: string[] = [];
    let labels: string[] = [];
    const { clauses } = node.caseBlock;
    clauses.forEach((clause, place) => {
      const isDefault = !is.isCaseClause(clause);
      if (isDefault !== (place === clauses.length - 1)) {
        this.refuse(clause, "switch needs one default, as its last clause");
      }
      if (!isDefault) {
        if (!is.isStringLiteral(clause.expression)) {
          this.refuse(clause, "a case must be a string literal");
        }
        labels.push(this.expect(clause.expression, "str"));
        if (clause.statements.length === 0) {
          return;
        }
      } else if (labels.length > 0) {
        this.refuse(clause, "a case cannot fall into default");
      }
      const [only, ...rest] = clause.statements;
      if (!only || rest.length > 0 || !is.isReturnStatement(only)) {
        this.refuse(clause, "a clause must be one return");
      }
      const pattern = isDefault ? "_" : labels.join(" | ");
      arms.push(`${pad}    ${pattern} => {\n${this.statement(only, depth + 2)}${pad}    }\n`);
      labels = [];
    });
    return `${pad}match ${subject} {\n${arms.join("")}${pad}}\n`;
  }

  expect(node: Expression, type: BloodType): string {
    const found = this.expression(node);
    return found.type === type
      ? found.code
      : this.refuse(node, `expected ${type}, found ${found.type}`);
  }

  // Blood moves or borrows strings where JavaScript shares them: storing a name or a slice means a clone
  owned(node: Expression, type: BloodType): string {
    if (is.isParenthesizedExpression(node)) {
      return this.owned(node.expression, type);
    }
    const code = this.expect(node, type);
    const isView = is.isIdentifier(node) || code.endsWith("]");
    return type === "str" && isView ? `${code}.clone()` : code;
  }

  expression(node: Expression): Typed {
    if (is.isParenthesizedExpression(node)) {
      return this.expression(node.expression);
    }
    if (is.isNumericLiteral(node)) {
      const value = Number(node.text);
      return Number.isSafeInteger(value)
        ? { code: String(value), type: "u64" }
        : this.refuse(node, "only whole numbers up to Number.MAX_SAFE_INTEGER");
    }
    if (is.isStringLiteral(node)) {
      if (!/^[\x20-\x7e]*$/.test(node.text)) {
        this.refuse(node, "only printable ASCII text");
      }
      return { code: quote(node.text), type: "str" };
    }
    if (node.kind === SyntaxKind.TrueKeyword || node.kind === SyntaxKind.FalseKeyword) {
      return { code: node.getText(this.file), type: "bool" };
    }
    if (is.isIdentifier(node)) {
      return { code: this.name(node, node.text), type: this.find(node, node.text).type };
    }
    if (is.isPrefixUnaryExpression(node) && node.operator === SyntaxKind.ExclamationToken) {
      return { code: `(!${this.expect(node.operand, "bool")})`, type: "bool" };
    }
    if (is.isPropertyAccessExpression(node) && node.name.text === "length") {
      return { code: `${this.expect(node.expression, "str")}.len()`, type: "u64" };
    }
    if (is.isBinaryExpression(node)) {
      return this.binary(node.left, node.operatorToken.kind, node.right, node);
    }
    if (is.isCallExpression(node)) {
      return this.call(node.expression, node.arguments, node);
    }
    return this.refuse(node, `${SyntaxKind[node.kind]} is outside the subset`);
  }

  binary(left: Expression, operator: SyntaxKind, right: Expression, node: Node): Typed {
    const { type } = this.expression(left);
    const pair = (sign: string, operands: BloodType, result: BloodType): Typed => ({
      code: `(${this.expect(left, operands)} ${sign} ${this.expect(right, operands)})`,
      type: result,
    });
    if (operator === SyntaxKind.PlusToken && type === "str") {
      return {
        code: `joined_(${this.expect(left, "str")}, ${this.expect(right, "str")})`,
        type: "str",
      };
    }
    const arithmetic = ARITHMETIC.get(operator);
    if (arithmetic) {
      return pair(arithmetic, "u64", "u64");
    }
    const order = ORDER.get(operator);
    if (order) {
      return pair(order, "u64", "bool");
    }
    const equality = EQUALITY.get(operator);
    if (equality) {
      return pair(equality, type, "bool");
    }
    const logic = LOGIC.get(operator);
    if (logic) {
      return pair(logic, "bool", "bool");
    }
    if (operator === SyntaxKind.SlashToken) {
      return this.refuse(node, "a division must stand inside Math.floor()");
    }
    return this.refuse(node, `operator ${SyntaxKind[operator]} is outside the subset`);
  }

  call(callee: Expression, args: readonly Expression[], node: Node): Typed {
    const [first] = args;
    if (callee.getText(this.file) === "Math.floor" && first && args.length === 1) {
      if (!is.isBinaryExpression(first) || first.operatorToken.kind !== SyntaxKind.SlashToken) {
        this.refuse(node, "Math.floor() is known only around one division");
      }
      const code = `(${this.expect(first.left, "u64")} / ${this.expect(first.right, "u64")})`;
      return { code, type: "u64" };
    }
    if (is.isPropertyAccessExpression(callee) && callee.name.text === "charAt") {
      if (!first || args.length !== 1) {
        this.refuse(node, "charAt() needs one place");
      }
      const text = this.expect(callee.expression, "str");
      const place = this.expect(first, "u64");
      return { code: `${text}[${place}..${place} + 1]`, type: "str" };
    }
    if (is.isIdentifier(callee)) {
      const signature = this.signatures.get(callee.text);
      if (signature && signature.params.length === args.length) {
        const values = args.map((a, i) => this.expect(a, signature.params[i]?.type ?? "u64"));
        return {
          code: `${this.name(callee, callee.text)}(${values.join(", ")})`,
          type: signature.returns,
        };
      }
    }
    return this.refuse(node, `call of ${callee.getText(this.file)} is outside the subset`);
  }
}

/** A Blood string literal; `$` would start an interpolation, so it is doubled. */
export function quote(text: string): string {
  return `"${text.replace(/["\\]/g, "\\$&").replaceAll("$", "$$$$")}"`;
}

export function translate(sources: Source[], namespace: string): string {
  const api = new API();
  try {
    const translator = new Translator();
    const parsed = sources.map(({ name, text }) => {
      const { diagnostics = [] } = api.transpileModule(text, {
        fileName: name,
        reportDiagnostics: true,
      });
      if (diagnostics.length > 0) {
        throw new Refusal(`${name}: is not valid TypeScript`);
      }
      return api.createSourceFile(name, text).sourceFile;
    });
    const declared = parsed.map((file) => ({ file, functions: translator.declare(file) }));
    const bodies = declared.flatMap(({ file, functions }) =>
      functions.map((f) => translator.function(f, file)),
    );
    const code = bodies.join("\n");
    const join = code.includes("joined_(") ? JOIN : "";
    return `${HEADER}// Generated by tools/ts-to-blood.ts. Change the TypeScript, not this.\nnamespace ${namespace}\n${join}\n${code}`;
  } finally {
    api.close();
  }
}

/** Writes a Blood library package; `tests` is the text of its test file. */
export function writePackage(dir: string, files: string[], tests?: string): void {
  const sources = files.map((name) => ({ name, text: fs.readFileSync(name, "utf8") }));
  const kernel = translate(sources, "skriptonus");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    path.join(dir, "package.blood"),
    'Package {\n    name: "skriptonus"\n    version: "0.1.0"\n}\n',
  );
  fs.writeFileSync(path.join(dir, "kernel.blood"), kernel);
  if (tests !== undefined) {
    fs.writeFileSync(path.join(dir, "kernel_tests.blood"), tests);
  }
}

if (import.meta.main) {
  const [dir, ...files] = process.argv.slice(2);
  if (!dir || files.length === 0) {
    console.error("usage: node tools/ts-to-blood.ts <out-dir> <file.ts>...");
    process.exitCode = 2;
  } else {
    try {
      writePackage(dir, files);
    } catch (error) {
      if (!(error instanceof Refusal)) {
        throw error;
      }
      console.error(`refused ${error.message}`);
      process.exitCode = 1;
    }
  }
}
