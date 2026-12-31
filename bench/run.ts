/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
// Protocol of every runner: "once" answers one question and ends; "load" asks each question
// for WARM and then ROUNDS times ROUND seconds, and prints {question: [ns per call, ...]}.
//   node bench/run.ts typescript|wasm once|load
import fs from "node:fs";
import { descendsFrom, parentOf } from "../src/kernel/genealogy.ts";
import { ipacOctet, timestampEncode } from "../src/kernel/ministry.ts";
import { draftSigil } from "../src/kernel/naming.ts";
import { WasmKernel } from "../tools/wasm-kernel.ts";

const [engine, mode] = process.argv.slice(2);
const kernel =
  engine === "wasm"
    ? new WasmKernel(fs.readFileSync("build/skriptonus-kernel.wasm"))
    : { descendsFrom, draftSigil, ipacOctet, parentOf, timestampEncode };
const questions: Record<string, () => string | boolean> = {
  parentOf: () => kernel.parentOf("gateway-kirk"),
  descendsFrom: () => kernel.descendsFrom("authoritar-deity", "fundamental-information"),
  draftSigil: () => kernel.draftSigil("spiritual-preacher"),
  timestampEncode: () => kernel.timestampEncode(1798700000000),
  ipacOctet: () => kernel.ipacOctet(171),
};
const BATCH = 200;
let kept = 0;

function round(ask: () => string | boolean, seconds: number): number {
  const start = process.hrtime.bigint();
  const end = start + BigInt(seconds * 1e9);
  let calls = 0;
  let now = start;
  while (now < end) {
    for (let i = 0; i < BATCH; i++) {
      const said = ask();
      kept += said === true ? 1 : (said as string).length;
    }
    calls += BATCH;
    now = process.hrtime.bigint();
  }
  return Number(now - start) / calls;
}

if (mode === "once") {
  console.log(kernel.parentOf("gateway-kirk"));
} else {
  const found: Record<string, number[]> = {};
  for (const [name, ask] of Object.entries(questions)) {
    round(ask, 0.5);
    found[name] = Array.from({ length: 7 }, () => round(ask, 0.15));
  }
  console.log(JSON.stringify(found));
  process.exitCode = kept > 0 ? 0 : 1;
}
