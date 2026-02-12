import { NextRequest, NextResponse } from 'next/server';
import { GoogleDriveService } from '@/services/google-drive';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ fileId: string }> }
) {
  try {
    const { fileId } = await params;
    const driveService = new GoogleDriveService();

    // Get file metadata to check if it's a video
    const file = await driveService['drive'].files.get({
      fileId: fileId,
      fields: 'mimeType',
    });

    const mimeType = file.data.mimeType || '';

    // If it's an image, just proxy it directly
    if (mimeType.startsWith('image/')) {
      const response = await driveService['drive'].files.get(
        { fileId: fileId, alt: 'media' },
        { responseType: 'stream' }
      );

      return new Response(response.data as any, {
        headers: {
          'Content-Type': mimeType,
          'Cache-Control': 'public, max-age=31536000, immutable',
        },
      });
    }

    // For videos, return a placeholder image
    // Generate a simple SVG placeholder
    const svg = `
      <svg width="400" height="400" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="400" fill="#1f2937"/>
        <circle cx="200" cy="200" r="60" fill="#374151"/>
        <polygon points="180,170 180,230 240,200" fill="#9ca3af"/>
      </svg>
    `;

    return new Response(svg, {
      headers: {
        'Content-Type': 'image/svg+xml',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (error: any) {
    console.error('Error generating thumbnail:', error);

    // Return a simple error placeholder
    const errorSvg = `
      <svg width="400" height="400" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="400" fill="#ef4444"/>
        <text x="200" y="200" text-anchor="middle" fill="white" font-size="20">Error</text>
      </svg>
    `;

    return new Response(errorSvg, {
      headers: {
        'Content-Type': 'image/svg+xml',
      },
    });
  }
}
