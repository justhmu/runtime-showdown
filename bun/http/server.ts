const { pid } = process;

function createDefaultStatus() {
  return {
    pid,
    rps: 0,
    eps: 0,
  };
}

const status = createDefaultStatus();

/*
setInterval(() => {
  if (status.rps || status.eps) {
    console.log(
      Object.entries(status)
        .map((e) => e.join(":"))
        .join(" / "),
    );
    status = createDefaultStatus();
  }
}, 1000);
*/

Bun.serve({
  port: 3001,
  reusePort: true,
  fetch() {
    ++status.rps;
    return new Response("Hello World");
  },
  error(err) {
    ++status.eps;
    console.error("Server error:", err);
    return new Response("Internal Server Error", { status: 500 });
  },
});
