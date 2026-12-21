import formatPercentage from "../formatPercentage";
import formatRequestsPerSecond from "../formatRequestsPerSecond";
import type { OhaResults } from "../types";

const minimumSuccessRate = 0.9999;
const maximumRpsDifferential = 1000;

/** Analyze simulation results. Returns actual requests per second if passing. Otherwise, returns false. */
export default function evaluate(
  targetRps: number,
  input: OhaResults,
): number | false {
  const { summary, errorDistribution } = input;

  const { successRate, requestsPerSec: actualRps } = summary;

  if (successRate < minimumSuccessRate) {
    console.error(
      `successRate ${formatPercentage(successRate)} < ${formatPercentage(minimumSuccessRate)}`,
    );
    return false;
  }

  const rpsDifferential = targetRps - actualRps;
  if (rpsDifferential > maximumRpsDifferential) {
    console.error(
      `rpsDifferential ${formatRequestsPerSecond(rpsDifferential)} > ${maximumRpsDifferential} (target ${formatRequestsPerSecond(targetRps)} vs actual ${formatRequestsPerSecond(actualRps)}`,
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

  return actualRps;
}
