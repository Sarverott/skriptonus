<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# Design

- **Each native file is built on its own system.** GitHub has machines for Linux ARM, macOS and Windows. Blood can cross-compile, but it needs the libraries of the other system, and those of Windows and Android may not be passed on by us.
- **Apple's Clang cannot make WebAssembly**, so on macOS the `.wasm` comes from the Linux job.
- **Signing.** An unsigned program downloaded on macOS or Windows is stopped by a warning. Signing needs a paid certificate, which waits as Q11 in the devlog; until then the packages (pip, npm) are the smoother way.
- **Android** runs plain programs only from a shell. An application would load the library, or the WebAssembly file; which one is open.
