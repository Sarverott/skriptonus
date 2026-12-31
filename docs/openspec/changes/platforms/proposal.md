<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# Change: platforms

## Why

Sett wants Skriptonus to start on 32-bit and 64-bit processors, Intel, AMD and ARM, on macOS, several distributions of Linux, Android, ChromeOS and Windows. WebAssembly already reaches most of them; native files are released only for Linux on x86-64.

## What Changes

- the release carries native programs for Linux on ARM 64, macOS (Apple silicon and Intel) and Windows
- Python wheels with native code for the same systems
- the kernel is run on Android and in the Linux environment of ChromeOS, not only compiled
- 32-bit processors stay with WebAssembly, until Blood can compile for them

## Out of scope

- starting on 32-bit processors with native code: Blood has no such target
- applications for app stores

## Impact

- Affected specs: platforms
- Affected code: `.github/workflows/platforms.yml`, `.github/workflows/release.yml`, `scripts/flow/pack.sh`, `lib/python/hatch_build.py`
