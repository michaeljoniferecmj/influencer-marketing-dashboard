import { NextResponse } from 'next/server';
import { sseManager } from '@/lib/sse';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (sseManager.clientCount >= 50) {
    return NextResponse.json(
      { error: 'Too many connections' },
      { status: 503 },
    );
  }

  const clientId = crypto.randomUUID();

  const stream = new ReadableStream({
    start(controller) {
      const added = sseManager.addClient(clientId, controller);
      if (!added) {
        controller.close();
        return;
      }

      const encoder = new TextEncoder();
      controller.enqueue(encoder.encode(`event: connected\ndata: {"clientId":"${clientId}"}\n\n`));
    },
    cancel() {
      sseManager.removeClient(clientId);
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  });
}
