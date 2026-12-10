#!/usr/bin/env bash

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MODULE=${1}

cd ${DIR}/${MODULE}
docker compose run --build --rm --service-ports app uvicorn main:app --no-access-log --host 0.0.0.0 --port 3001 --workers 4
