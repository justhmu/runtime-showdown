export default function formatPercentage(p: number): string {
  return `${(p * 100).toFixed(3)}%`;
}
