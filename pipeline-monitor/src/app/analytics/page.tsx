import { prisma } from '@/lib/prisma';
import { calculateDORAMetrics, getSuccessRate, getDailyStats } from '@/lib/metrics';
import { DORAMetrics } from '@/components/charts/dora-metrics';
import { DeploymentFrequencyChart } from '@/components/charts/deployment-frequency';

export const dynamic = 'force-dynamic';

export default async function AnalyticsPage() {
  const runs = await prisma.pipelineRun.findMany({
    orderBy: { createdAt: 'desc' },
    take: 500,
  });

  const dora = calculateDORAMetrics(runs);
  const successRate = getSuccessRate(runs);
  const dailyStats = getDailyStats(runs, 30);

  const workflowStats = runs.reduce(
    (acc, run) => {
      const key = run.workflowName;
      if (!acc[key]) acc[key] = { total: 0, success: 0, failure: 0, avgDuration: 0, durations: [] };
      acc[key].total++;
      if (run.conclusion === 'success') acc[key].success++;
      if (run.conclusion === 'failure') acc[key].failure++;
      if (run.duration) acc[key].durations.push(run.duration);
      return acc;
    },
    {} as Record<string, { total: number; success: number; failure: number; avgDuration: number; durations: number[] }>,
  );

  Object.values(workflowStats).forEach((stat) => {
    stat.avgDuration =
      stat.durations.length > 0
        ? Math.round(stat.durations.reduce((a, b) => a + b, 0) / stat.durations.length)
        : 0;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
        <p className="text-sm text-slate-400 mt-1">
          Pipeline performance metrics and DORA indicators
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 text-center">
          <p className="text-3xl font-bold text-white">{runs.length}</p>
          <p className="text-xs text-slate-400 mt-1">Total Runs</p>
        </div>
        <div className="glass-card p-5 text-center">
          <p className="text-3xl font-bold text-pipeline-success">{successRate}%</p>
          <p className="text-xs text-slate-400 mt-1">Success Rate</p>
        </div>
        <div className="glass-card p-5 text-center">
          <p className="text-3xl font-bold text-purple-400">{Object.keys(workflowStats).length}</p>
          <p className="text-xs text-slate-400 mt-1">Active Workflows</p>
        </div>
      </div>

      <DORAMetrics {...dora} />

      <DeploymentFrequencyChart data={dailyStats} />

      <div className="glass-card overflow-hidden">
        <div className="p-5 border-b border-slate-800">
          <h3 className="text-sm font-medium text-slate-300">Workflow Breakdown</h3>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800">
              <th className="text-left text-xs font-medium text-slate-400 px-5 py-3">Workflow</th>
              <th className="text-left text-xs font-medium text-slate-400 px-5 py-3">Runs</th>
              <th className="text-left text-xs font-medium text-slate-400 px-5 py-3">Success</th>
              <th className="text-left text-xs font-medium text-slate-400 px-5 py-3">Failure</th>
              <th className="text-left text-xs font-medium text-slate-400 px-5 py-3">Success %</th>
              <th className="text-left text-xs font-medium text-slate-400 px-5 py-3">Avg Duration</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {Object.entries(workflowStats).map(([name, stat]) => (
              <tr key={name} className="hover:bg-slate-800/30">
                <td className="px-5 py-3 text-sm text-slate-200">{name}</td>
                <td className="px-5 py-3 text-sm text-slate-400">{stat.total}</td>
                <td className="px-5 py-3 text-sm text-pipeline-success">{stat.success}</td>
                <td className="px-5 py-3 text-sm text-pipeline-failure">{stat.failure}</td>
                <td className="px-5 py-3 text-sm text-slate-300">
                  {stat.total > 0 ? Math.round((stat.success / stat.total) * 100) : 0}%
                </td>
                <td className="px-5 py-3 text-sm text-slate-400">{stat.avgDuration}s</td>
              </tr>
            ))}
          </tbody>
        </table>
        {Object.keys(workflowStats).length === 0 && (
          <div className="px-5 py-10 text-center text-sm text-slate-500">
            No workflow data yet.
          </div>
        )}
      </div>
    </div>
  );
}
