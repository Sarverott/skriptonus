<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# skriptonus in Blood

The pure kernel of Skriptonus, translated from `src/kernel/` so that it can be compiled.
People write TypeScript; this package follows it.

| File | Written by |
| --- | --- |
| `kernel.blood`, `kernel_tests.blood`, `package.blood` | `task blood:translate`; never by hand |
| `wasm.blood` | hand: the kernel as WebAssembly exports it, for the SDKs in `../java`, `../dotnet` and `../ruby` |
| `main.blood` | hand: a program that prints the sigil and the ancestor of a pillar |

```sh
task blood:setup        # once: the pinned Blood into ~/.blood
task blood:translate    # after a change in src/kernel/
task blood:test         # the same answers in TypeScript, Blood's VM and native code
task blood:build        # build/skriptonus-kernel
task wasm:build         # build/skriptonus-kernel.wasm
```

What the translator understands, and where the languages differ: `tools/ts-to-blood.ts` and
[docs/.agents/BLOOD.md](../../docs/.agents/BLOOD.md).
