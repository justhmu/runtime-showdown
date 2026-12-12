import { RedisClient } from "bun";

const dss = new RedisClient("redis://host.docker.internal:6379");

await dss.connect();

export default dss;
