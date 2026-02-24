import { PipelineRun } from '@prisma/client';
import { differenceInMinutes, subDays, startOfDay, format } from 'date-fns';

export interface DORAMetrics {
  deploymentFrequency: number;
  leadTime: number;
  mttr: number;
  changeFailureRate: number;
}

export function calculateDORAMetrics(runs: PipelineRun[], days = 30): DORAMetrics {
  const cutoff = subDays(new Date(), days);
  const recentRuns = runs.filter((r) => r.createdAt >= cutoff);

  const deployments = recentRuns.filter(
    (r) => r.workflowName === 'CD Pipeline' && r.conclusion === 'success',
  );
  const deploymentFrequency = deployments.length / days;

  const completedRuns = recentRuns.filter((r) => r.startedAt && r.completedAt);
  const avgLeadTime =
    completedRuns.length > 0
      ? completedRuns.reduce((sum, r) => {
          return sum + differenceInMinutes(r.completedAt!, r.startedAt!);
        }, 0) / completedRuns.length
      : 0;

  const failures = recentRuns.filter((r) => r.conclusion === 'failure');
  const recoveries = failures.filter((f) => {
    const nextSuccess = recentRuns.find(
      (r) =>
        r.conclusion === 'success' &&
        r.workflowName === f.workflowName &&
        r.createdAt > f.createdAt,
    );
    return nextSuccess;
  });
  const avgMttr =
    recoveries.length > 0
      ? recoveries.reduce((sum, f) => {
          const nextSuccess = recentRuns.find(
            (r) =>
              r.conclusion === 'success' &&
              r.workflowName === f.workflowName &&
              r.createdAt > f.createdAt,
          )!;
          return sum + differenceInMinutes(nextSuccess.createdAt, f.createdAt);
        }, 0) / recoveries.length
      : 0;

  const totalDeployments = recentRuns.filter((r) => r.workflowName === 'CD Pipeline');
  const failedDeployments = totalDeployments.filter((r) => r.conclusion === 'failure');
  const changeFailureRate =
    totalDeployments.length > 0 ? (failedDeployments.length / totalDeployments.length) * 100 : 0;

  return {
    deploymentFrequency: Math.round(deploymentFrequency * 100) / 100,
    leadTime: Math.round(avgLeadTime),
    mttr: Math.round(avgMttr),
    changeFailureRate: Math.round(changeFailureRate * 10) / 10,
  };
}

export function getSuccessRate(runs: PipelineRun[]): number {
  const completed = runs.filter((r) => r.status === 'completed');
  if (completed.length === 0) return 0;
  const successes = completed.filter((r) => r.conclusion === 'success');
  return Math.round((successes.length / completed.length) * 100);
}

export function getDailyStats(runs: PipelineRun[], days = 14) {
  const result: { date: string; success: number; failure: number; total: number }[] = [];

  for (let i = days - 1; i >= 0; i--) {
    const day = startOfDay(subDays(new Date(), i));
    const nextDay = startOfDay(subDays(new Date(), i - 1));
    const dayRuns = runs.filter((r) => r.createdAt >= day && r.createdAt < nextDay);

    result.push({
      date: format(day, 'MMM dd'),
      success: dayRuns.filter((r) => r.conclusion === 'success').length,
      failure: dayRuns.filter((r) => r.conclusion === 'failure').length,
      total: dayRuns.length,
    });
  }

  return result;
}
