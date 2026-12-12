#!/usr/bin/env bash

URL="http://127.0.0.1:3001"
CU=${1:-800}
RPSPU=${2:-20}

MAX_RPS=0

T=6
benchmark() {
    RPS=$((CU * RPSPU))
    echo "${CU} concurrent users x ${RPSPU} requests per sec per user = ${RPS} requests per sec over ${T} sec"
    MAX_RPS=$(oha -c ${CU} -z ${T}s -q ${RPS} --latency-correction --no-tui --output-format json "${URL}" | bun analyze.ts ${RPS} ${MAX_RPS})
}

echo "Max open files set to..."
ulimit -n 65536
ulimit -n # confirm value

echo "Caffeinating..."
caffeinate -i -w $$ &
CAFFEINATE_PID=$!
trap "kill $CAFFEINATE_PID 2>/dev/null" EXIT

echo "Waiting for server at ${URL} to be ready..."
until curl -sf "$URL" > /dev/null; do
    sleep 1
done
echo "Server is ready. Starting benchmark..."

CUSTEP=${CU}
TSTEP=8
while [[ "$CUSTEP" -ge 100 ]];do
  while benchmark ${MAX_RPS}; do
    echo "PASS (${MAX_RPS} req/s)"
    CU=$((CU + CUSTEP))
    sleep 5
  done
  echo "FAIL"
  CU=$((CU - CUSTEP))
  CUSTEP=$((CUSTEP / 2))
  T=$((T+TSTEP))
  CU=$((CU + CUSTEP))
done

echo "Result = ${MAX_RPS} requests per second"
