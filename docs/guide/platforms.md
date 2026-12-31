<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# Platforms

Where the compiled kernel runs, and how that is known. **Seen** means that a machine of that kind
gave the right answers in the workflow
[`platforms`](https://github.com/Sarverott/skriptonus/actions/workflows/platforms.yml).

Blood compiles native code only for 64-bit processors. On 32-bit ones the kernel runs as
WebAssembly.

| System | Processor | Native | WebAssembly |
| --- | --- | --- | --- |
| Linux | x86-64 | **seen** | **seen** |
| Linux | ARM 64 | **seen** | **seen** |
| Linux | x86 32-bit | no | **seen**, under emulation |
| Linux | ARM 32-bit (v7) | no | **seen**, under emulation |
| macOS 15 | Apple silicon | compiled; the run is waiting for a machine | the run is waiting for a machine |
| macOS 15 | Intel | possible, not built yet | **seen** |
| Windows | x86-64 | possible, not built yet | **seen** |
| Windows 11 | ARM 64 | possible, not built yet | **seen** |
| Windows | x86 32-bit | no | not tried |
| Android | ARM 64 | compiled, not run | not tried |
| Android | ARM 32-bit, x86 | no | not tried |
| ChromeOS | x86-64, ARM | as Linux, inside its Linux environment; not tried | not tried |

## Linux distributions

The program of a release is **static**: one file with nothing outside itself. It was seen on
Ubuntu 16.04 and 22.04, Debian 12, Fedora, Arch, openSUSE Tumbleweed, Alpine and BusyBox. It runs
on any 64-bit Intel or AMD processor.

The Python wheel with native code needs glibc 2.36 (Debian 12, Ubuntu 24.04, or newer). Elsewhere
`pip` takes the wheel for any machine, which runs the WebAssembly.

What is still to be built is in the
[change `platforms`](https://github.com/Sarverott/skriptonus/tree/development/docs/openspec/changes/platforms).
