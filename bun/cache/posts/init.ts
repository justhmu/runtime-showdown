import db from "../lib/db.ts";
import createPost from "./create.ts";
import sampleData from "./sampleData.ts";

export default async function initPosts() {
  await db.begin(async (tx) => {
    await tx`DROP TABLE IF EXISTS posts;`;
    await tx`
    CREATE TABLE posts (
      id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      user_id INTEGER,
      date TIMESTAMPTZ NOT NULL,
      title TEXT NOT NULL,
      body TEXT NOT NULL
    );
  `;
    await tx`
    CREATE INDEX idx_posts_data on posts(date)
    `;
  });

  for (const { userId, title, body } of sampleData) {
    const date = new Date(
      Date.now() - Math.floor(Math.random() * (30 * 24 * 60 * 60 * 1000)),
    );
    await createPost(userId, date, title, body);
  }
}
