#!/usr/bin/env bash

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PKG=${1}

cd ${DIR}
../docker-build.sh go ${PKG}
../docker-run.sh go ${PKG} /app
