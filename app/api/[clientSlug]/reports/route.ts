import { NextRequest, NextResponse } from 'next/server';
import { getClient } from '@/config/clients';
import { GoogleDriveService } from '@/services/google-drive';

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

    if (!client.driveReportsFolderId) {
      return NextResponse.json({ reports: [] });
    }

    const driveService = new GoogleDriveService();
    const reports = await driveService.getReports(client.driveReportsFolderId);

    return NextResponse.json({ reports });
  } catch (error: any) {
    console.error('Error fetching reports:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reports' },
      { status: 500 }
    );
  }
}
