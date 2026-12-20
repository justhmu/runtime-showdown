import { sleep } from "bun";
import formatRequestsPerSecond from "./formatRequestsPerSecond";
import initialize from "./initialize";
import loadTest from "./loadTest";

await initialize();

let concurrentUsers = parseInt(process.argv[2] ?? "800", 10);
const requestsPerSecondPerUser = parseInt(process.argv[3] ?? "20", 10);
let maxRequestsPerSecond = 0;
let duration = 6;
const tStep = 6;

console.log(
  `Benchmarking ${requestsPerSecondPerUser} requests / second / user starting from ${concurrentUsers} concurrent users...`,
);

for (let cStep = concurrentUsers; cStep >= 50; cStep /= 2) {
  let actualRps: number | false = 1;
  while (actualRps) {
    const requestsPerSecond = concurrentUsers * requestsPerSecondPerUser;
    console.log(
      `Load testing ${concurrentUsers} concurrent users -> ${formatRequestsPerSecond(requestsPerSecond)} over ${duration}s...`,
    );
    actualRps = await loadTest(
      concurrentUsers,
      requestsPerSecondPerUser,
      duration,
    );

    if (actualRps) {
      maxRequestsPerSecond = Math.max(maxRequestsPerSecond, actualRps);
      console.log(`PASS ${formatRequestsPerSecond(maxRequestsPerSecond)}`);
      concurrentUsers += cStep;
    }
  }
  console.log("FAIL");
  if (cStep / 2 >= 50) {
    concurrentUsers -= cStep / 2;
    duration += tStep;
    await sleep(5); // give app time to recover after failure
  }
}

console.log(
  `Result = ${formatRequestsPerSecond(maxRequestsPerSecond)} requests per second`,
);
