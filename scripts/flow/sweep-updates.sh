#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
# Merges Dependabot's small updates into dev/dependabot, once their checks have passed.
# Major versions, and updates that do not tell their size, are left for a person.
# Usage: sweep-updates.sh [--dry]   (needs gh; GH_REPO outside a checkout)
set -euo pipefail
dry="${1:-}"
api() { gh api "repos/${GH_REPO:-{owner\}/{repo\}}/$1" --jq "$2"; }

# Says why a pull request has to wait; nothing when it may be merged.
obstacle() {
  local commits='[.[] | select(.author.login != "dependabot[bot]" or (.commit.verification.verified | not))] | length'
  [ "$(api "pulls/$1/commits" "$commits")" = 0 ] || { echo "somebody else's commits"; return; }
  local text; text=$(api "pulls/$1/commits" '.[].commit.message')
  local names small
  names=$(grep -c '^- dependency-name: ' <<< "$text" || true)
  small=$(grep -c -E '^  update-type: version-update:semver-(minor|patch)$' <<< "$text" || true)
  [ "$names" -gt 0 ] && [ "$names" = "$small" ] || { echo "not only small updates"; return; }
  local check; check=$(api "commits/$2/check-runs?check_name=check" '.check_runs[0].conclusion // "none"')
  [ "$check" = success ] || echo "check: $check"
}

gh pr list --base dev/dependabot --app dependabot --json number,headRefOid,title \
  --jq '.[] | "\(.number) \(.headRefOid) \(.title)"' |
  while read -r number sha title; do
    why=$(obstacle "$number" "$sha")
    if [ -n "$why" ]; then
      echo "#$number waits, $why: $title"
    elif [ "$dry" = --dry ]; then
      echo "#$number would be merged: $title"
    else
      # a change of a workflow file cannot be merged with the token of a workflow
      gh pr merge "$number" --merge --match-head-commit "$sha" < /dev/null \
        && echo "#$number merged: $title" || echo "::warning::#$number could not be merged"
    fi
  done
