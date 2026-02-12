import { NextRequest, NextResponse } from 'next/server';
import { getClient } from '@/config/clients';
import * as fs from 'fs';
import * as path from 'path';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ clientSlug: string; snapshotDate: string }> }
) {
  try {
    const { clientSlug, snapshotDate } = await params;
    const client = getClient(clientSlug);

    if (!client) {
      return NextResponse.json({ error: 'Client not found' }, { status: 404 });
    }

    const snapshotPath = path.join(
      process.cwd(),
      'snapshots',
      clientSlug,
      `${snapshotDate}.json`
    );

    if (!fs.existsSync(snapshotPath)) {
      return NextResponse.json({ error: 'Snapshot not found' }, { status: 404 });
    }

    const snapshotData = JSON.parse(fs.readFileSync(snapshotPath, 'utf-8'));

    return NextResponse.json(snapshotData);
  } catch (error: any) {
    console.error('Error loading snapshot:', error);
    return NextResponse.json(
      { error: 'Failed to load snapshot', details: error.message },
      { status: 500 }
    );
  }
}
