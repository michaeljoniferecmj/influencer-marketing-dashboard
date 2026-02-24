import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyApiToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const authError = verifyApiToken(request);
  if (authError) return authError;

  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '20');
  const status = searchParams.get('status');
  const branch = searchParams.get('branch');
  const workflow = searchParams.get('workflow');

  const where: Record<string, unknown> = {};
  if (status) where.conclusion = status;
  if (branch) where.branch = { contains: branch };
  if (workflow) where.workflowName = workflow;

  const [runs, total] = await Promise.all([
    prisma.pipelineRun.findMany({
      where,
      include: { stages: true },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.pipelineRun.count({ where }),
  ]);

  return NextResponse.json({
    runs,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
}
