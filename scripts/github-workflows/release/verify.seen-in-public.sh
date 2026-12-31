#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# Looks whether a release can be seen where it was published, as a stranger would, without
# any token. Registries and feeds are slow, so it asks for up to five minutes.
# Usage: verify.seen-in-public.sh <npm|pypi|dockerhub|tumblr|blogger|x> <version> [<public address>]
set -euo pipefail
where="${1:?where}"
version="${2:?version}"
version=${version#v}
page="${3:-}"
page=${page%/}
case "$where" in
  npm) ask=https://registry.npmjs.org/skriptonus look="\"$version\"" ;;
  pypi) ask=https://pypi.org/pypi/skriptonus/json look="\"$version\"" ;;
  dockerhub) ask=https://hub.docker.com/v2/repositories/sarverott/skriptonus/tags look="\"$version\"" ;;
  tumblr) ask="${page:?address}/rss" look="v$version" ;;
  blogger) ask="${page:?address}/feeds/posts/default" look="v$version" ;;
  x)
    echo "::notice::X shows nothing without an account; look at ${page:?address}"
    exit 0
    ;;
  *)
    echo "unknown place: $where" >&2
    exit 2
    ;;
esac
for _ in $(seq "${TRIES:-20}"); do
  if curl -fsSL --max-time 20 "$ask" 2> /dev/null | grep -qF -- "$look"; then
    echo "$where shows $version"
    exit 0
  fi
  sleep "${PAUSE:-15}"
done
echo "::error::$where does not show $version: $ask"
exit 1
