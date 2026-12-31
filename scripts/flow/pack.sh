#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
# Everything a release hands out, made once; the publishing steps only pass these files on.
#   build/release/: the npm package, the kernel compiled from Blood (native, WebAssembly, and its
#   packages for Maven, NuGet, Python and RubyGems), the documentation, checksums
# Usage: pack.sh   (needs npm ci, Blood, Clang, musl-dev, Maven, .NET, Ruby; build/release/ must not exist yet)
set -euo pipefail
version=$(jq -r .version package.json)
mkdir -p build
mkdir build/release
npm pack --silent --pack-destination build/release > /dev/null
task blood:build static:build native:build wasm:build
task sdk:java sdk:dotnet sdk:python sdk:ruby
mv build/skriptonus-kernel-static "build/release/skriptonus-kernel-$version-$(uname -s | tr '[:upper:]' '[:lower:]')-$(uname -m)"
cp build/skriptonus-kernel.wasm "build/release/skriptonus-kernel-$version.wasm"
cp "lib/java/target/skriptonus-$version.jar" "lib/dotnet/bin/Skriptonus.$version.nupkg" \
  "lib/ruby/skriptonus-$version.gem" lib/python/dist/skriptonus-"$version"-*.whl build/release/
tar -czf "build/release/skriptonus-docs-$version.tar.gz" --exclude=docs/LICENSES/.git docs README.md LICENSE NOTICE CITATION.cff
(cd build/release && sha256sum -- [sS]kriptonus* > SHA256SUMS)
ls -l build/release
