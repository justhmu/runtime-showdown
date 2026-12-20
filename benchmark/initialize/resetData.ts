import dss from "../../bun/cache/lib/dss";
import initPosts from "../../bun/cache/posts/init";

export default async function resetData() {
  await initPosts();
  await dss.flushall();
}
