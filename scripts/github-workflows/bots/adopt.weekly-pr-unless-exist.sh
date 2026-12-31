#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# The week's updates of Dependabot as one pull request into development, with its portrait;
# there Jarvis (GitHub Copilot) is asked for a review.
# Usage: adopt.weekly-pr-unless-exist.sh <from> <into>   (in a full checkout; needs GH_TOKEN, GH_REPO)
set -euo pipefail
from="${1:?from}"
into="${2:?into}"
git fetch -q origin
if git diff --quiet "origin/$into" "origin/$from"; then
  echo "nothing new this week"
  exit 0
fi
number() { gh pr list --head "$from" --base "$into" --json number --jq '.[0].number // empty'; }
if [ -z "$(number)" ]; then
  gh pr create --head "$from" --base "$into" \
    --title "build(deps): the week's updates from Dependabot" \
    --body "The updates Dependabot made since last Sunday."
fi
gh workflow run checks.yml --ref "$from"
scripts/flow/pr-portrait.sh "$(number)"
