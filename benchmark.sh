#!/usr/bin/env bash

URL=${1:-http://127.0.0.1:3001}
CU=${2:-500}
RPSPU=${3:-5}

benchmark() {
    RPS=$((CU * RPSPU))
    echo "${CU} concurrent users x ${RPSPU} RPS / user = ${RPS} RPS..."
    oha -c ${CU} -z 30s -q ${RPS} --latency-correction --no-tui --output-format json "${URL}" | bun analyze.ts ${RPS}
}

echo "Setting max open files..."
ulimit -n 65536

echo "Waiting for server at ${URL} to be ready..."
until curl -sf "$URL" > /dev/null; do
    sleep 1
done
echo "Server is ready. Starting benchmark..."

STEP=1000
while [[ "$STEP" -ge 250 ]];do
  while benchmark; do
      CU=$((CU + STEP))
      sleep 5
  done
  CU=$((CU - STEP))
  STEP=$((STEP / 2))
  CU=$((CU + STEP))
done

CU=$((CU - STEP))

echo "Result = ${CU} concurrent users / $((CU * RPSPU)) RPS"
