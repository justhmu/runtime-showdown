import db from "../index.ts";

export default async function insert(
  id: number,
  userId: number,
  date: Date | string,
  title: string,
  body: string,
) {
  return db.query(
    "INSERT INTO posts (id, userId, date, title, body) VALUES ($1, $2, $3, $4, $5)",
    [id, userId, date instanceof Date ? date.toISOString() : date, title, body],
  );
}
