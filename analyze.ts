import { text } from "node:stream/consumers";

const targetRps = parseInt(process.argv[2] ?? "", 10) ?? 3001;

const input = await text(process.stdin);

const {
  summary: { successRate, requestsPerSec },
} = JSON.parse(input);

const pass =
  successRate > 0.9999 &&
  Math.abs(targetRps - requestsPerSec) / targetRps < 0.01;

if (pass) {
  console.log("PASS");
} else {
  console.log("FAIL");
  process.exit(1);
}
