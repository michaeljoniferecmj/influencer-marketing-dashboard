import { NextRequest, NextResponse } from 'next/server';
import { getClient } from '@/config/clients';
import { GoogleSheetsService } from '@/services/google-sheets';
import { cache } from '@/lib/cache';
import puppeteer from 'puppeteer';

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

    // Try to get from cache first
    const cacheKey = `report-data:${clientSlug}`;
    let cachedData = cache.get<{ metrics: any; influencers: any }>(cacheKey);

    let metrics, influencers;

    if (cachedData) {
      console.log(`✅ Using cached data for report generation: ${clientSlug}`);
      metrics = cachedData.metrics;
      influencers = cachedData.influencers;
    } else {
      console.log(`⏳ Fetching fresh data for report generation: ${clientSlug}`);
      const sheetsService = new GoogleSheetsService();
      [metrics, influencers] = await Promise.all([
        sheetsService.getMetrics(client),
        sheetsService.getInfluencers(client),
      ]);

      // Cache for 5 minutes
      cache.set(cacheKey, { metrics, influencers }, 300);
    }

    // Generate PDF using puppeteer
    const browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--disable-gpu',
        '--force-color-profile=srgb',
      ],
    });

    const page = await browser.newPage();

    // Set viewport to desktop size to ensure desktop layout is used
    await page.setViewport({
      width: 1920,
      height: 1080,
      deviceScaleFactor: 2,
    });

    // Emulate print media
    await page.emulateMediaType('print');

    // Navigate to report page
    const reportUrl = `http://localhost:${process.env.PORT || 3000}/${clientSlug}/report`;
    await page.goto(reportUrl, { waitUntil: 'networkidle0' });

    // Inject CSS to fix unsupported color functions, ensure compatibility, and force desktop layout
    await page.addStyleTag({
      content: `
        @media print {
          * {
            color-scheme: light !important;
            print-color-adjust: exact !important;
            -webkit-print-color-adjust: exact !important;
          }

          /* Force desktop layout styles for print */
          .grid-cols-2 {
            grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
          }

          /* Force desktop padding and text sizes */
          [class*="p-3"] {
            padding: 1.25rem !important;
          }

          [class*="text-xl"] {
            font-size: 1.875rem !important;
            line-height: 2.25rem !important;
          }

          [class*="text-base"] {
            font-size: 1.125rem !important;
            line-height: 1.75rem !important;
          }

          [class*="text-xs"] {
            font-size: 0.875rem !important;
            line-height: 1.25rem !important;
          }

          [class*="gap-3"] {
            gap: 1rem !important;
          }

          /* Force desktop icon sizes */
          [class*="w-3.5"] {
            width: 1rem !important;
            height: 1rem !important;
          }

          [class*="h-8"] {
            height: 3rem !important;
          }

          /* Show full text labels on print */
          .sm\\:inline {
            display: inline !important;
          }

          .sm\\:hidden {
            display: none !important;
          }

          /* Ensure header uses desktop styles */
          header h1 {
            font-size: 1.875rem !important;
            line-height: 2.25rem !important;
          }

          header p {
            font-size: 0.875rem !important;
          }
        }
      `
    });

    // Wait a bit for any dynamic content to load
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Generate PDF
    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '10mm',
        right: '10mm',
        bottom: '10mm',
        left: '10mm',
      },
    });

    await browser.close();

    // Get current date for filename
    const currentDate = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    // Return PDF
    return new NextResponse(Buffer.from(pdf), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${client.name} - ${currentDate} - Report.pdf"`,
      },
    });
  } catch (error) {
    console.error('Error generating report:', error);
    return NextResponse.json(
      { error: 'Failed to generate report' },
      { status: 500 }
    );
  }
}
