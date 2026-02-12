import { NextRequest, NextResponse } from 'next/server';
import { cache } from '@/lib/cache';

/**
 * Clear cache for a specific client or all cache
 * Usage:
 * - DELETE /api/cache/clear?client=keystone-cosmetics
 * - DELETE /api/cache/clear (clears all)
 */
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const clientSlug = searchParams.get('client');

    if (clientSlug) {
      // Clear cache for specific client
      cache.delete(`dashboard-data:${clientSlug}`);
      cache.delete(`report-content:${clientSlug}`);
      cache.delete(`report-data:${clientSlug}`);

      return NextResponse.json({
        success: true,
        message: `Cache cleared for ${clientSlug}`,
      });
    } else {
      // Clear all cache
      cache.clear();

      return NextResponse.json({
        success: true,
        message: 'All cache cleared',
      });
    }
  } catch (error: any) {
    console.error('Error clearing cache:', error);
    return NextResponse.json(
      { error: 'Failed to clear cache', details: error.message },
      { status: 500 }
    );
  }
}
