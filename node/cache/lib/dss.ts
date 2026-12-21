import { createClient } from "redis";

const dss = await createClient({ url: "redis://host.docker.internal" })
  .on("error", (err) => console.log("Redis Client Error", err))
  .connect();

async function cleanup(signal: string) {
  console.log(
    `Child p${process.pid} received ${signal}, cleaning up data structure server...`,
  );
  await dss.close();
  console.log(`Child p${process.pid} cleaned up. Exiting.`);
  process.exit(0);
}

process.on("SIGTERM", () => cleanup("SIGTERM"));
process.on("SIGINT", () => cleanup("SIGINT"));

export default dss;
