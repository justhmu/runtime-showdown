import assert from "node:assert";
import { sleep } from "bun";
import urls from "../urls";

export default async function waitUntilReady() {
  const [url] = urls;
  if (!url) {
    throw "No URL to wait on.";
  }

  let ready = false;
  while (!ready) {
    try {
      const response: Response = await fetch(url);
      assert(response.ok);
      ready = true;
    } catch {
      await sleep(1000);
    }
  }
}
