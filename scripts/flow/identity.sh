#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# Who signs the commits a workflow makes. On GitHub the name and the address are the variables
# IDENTITY_NAME and IDENTITY_EMAIL of the environment BOS; without them it is GitHub's own bot.
# Usage: identity.sh [<name> <email>]
set -euo pipefail
git config user.name "${1:-github-actions[bot]}"
git config user.email "${2:-41898282+github-actions[bot]@users.noreply.github.com}"
