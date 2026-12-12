import { Hono } from "hono";
import createPost from "./posts/create.ts";
import getPost from "./posts/get.ts";
import listPosts from "./posts/list.ts";

const app = new Hono();

app.get("/post/create", async (c) => {
  const id = await createPost(
    Math.floor(Math.random() * 100) + 1,
    new Date(),
    "Lorem Ipsum",
    `lorem ipsum dolor sit amet consectetur adipiscing elit odio ipsum reprehenderit cupidatat nobis culpa id atque in officia ullamco eiusmod in harum quidem occaecat quo optio anim excepturi nostrud ullamco fugiat dolore pariatur cupiditate quis sint sint omnis consectetur irure voluptas nulla eos eiusmod assumenda commodo omnis quo incididunt qui`,
  );

  return c.json({ id });
});

app.get("/post/latest", async (c) => c.json(await listPosts()));

app.get("/post/:id", async (c) => {
  const id = parseInt(c.req.param("id"), 10);
  if (!id) {
    return new Response(`Invalid post ID: ${id}`, { status: 400 });
  }
  const post = await getPost(id);
  if (!post) {
    return new Response(`No such post ID: ${id}`, { status: 404 });
  }
  return c.json(post);
});

Bun.serve({
  fetch: app.fetch,
  port: 3001,
  reusePort: true,
});
