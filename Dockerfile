# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# The npm package of a release in a container; build/release/ is the context (scripts/flow/pack.sh)
#   docker run --rm -v "$PWD:/realm:ro" ghcr.io/sarverott/skriptonus --tree /realm
FROM node:24-alpine
COPY skriptonus-*.tgz /tmp/
RUN npm install --global --omit=dev /tmp/skriptonus-*.tgz
USER node
WORKDIR /realm
ENTRYPOINT ["skriptonus"]
CMD ["--help"]
