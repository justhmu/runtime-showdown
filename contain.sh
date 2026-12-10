#!/usr/bin/env bash

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
IMG=${1}
RT=${2}
CMD=${3}

cd ${DIR}/${RT}
docker run --name ${RT} --rm -it -v "$(pwd):/app" -w /app --cpuset-cpus="1" -p 3001:3001 ${IMG} ${CMD}
