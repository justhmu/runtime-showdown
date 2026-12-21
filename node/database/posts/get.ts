import db from "../lib/db.ts";
import type { Post } from "./types.ts";

export default async function get(id: number): Promise<Post> {
  const result = await db.query("SELECT * FROM posts WHERE id = $1", [id]);
  const [post] = result.rows as Post[];
  return post;
}
