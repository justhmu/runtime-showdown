import db from "../index.ts";

export default async function close() {
  await db.end();
}
