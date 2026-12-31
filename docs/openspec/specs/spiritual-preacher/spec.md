<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# spiritual-preacher Specification

## Purpose
A Spiritual Preacher is an AI agent. It has no voice of its own: it speaks through a Demonic Entity of the same realm, for example ollama.

## Requirements

### Requirement: A named voice
The enchantments of a Spiritual Preacher SHALL name a Demonic Entity of the same realm under `speaks-through`, and the model to use under `model`. A name that nobody or more than one entity bears MUST be refused.

#### Scenario: Two demons of one name
- **WHEN** a preacher speaks through "voice" and two entities of the realm are called "voice"
- **THEN** nothing is asked, and the error says there are several

### Requirement: Where the voice is
A preacher SHALL reach its entity at the `address` in the sigil file of the entity, else at its vessel when that is a `server`, else at `http://127.0.0.1:11434`, where ollama listens.

#### Scenario: Ollama as a daemon
- **WHEN** the vessel is `{ "daemon": "ollama.service" }` and there is no `address`
- **THEN** the preacher asks at `http://127.0.0.1:11434`

### Requirement: One question, one answer
`skriptonus --ask <question> [path]` SHALL write the answer to stdout as it is spoken. With several preachers in the realm, `--preacher <name>` MUST choose one. A failure SHALL go to stderr, with exit code 1. Nothing is remembered between questions.

#### Scenario: Nobody listens
- **WHEN** the program behind the entity is stopped
- **THEN** the error names the entity, its address and the reason, and the program is not started

### Requirement: Silent until asked
Reading a realm SHALL NOT send anything to any entity.

#### Scenario: Drawing the tree
- **WHEN** the tree of a realm with a preacher is drawn
- **THEN** no model is asked
