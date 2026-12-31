<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# What Skriptonus is

Skriptonus says **how the parts of a system understand each other**. It is one of three
projects of Sett Sarverott:

```mermaid
flowchart LR
  BOS["<b>BOS</b><br>how we craft"]
  SET["<b>Setternet</b><br>how places and people connect"]
  SKR["<b>Skriptonus</b><br>how the parts understand each other"]
  BOS --- SET --- SKR --- BOS
```

The idea fits in one sentence: **a place in the file system declares what it is, and the realm
summons it.** You put a small file into a directory. Skriptonus reads the directory as a tree,
and every place and program in it becomes an object with a name, an ancestry and abilities.

The names come from an occult society, and they carry meaning. Machines and tools are places and
artefacts, running programs are demonic entities, and whoever thinks is a person, human or not.
[The pillars](pillars.md) are this lore written as classes.

## The pages

| Page | It answers |
| --- | --- |
| [Realms and sigils](realm.md) | how does a directory become a tree of beings? |
| [The pillars](pillars.md) | which 29 kinds of beings are there, and who comes from whom? |
| [Demons and preachers](demons-and-preachers.md) | how do I watch a program, or let an AI speak? |
| [The kernel and its carriers](kernel.md) | how does one source reach six languages? |
| [Platforms](platforms.md) | where does it run? |
| [From an idea to a release](flow.md) | how does a change travel? |
| [Your first realm](../tutorials/first-realm.ipynb) | a tutorial in Python, step by step |
| [What each kernel costs](../raports/efficiency.ipynb) | speed, memory, processor and size, measured |

The older notes, with the canvas these pages grew from, are in
[documentation_of_skriptonus](https://github.com/Sarverott/documentation_of_skriptonus).
What is only planned stays in the [devlog](../devlog/ROADMAP.md); these pages describe what runs.
