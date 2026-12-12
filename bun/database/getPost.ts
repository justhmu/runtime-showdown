import { SQL } from "bun";
import type { Post } from "./types";

const db = new SQL({
  url: "postgres://host.docker.internal",
  database: "showdown",
  user: "timma",
  port: 5432,
  max: 100,
});

export default async function getPost(id: number) {
  const [post] = await db<Post[]>`SELECT * FROM posts WHERE id = ${id}`;
  return post;
}
