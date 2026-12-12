#!/usr/bin/env bash

set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
RT=${1}
PKG=${2}
CMD=${3}

IMG=runtime-showdown-${RT}-${PKG}

docker run \
  --name ${IMG} \
  --cpus="1.0" \
  --cpu-shares=2048 \
  --memory 2GB \
  --sysctl net.core.somaxconn=65535 \
  --sysctl net.ipv4.tcp_max_syn_backlog=65535 \
  --ulimit nofile=65536 \
  --ulimit nproc=4096 \
  --add-host host.docker.internal=host-gateway \
  --publish 3001:3001 \
  --init \
  --rm \
  --interactive \
  ${IMG} \
  ${CMD}
