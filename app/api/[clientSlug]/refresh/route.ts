import { NextRequest, NextResponse } from 'next/server';
import { getClient } from '@/config/clients';
import { GoogleSheetsService } from '@/services/google-sheets';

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

    // Fetch fresh data from Google Sheets
    const sheetsService = new GoogleSheetsService();
    const [metrics, influencers] = await Promise.all([
      sheetsService.getMetrics(client),
      sheetsService.getInfluencers(client),
    ]);

    return NextResponse.json({
      success: true,
      message: 'Data refreshed successfully',
      timestamp: new Date().toISOString(),
      metrics,
      influencersCount: influencers.length,
    });
  } catch (error) {
    console.error('Error refreshing data:', error);
    return NextResponse.json(
      { error: 'Failed to refresh data' },
      { status: 500 }
    );
  }
}
