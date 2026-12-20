export default function formatRequestsPerSecond(n: number): string {
  return `${n.toFixed(1)} req/s`;
}
