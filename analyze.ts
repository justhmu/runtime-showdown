import { text } from "node:stream/consumers";
import type { OhaResults } from "./types";

const targetRps = parseInt(process.argv[2] ?? "", 10) ?? 3001;
const previousMaxRps = parseInt(process.argv[3] ?? "", 10) ?? 0;

const input = JSON.parse(await text(process.stdin)) as OhaResults;

const { summary, errorDistribution } = input;

const { successRate, requestsPerSec } = summary;

const minimumSuccessRate = 0.9999;
const maximumRpsDifferential = 0.05;

function formatPercentage(p: number): string {
  return `${(p * 100).toFixed(3)}%`;
}

function formatRequestsPerSecond(n: number): string {
  return `${n.toFixed(1)} req/s`;
}

function analyze() {
  if (successRate < minimumSuccessRate) {
    console.error(
      `successRate ${formatPercentage(successRate)} < ${formatPercentage(minimumSuccessRate)}`,
    );
    return false;
  }

  const rpsDifferential = Math.abs(targetRps - requestsPerSec) / targetRps;
  if (
    Math.abs(targetRps - requestsPerSec) / targetRps >
    maximumRpsDifferential
  ) {
    console.error(
      `rpsDifferential ${formatPercentage(rpsDifferential)} > ${formatPercentage(maximumRpsDifferential)} (target ${formatRequestsPerSecond(targetRps)} vs actual ${formatRequestsPerSecond(requestsPerSec)}`,
    );
    return false;
  }

  if (Object.keys(errorDistribution).some((s) => s === "500")) {
    console.error(
      Object.entries(errorDistribution)
        .map(([statusCode, count]) => `${statusCode}: ${count}`)
        .join("\n"),
    );
    return false;
  }

  return true;
}

if (analyze()) {
  console.log(Math.max(previousMaxRps, requestsPerSec).toFixed(1));
  process.exit(0);
} else {
  console.log(previousMaxRps.toFixed(1));
  process.exit(1);
}
