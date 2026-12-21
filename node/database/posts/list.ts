import db from "../lib/db.ts";
import type { PostPreview } from "./types.ts";

export default async function listPosts(): Promise<PostPreview[]> {
  const result = await db.query<PostPreview>(
    `SELECT id, user_id, date, title FROM posts ORDER BY date DESC LIMIT 10`,
  );
  const posts = result.rows;

  return posts;
}
