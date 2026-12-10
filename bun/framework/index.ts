import { Hono } from "hono";

const app = new Hono();
app.get("/", (c) => c.json({ message: "Hello World" }));

export default {
  port: 3001,
  fetch: app.fetch,
};
