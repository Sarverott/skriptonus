<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# platforms Specification

## Purpose
The compiled kernel has to run on the computers people have: 32-bit and 64-bit, Intel, AMD and ARM, on Linux, macOS, Windows, Android and ChromeOS. This says what is promised today, and how it is proven; the change `platforms` says what is still to be built.

## Requirements

### Requirement: One file for every Linux
The compiled program of a release SHALL be a static executable for x86-64 that needs no library of the system, and no processor extension beyond the first x86-64.

#### Scenario: An old distribution
- **WHEN** the program is asked about `demonic-entity` on Ubuntu 16.04
- **THEN** it answers `de demonic-entity being-existance`

#### Scenario: A distribution without glibc
- **WHEN** the same file is started on Alpine
- **THEN** it gives the same answer

### Requirement: WebAssembly where native code cannot be
The kernel SHALL be released as a WebAssembly file that imports nothing from its host. Blood compiles native code only for 64-bit processors, so on 32-bit ones this file is the kernel.

#### Scenario: A 32-bit processor
- **WHEN** the file is run on 32-bit x86 or on ARMv7
- **THEN** every compared answer is the one of the TypeScript kernel

### Requirement: The label says what the file needs
A Python wheel with native code MUST name the oldest system it runs on, so that `pip` takes the wheel with WebAssembly on an older one.

#### Scenario: Ubuntu 22.04
- **WHEN** the system has glibc 2.35 and the native wheel is labelled `manylinux_2_36`
- **THEN** `pip` takes the wheel for any machine

### Requirement: Seen, not supposed
A platform SHALL be called supported only after a machine or an emulator of that kind gave the right answers in the workflow `platforms`, which runs at the station `testing`. What was only compiled MUST be called compiled.

#### Scenario: Compiled only
- **WHEN** the program for Android was built and nothing has started it
- **THEN** the page about platforms calls it compiled, and not seen
