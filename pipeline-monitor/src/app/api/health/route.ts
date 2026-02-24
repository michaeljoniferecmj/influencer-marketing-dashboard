import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sseManager } from '@/lib/sse';

export const dynamic = 'force-dynamic';

export async function GET() {
  let dbStatus = 'ok';
  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch {
    dbStatus = 'error';
  }

  return NextResponse.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    services: {
      database: dbStatus,
      sse_clients: sseManager.clientCount,
    },
  });
}
