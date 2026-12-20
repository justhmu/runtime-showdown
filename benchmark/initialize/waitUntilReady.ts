import { sleep } from "bun";

import urls from "../urls";

export default async function waitUntilReady() {
  const [url] = urls;
  while (url && !(await fetch(url)).ok) {
    await sleep(1000);
  }
}
