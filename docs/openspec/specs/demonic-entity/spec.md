<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# demonic-entity Specification

## Purpose
A Demonic Entity is a program with a face of its own: a daemon, a server, a virtual machine or a container. Its sigil file says where it lives, and the realm can tell whether it is alive.

## Requirements

### Requirement: One vessel
The enchantments of a Demonic Entity SHALL name its body under `vessel`, with exactly one of `container`, `daemon`, `server` or `vm`. The pillars that descend from it SHALL do the same.

#### Scenario: Container
- **WHEN** a sigil file holds `"vessel": { "container": "ollama" }`
- **THEN** the state of the Docker container "ollama" is the state of the entity

#### Scenario: Two bodies
- **WHEN** a vessel names both a `vm` and a `server`
- **THEN** the state is `unknown`, and the detail says that exactly one is needed

### Requirement: Four states
The vitality of an entity SHALL be `running`, `stopped`, `absent` or `unknown`, with a detail in words. `unknown` MUST be used whenever the place could not be asked, never `stopped` or `absent`.

#### Scenario: Docker does not answer
- **WHEN** the vessel is a container and Docker cannot be reached
- **THEN** the state is `unknown`, and the detail names the error

#### Scenario: Error page
- **WHEN** a server answers with HTTP 404
- **THEN** the state is `running`

### Requirement: Looking changes nothing
Asking for vitality MUST NOT start, stop or change the program behind the entity.

#### Scenario: Stopped container
- **WHEN** the container of an entity is stopped and its vitality is asked
- **THEN** the state is `stopped`, and the container stays stopped

### Requirement: Asked only on request
Reading a realm SHALL NOT contact any vessel. `skriptonus --vitality <path>` SHALL ask every Demonic Entity of the realm.

#### Scenario: Drawing the tree
- **WHEN** the tree of a realm with a server vessel is drawn
- **THEN** no request is sent to that server
