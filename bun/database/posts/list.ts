import type { SQL } from "bun";
import db from "../lib/db";
import type { PostPreview } from "../types";

export default async function listPosts(): Promise<PostPreview[]> {
  const posts = (
    await db<
      PostPreview[] & SQL.ResultMetadata
    >`SELECT id, user_id, date, title FROM posts ORDER BY date DESC LIMIT 10`
  ).map(({ id, userId, date, title }) => ({ id, userId, date, title }));

  return posts;
}
