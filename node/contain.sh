#!/usr/bin/env bash

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PKG=${1}

cd ${DIR}/${PKG}
docker compose run --build --rm --service-ports app
