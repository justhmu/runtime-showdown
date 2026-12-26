#!/usr/bin/env bash

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PKG=${1}

cd ${DIR}/${PKG}
dotnet watch
