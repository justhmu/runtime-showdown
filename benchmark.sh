#!/usr/bin/env bash

URL=${1:-http://127.0.0.1:3001}
CU=${2:-500}
RPSPU=${3:-5}

benchmark() {
    QPS=$((CU * RPSPU))
    echo "Benchmarking ${CU} concurrent users each generating ${RPSPU} req/s = combined ${QPS} req/s..."
    oha -c ${CU} -z 10s -q ${QPS} --latency-correction --no-tui --output-format json "${URL}" | bun analyze.ts ${QPS}
}

echo "Waiting for server at ${URL} to be ready..."
until curl -sf "$URL" > /dev/null; do
    sleep 1
done
echo "Server is ready. Starting benchmark..."

while benchmark; do
    CU=$((CU + 500))
    sleep 1
done
