<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# Notes

## 2026-12-31, Cleo: archaeology before the restart

Read: every branch of this repository, `documentation_of_skriptonus`, setternet's
vision and glossary, the agent guides of bos-skillset, Sarverott and
apokaliptium.online, and the README of Choirs-of-UCDI.

### What the history says

| When | What happened |
| --- | --- |
| 2019 | file headers say "part of Anubis System": Cult, Person, Preacher, DemonicBeing, Shrine |
| 2021-12-24 | its own repository |
| 2022-07 | rebuilt as pillars loaded by draft name; the seed appears |
| 2023-11 | sigils and the realm tree: a directory is read as a tree of summoned entities |
| 2025-04, 2025-07 | documentation split out; services, toolset and protocol procedures added, mostly as names |
| 2025-11, 2026-04 | two restarts on side branches, neither merged |
| 2026-12-31 | TypeScript, and the first translation to Blood |

Each restart changed the packaging, and one idea survived all of them: **a place
in the file system declares what it is, and the realm summons it.** That matches
the trio's definition of Skriptonus, "how the parts understand each other".

### Things easy to lose

- **`docs/.omnis.cfg` is a finished text, not a config.** "Manifest Struktury:
  Skriptonus Prime", in Polish: engine, house, archive, embassy, arcana, plants,
  artnidus, devilex, omnitumb, and a tenth chamber left unnamed on purpose, for the
  Congregation to find and name. It explains the nine empty folders beside it. It is
  not valid TOML (keys like `[0]` are fine, but `tags` of `[2]` lacks a comma).
  **Do not fill in the tenth chamber.**
- **The class genealogy canvas** (`documentation_of_skriptonus`, "prospect of
  structural idea and class genealogy") agrees with the code's `extends` in every
  edge it draws, and groups the classes by meaning:

  | Group on the canvas | Pillars |
  | --- | --- |
  | Setternet hosts | Architectonic Structure, Gateway Kirk, Grimm Monastry, Sorcerers Tumb, Worship Shrine, Temple Union |
  | events, listeners, procedures, privileges | Fatum Continuum, Charm Procedure, Curse Igniter, Glamour Expression, Lure Inurement |
  | human users | Regular Person, Spiritual Preacher, Cult Sect |
  | Congregation of Digital Intellects | Demonic Entity, Authoritar Deity, Pantheon Associacion |
  | SEIAIC and the BOS mainframe | Prophet Host, Guarding Idol, Makers Chapel, Inquisition Guild |
  | darkpoint data carriers | Luminocity Matter, Obscurity Matter |

  Four boxes there never became code: Ghost Following Actor and Humanocetric
  Mastership Hierarchist (both from Regular Person), Atypical Semiautomatic
  Angelotrons ("mini LLMs for temporal tasks", from Demonic Entity), and sinfull
  blessed dogmapacking (from Liaison Stigma). Holy Crusader is code, and is on no
  canvas and in no document.
- **`tmp-system.old/microcognitor.js`** (`git show ab41d5e:tmp-system.old/microcognitor.js`):
  a mind with a name, on/off, save and load of its state, logs, and an empty `loop()`
  and `run()`. The seed of the cognitive part. Nothing later replaced it.
- **`restart-attempt-2`** (now the tag `archive/restart-attempt-2`) has 19 empty role files (`roles-library/`) and a
  division of `src/` by meaning (statementials, procedurals, call-of-directives,
  classing-namespace...). Its `src/main.js` was committed with conflict markers.
  The ignore list of its seed is used in the present `seed-of-realm.json`.

### Where notes may still hide

- Most pages of `documentation_of_skriptonus` are empty: the 28 element pages are one
  template. The written ones are the canvas, the README and `spore-mechanics.md`.
- Many terminal logs in the workshop's `ttystories-all` name Skriptonus. I did not
  open them: they are private storylines and this repository is public.

### Not checked

- The install scripts under `scripts/toolset/` and `services/anubian-house/main.js`.
  They install software or call a local Ollama; I read a few and ran none.
- `bots.yml`, npmjs, Docker Hub and the posts: never seen working. The rest of the flow was, up to v0.2.0.

### Runs that wait for approval

A pull request opened by a workflow can leave its checks `action_required`. Sett asked
(2026-12-31) that agents start them: `gh run list --status action_required`, then
`gh api -X POST repos/{owner}/{repo}/actions/runs/<id>/approve`. It works (tried on #39).

### WebAssembly and Chicory

Blood uses SIMD by default. Chicory 1.7.5, which runs the kernel in Java, then trapped on answers
of 16 letters and more ("architectonic-structure"); Node, Wasmtime for Ruby and .NET did not.
`task wasm:build` therefore builds with `BLOOD_CPU=-mno-simd128`.

### Measuring

- The peak memory of a process (`ru_maxrss`) starts from what its parent had: a program started from
  Python never seems smaller than Python. `bench/launch.c` is there for that.
- `docker run --cpus` does not change the number of processors a program sees; the limit is in
  `/sys/fs/cgroup/cpu.max`.

### Platforms

- A program linked against glibc, here and on the runners, asks for `GLIBC_ABI_DT_RELR` (packed
  relocations), so it needs glibc 2.36. The program of a release is therefore static (musl).
- Apple's Clang has no WebAssembly target.
- A new workflow cannot be started by hand until `master` has it. A branch with its own `push` trigger
  is the way to try it.

### Documentation

- `documentation_of_skriptonus` was read whole. `docs/guide/` was written from it and from the code. Its
  empty pages about events, privileges and the Setternet integration still wait for Sett's words.
- OpenSpec's root is `docs/`.

### GitHub, learned the hard way

- `gh pr edit --add-reviewer @copilot` ends with 0 even when Copilot is not available. Look at
  `requested_reviewers` afterwards.
- amoorion 0.4.37 ends with 0 when platforms refuse; `social.sh` reads its JSON.
- The tokens in the environments `BOS` and `Amoorion` are only dots (Sett, 2026-12-31). With 0.4.0 the
  outside places refused, GitHub got everything, and nothing was posted.
- Before pushing to a pull request, look whether it is still open: #63 was merged minutes earlier.
