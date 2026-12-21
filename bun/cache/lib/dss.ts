import { RedisClient } from "bun";

const dss = new RedisClient("redis://host.docker.internal:6379");

await dss.connect();

async function cleanup(signal: string) {
  console.log(
    `Child p${process.pid} received ${signal}, cleaning up data structure server...`,
  );
  dss.close();
  console.log(`Child p${process.pid} cleaned up. Exiting.`);
  process.exit(0);
}

process.on("SIGTERM", () => cleanup("SIGTERM"));
process.on("SIGINT", () => cleanup("SIGINT"));

export default dss;
