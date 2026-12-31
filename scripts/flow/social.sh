#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
# Says on Tumblr, X and Blogger that a release is out, through amoorion, which reads
# AMOORION_SECRET_<PLATFORM>_<KEY>. A platform without its secrets is left out.
# Usage: social.sh <tag> [--dry-run]
set -euo pipefail
tag="${1:?tag}"
url="https://github.com/Sarverott/skriptonus/releases/tag/$tag"
to=()
[ -n "${AMOORION_SECRET_TUMBLR_TOKEN:-}" ] && to+=(tumblr)
[ -n "${AMOORION_SECRET_X_ACCESS_TOKEN:-}" ] && to+=(x)
[ -n "${AMOORION_SECRET_BLOGGER_ADDRESS:-}" ] && to+=(blogger)
[ "${2:-}" = --dry-run ] && to=(dryrun)
if [ ${#to[@]} = 0 ]; then
  echo "no secrets of Tumblr, X or Blogger: nothing is posted"
  exit 0
fi
# amoorion ends well even when a platform refused, so its answer is read
said=$(AMOORION_VAULT="env" uvx --from amoorion==0.4.37 --with amoorion-tumblr==0.4.5 \
  --with amoorion-x==0.4.6 --with amoorion-blogger==0.4.4 amoorion --json publish \
  --title "Skriptonus $tag" --text "Skriptonus $tag is out." --links "$url" \
  --tags skriptonus opensource --to "${to[@]}")
jq -r '.[] | if .ok then "\(.platform): said" else "::error::\(.platform): \(.error)" end' <<< "$said"
jq -e 'all(.ok)' <<< "$said" > /dev/null
