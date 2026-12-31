#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# The Python wheels of build/release/ to PyPI, as they are; files that are there are skipped.
# Usage: publish-pypi.sh [--dry-run]   (needs UV_PUBLISH_TOKEN; without it says so and stops)
set -euo pipefail
if [ -z "${UV_PUBLISH_TOKEN:-}" ]; then
  echo "::warning::no token for PyPI, nothing is published"
  exit 0
fi
uv publish --trusted-publishing never --check-url https://pypi.org/simple/ "$@" build/release/*.whl
