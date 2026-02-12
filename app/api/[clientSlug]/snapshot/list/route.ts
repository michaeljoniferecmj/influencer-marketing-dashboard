import { NextRequest, NextResponse } from 'next/server';
import { getClient } from '@/config/clients';
import * as fs from 'fs';
import * as path from 'path';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ clientSlug: string }> }
) {
  try {
    const { clientSlug } = await params;
    const client = getClient(clientSlug);

    if (!client) {
      return NextResponse.json({ error: 'Client not found' }, { status: 404 });
    }

    const snapshotsDir = path.join(process.cwd(), 'snapshots', clientSlug);

    // Check if snapshots directory exists
    if (!fs.existsSync(snapshotsDir)) {
      return NextResponse.json({ snapshots: [] });
    }

    // Read all snapshot files
    const files = fs.readdirSync(snapshotsDir);
    const snapshots = files
      .filter((file) => file.endsWith('.json'))
      .map((file) => {
        const snapshotDate = file.replace('.json', '');
        const [year, month] = snapshotDate.split('-');
        const filePath = path.join(snapshotsDir, file);
        const stats = fs.statSync(filePath);

        return {
          date: snapshotDate,
          year: parseInt(year),
          month: parseInt(month),
          createdAt: stats.mtime.toISOString(),
          label: new Date(parseInt(year), parseInt(month) - 1).toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric',
          }),
        };
      })
      .sort((a, b) => {
        // Sort by date descending (newest first)
        if (a.year !== b.year) return b.year - a.year;
        return b.month - a.month;
      });

    return NextResponse.json({ snapshots });
  } catch (error: any) {
    console.error('Error listing snapshots:', error);
    return NextResponse.json(
      { error: 'Failed to list snapshots', details: error.message },
      { status: 500 }
    );
  }
}
