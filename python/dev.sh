#!/usr/bin/env bash

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MODULE=${1}

cd ${DIR}/${MODULE}
uv sync
source .venv/bin/activate
uv run granian --interface rsgi app:main --factory --port 3001 --reload
