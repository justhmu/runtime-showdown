import db from "../lib/db.ts";
import dss from "../lib/dss.ts";
import type { PostPreview } from "./types.ts";

const expireAfterSeconds = 1;
const cacheKey = `posts:latest`;

export default async function listPosts(): Promise<PostPreview[]> {
  const fromCache = await dss.get(cacheKey);
  if (typeof fromCache === "string") {
    return JSON.parse(fromCache) as PostPreview[];
  }

  const result = await db.query<PostPreview>(
    `SELECT id, user_id, date, title FROM posts ORDER BY date DESC LIMIT 10`,
  );
  const posts = result.rows;

  dss.setEx(cacheKey, expireAfterSeconds, JSON.stringify(posts));

  return posts;
}
