import db from "../lib/db";
import type { Post } from "../types";

export default async function getPost(id: number) {
  const [post] = await db<Post[]>`SELECT * FROM posts WHERE id = ${id}`;
  return post;
}
