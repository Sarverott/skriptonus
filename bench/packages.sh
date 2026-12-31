#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
# Every package of the kernel into build/packages/, built in containers, so that only Docker,
# Node and uv are needed here. Usage: packages.sh   (after blood:build native:build wasm:build)
set -euo pipefail
rm -rf build/packages
mkdir -p build/packages build/cache/{java,dotnet,ruby} lib/ruby/lib/skriptonus
cp build/skriptonus-kernel.wasm lib/ruby/lib/skriptonus/kernel.wasm
cp LICENSE NOTICE lib/ruby/
inside() { # <cache> <image> <command...>
  local cache=$1 image=$2
  shift 2
  docker run --rm --user "$(id -u):$(id -g)" -e HOME=/h -e DOTNET_CLI_TELEMETRY_OPTOUT=1 -e GEM_HOME=/h/gems \
    -v "$PWD:/r" -v "$PWD/build/cache/$cache:/h" -w "/r/lib/$cache" "$image" sh -c "$*"
}
inside java maven:3-eclipse-temurin-21-alpine mvn -q -B -Duser.home=/h package &
inside dotnet mcr.microsoft.com/dotnet/sdk:10.0 dotnet pack Skriptonus --output bin -v quiet &
inside ruby ruby:3.4-slim-trixie gem build --silent skriptonus.gemspec &
npm pack --silent --pack-destination build/packages > /dev/null &
task sdk:python &
# the program of a release is static; musl-dev is seldom installed, so this one is built in a container too
docker run --rm -v "$PWD:/r" -v "$HOME/.blood:$HOME/.blood:ro" -w /r/lib/blood -e BLOOD_CPU=generic debian:trixie-slim sh -ec "
  { apt-get update && apt-get install -y --no-install-recommends clang lld musl-dev; } > /dev/null 2>&1
  $HOME/.blood/bin/blood build --target $(uname -m)-unknown-linux-musl -o /r/build/skriptonus-kernel-static
  chown $(id -u):$(id -g) /r/build/skriptonus-kernel-static" &
for job in $(jobs -p); do wait "$job"; done
version=$(jq -r .version package.json)
cp "lib/java/target/skriptonus-$version.jar" "lib/dotnet/bin/Skriptonus.$version.nupkg" \
  "lib/ruby/skriptonus-$version.gem" lib/python/dist/*.whl build/packages/
cp build/skriptonus-kernel-static build/skriptonus-kernel.wasm build/libskriptonus-kernel.so build/packages/
ls -l build/packages
