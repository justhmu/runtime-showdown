import express from "express";
import getPost from "./db/posts/get.ts";
import initPosts from "./db/posts/init.ts";

const app = express();
const port = 3001;

await initPosts();

app.use(express.json());

// get random post
app.get("/", async (_, res) => {
  const id = Math.floor(Math.random() * 100) + 1;
  const post = await getPost(id);
  res.json(post);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
