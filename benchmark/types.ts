interface OhaSummary {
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

interface OhaMetrics {
  success_rate: number;
  requests_per_sec: number;
  latency_ms: Record<string, number>;
}

interface OhaPercentiles {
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

interface OhaRps {
  mean: number;
  stddev: number;
  max: number;
  min: number;
  percentiles: OhaPercentiles;
}

interface OhaDetails {
  average: number;
  fastest: number;
  slowest: number;
}

export interface OhaResults {
  summary: OhaSummary;
  metrics: OhaMetrics;
  responseTimeHistogram: Record<string, number>;
  latencyPercentiles: OhaPercentiles;
  firstByteHistogram: Record<string, number>;
  firstBytePercentiles: OhaPercentiles;
  rps: OhaRps;
  details: {
    DNSDialup: OhaDetails;
    DNSLookup: OhaDetails;
    firstByte: OhaDetails;
  };
  statusCodeDistribution: Record<string, number>;
  errorDistribution: Record<string, number>;
}
