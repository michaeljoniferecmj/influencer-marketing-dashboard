import { NextRequest, NextResponse } from 'next/server';
import { getClient } from '@/config/clients';
import { GoogleDriveService } from '@/services/google-drive';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ clientSlug: string; username: string }> }
) {
  try {
    const { clientSlug, username } = await params;
    const client = getClient(clientSlug);

    if (!client) {
      return NextResponse.json({ error: 'Client not found' }, { status: 404 });
    }

    const driveService = new GoogleDriveService();
    const content = await driveService.getInfluencerContent(
      client.driveContentFolderId,
      username
    );

    return NextResponse.json(content);
  } catch (error: any) {
    console.error('Error fetching influencer content:', error);
    return NextResponse.json(
      { error: 'Failed to fetch content' },
      { status: 500 }
    );
  }
}
