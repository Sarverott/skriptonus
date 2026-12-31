#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# The container of a release to ghcr.io, and to Docker Hub when that is switched on.
# Usage: container.build-and-push.sh <tag> <user of ghcr.io> <user of Docker Hub> <true|false>
#   (needs GHCR_TOKEN, and with true DOCKER_HUB_TOKEN. Tokens are never arguments: those can be seen.)
set -euo pipefail
version="${1:?tag}"
version=${version#v}
ghcr="${2:?user of ghcr.io}"
hub="${3:?user of Docker Hub}"
to_hub="${4:?true to publish on Docker Hub too}"
docker build --file Dockerfile --tag skriptonus \
  --label org.opencontainers.image.source=https://github.com/Sarverott/skriptonus \
  --label org.opencontainers.image.licenses=Apache-2.0 \
  --label "org.opencontainers.image.version=$version" build/release
push() { # <registry>
  for tag in "$version" latest; do
    docker tag skriptonus "$1/sarverott/skriptonus:$tag"
    docker push --quiet "$1/sarverott/skriptonus:$tag"
  done
}
docker login ghcr.io --username "$ghcr" --password-stdin <<< "${GHCR_TOKEN:?}"
push ghcr.io
if [ "$to_hub" != true ]; then
  echo "Docker Hub is switched off (BOS_DOCKER_HUB)"
  exit 0
fi
docker login docker.io --username "$hub" --password-stdin <<< "${DOCKER_HUB_TOKEN:?}"
push docker.io
