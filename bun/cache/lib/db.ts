import { SQL } from "bun";

const db = new SQL({
  url: "postgres://host.docker.internal",
  database: "showdown",
  user: "timma",
  port: 5432,
  max: 33,
  transform: SQL.camel,
});

async function cleanup(signal: string) {
  console.log(
    `Child p${process.pid} received ${signal}, cleaning up database...`,
  );
  await db.close();
  console.log(`Child p${process.pid} cleaned up. Exiting.`);
  process.exit(0);
}

process.on("SIGTERM", () => cleanup("SIGTERM"));
process.on("SIGINT", () => cleanup("SIGINT"));

export default db;
