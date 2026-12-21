import db from "../lib/db.ts";

export default async function createPost(
  userId: number,
  date: Date,
  title: string,
  body: string,
) {
  const result = await db.query(
    "INSERT INTO posts (user_id, date, title, body) VALUES ($1, $2, $3, $4) RETURNING id",
    [userId, date, title, body],
  );

  const [post] = result.rows;

  const { id } = post;

  return id;
}
