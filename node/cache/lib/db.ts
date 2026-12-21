import { Pool } from "pg";

const poolSize = 32;

const db = new Pool({
  host: "host.docker.internal",
  database: "showdown",
  user: "timma",
  port: 5432,
  max: poolSize,
  min: poolSize,
});

// eagerly open connections and release (pg's Pool normally opens lazy even with min option), b/c under high simultaneous load the pooler will exceed max poolSize b/c it apparently does not utilize a critical section (or similar) to enforce max pool size. Once primed, the pool will stay at the min pool size.
(
  await Promise.all(Array.from({ length: poolSize }, () => db.connect()))
).forEach((c) => {
  c.release();
});
console.log(`DB connection pool primed to ${poolSize} connections.`);

async function cleanup(signal: string) {
  console.log(
    `Child p${process.pid} received ${signal}, cleaning up database...`,
  );
  await db.end();
  console.log(`Child p${process.pid} cleaned up. Exiting.`);
  process.exit(0);
}

process.on("SIGTERM", () => cleanup("SIGTERM"));
process.on("SIGINT", () => cleanup("SIGINT"));

export default db;
