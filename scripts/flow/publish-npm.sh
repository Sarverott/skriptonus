#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
# The npm package of build/release/, published as it is unless that version is there already.
#   npmjs    needs NODE_AUTH_TOKEN; without it says so and stops
#   github   the same files under the name @<owner>/skriptonus: that registry takes scoped names only
# Usage: publish-npm.sh npmjs|github [--dry-run]
set -euo pipefail
registry="${1:?npmjs|github}"
shift
version=$(jq -r .version package.json)
package="$PWD/build/release/skriptonus-$version.tgz"
if [ -z "${NODE_AUTH_TOKEN:-}" ]; then
  echo "::warning::no token for $registry, nothing is published"
  exit 0
fi
case "$registry" in
  npmjs)
    name=skriptonus
    where=(--registry=https://registry.npmjs.org)
    ;;
  github)
    owner="${GITHUB_REPOSITORY_OWNER:?}"
    name="@${owner,,}/skriptonus"
    where=(--registry=https://npm.pkg.github.com)
    work=$(mktemp -d)
    tar -xzf "$package" -C "$work"
    (cd "$work/package" && npm pkg set "name=$name" && npm pack --silent --ignore-scripts --pack-destination "$work" > /dev/null)
    package=$(ls "$work"/*.tgz)
    ;;
  *)
    echo "unknown registry: $registry" >&2
    exit 2
    ;;
esac
if npm view "$name@$version" version "${where[@]}" > /dev/null 2>&1; then
  echo "$name@$version is there already"
  exit 0
fi
npm publish "$package" --access public "${where[@]}" "$@"
