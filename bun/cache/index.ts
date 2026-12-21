import { spawn } from "bun";

const buns = [1, 2, 3].map(() =>
  spawn({
    cmd: ["bun", "./server.ts"],
    stdin: "inherit",
    stdout: "inherit",
    stderr: "inherit",
  }),
);

console.log(`Cluster P${process.pid} spawned ${buns.length} servers.`);

function killAll() {
  for (const bun of buns) {
    bun.kill();
  }
}

process.on("SIGINT", killAll);
process.on("SIGTERM", killAll);
