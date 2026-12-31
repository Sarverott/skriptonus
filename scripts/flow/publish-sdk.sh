#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
# Publishes one SDK of build/release/, as it is, to GitHub Packages.
# Usage: publish-sdk.sh maven|nuget|rubygems [--dry]   (needs GITHUB_TOKEN, GITHUB_ACTOR,
#   GITHUB_REPOSITORY; --dry only says what would go where)
set -euo pipefail
registry="${1:?maven|nuget|rubygems}"
version=$(jq -r .version package.json)
owner="${GITHUB_REPOSITORY%/*}"
run() { "$@"; }
if [ "${2:-}" = --dry ]; then run() { echo "would run: ${*//"${GITHUB_TOKEN:?}"/***}"; }; fi
release="$PWD/build/release"
work=$(mktemp -d)
trap 'rm -r "$work"' EXIT
case "$registry" in
  maven)
    # the token stays in the environment; Maven reads it from there
    cat > "$work/settings.xml" <<'XML'
<settings><servers><server>
  <id>github</id><username>${env.GITHUB_ACTOR}</username><password>${env.GITHUB_TOKEN}</password>
</server></servers></settings>
XML
    jar="$release/skriptonus-$version.jar"
    test -f "$jar"
    run mvn -q -B -s "$work/settings.xml" org.apache.maven.plugins:maven-deploy-plugin:3.1.4:deploy-file \
      -DrepositoryId=github "-Durl=https://maven.pkg.github.com/$GITHUB_REPOSITORY" \
      -DpomFile=lib/java/pom.xml "-Dfile=$jar"
    ;;
  nuget)
    package="$release/Skriptonus.$version.nupkg"
    test -f "$package"
    run dotnet nuget push "$package" --skip-duplicate \
      --source "https://nuget.pkg.github.com/$owner/index.json" --api-key "${GITHUB_TOKEN:?}"
    ;;
  rubygems)
    package="$release/skriptonus-$version.gem"
    test -f "$package"
    GEM_HOST_API_KEY="Bearer ${GITHUB_TOKEN:?}" run gem push "$package" \
      --host "https://rubygems.pkg.github.com/$owner"
    ;;
  *)
    echo "unknown registry: $registry" >&2
    exit 2
    ;;
esac
