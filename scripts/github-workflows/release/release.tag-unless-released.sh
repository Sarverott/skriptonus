#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# Says `tag=v<version>` when the version of package.json has no tag yet, and nothing otherwise.
# Usage: release.tag-unless-released.sh >> "$GITHUB_OUTPUT"
set -euo pipefail
tag="v$(jq -r .version package.json)"
if git rev-parse -q --verify "refs/tags/$tag" > /dev/null; then
  echo "$tag is released already" >&2
else
  echo "tag=$tag"
fi
