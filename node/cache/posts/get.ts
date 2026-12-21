import db from "../lib/db.ts";
import dss from "../lib/dss.ts";
import type { Post } from "./types.ts";

const expireAfterSeconds = 60;

export default async function get(id: number): Promise<Post> {
  const cacheKey = `post:${id}`;
  const fromCache = await dss.getEx(cacheKey, {
    type: "EX",
    value: expireAfterSeconds,
  });

  if (typeof fromCache === "string") {
    return JSON.parse(fromCache);
  }

  const result = await db.query("SELECT * FROM posts WHERE id = $1", [id]);
  const [post] = result.rows as Post[];

  if (post) {
    dss.setEx(cacheKey, expireAfterSeconds, JSON.stringify(post));
  }

  return post;
}
