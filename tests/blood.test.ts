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
import { parentOf } from "../src/kernel/genealogy.ts";
import { draftSigil } from "../src/kernel/naming.ts";
import { generated, PACKAGE } from "../tools/blood-package.ts";
import { Refusal, translate } from "../tools/ts-to-blood.ts";

const BLOOD = process.env.BLOOD ?? path.join(os.homedir(), ".blood/bin/blood");
const hasBlood = fs.existsSync(BLOOD);
// Blood needs Clang for native code, and none for its VM
const hasClang = spawnSync(process.env.BLOOD_CC ?? "clang", ["--version"]).status === 0;
const engines = hasClang ? ["vm", "native"] : ["vm"];
const skip = hasBlood ? false : `no Blood at ${BLOOD} (task blood:setup)`;

test("lib/blood is what the kernel translates to today", () => {
  for (const [name, text] of Object.entries(generated())) {
    assert.equal(
      fs.readFileSync(path.join(PACKAGE, name), "utf8"),
      text,
      `${name} is old: task blood:translate`,
    );
  }
});

test("the kernel gives the same answers in Blood", { skip }, () => {
  for (const engine of engines) {
    const run = spawnSync(BLOOD, ["test", "--engine", engine], {
      cwd: PACKAGE,
      encoding: "utf8",
      timeout: 60_000,
    });
    const output = `${engine}: ${run.stdout}${run.stderr}`;
    assert.equal(run.status, 0, output);
    assert.match(output, /executed=6 passed=6 failed=0 skipped=0 refused=0/);
  }
});

test("the compiled program names sigil and ancestor as TypeScript does", {
  skip: skip || (hasClang ? false : "no Clang for native code"),
}, () => {
  const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "blood-")), "skriptonus");
  const build = spawnSync(BLOOD, ["build", "-o", out], { cwd: PACKAGE, encoding: "utf8" });
  assert.equal(build.status, 0, build.stdout + build.stderr);
  const drafts = Object.keys(PHILLARS);
  const run = spawnSync(out, drafts, { encoding: "utf8" });
  fs.rmSync(path.dirname(out), { recursive: true });
  const expected = drafts.map((d) => `${draftSigil(d)} ${d} ${parentOf(d)}`.trimEnd());
  assert.deepEqual(run.stdout.trimEnd().split("\n"), expected);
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
