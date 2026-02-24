import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { calculateDORAMetrics, getSuccessRate, getDailyStats } from '@/lib/metrics';
import { verifyApiToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const authError = verifyApiToken(request);
  if (authError) return authError;

  const runs = await prisma.pipelineRun.findMany({
    orderBy: { createdAt: 'desc' },
    take: 500,
  });

  const dora = calculateDORAMetrics(runs);
  const successRate = getSuccessRate(runs);
  const dailyStats = getDailyStats(runs);

  const totalRuns = runs.length;
  const avgDuration =
    runs.filter((r) => r.duration).reduce((sum, r) => sum + (r.duration || 0), 0) /
      Math.max(runs.filter((r) => r.duration).length, 1) || 0;

  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const deploymentsToday = runs.filter(
    (r) =>
      r.workflowName === 'CD Pipeline' &&
      r.conclusion === 'success' &&
      r.createdAt >= todayStart,
  ).length;

  return NextResponse.json({
    dora,
    successRate,
    dailyStats,
    summary: {
      totalRuns,
      successRate,
      avgDuration: Math.round(avgDuration),
      deploymentsToday,
    },
  });
}
