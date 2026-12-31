/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import { answerSheet } from "../tools/blood-package.ts";
import { disagreements, WasmKernel } from "../tools/wasm-kernel.ts";

const KERNEL = "build/skriptonus-kernel.wasm";
const skip = fs.existsSync(KERNEL) ? false : `no ${KERNEL}: task wasm:build`;

test("the kernel in WebAssembly gives the answers of TypeScript", { skip }, () => {
  const kernel = new WasmKernel(fs.readFileSync(KERNEL));
  assert.deepEqual(kernel.imports, [], "it needs nothing from its host");
  assert.deepEqual(disagreements(kernel, answerSheet()), []);
  assert.throws(() => kernel.draftSigil("ż-ó"), /plain ASCII/);
});
