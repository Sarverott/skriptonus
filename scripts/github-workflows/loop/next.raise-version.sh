#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# Raises the version on `revision`, once per release, and commits it.
# Usage: next.raise-version.sh <name> <email>   (who commits; needs GH_TOKEN, and BOS: how to run it)
set -euo pipefail
$BOS flow bump revision
node tools/version.ts
if git diff --quiet; then
  echo "the version is raised already"
  exit 0
fi
scripts/flow/identity.sh "$@"
git commit -qam "chore(version): $(jq -r .version package.json)"
git push -q origin HEAD:revision
# a push with the token of a workflow starts no checks by itself
gh workflow run checks.yml --ref revision
