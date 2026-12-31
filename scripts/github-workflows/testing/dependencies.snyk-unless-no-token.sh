#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# Snyk over the packages and the code; without SNYK_TOKEN it is left out, and says so.
# Usage: dependencies.snyk-unless-no-token.sh <lowest severity that fails>
set -euo pipefail
severity="${1:?low|medium|high|critical}"
if [ -z "${SNYK_TOKEN:-}" ]; then
  echo "::warning::no SNYK_TOKEN, Snyk is left out"
  exit 0
fi
npx --yes snyk@1 test "--severity-threshold=$severity"
npx --yes snyk@1 code test "--severity-threshold=$severity"
