import { $ } from "bun";
import type { OhaResults } from "../types";
import urls from "../urls";

export default async function simulate(
  concurrentUsers: number,
  requestsPerSecondPerUser: number,
  duration: number,
) {
  const requestsPerSecond = concurrentUsers * requestsPerSecondPerUser;
  return JSON.parse(
    await $`cat < ${new Response(urls.join("\n"))} | oha -c ${concurrentUsers} -z ${duration}s -q  ${requestsPerSecond} --urls-from-file /dev/stdin --latency-correction --no-tui --output-format json`.text(),
  ) as OhaResults;
}
