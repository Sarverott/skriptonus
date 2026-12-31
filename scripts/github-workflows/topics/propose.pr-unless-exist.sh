#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# The pull request of a topic branch `dev-<name>/<type>/<topic>` into `dev/<name>`.
# Usage: propose.pr-unless-exist.sh <topic branch>   (in a full checkout; needs GH_TOKEN)
set -euo pipefail
topic="${1:?topic branch}"
name=${topic%%/*}
base="dev/${name#dev-}"
if ! git rev-parse -q --verify "origin/$base" > /dev/null; then
  echo "::warning::no branch $base, no pull request"
  exit 0
fi
if [ "$(git rev-list --count "origin/$base..HEAD")" = 0 ]; then
  echo "$topic has nothing $base lacks"
  exit 0
fi
if [ "$(gh pr list --head "$topic" --base "$base" --json number --jq length)" != 0 ]; then
  echo "open already"
  exit 0
fi
rest=${topic#*/}
words=${rest#*/}
gh pr create --head "$topic" --base "$base" \
  --title "${rest%%/*}: ${words//-/ }" \
  --body "$(git log --no-merges --reverse --format='- %s' "origin/$base..HEAD")"
