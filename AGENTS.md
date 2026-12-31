<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# Skriptonus: guide for agents

The part of the trio BOS-Setternet-Skriptonus that says *how the parts understand
each other* (`docs/devlog/VISION.md`). The rules of `__WORKSHOP/AGENTS.md` apply; this file
adds what is specific here. The owner is **Sett**, or **Sett Sarverott**: use the name
instead of pronouns. Read informal English for intent.

## Before you start

1. `git status`, `git log`; what you did not make belongs to Sett.
2. `docs/devlog/`: `ORDERS.md` and `INQUIRIES.md` first, then `TODO.md`.
3. `docs/.agents/NOTES.md`: what is already known, and what was never checked.

## Rules

- Work on a topic branch, `dev-<name>/<type>/<topic>`; its pull request goes into `dev/<name>`,
  and that one into `development`. Never commit on `master`.
  Merge your own topics once checked; `dev/<name>` into `development` is for Sett to merge.
  Conventional commits, one finished step each. Push only when Sett asks.
- `task check` before every commit. Say what you did not verify.
- **The names are Sett's**, with their spelling: `associacion`, `monastry`, `tumb`,
  `luminocity`. They are identifiers and lore. Never correct them.
- `docs/.agents/` is written by agents only. Open questions go to `BRAINSTORM.md`; do not
  answer them in code.
- **Every new file starts with the licence header** of its neighbours: Apache-2.0 for code,
  CC-BY-SA-4.0 for texts. A file that cannot hold a comment goes into `REUSE.toml`. Credit
  whatever was written by others to them. `task license` checks it.
  The full texts are in `docs/LICENSES/`, a gist as a submodule: `git submodule update --init`.
- This repository is public. No secrets, no private storylines.

## Layout

```
src/kernel/        pure functions, translated to Blood: keep to the subset
src/creatorium/    the 29 pillars, one class per file; _index.ts lists them
src/*.ts           skriptonus (base class), seed, realm tree, Realm, REPL (main)
tools/ts-to-blood.ts   the translator; its header says where the languages differ
tests/             node:test; blood.test.ts compares TypeScript with Blood
lib/blood/         the kernel as a Blood package; main.blood and wasm.blood are written by hand
lib/{java,dotnet,python,ruby}/   SDKs around the compiled kernel; `task sdk:<name>`
bench/             what each engine costs: `task bench` writes docs/raports/data/
build/             compiled programs, not in git
services/ scripts/ what has code; docs/chambers.md maps what is only planned
docs/openspec/     specifications of what works
docs/guide/        what it is and how to use it; docs/tutorials/, docs/raports/: notebooks (`task docs:run`),
                   all of it the site for Read the Docs (`task docs:build`)
```

A directory becomes an entity through `sigil.<xx>.json`; a file `<family>.<id>.json` with a
`"sigil"` key is an entity inside it. Sigils are the initials of the draft name:
`demonic-entity` is `de`. `node src/main.ts --list-phillars` prints all of them.

## Adding a pillar

Its class in `src/creatorium/`, a line in `_index.ts`, a case in `src/kernel/genealogy.ts`.
The tests fail when the three disagree, or when two sigils collide.

## From development to a release

`development`, `revision` (the version is raised), `testing` (the long checks), `releasing`,
`master` (released and published). `loop.yml` opens each pull request, a person merges it.
Each workflow says in its first lines what it does. More than one line of shell does not live in it:

- `scripts/github-workflows/<workflow>/<job>.<what-it-does>.sh` serves one job, takes arguments,
  and says its usage. Secrets come by the environment only: arguments can be seen.
- `scripts/flow/` holds what several workflows, or people, use.
- Every pull request carries a portrait drawn from git. Write above it, never inside its marks. One
  opened by hand gets it with `task pr:portrait -- <number>`; pushes renew it.
- **Clocks:** once a day is 21:37, once a week is Sunday at 21:37, `Europe/Warsaw`. Sunday is an easter
  egg from Dark Souls: *praise the sun*.
- **Secrets live in environments:** `BOS` (registries, and `IDENTITY_NAME` with `IDENTITY_EMAIL`, who signs
  the commits of a workflow) and `Amoorion` (Tumblr, X, Blogger). A job sees them only with
  `environment: { name: BOS, deployment: false }`; without that line they are silently empty.
- **Switches are variables of the repository**, outside the environments: `BOS_NPM`, `BOS_PYPI`,
  `BOS_DOCKER_HUB`, `BOS_SNYK`, `AMOORION_TUMBLR`, `AMOORION_X`, `AMOORION_BLOGGER`. Only `true` is on:
  `gh variable set BOS_NPM --body true`. A new place outside GitHub gets a switch too, off at first.
- `task check:workflows` after every change of a workflow or its script; GitHub checks it as well.
The version stands in `package.json`; `npm version minor --no-git-tag-version` carries it on.

## Tools

- Node >= 22.18 runs the source as it is: only erasable syntax, imports name the `.ts` file.
- **OpenSpec lives in `docs/openspec/`.** Its path cannot be configured, so it takes `docs/`
  as its root: use `task spec -- <args>`, or run `openspec` inside `docs/`.
- **Blood**: `task blood:setup` installs the pinned version into `~/.blood`. Its skill is
  `~/.blood/default/share/skill/SKILL.md`; read it before writing any Blood.
