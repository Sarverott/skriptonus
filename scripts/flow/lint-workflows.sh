#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# Reads the workflows as GitHub would (actionlint), and every script they use (shellcheck).
# One wrong quote makes GitHub refuse a whole workflow, in silence: that is how 0.4.0 was late.
# Usage: lint-workflows.sh   (needs Docker)
set -euo pipefail
inside() { docker run --rm -v "$PWD:/r:ro" -w /r "$@"; }
inside rhysd/actionlint:1.7.12@sha256:b1934ee5f1c509618f2508e6eb47ee0d3520686341fec936f3b79331f9315667 -color=false
git ls-files -z 'scripts/flow/*.sh' 'scripts/github-workflows/*.sh' |
  xargs -0 docker run --rm -v "$PWD:/r:ro" -w /r koalaman/shellcheck:v0.11.0@sha256:61862eba1fcf09a484ebcc6feea46f1782532571a34ed51fedf90dd25f925a8d
echo "workflows and their scripts are well written"
