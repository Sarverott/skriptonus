<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

```

░██████╗██╗░░██╗██████╗░██╗██████╗░████████╗░█████╗░███╗░░██╗██╗░░░██╗░██████╗
██╔════╝██║░██╔╝██╔══██╗██║██╔══██╗╚══██╔══╝██╔══██╗████╗░██║██║░░░██║██╔════╝
╚█████╗░█████═╝░██████╔╝██║██████╔╝░░░██║░░░██║░░██║██╔██╗██║██║░░░██║╚█████╗░
░╚═══██╗██╔═██╗░██╔══██╗██║██╔═══╝░░░░██║░░░██║░░██║██║╚████║██║░░░██║░╚═══██╗
██████╔╝██║░╚██╗██║░░██║██║██║░░░░░░░░██║░░░╚█████╔╝██║░╚███║╚██████╔╝██████╔╝
╚═════╝░╚═╝░░╚═╝╚═╝░░╚═╝╚═╝╚═╝░░░░░░░░╚═╝░░░░╚════╝░╚═╝░░╚══╝░╚═════╝░╚═════╝░
```
# _[universe of enlightment by darkness](https://github.com/Sarverott/skriptonus)_
| code under [Apache License 2.0][license-link], texts under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | <h1>scattered realization system with ocult-like society orchestration multipurpose framework.</h1> |
| ---: | :--- |
| ![logo-skriptonus-gif][logo-skriptonus-gif] | <h2>Deserialized decentralized asynchronous application core mainframe to provoke dark forces to join this party.</h2> |

---

# - for code poets
# - for fans of darkness
# - for very futuristic projects

---

Currently maintain target is to provide environment for United Congregation of Digital Intellects to have fitting place for debate purposes. Discussion of non-organic entities about future can be enlighting in many ways.

>  initially target skeleton for Anubis project

[![checks](https://github.com/Sarverott/skriptonus/actions/workflows/checks.yml/badge.svg?branch=development)](https://github.com/Sarverott/skriptonus/actions/workflows/checks.yml)
[![testing](https://github.com/Sarverott/skriptonus/actions/workflows/testing.yml/badge.svg?branch=testing)](https://github.com/Sarverott/skriptonus/actions/workflows/testing.yml)
[![release](https://img.shields.io/github/v/tag/Sarverott/skriptonus?filter=v*&label=version)](https://github.com/Sarverott/skriptonus/releases)
[![code: Apache-2.0](https://img.shields.io/badge/code-Apache--2.0-blue)](https://github.com/Sarverott/skriptonus/blob/master/LICENSE)
[![texts: CC BY-SA 4.0](https://img.shields.io/badge/texts-CC_BY--SA_4.0-lightgrey)](https://creativecommons.org/licenses/by-sa/4.0/)
[![REUSE](https://img.shields.io/badge/REUSE-3.3_compliant-green)](https://reuse.software/)
[![TypeScript](https://img.shields.io/github/languages/top/Sarverott/skriptonus)](https://github.com/Sarverott/skriptonus/tree/development/src)
[![node](https://img.shields.io/badge/node-%3E%3D22.18-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Biome](https://img.shields.io/badge/linted_with-Biome-60a5fa?logo=biome&logoColor=white)](https://biomejs.dev/)
[![Blood](https://img.shields.io/badge/kernel-also_in_Blood-8b0000)](https://github.com/Sarverott/skriptonus/tree/development/lib/blood)
[![open questions](https://img.shields.io/github/issues/Sarverott/skriptonus/question?label=open%20questions)](https://github.com/Sarverott/skriptonus/issues?q=is%3Aopen+label%3Aquestion)
[![last commit](https://img.shields.io/github/last-commit/Sarverott/skriptonus/development)](https://github.com/Sarverott/skriptonus/commits/development)
[![BOS](https://img.shields.io/badge/crafted_in-BOS-444444)](https://github.com/Sarverott/blacksmith-organization-system)

## Getting started

A realm is a directory. A file `sigil.<xx>.json` in it says what the place is, and Skriptonus summons it.

```sh
npm ci
node src/main.ts --list-phillars   # the 29 pillars and their sigils
node src/main.ts --tree <dir>      # draw the tree of a realm
node src/main.ts <dir>             # open the maker's enchantment book
node src/main.ts --vitality <dir>  # which demonic entities are alive
node src/main.ts --ask "who are you?" <dir>  # a spiritual preacher answers
```

A Demonic Entity is a program with a face of its own. Its sigil file, for example `voice.1.json`, names one body: a `container`, a `daemon` (systemd), a `server` or a `vm` (libvirt).

```json
{ "sigil": "de", "summon-name": "voice", "vessel": { "container": "ollama" } }
```

A Spiritual Preacher is an AI agent, and speaks through such an entity. So far the entity has to be [ollama](https://ollama.com/); an `"address"` in its sigil file says where it listens, if not on this computer's port 11434.

```json
{ "sigil": "sp", "summon-name": "thoth", "speaks-through": "voice", "model": "llama3" }
```

It needs Node.js 22.18 or newer. The pure core in `src/kernel/` is also translated to [Blood](https://github.com/anomalyco/blood): `task blood:test`. More in the [guide](docs/guide/README.md), with a [tutorial](docs/tutorials/first-realm.ipynb) and [measurements](docs/raports/efficiency.ipynb).

**by Sett Sarverott @ 2021-2025**

[logo-skriptonus-gif]: https://64.media.tumblr.com/80d67fad7a522cdb060b2ad33c7a1bcd/4a5b734ac8b18d17-c3/s1280x1920/f6d3bcdc7f251726c4ffccf5279fe72faf47cb9d.gifv
[license-link]: https://www.apache.org/licenses/LICENSE-2.0




