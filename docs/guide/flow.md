<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# From an idea to a release

```mermaid
flowchart TD
  T["dev-name/type/topic<br><i>quick checks</i>"] --> N["dev/name"]
  N -->|"Sett merges"| D["development"]
  D --> R["revision<br><i>the version is raised</i>"]
  R --> S["testing<br><i>long checks: CodeQL, Blood, platforms, release files</i>"]
  S --> L["releasing"]
  L --> M["master"]
  M --> P(["release, packages, container"])
  M -.->|merged back| D
```

Every arrow between stations is a pull request. The workflow `loop` opens it, and a person
merges it. The merge into `master` **publishes**.

| You want to | Do this |
| --- | --- |
| begin a topic | branch `dev-<name>/<type>/<topic>` from `dev/<name>`, and push |
| see what is open | the [issues](https://github.com/Sarverott/skriptonus/issues) follow the [devlog](../devlog/README.md) |
| answer a question `Q<n>` | write into [`ORDERS.md`](../devlog/ORDERS.md) |
| check your work | `task check` |
| see what a pull request brings | its portrait: numbers, languages, distance from the last versions, a graph (`task pr:portrait -- <number>`) |

GitHub itself (the release, GitHub Packages, ghcr.io) always gets a new version. Every place outside has a
switch among the *variables* of the repository, and is on only when it says `true`:

| Switch | Place |
| --- | --- |
| `BOS_NPM`, `BOS_PYPI`, `BOS_DOCKER_HUB` | the public registries |
| `AMOORION_TUMBLR`, `AMOORION_X`, `AMOORION_BLOGGER` | the posts, once everything else went well |
| `BOS_SNYK` | the scans of Snyk at `testing` |

A place that fails takes nothing back from the others.

What runs by the clock runs at 21:37 in Warsaw: small updates every day, their pull request on Sunday. Why
Sunday? *Praise the sun*, as they say in Dark Souls.

What each workflow does stands in its first lines, in
[`.github/workflows/`](https://github.com/Sarverott/skriptonus/tree/development/.github/workflows).
