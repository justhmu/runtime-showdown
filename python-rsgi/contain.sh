#!/usr/bin/env bash

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MODULE=${1}

cd ${DIR}
../docker-build.sh python-rsgi ${MODULE}
../docker-run.sh python-rsgi ${MODULE} "uv run granian --interface rsgi app:main --factory --host 0.0.0.0 --port 3001 --workers 4"
