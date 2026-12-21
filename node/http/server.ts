import { createServer } from "node:http";

const port = 3001;

createServer((_, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello World");
}).listen(port);

console.log(`App server P${process.pid} listening on port ${port}`);
