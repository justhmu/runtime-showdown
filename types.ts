interface Summary {
  successRate: number;
  total: number;
  slowest: number;
  fastest: number;
  average: number;
  requestsPerSec: number;
  totalData: number;
  sizePerRequest: number;
  sizePerSec: number;
}

interface Metrics {
  success_rate: number;
  requests_per_sec: number;
  latency_ms: Record<string, number>;
}

interface Percentiles {
  p10: number;
  p25: number;
  p50: number;
  p75: number;
  p90: number;
  p95: number;
  p99: number;
  "p99.9": number;
  "p99.99": number;
}

interface Rps {
  mean: number;
  stddev: number;
  max: number;
  min: number;
  percentiles: Percentiles;
}

interface Details {
  average: number;
  fastest: number;
  slowest: number;
}

export interface OhaResults {
  summary: Summary;
  metrics: Metrics;
  responseTimeHistogram: Record<string, number>;
  latencyPercentiles: Percentiles;
  firstByteHistogram: Record<string, number>;
  firstBytePercentiles: Percentiles;
  rps: Rps;
  details: {
    DNSDialup: Details;
    DNSLookup: Details;
    firstByte: Details;
  };
  statusCodeDistribution: Record<string, number>;
  errorDistribution: Record<string, number>;
}
