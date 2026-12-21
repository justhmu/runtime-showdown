import type { Post } from "./types.ts";

export default async function get(): Promise<Post> {
  return {
    id: 1,
    userId: 1,
    date: new Date(),
    title: "Lorem ipsum",
    body: "Dolor sit amet",
  };
}
