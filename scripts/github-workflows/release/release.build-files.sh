#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# Everything a release hands out, into build/release/, after the checks. For a fresh runner.
# Usage: release.build-files.sh
set -euo pipefail
sudo apt-get update -q
sudo apt-get install -qy musl-dev
npm ci
gem install --no-document minitest wasmtime:"< 51"
task blood:setup check blood:test
scripts/flow/pack.sh
