import { NextRequest, NextResponse } from 'next/server';
import { getClient } from '@/config/clients';
import { GoogleSheetsService } from '@/services/google-sheets';
import * as fs from 'fs';
import * as path from 'path';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ clientSlug: string }> }
) {
  try {
    const { clientSlug } = await params;
    const client = getClient(clientSlug);

    if (!client) {
      return NextResponse.json({ error: 'Client not found' }, { status: 404 });
    }

    // Get current date for snapshot
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const snapshotDate = `${year}-${month}`;

    // Fetch current data
    const sheetsService = new GoogleSheetsService();
    const metrics = await sheetsService.getMetrics(client);
    const influencers = await sheetsService.getInfluencers(client);

    const snapshot = {
      clientSlug,
      snapshotDate,
      createdAt: now.toISOString(),
      metrics,
      influencers,
    };

    // Save snapshot to file
    const snapshotsDir = path.join(process.cwd(), 'snapshots', clientSlug);
    if (!fs.existsSync(snapshotsDir)) {
      fs.mkdirSync(snapshotsDir, { recursive: true });
    }

    const snapshotPath = path.join(snapshotsDir, `${snapshotDate}.json`);
    fs.writeFileSync(snapshotPath, JSON.stringify(snapshot, null, 2));

    return NextResponse.json({
      success: true,
      snapshotDate,
      message: `Snapshot saved for ${snapshotDate}`,
    });
  } catch (error: any) {
    console.error('Error saving snapshot:', error);
    return NextResponse.json(
      { error: 'Failed to save snapshot', details: error.message },
      { status: 500 }
    );
  }
}
