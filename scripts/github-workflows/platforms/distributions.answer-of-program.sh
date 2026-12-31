#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# The static program has to answer on a distribution of Linux.
# Usage: distributions.answer-of-program.sh <image>
set -euo pipefail
image="${1:?image}"
chmod +x build/skriptonus-kernel-static
said=$(docker run --rm -v "$PWD/build:/k:ro" "$image" /k/skriptonus-kernel-static demonic-entity)
echo "$said"
[ "$said" = "de demonic-entity being-existance" ]
