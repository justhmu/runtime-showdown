import express from "express";

const app = express();
const port = 3001;

// Middleware to parse incoming JSON requests
app.use(express.json());

// Basic GET route
app.get("/", (_, res) => {
  res.json({ message: "Hello World" });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
