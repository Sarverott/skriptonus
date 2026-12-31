#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
# Merges a branch into another on GitHub, as the bot; a conflict fails loudly.
# Usage: merge-into.sh <from> <into>   (in a full checkout, with a token that may push)
set -euo pipefail
from="${1:?from}"
into="${2:?into}"
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git fetch -q origin "$from" "$into"
if git merge-base --is-ancestor "origin/$from" "origin/$into"; then
  echo "$into has all of $from"
  exit 0
fi
git checkout -q -B "$into" "origin/$into"
git merge --no-ff "origin/$from" -m "chore(merge): $from into $into"
git push -q origin "$into"
