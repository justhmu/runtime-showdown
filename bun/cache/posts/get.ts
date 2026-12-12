import db from "../lib/db";
import dss from "../lib/dss";
import type { Post } from "../types";

const expireAfterSeconds = 60;

export default async function getPost(id: number) {
  const cacheKey = `post:${id}`;
  const fromCache = await dss.getex(cacheKey, "EX", expireAfterSeconds);
  if (typeof fromCache === "string") {
    return JSON.parse(fromCache) as Post;
  }

  const [post] = await db<Post[]>`SELECT * FROM posts WHERE id = ${id}`;
  if (post) {
    await dss.setex(cacheKey, expireAfterSeconds, JSON.stringify(post));
  }
  return post;
}
