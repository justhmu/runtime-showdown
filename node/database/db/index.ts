import { Pool } from "pg";

const db = new Pool({
  host: "host.docker.internal",
  database: "showdown",
  user: "timma",
  port: 5432,
  max: 100,
});

export default db;
