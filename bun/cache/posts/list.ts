import type { SQL } from "bun";
import db from "../lib/db";
import dss from "../lib/dss";
import type { PostPreview } from "../types";

const expireAfterSeconds = 1;
const cacheKey = `posts:latest`;
export default async function listPosts(): Promise<PostPreview[]> {
  const fromCache = await dss.get(cacheKey);
  if (typeof fromCache === "string") {
    return JSON.parse(fromCache) as PostPreview[];
  }

  const posts = (
    await db<
      PostPreview[] & SQL.ResultMetadata
    >`SELECT id, user_id, date, title FROM posts ORDER BY date DESC LIMIT 10`
  ).map(({ id, userId, date, title }) => ({ id, userId, date, title }));

  await dss.setex(cacheKey, expireAfterSeconds, JSON.stringify(posts));

  return posts;
}
