/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { PHILLARS } from "../src/creatorium/_index.ts";
import { descendsFrom, parentOf } from "../src/kernel/genealogy.ts";
import { interfaceCharCoding, ipacOctet, timestampEncode } from "../src/kernel/ministry.ts";
import { draftSigil } from "../src/kernel/naming.ts";
import { quote, Refusal, translate, writePackage } from "../tools/ts-to-blood.ts";

const BLOOD = process.env.BLOOD ?? path.join(os.homedir(), ".blood/bin/blood");
const hasBlood = fs.existsSync(BLOOD);
// Blood needs Clang for native code, and none for its VM
const hasClang = spawnSync(process.env.BLOOD_CC ?? "clang", ["--version"]).status === 0;
const engines = hasClang ? ["vm", "native"] : ["vm"];
const skip = hasBlood ? false : `no Blood at ${BLOOD} (task blood:setup)`;

type Value = string | number | boolean;
const literal = (value: Value) => (typeof value === "string" ? quote(value) : String(value));

/** Asserts in Blood what the TypeScript function answers here. */
function same(name: string, fn: (...args: never[]) => Value, calls: Value[][]): string {
  const asserts = calls.map((args) => {
    const answer = fn(...(args as never[]));
    return `    assert ${name}(${args.map(literal).join(", ")}) == ${literal(answer)}\n`;
  });
  return `test "${name} answers as in TypeScript" {\n${asserts.join("")}}\n`;
}

const KERNEL = fs
  .readdirSync("src/kernel")
  .sort()
  .map((name) => `src/kernel/${name}`);

test("the kernel gives the same answers in Blood", { skip }, () => {
  const drafts = [...Object.keys(PHILLARS), "", "nobody", "Demonic-Entity"];
  const octets = Array.from({ length: 256 }, (_, i) => [i]);
  const stamps = [0, 1, 35, 36, 37, 1295, 1296, 1798700000000, Number.MAX_SAFE_INTEGER];
  const tests = [
    "namespace skriptonus\n",
    same(
      "parent_of",
      parentOf,
      drafts.map((d) => [d]),
    ),
    same(
      "descends_from",
      descendsFrom,
      drafts.flatMap((a) => drafts.map((b) => [a, b])),
    ),
    same(
      "draft_sigil",
      draftSigil,
      [...drafts, "-", "a--b", "$-$x"].map((d) => [d]),
    ),
    same(
      "timestamp_encode",
      timestampEncode,
      stamps.map((n) => [n]),
    ),
    same("interface_char_coding", interfaceCharCoding, octets.slice(0, 64)),
    same("ipac_octet", ipacOctet, octets),
  ];
  writePackage("build/blood", KERNEL, tests.join("\n"));
  for (const engine of engines) {
    const run = spawnSync(BLOOD, ["test", "--engine", engine], {
      cwd: "build/blood",
      encoding: "utf8",
      timeout: 60_000,
    });
    const output = `${engine}: ${run.stdout}${run.stderr}`;
    assert.equal(run.status, 0, output);
    assert.match(output, /executed=6 passed=6 failed=0 skipped=0 refused=0/);
  }
});

test("what is outside the subset is refused, with its place", () => {
  const refused: [source: string, why: RegExp][] = [
    ["export function f(a: number): u64 { return 1; }", /x\.ts:1:\d+: type must be written/],
    ["export class A {}", /only functions can stand/],
    ["export async function f(): u64 { return 1; }", /only plain exported functions/],
    ["export function f(a: u64): u64 {\n  return a / 2;\n}", /x\.ts:2:10: a division must stand/],
    ["export function f(a: u64): u64 { return 1.5; }", /only whole numbers/],
    ["export function f(a: u64): u64 { return -a; }", /outside the subset/],
    ["export function f(a: u64): u64 { a += 1; return a; }", /cannot be assigned to/],
    ["export function f(a: u64): u64 { const b = a; b = 2; return b; }", /cannot be assigned to/],
    ["export function f(a: string): bool { return a == a; }", /type must be written/],
    ["export function f(a: string): boolean { return a == a; }", /EqualsEqualsToken is outside/],
    ["export function f(a: string): string { return a + 1; }", /expected str, found u64/],
    ['export function f(): string { return "ł"; }', /only printable ASCII/],
    ["export function f(a_b: u64): u64 { return a_b; }", /not plain camelCase/],
    ["export function f(): u64 { return Date.now(); }", /call of Date\.now is outside/],
    [
      "export function f(a: u64): u64 { while (true) { continue; } return a; }",
      /ContinueStatement/,
    ],
    [
      'export function f(a: string): u64 { switch (a) { case "x": return 1; } return 2; }',
      /one default, as its last/,
    ],
    ["export function f(: u64 { return 1; }", /not valid TypeScript/],
  ];
  for (const [text, why] of refused) {
    assert.throws(
      () => translate([{ name: "x.ts", text }], "x"),
      (error) => error instanceof Refusal && why.test(error.message),
      text,
    );
  }
});
