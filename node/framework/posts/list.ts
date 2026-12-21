import type { PostPreview } from "./types.ts";

const date = new Date();

export default async function listPosts(): Promise<PostPreview[]> {
  return [
    {
      id: 44579,
      userId: 1,
      date,
      title: "Lorem ipsum",
    },
    {
      id: 44580,
      userId: 1,
      date,
      title: "Lorem ipsum",
    },
    {
      id: 44576,
      userId: 1,
      date,
      title: "Lorem ipsum",
    },
    {
      id: 44581,
      userId: 1,
      date,
      title: "Lorem ipsum",
    },
    {
      id: 44575,
      userId: 1,
      date,
      title: "Lorem ipsum",
    },
    {
      id: 44577,
      userId: 1,
      date,
      title: "Lorem ipsum",
    },
    {
      id: 44572,
      userId: 1,
      date,
      title: "Lorem ipsum",
    },
    {
      id: 44573,
      userId: 1,
      date,
      title: "Lorem ipsum",
    },
    {
      id: 44571,
      userId: 1,
      date,
      title: "Lorem ipsum",
    },
    {
      id: 44578,
      userId: 1,
      date,
      title: "Lorem ipsum",
    },
  ];
}
