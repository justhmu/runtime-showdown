#!/usr/bin/env bash

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MODULE=${1}

cd ${DIR}/${MODULE}
docker compose run --build --rm --service-ports app /app
