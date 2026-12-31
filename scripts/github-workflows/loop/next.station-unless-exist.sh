#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# The station after this one, made from master when it is missing.
# Usage: next.station-unless-exist.sh <branch>   (in a full checkout that may push)
set -euo pipefail
branch="${1:?branch}"
next=$(jq -r --arg b "$branch" '.loop.directions[$b][0]' .github/bos.json)
if git rev-parse -q --verify "origin/$next" > /dev/null; then
  echo "$next is there"
  exit 0
fi
git push -q origin "origin/master:refs/heads/$next"
echo "$next made from master"
