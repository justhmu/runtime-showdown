import db from "../index.ts";
import insert from "./insert.ts";
import sampleData from "./sampleData.ts";

export default async function init() {
  await db.query(`
  DROP TABLE IF EXISTS posts;
  CREATE TABLE posts (
    id INTEGER PRIMARY KEY,
    userId INTEGER,
    date TEXT NOT NULL,
    title TEXT NOT NULL,
    body TEXT NOT NULL
  );
`);

  for (const { id, userId, title, body } of sampleData) {
    const date = new Date(
      Date.now() - Math.floor(Math.random() * (30 * 24 * 60 * 60 * 1000)),
    );
    await insert(id, userId, date, title, body);
  }
}
