<!--
SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
SPDX-License-Identifier: CC-BY-SA-4.0
Maintainer: Sett Sarverott <sett@sarverott.com>
Repository: https://github.com/Sarverott/skriptonus
Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
-->

# BRAINSTORM

Open questions. Answer in [ORDERS.md](ORDERS.md); a word is enough when the lean is right.

## Q7. Which accounts may a release use?

GitHub Packages and ghcr.io need nothing. Each of the others wakes up when its secret is set
in the repository (`gh secret set <NAME>`), and is left out until then:

- npm: `NPM_TOKEN`; Docker Hub: `DOCKER_HUB_TOKEN`; Snyk: `SNYK_TOKEN`
- Read the Docs: no secret, only Sett's account: *Import a project* at <https://app.readthedocs.org>
- PyPI: no secret either, once Sett adds this repository there as a *trusted publisher*
- Tumblr: `TUMBLR_CONSUMER_KEY`, `TUMBLR_CONSUMER_SECRET`, `TUMBLR_TOKEN`, `TUMBLR_TOKEN_SECRET`, `TUMBLR_BLOG`
- X: `X_API_KEY`, `X_API_SECRET`, `X_ACCESS_TOKEN`, `X_ACCESS_SECRET`
- Blogger: `BLOGGER_ADDRESS`, `BLOGGER_SMTP_URI`, `BLOGGER_SMTP_PASSWORD`

*Lean:* npm and Snyk first. The posts after amoorion was tried against the real accounts once:
until now it was tested only against stand-ins.

## Q9. May the realm start and stop its Demons?

Today it only looks.

Talked over in [GitHub Discussions](https://github.com/Sarverott/skriptonus/discussions/36), as Sett asked; decided there or in ORDERS.md.

*Lean:* yes, only by an explicit command that names one entity, never while reading a realm.

## Q11. Shall the programs for macOS and Windows be signed?

Without a signature both systems warn about a downloaded program or stop it. A signature needs a paid
certificate (Apple's developer programme, and one for Windows).

*Lean:* not now. The packages (pip, npm and the others) work without one.
