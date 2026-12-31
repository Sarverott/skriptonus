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
- Tumblr: `TUMBLR_CONSUMER_KEY`, `TUMBLR_CONSUMER_SECRET`, `TUMBLR_TOKEN`, `TUMBLR_TOKEN_SECRET`, `TUMBLR_BLOG`
- X: `X_API_KEY`, `X_API_SECRET`, `X_ACCESS_TOKEN`, `X_ACCESS_SECRET`
- Blogger: `BLOGGER_ADDRESS`, `BLOGGER_SMTP_URI`, `BLOGGER_SMTP_PASSWORD`

*Lean:* npm and Snyk first. The posts after amoorion was tried against the real accounts once:
until now it was tested only against stand-ins.

## Q8. How does a Preacher find its Demon?

*Lean:* by name: `"speaks-through": "voice"` in the sigil file of the Spiritual Preacher, where
"voice" is a Demonic Entity of the same realm. The first language is ollama's, because it is
installed here; the first words are one question and one answer on the command line.

## Q9. May the realm start and stop its Demons?

Today it only looks.

*Lean:* yes, only by an explicit command that names one entity, never while reading a realm.

## Q10. What would the Java package hold?

GitHub Packages also takes Maven, NuGet and RubyGems. A jar around a JavaScript package would
be a box nobody can open from Java.

*Lean:* wait until the kernel compiles to WebAssembly; a jar that runs that is worth having.
