import cluster from "node:cluster";

if (cluster.isPrimary) {
  console.log(`Cluster PID ${process.pid} is running`);

  const workers = [1, 2, 3].map(() => cluster.fork());

  function killAll() {
    for (const w of workers) {
      w.kill();
    }
  }

  process.on("SIGINT", killAll);
  process.on("SIGTERM", killAll);
} else {
  await import("./server.ts");
}
