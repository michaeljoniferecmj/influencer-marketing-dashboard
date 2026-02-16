import { prisma } from '@/lib/prisma';
import { getSuccessRate, getDailyStats } from '@/lib/metrics';
import { getProjectConfig } from '@/lib/config';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { HealthScore } from '@/components/dashboard/health-score';
import { PipelineFlow } from '@/components/dashboard/pipeline-flow';
import { RecentRuns } from '@/components/dashboard/recent-runs';
import { DeploymentFrequencyChart } from '@/components/charts/deployment-frequency';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const cfg = await getProjectConfig();
  const runs = await prisma.pipelineRun.findMany({
    include: { stages: true },
    orderBy: { createdAt: 'desc' },
    take: 200,
  });

  const recentRuns = runs.slice(0, 10);
  const successRate = getSuccessRate(runs);
  const dailyStats = getDailyStats(runs);

  const totalRuns = runs.length;
  const avgDuration =
    Math.round(
      runs.filter((r) => r.duration).reduce((sum, r) => sum + (r.duration || 0), 0) /
        Math.max(
          runs.filter((r) => r.duration).length,
          1,
        ),
    ) || 0;

  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const deploymentsToday = runs.filter(
    (r) =>
      r.workflowName === 'CD Pipeline' &&
      r.conclusion === 'success' &&
      r.createdAt >= todayStart,
  ).length;

  const lastRun = runs[0];
  const lastRunStages = lastRun?.stages.map((s) => ({
    name: s.name,
    status: (s.conclusion === 'success'
      ? 'success'
      : s.conclusion === 'failure'
        ? 'failure'
        : s.status === 'in_progress'
          ? 'running'
          : 'pending') as 'success' | 'failure' | 'running' | 'pending',
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-sm text-slate-400 mt-1">
          Pipeline monitoring for {cfg.githubRepo || 'your repository'}
        </p>
      </div>

      <StatsCards
        totalRuns={totalRuns}
        successRate={successRate}
        avgDuration={avgDuration}
        deploymentsToday={deploymentsToday}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PipelineFlow stages={lastRunStages} />
        </div>
        <HealthScore score={successRate} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DeploymentFrequencyChart data={dailyStats} />
        <RecentRuns runs={JSON.parse(JSON.stringify(recentRuns))} />
      </div>
    </div>
  );
}
