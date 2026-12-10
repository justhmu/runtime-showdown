import { createServer } from "node:http";

createServer((_, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello World");
}).listen(3001);
