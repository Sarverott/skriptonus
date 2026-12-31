<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# Skriptonus for Python

The pure kernel of [Skriptonus](https://github.com/Sarverott/skriptonus): the genealogy of the
pillars, their sigils, and two encodings. It is written in TypeScript, translated to Blood and
compiled; this package only carries the compiled files.

```python
import skriptonus

kernel = skriptonus.Kernel()                              # native if it can, else WebAssembly
kernel.parent_of("demonic-entity")                        # 'being-existance'
kernel.descends_from("guarding-idol", "demonic-entity")   # True
kernel.draft_sigil("demonic-entity")                      # 'de'
skriptonus.describe("demonic-entity")                     # the compiled program, as a process
```

| Wheel | What is inside |
| --- | --- |
| `manylinux_2_36_x86_64` | the native library, the program, and WebAssembly |
| `any` | WebAssembly, run by [Wasmtime](https://wasmtime.dev/) |

Python 3.10 or newer. The wheels are files of each
[release](https://github.com/Sarverott/skriptonus/releases); PyPI waits for an account.
Draft names are plain ASCII; anything else is refused. Every answer is compared with TypeScript.
