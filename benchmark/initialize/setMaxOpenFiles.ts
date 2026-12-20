import { $ } from "bun";

export default async function setMaxOpenFiles() {
  await $`ulimit -n 65536`;
  return parseInt(await $`ulimit -n`.text(), 10);
}
