// Industry benchmarks for influencer marketing metrics
// Sources: Influencer Marketing Hub, Marketing Charts (2024-2025)

export interface Benchmark {
  value: number;
  label: string;
  lowerIsBetter?: boolean; // For cost metrics where lower = better
}

export const benchmarks: Record<string, Benchmark> = {
  engagementRate: {
    value: 1.8,
    label: 'Industry avg',
    lowerIsBetter: false,
  },
  costPerView: {
    value: 0.10,
    label: 'Industry avg',
    lowerIsBetter: true,
  },
  costPerEngagement: {
    value: 0.80,
    label: 'Industry avg',
    lowerIsBetter: true,
  },
};

// Helper function to calculate performance vs benchmark
export function getBenchmarkComparison(
  metricKey: string,
  actualValue: number
): { percentageDiff: number; isBetter: boolean; benchmarkValue: number } | null {
  const benchmark = benchmarks[metricKey];
  if (!benchmark || actualValue === 0) return null;

  const benchmarkValue = benchmark.value;

  if (benchmark.lowerIsBetter) {
    // For costs: lower is better, so if actual < benchmark, that's good
    const percentageDiff = ((benchmarkValue - actualValue) / benchmarkValue) * 100;
    return {
      percentageDiff: Math.abs(percentageDiff),
      isBetter: actualValue < benchmarkValue,
      benchmarkValue,
    };
  } else {
    // For engagement: higher is better
    const percentageDiff = ((actualValue - benchmarkValue) / benchmarkValue) * 100;
    return {
      percentageDiff: Math.abs(percentageDiff),
      isBetter: actualValue > benchmarkValue,
      benchmarkValue,
    };
  }
}

// Format benchmark value for display
export function formatBenchmarkValue(metricKey: string): string {
  const benchmark = benchmarks[metricKey];
  if (!benchmark) return '';

  switch (metricKey) {
    case 'engagementRate':
      return `${benchmark.value}%`;
    case 'costPerView':
    case 'costPerEngagement':
      return `£${benchmark.value.toFixed(2)}`;
    default:
      return benchmark.value.toString();
  }
}
