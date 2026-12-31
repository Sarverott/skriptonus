/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
// The kernel in WebAssembly, for Node: the reference for the SDKs in lib/, with no other file
// needed, so that any machine with Node can check it.
//   node tools/wasm-kernel.ts [kernel.wasm] [answers.tsv]   says how many answers are wrong
import fs from "node:fs";
import process from "node:process";

type Room = [pointer: number, length: number];
type Call = (...args: (number | bigint)[]) => number;
interface Exports {
  memory: { buffer: ArrayBuffer };
  blood_alloc(size: number, align: number): number;
  blood_free(pointer: number, size: number): void;
  __wasm_call_ctors(): void;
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

export class WasmKernel {
  /** What the file asks of its host. */
  readonly imports: unknown[];
  private readonly wasm: Exports;

  constructor(bytes: Uint8Array) {
    const module = new WebAssembly.Module(bytes);
    this.imports = WebAssembly.Module.imports(module);
    this.wasm = new WebAssembly.Instance(module).exports;
    this.wasm.__wasm_call_ctors();
  }

  parentOf(draft: string): string {
    return this.lend(draft, (name) => this.answer(this.wasm.skriptonus_parent_of, ...name));
  }
  descendsFrom(draft: string, ancestor: string): boolean {
    return this.lend(draft, (name) =>
      this.lend(ancestor, (other) => this.wasm.skriptonus_descends_from(...name, ...other) === 1),
    );
  }
  draftSigil(draft: string): string {
    return this.lend(draft, (name) => this.answer(this.wasm.skriptonus_draft_sigil, ...name));
  }
  timestampEncode(moment: number): string {
    return this.answer(this.wasm.skriptonus_timestamp_encode, BigInt(moment));
  }
  ipacOctet(octet: number): string {
    return this.answer(this.wasm.skriptonus_ipac_octet, octet);
  }

  private bytes([pointer, length]: Room): Uint8Array {
    return new Uint8Array(this.wasm.memory.buffer, pointer, length);
  }

  private room<T>(size: number, use: (place: Room) => T): T {
    const pointer = this.wasm.blood_alloc(size, 16) >>> 0;
    try {
      return use([pointer, size]);
    } finally {
      this.wasm.blood_free(pointer, size);
    }
  }

  private lend<T>(text: string, use: (place: Room) => T): T {
    if (!/^[\0-\x7f]*$/.test(text)) {
      throw new Error(`a draft name is plain ASCII: ${text}`);
    }
    return this.room(text.length || 1, ([pointer]) => {
      const place: Room = [pointer, text.length];
      new TextEncoder().encodeInto(text, this.bytes(place));
      return use(place);
    });
  }

  private answer(call: Call, ...args: (number | bigint)[]): string {
    const ask = (size: number): string =>
      this.room(size, ([pointer]) => {
        const length = call(...args, pointer, size);
        return length > size
          ? ask(length)
          : new TextDecoder().decode(this.bytes([pointer, length]));
      });
    return ask(64);
  }
}

/** The lines of an answer sheet that the kernel does not agree with. */
export function disagreements(kernel: WasmKernel, sheet: string): string[] {
  const ask: Record<string, (one: string, other: string) => string> = {
    parentOf: (draft) => kernel.parentOf(draft),
    descendsFrom: (draft, ancestor) => String(kernel.descendsFrom(draft, ancestor)),
    draftSigil: (draft) => kernel.draftSigil(draft),
    timestampEncode: (moment) => kernel.timestampEncode(Number(moment)),
    ipacOctet: (octet) => kernel.ipacOctet(Number(octet)),
  };
  return sheet
    .trimEnd()
    .split("\n")
    .filter((line) => {
      const [name = "", ...args] = line.split("\t");
      const expected = args.pop();
      return ask[name]?.(args[0] ?? "", args[1] ?? "") !== expected;
    });
}

if (import.meta.main) {
  const [wasm = "build/skriptonus-kernel.wasm", sheet = "build/answers.tsv"] =
    process.argv.slice(2);
  const text = fs.readFileSync(sheet, "utf8");
  const wrong = disagreements(new WasmKernel(fs.readFileSync(wasm)), text);
  const count = text.trimEnd().split("\n").length;
  console.log(
    `${process.platform} ${process.arch} node ${process.version}: ${count} answers, ${wrong.length} wrong`,
  );
  process.exitCode = wrong.length > 0 || count < 1000 ? 1 : 0;
}
