#!/usr/bin/env bash

set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
RT=${1}
PKG=${2}

IMG=runtime-showdown-${RT}-${PKG}

cd ${DIR}/${RT}/${PKG}
docker buildx build \
  -f ../Dockerfile \
  -t ${IMG} \
  .
