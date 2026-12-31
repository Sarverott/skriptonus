<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# realm-tree Specification

## Purpose
A realm is a directory read as a tree of entities. The files in it declare what each place is, so that every other part of the system can read the same meaning from it.

## Requirements

### Requirement: A place declares itself
A directory holding `sigil.<xx>.json` SHALL be summoned as the pillar whose sigil is `<xx>`, with the content of the file as its enchantments.

#### Scenario: Directory with a sigil
- **WHEN** a directory holds `sigil.mc.json` with `"summon-name": "forge"`
- **THEN** the tree shows that directory as a Makers Chapel named "forge"

#### Scenario: Directory without a sigil
- **WHEN** a directory holds no sigil file
- **THEN** it stays in the tree as a plain place, and its subdirectories are still read

### Requirement: Entities inside a place
Any other JSON file with a `sigil` key SHALL be summoned as an entity inside its directory.

#### Scenario: Entity file
- **WHEN** a directory holds `watcher.1.json` with `"sigil": "gi"`
- **THEN** the directory holds a Guarding Idol of family "watcher" and local id "1"

### Requirement: Signs that lead elsewhere
A file `<name>.spout.json` with `relocator` and `destination` SHALL be listed as a spout of its directory.

#### Scenario: Spout file
- **WHEN** a directory holds `road.spout.json` with both keys
- **THEN** the directory lists the spout "road" with its relocator and destination

### Requirement: Unreadable signs do not stop the realm
A file that is not JSON, is not an object, or names an unknown sigil MUST NOT summon anything or end the reading.

#### Scenario: Unknown sigil
- **WHEN** a file names the sigil "zz"
- **THEN** nothing is summoned, an alert names the file, and the rest of the tree is read

### Requirement: Excluded directories
Directories named in the seed's exclusion list SHALL NOT be read, and symbolic links SHALL NOT be followed.

#### Scenario: Installed packages
- **WHEN** `node_modules` holds a sigil file and the default seed is used
- **THEN** it does not appear in the tree
