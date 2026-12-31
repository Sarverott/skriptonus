<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# Realms and sigils

A **realm** is a directory, with everything below it. A **sigil** is the two letters that say
which [pillar](pillars.md) something is.

## Four meanings of a file

```mermaid
flowchart TD
  F[a file] --> J{"is it a JSON object?"}
  J -- no --> N[means nothing to the realm]
  J -- yes --> B{"named sigil.xx.json?"}
  B -- yes --> P["the directory <b>is</b> the pillar xx"]
  B -- no --> S{"has a key sigil?"}
  S -- yes --> H["the directory <b>holds</b> one more being"]
  S -- no --> O{"named x.spout.json, with<br>relocator and destination?"}
  O -- yes --> E[something here lives elsewhere]
  O -- no --> N
```

What does not fit is refused, and the reason goes to stderr: a sigil nobody knows, a sigil file that is
broken, a second sigil of one directory, a directory or file that cannot be opened. The rest of the
realm is still read. Other broken JSON, which never meant to be a sigil, is passed over in silence.

## An example

```text
congregation/
├── sigil.mc.json         { "summon-name": "forge" }
├── voice.1.json          { "sigil": "de", "summon-name": "voice", ... }
└── pulpit/
    └── scribe.1.json     { "sigil": "sp", "summon-name": "thoth", ... }
```

```text
$ node src/main.ts --tree congregation
congregation/ ~ MakersChapel "forge"
  * DemonicEntity "voice"
  pulpit/
    * SpiritualPreacher "thoth"
```

`~` is what a place is, `*` is what it holds, `>` is what lives elsewhere.

## Good to know

- Everything in the file besides `sigil` belongs to the being: its *enchantments*.
  `summon-name` is its name; without one it is baptised with a random name.
- A directory can be only one thing. A second `sigil.xx.json` is refused.
- Some directories are never entered, `src`, `docs` and `node_modules` among them. The list is in the
  [seed](https://github.com/Sarverott/skriptonus/blob/development/src/seed-of-realm.json), and `--seed <file>` takes another one.
- Symbolic links are not followed.
- Reading a realm only reads. It starts nothing and asks nobody.

`node src/main.ts congregation` opens the *maker's enchantment book*: a console with the realm in
`REALM`, everybody in `UNIVERSE`, and all the pillars by name.
