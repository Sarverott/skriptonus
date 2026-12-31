<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# TypeScript and Blood

## 2026-12-31, Cleo

Sett asked whether TypeScript can be compiled into Blood. **A pure subset: yes,
shown here. The whole language: no, not in a way worth having.**

### What was shown

`tools/ts-to-blood.ts` translates `src/kernel/` into a Blood package. The same 1420
calls gave the same answers in TypeScript and in Blood 0.0.28. Changing one expected
answer by hand made the Blood test fail, so the comparison does compare.
It ran in Blood's VM. This machine has no Clang, which Blood needs for native
binaries, so no native or WebAssembly build has been made.

### Why not everything

| TypeScript | Blood | In the kernel |
| --- | --- | --- |
| classes, `extends`, `instanceof` | no inheritance, no trait objects | genealogy as data: `parentOf`, `descendsFrom` |
| one `number`, a 64-bit float | sized integers and floats | `u64` alias; division only in `Math.floor()` |
| shared references, garbage collector | ownership, checked | the translator clones a string where it is stored |
| any function may read files or the clock | `needs { std.sys.Fs }` in the signature | no effects in the kernel at all |
| exceptions, untyped | `fails { E }` in the signature | ranges checked by the TypeScript callers |
| UTF-16 text | UTF-8 bytes | ASCII only |

Skriptonus's old core was the difficult case on every row: 29 classes built at run
time from file names. So the design moved the meaning out of the classes: they stay
as the TypeScript face, and the kernel says the same as plain data.

### The comparisons Sett drew

- C# to CIL and Python to bytecode: yes, code for a virtual machine.
- Java compiles to JVM bytecode. Smali is one step further: the readable assembly of
  Android's DEX bytecode, which is made from the JVM kind.
- Solana: programs are mostly written in Rust and compiled to its own bytecode; tools
  such as Poseidon turn TypeScript into Rust (Anchor) first. **This is our case:** source
  to source, and the second compiler checks the result. (From memory, not looked up.)
- WebAssembly: Blood lists it as a target, so TypeScript to Blood to WebAssembly is a
  possible road. Not tried.

### Learned the hard way

- Blood refused my first output: `return matrix[i..i + 1]` lends out a piece of a local
  string. A wrong translation was stopped by the target's checker. That is the best
  argument for this road.
- `blood test --engine vm` needs no Clang; `blood test`, `run` and `build` do.
- `$` starts an interpolation in a Blood string and must be doubled.
- Blood is pre-alpha and promises no compatibility before 1.0. Generated code can be
  generated again; handwritten Blood would have to be migrated. Prefer generating.
- The timekeeper cipher (`ROCKCRYPTs`) cannot join the kernel as it is: its Fibonacci
  numbers pass 2^64 after about 90 characters. Blood would stop; JavaScript rounds, and
  old texts depend on that rounding.

## 2026-12-31, later: native

Sett installed Clang 21.1.8. The same comparisons pass with `--engine native`, and
`tests/blood.test.ts` now runs both engines where Clang exists. This replaces what is
said above about native code; WebAssembly is still not tried.
