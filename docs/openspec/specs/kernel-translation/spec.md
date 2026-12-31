<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# kernel-translation Specification

## Purpose
The pure logic of Skriptonus is written once, in TypeScript, and translated to Blood. The translation has to be trusted, so it refuses what it does not know and its answers are compared.

## Requirements

### Requirement: Same answers
For every compared input, the translated kernel SHALL give the answer that the TypeScript kernel gives.

#### Scenario: Comparison
- **WHEN** Blood is installed and the tests run
- **THEN** each kernel function is called with the same inputs in both languages, and any difference fails the tests

#### Scenario: No Blood
- **WHEN** Blood is not installed
- **THEN** the comparison is reported as skipped, with the way to install Blood

### Requirement: One kernel for other languages
The kernel compiled to WebAssembly SHALL need nothing from its host, and the packages for Java, .NET and Ruby in `lib/` SHALL give the answers of TypeScript through it. What has no answer (a draft name outside ASCII, an octet above 255) MUST be refused before the kernel is asked.

#### Scenario: Answer sheet
- **WHEN** a package is built
- **THEN** it answers every line of the sheet that the TypeScript kernel wrote, or the build fails

#### Scenario: A letter outside ASCII
- **WHEN** the sigil of "ż-ó" is asked
- **THEN** the package refuses it, and answers the next question

### Requirement: Refusal instead of guessing
Source outside the supported subset MUST be refused with its file, line and column, and nothing SHALL be written.

#### Scenario: A division that is not whole
- **WHEN** a function returns `a / 2`
- **THEN** the translation is refused at that place, saying that a division must stand inside `Math.floor()`
