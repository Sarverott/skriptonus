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
- [x] version 0.1.0
- [ ] tag `v0.1.0` once `master` has it
- [ ] dated proof of publication: Software Heritage, a Zenodo DOI, OpenTimestamps
- [ ] the old remote branches (Q5)

## Phase 3: Blood as a real target

- [x] Clang 16 or newer and lld on this machine (21.1.8)
- [x] the comparisons of `tests/blood.test.ts` as native code
- [ ] the same comparisons in a WebAssembly build
- [ ] Blood in the GitHub checks; until then `blood.test.ts` skips its comparison there

## Phase 5: the web presentation

From Sett's notes in `docs/.webpage/README.md`; nothing started.

- [ ] a separate npm project: Astro, Vue, anime.js, three.js, Bulma, its own Biome
- [ ] a workflow that rebuilds the branch `github-pages` whenever `master` receives a pull request
- [ ] a warning when `master` receives a direct push
