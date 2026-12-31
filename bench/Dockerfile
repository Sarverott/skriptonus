# SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
# SPDX-License-Identifier: Apache-2.0
# Maintainer: Sett Sarverott <sett@sarverott.com>
# Repository: https://github.com/Sarverott/skriptonus
# Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS

# Every runtime in one place, so that the comparison is of the kernels and their carriers.
# The compiled kernel and the packages come from build/ (task bench).
FROM maven:3-eclipse-temurin-21-alpine AS java
WORKDIR /r/lib/java
COPY lib/java/pom.xml .
RUN mvn -q -B dependency:copy-dependencies -DincludeScope=runtime -DoutputDirectory=/opt/java-run
COPY build/packages/*.jar /opt/java-run/
COPY bench/java/Run.java /src/
RUN javac -cp '/opt/java-run/*' -d /opt/java-run /src/Run.java

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS dotnet
WORKDIR /r
COPY LICENSE NOTICE ./
COPY build/skriptonus-kernel.wasm build/
COPY lib/dotnet lib/dotnet
COPY bench/dotnet bench/dotnet
# only this platform, as an application would be published
RUN dotnet publish bench/dotnet -c Release -r linux-x64 --self-contained false -o /opt/dotnet-run

FROM ruby:3.4-slim-trixie
RUN apt-get update && apt-get install -y --no-install-recommends gcc libc6-dev python3-venv && rm -rf /var/lib/apt/lists/*
COPY --from=node:24-trixie-slim /usr/local/bin/node /usr/local/bin/
COPY --from=eclipse-temurin:21-jre /opt/java/openjdk /opt/jre
COPY --from=mcr.microsoft.com/dotnet/runtime:10.0 /usr/share/dotnet /usr/share/dotnet
ENV PATH=/opt/jre/bin:/usr/share/dotnet:$PATH GEM_HOME=/opt/gems DOTNET_SYSTEM_GLOBALIZATION_INVARIANT=1
RUN gem install --no-document wasmtime -v '< 51' && rm -rf /opt/gems/cache
COPY --from=java /opt/java-run /opt/java-run
COPY --from=dotnet /opt/dotnet-run /opt/dotnet-run
COPY lib/ruby/lib /opt/ruby/lib
COPY build/packages/*manylinux*.whl /tmp/
RUN python3 -m venv /opt/python && /opt/python/bin/pip install -q /tmp/*.whl \
  && ln -s /opt/python/lib/python3*/site-packages /tmp/site && mkdir /opt/python-installed \
  && cp -r /tmp/site/skriptonus* /tmp/site/wasmtime* /opt/python-installed/
COPY bench/launch.c bench/run.c build/libskriptonus-kernel.so /tmp/
RUN gcc -O2 /tmp/run.c /tmp/libskriptonus-kernel.so -Wl,-rpath,/tmp -o /opt/run-c \
  && gcc -O2 -static /tmp/launch.c -o /opt/launch
WORKDIR /r
