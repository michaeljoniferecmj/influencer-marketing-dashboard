import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyApiToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const authError = verifyApiToken(request);
  if (authError) return authError;

  const run = await prisma.pipelineRun.findUnique({
    where: { id: params.id },
    include: {
      stages: {
        include: { steps: { orderBy: { number: 'asc' } } },
        orderBy: { startedAt: 'asc' },
      },
    },
  });

  if (!run) {
    return NextResponse.json({ error: 'Pipeline run not found' }, { status: 404 });
  }

  return NextResponse.json(run);
}
