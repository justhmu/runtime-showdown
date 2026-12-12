import { spawn } from "bun";

const cpus = 3;
const buns = new Array(cpus);

for (let i = 0; i < cpus; i++) {
  buns[i] = spawn({
    cmd: ["bun", "./server.ts"],
    stdin: "inherit",
    stdout: "inherit",
    stderr: "inherit",
  });
  console.log(`Spawned server ${i}.`);
}

function killAll() {
  for (const bun of buns) {
    bun.kill();
  }
}

process.on("SIGINT", killAll);
process.on("exit", killAll);
