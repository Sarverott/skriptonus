<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

## ADDED Requirements

### Requirement: Native programs for the common systems
A release SHALL carry the compiled program for Linux, macOS and Windows, each for x86-64 and for ARM 64.

#### Scenario: A Mac with Apple silicon
- **WHEN** the file for macOS on ARM 64 is asked about `demonic-entity`
- **THEN** it answers `de demonic-entity being-existance`

### Requirement: Android and ChromeOS
The kernel SHALL give the right answers on Android with an ARM 64 processor, and in the Linux environment of ChromeOS.

#### Scenario: Android shell
- **WHEN** the program for Android is started from the shell of an emulator
- **THEN** it answers as the program for Linux does
