<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# Contributing to Skriptonus

By taking part you agree to the [Code of Conduct](CODE_OF_CONDUCT.md). Polish and
English are both welcome in issues; code, comments and documentation are in English.

You need Node.js 22.18 or newer, [Task](https://taskfile.dev), and for the Blood part
[Blood](https://github.com/anomalyco/blood) (`task blood:setup`).

```sh
git switch development && git switch -c dev/<your-name>
task setup
task check
```

1. Branch from `dev/<your-name>` as `dev-<your-name>/<type>/<topic>`, one topic each. Its pull request
   goes into `dev/<your-name>`, and that branch into `development`.
2. One finished change per commit, with a [conventional](https://www.conventionalcommits.org) message.
3. New files carry the licence header of their neighbours; `task license` checks it. What you
   contribute is licensed the same way: Apache-2.0 for code, CC-BY-SA-4.0 for texts.
4. `task check` passes before you open a pull request into `development`.

From there the BOS craft loop takes over: `development`, `revision`, `testing`,
`releasing`, and `master` through a pull request. What waits for whom is written in
[`docs/devlog/`](../docs/devlog/README.md). The names of the pillars, with their
spelling, are part of the work: please do not correct them.
