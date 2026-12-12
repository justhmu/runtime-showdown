import { Hono } from "hono";

const app = new Hono();

app.get("/post/create", (c) => c.json({ message: "Hello World" }));

app.get("/post/latest", (c) => {
  const date = new Date();
  return c.json({
    posts: [
      { id: 1, userId: 1, date, title: "Hello World" },
      { id: 1, userId: 1, date, title: "Hello World" },
      { id: 1, userId: 1, date, title: "Hello World" },
      { id: 1, userId: 1, date, title: "Hello World" },
      { id: 1, userId: 1, date, title: "Hello World" },
      { id: 1, userId: 1, date, title: "Hello World" },
      { id: 1, userId: 1, date, title: "Hello World" },
      { id: 1, userId: 1, date, title: "Hello World" },
      { id: 1, userId: 1, date, title: "Hello World" },
      { id: 1, userId: 1, date, title: "Hello World" },
    ],
  });
});

app.get("/post/:id", (c) => {
  const id = c.req.param("id");
  const post = {
    id,
    userId: 1,
    date: 1,
    title: "Hello World",
    body: "Hello World",
  };
  return c.json({ post });
});

Bun.serve({
  fetch: app.fetch,
  port: 3001,
  reusePort: true,
});
