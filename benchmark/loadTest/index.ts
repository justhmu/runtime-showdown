import evaluate from "./evaluate";
import simulate from "./simulate";

export default async function loadTest(
  concurrentUsers: number,
  requestsPerSecondPerUser: number,
  duration: number,
) {
  const requestsPerSecond = concurrentUsers * requestsPerSecondPerUser;

  const ohaResult = await simulate(
    concurrentUsers,
    requestsPerSecondPerUser,
    duration,
  );

  return evaluate(requestsPerSecond, ohaResult);
}
