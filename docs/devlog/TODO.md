<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# TODO

## Phase 1: a core that starts

- [x] branches `development` and `dev/Cleo`, locally
- [x] the core in TypeScript, with its 29 pillars and the realm tree
- [x] tests, with expected values taken from the old JavaScript
- [x] npm packages cut down to those in use
- [x] Blood installed on this machine; its skill read
- [x] the kernel translated to Blood, answers compared
- [x] devlog, agents' enclave, OpenSpec in `docs/openspec/`, Taskfile, `.github/`
- [x] push `development` and `dev/Cleo` to GitHub
- [x] the workflow `checks.yml` seen passing on GitHub
- [x] licences: Apache-2.0 and CC-BY-SA-4.0, a header in every file (`task license`)
- [x] the texts of the licences in `docs/LICENSES/`, a gist as a submodule
- [x] version 0.1.0
- [x] tag `v0.1.0` once `master` has it
- [ ] dated proof of publication: Software Heritage, a Zenodo DOI, OpenTimestamps
- [x] the old remote branches (Q5): tags `archive/<name>`
- [x] `services/` and `scripts/` keep only what has code; `docs/chambers.md` is the map (Q3)
- [x] uv in place of Poetry (Q6)

## Phase 2: one entity that does something

- [x] a Demonic Entity says whether its container, daemon, server or virtual machine is alive (Q1)
- [x] a Spiritual Preacher speaks through a Demonic Entity, for example ollama (Q8)
- [ ] other voices: llama.cpp and LiteLLM, which speak the language of OpenAI
- [ ] starting and stopping, once Sett wants it (Q9)

## Phase 3: Blood as a real target

- [x] Clang 16 or newer and lld on this machine (21.1.8)
- [x] the comparisons of `tests/blood.test.ts` as native code
- [x] `lib/blood/`: a full package, checked against the TypeScript, with a program of its own (Q2)
- [x] a compiled file in the release: TypeScript, Blood, native program
- [x] the same comparisons in a WebAssembly build
- [x] Blood in the GitHub checks, at the station `testing`

## Phase 7: measured, explained, everywhere

From Sett's request of 2026-12-31, word for word at the end of `docs/changelog/phase-2.md`.

- [x] a Python package around the program, the library and the WebAssembly (`lib/python/`)
- [x] every engine and package measured: time, processor, memory, size (`task bench`)
- [x] the raport as a notebook, and as a marimo page (`task docs:build`)
- [x] the guide in `docs/guide/`, with graphs; a tutorial in Python
- [x] the kernel run on Linux, macOS and Windows, ARM and Intel, 32-bit and 64-bit (`platforms.yml`)
- [ ] the change `platforms` in OpenSpec: native programs for ARM, macOS and Windows; Android and ChromeOS
- [ ] Java quicker: Chicory with its compiler; Python on WebAssembly quicker: memory kept between calls
- [ ] the site on Read the Docs (`.readthedocs.yaml` is ready; Sett imports the project at <https://app.readthedocs.org>)
- [ ] the Python package on PyPI (written)

## Phase 5: the web presentation

From Sett's notes in `docs/.webpage/README.md`; nothing started.

- [ ] a separate npm project: Astro, Vue, anime.js, three.js, Bulma, its own Biome
- [ ] a workflow that rebuilds the branch `github-pages` whenever `master` receives a pull request
- [ ] a warning when `master` receives a direct push

## Phase 6: the flow

From Sett's request of 2026-12-31, word for word in `docs/changelog/phase-2.md`. "Written"
means tried here as far as it can be; an item is ticked when it was seen working on GitHub.

- [x] one command raises the version everywhere: `npm version minor --no-git-tag-version`
- [x] issues and milestones follow the devlog (`devlog.yml`)
- [x] a topic `dev-<name>/<type>/<topic>` gets its pull request into `dev/<name>` (`topics.yml`)
- [x] the loop opens the pull request to the next station and raises the version (`loop.yml`)
- [x] every place outside GitHub has a switch, a variable of the repository
- [x] workflows and their scripts are read by a linter in every check
- [ ] Snyk again: a real token, then `BOS_SNYK`
- [x] CodeQL, npm audit, Blood and three versions of Node at `testing` only (`testing.yml`)
- [ ] Dependabot on its own branch, small updates merged when checked, a week's pull request reviewed by Jarvis (`bots.yml`; the daily sweep is rewritten, because GitHub blocks `pull_request_target`)
- [x] a release with its files, then GitHub Packages and ghcr.io from the same files (`release.yml`, v0.2.0)
- [ ] the same files on npm, PyPI and Docker Hub (written; the tokens are only dots yet; then `BOS_NPM`, `BOS_PYPI`, `BOS_DOCKER_HUB`)
- [ ] Tumblr, X and Blogger hear of a release, through amoorion (written; the secrets are only dots yet; then the switches `AMOORION_…`)
- [ ] amoorion as an action of its own (<https://github.com/Sarverott/amoorion/issues/51>), in place of `scripts/flow/social.sh`
- [x] a portrait in every pull request, drawn from git (`tools/pr-portrait.ts`)
- [ ] Jarvis answers in pull requests (asked in each; GitHub does not offer Copilot in this repository yet)
- [ ] an identity of mr.Crovley that is more than a name
- [x] badges in the README
- [x] the kernel as WebAssembly, with an SDK for Maven, NuGet and RubyGems (Q10)
- [ ] those three seen published in GitHub Packages
- [ ] a board on GitHub Projects, as P-jol-roll has
