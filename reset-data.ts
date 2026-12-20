import db from "./bun/cache/lib/db";
import dss from "./bun/cache/lib/dss";
import initPosts from "./bun/cache/posts/init";

await initPosts();
await dss.flushall();
await db.close();
dss.close();
console.log("Data reset.");
