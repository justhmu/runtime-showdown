import db from "../lib/db";
import type { Post } from "../types";

export default async function createPost(
  userId: number,
  date: Date,
  title: string,
  body: string,
) {
  const post = await db.begin<Post>(async (tx) => {
    const [created] =
      await tx`INSERT INTO posts ${tx({ userId, date, title, body })} RETURNING id`;
    return created;
  });
  return post.id;
}
