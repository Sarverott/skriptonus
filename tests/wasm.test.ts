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

const KERNEL = "build/skriptonus-kernel.wasm";
const skip = fs.existsSync(KERNEL) ? false : `no ${KERNEL}: task wasm:build`;

type Room = [pointer: number, length: number];
type Call = (...args: (number | bigint)[]) => number;
interface Exports {
  memory: { buffer: ArrayBuffer };
  blood_alloc(size: number, align: number): number;
  __wasm_call_ctors?(): void;
  skriptonus_parent_of: Call;
  skriptonus_descends_from: Call;
  skriptonus_draft_sigil: Call;
  skriptonus_timestamp_encode: Call;
  skriptonus_ipac_octet: Call;
}
// Node has it; the types of Node do not
const { WebAssembly } = globalThis as unknown as {
  WebAssembly: {
    Module: { new (bytes: Uint8Array): object; imports(module: object): unknown[] };
    Instance: new (module: object) => { exports: Exports };
  };
};

test("the kernel in WebAssembly gives the answers of TypeScript", { skip }, () => {
  const module = new WebAssembly.Module(fs.readFileSync(KERNEL));
  assert.deepEqual(WebAssembly.Module.imports(module), [], "it needs nothing from its host");
  const kernel = new WebAssembly.Instance(module).exports;
  kernel.__wasm_call_ctors?.();
  const bytes = (place: Room) => new Uint8Array(kernel.memory.buffer, ...place);
  const room = (size: number): Room => [kernel.blood_alloc(size, 16) >>> 0, size];
  const text = (value: string): Room => {
    const encoded = new TextEncoder().encode(value);
    const place = room(encoded.length || 1);
    bytes(place).set(encoded);
    return [place[0], encoded.length];
  };
  const out = room(256);
  const said = (length: number) => new TextDecoder().decode(bytes([out[0], length]));
  const ask: Record<string, (...args: string[]) => string> = {
    parentOf: (d = "") => said(kernel.skriptonus_parent_of(...text(d), ...out)),
    draftSigil: (d = "") => said(kernel.skriptonus_draft_sigil(...text(d), ...out)),
    descendsFrom: (a = "", b = "") =>
      String(kernel.skriptonus_descends_from(...text(a), ...text(b)) === 1),
    timestampEncode: (n = "") => said(kernel.skriptonus_timestamp_encode(BigInt(n), ...out)),
    ipacOctet: (n = "") => said(kernel.skriptonus_ipac_octet(Number(n), ...out)),
  };
  for (const line of answerSheet().trimEnd().split("\n")) {
    const [name = "", ...args] = line.split("\t");
    const answer = args.pop();
    assert.equal(ask[name]?.(...args), answer, line);
  }
});
