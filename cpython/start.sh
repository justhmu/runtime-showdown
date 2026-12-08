#!/usr/bin/env bash

MODULE=${1}

source .venv/bin/activate

uvicorn ${MODULE}:app --no-access-log --port 3001 --workers 8
