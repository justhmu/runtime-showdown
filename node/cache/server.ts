import express from "express";
import createPost from "./posts/create.ts";
import getPost from "./posts/get.ts";
import listPosts from "./posts/list.ts";

const app = express();
const port = 3001;

app.use(express.json());

app.get("/post/latest", async (_, res) => {
  res.json(await listPosts());
});

app.get("/post/create", async (_, res) => {
  const id = await createPost(1, new Date(), "Lorem ipsum", "Dolor sit amet.");
  res.json({ id });
});

app.get("/post/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const post = await getPost(id);

  if (!post) {
    res.status(404).json({ message: "No such post.", id });
  }

  res.json(post);
});

app.listen(port, () => {
  console.log(`App server P${process.pid} listening on port ${port}`);
});
