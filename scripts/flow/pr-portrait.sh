#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# Draws the portrait of a pull request (tools/pr-portrait.ts) into its description, or renews it.
# At the first time Jarvis (GitHub Copilot) is asked for a review.
# Usage: pr-portrait.sh <number>         one pull request
#        pr-portrait.sh --of <branch>    every open one that brings this branch
#   (in a full checkout with its tags; needs gh, and GH_TOKEN in a workflow)
set -euo pipefail
here=$(cd "$(dirname "$0")/../.." && pwd)
if [ "${1:?number, or --of <branch>}" = --of ]; then
  mapfile -t numbers < <(gh pr list --head "${2:?branch}" --state open --json number --jq '.[].number')
else
  numbers=("$1")
fi
git fetch -q --tags origin
for number in "${numbers[@]}"; do
  drawn=$(gh pr view "$number" --json title,body,author,baseRefName,headRefName | node "$here/tools/pr-portrait.ts")
  jq -r .body <<< "$drawn" | gh pr edit "$number" --title "$(jq -r .title <<< "$drawn")" --body-file -
  if [ "$(jq -r .first <<< "$drawn")" = true ]; then
    # GitHub says "fine" also when Copilot is not there for this repository, so look
    gh pr edit "$number" --add-reviewer @copilot > /dev/null || true
    asked=$(gh api "repos/{owner}/{repo}/pulls/$number/requested_reviewers" --jq '[.users[].login | select(test("copilot"; "i"))] | length')
    [ "$asked" != 0 ] || echo "::warning::Jarvis (GitHub Copilot) is not available here, #$number has no review of his"
  fi
done
