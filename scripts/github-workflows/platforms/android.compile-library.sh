#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# The kernel compiled for Android with the NDK of the runner; nothing runs it.
# Usage: android.compile-library.sh <output file>
set -euo pipefail
out="${1:?output file}"
(cd lib/blood && ~/.blood/bin/blood build . --target android-arm64 --emit cdylib -o "$out")
file "$out" | tee /dev/stderr | grep -q aarch64
