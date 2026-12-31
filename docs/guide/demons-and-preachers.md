<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# Demons and preachers

A **Demonic Entity** is a program with a face of its own. A **Spiritual Preacher** is an AI
agent; it has no voice, and speaks through such an entity.

```mermaid
sequenceDiagram
  actor You
  participant R as realm
  participant P as Spiritual Preacher<br>thoth
  participant D as Demonic Entity<br>voice
  participant O as ollama
  You->>R: --ask "who are you?"
  R->>P: the only preacher here
  P->>D: "speaks-through": "voice"
  D-->>P: where it listens
  P->>O: the question, for "model": "llama3"
  O-->>You: the answer, piece by piece
```

## A demon and its vessel

The vessel is the body the program lives in. Name exactly one:

| Vessel | Example | Who is asked |
| --- | --- | --- |
| `container` | `{ "container": "ollama" }` | `docker inspect` |
| `daemon` | `{ "daemon": "ollama.service" }`, with `"user": true` for your own | `systemctl show` |
| `server` | `{ "server": "http://127.0.0.1:11434" }` | the address; any answer is a sign of life |
| `vm` | `{ "vm": "anubis" }` | `virsh domstate` |

```text
$ node src/main.ts --vitality congregation
running  voice  DemonicEntity  running
```

```mermaid
stateDiagram-v2
  [*] --> asked
  asked --> running
  asked --> stopped
  asked --> absent: the place knows no such body
  asked --> unknown: the place could not be asked
```

`unknown` is never dressed up as `stopped`: if Docker sleeps, nobody knows about its containers.
Skriptonus only looks. Whether it may also start and stop is
[being discussed](https://github.com/Sarverott/skriptonus/discussions/36).

## A preacher

```json
{ "sigil": "sp", "summon-name": "thoth", "speaks-through": "voice", "model": "llama3" }
```

```sh
node src/main.ts --ask "who are you?" congregation
node src/main.ts --ask "who are you?" --preacher thoth congregation   # when there are several
```

The address is the `"address"` of the demon, else its vessel when that is a `server`, else port
11434 of this computer. The question goes to whatever address the sigil file names, so
read the files of a realm you did not write before you ask in it. Nothing is remembered between
questions.
