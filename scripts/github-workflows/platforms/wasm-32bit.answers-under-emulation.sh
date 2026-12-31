#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# The WebAssembly kernel, compared answer by answer on another processor.
# Usage: wasm-32bit.answers-under-emulation.sh <platform of Docker>
set -euo pipefail
platform="${1:?platform}"
docker run --privileged --rm tonistiigi/binfmt --install arm
docker run --rm --platform "$platform" -v "$PWD:/r:ro" -w /r alpine:3.23 \
  sh -c 'apk add -q nodejs && node tools/wasm-kernel.ts'
