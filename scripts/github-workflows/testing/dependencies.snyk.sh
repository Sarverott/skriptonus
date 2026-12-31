#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# Snyk over the packages and the code.
# Usage: dependencies.snyk.sh <lowest severity that fails>   (needs SNYK_TOKEN)
set -euo pipefail
severity="${1:?low|medium|high|critical}"
: "${SNYK_TOKEN:?}"
npx --yes snyk@1 test "--severity-threshold=$severity"
npx --yes snyk@1 code test "--severity-threshold=$severity"
