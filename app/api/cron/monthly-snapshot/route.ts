import { NextRequest, NextResponse } from "next/server";
import { getAllClients } from "@/config/clients";
import { GoogleSheetsService } from "@/services/google-sheets";
import * as fs from "fs";
import * as path from "path";

/**
 * Cron endpoint to automatically save monthly snapshots for all clients
 *
 * This should be triggered on the last day of each month at 23:59
 * Can be set up with:
 * - Vercel Cron Jobs (vercel.json)
 * - External cron service (cron-job.org, EasyCron, etc.)
 * - GitHub Actions scheduled workflow
 *
 * For security, you can add an authorization header check:
 * const authHeader = request.headers.get('authorization');
 * if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
 *   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
 * }
 */
export async function GET(request: NextRequest) {
  try {
    const results = [];
    const clients = getAllClients();
    const sheetsService = new GoogleSheetsService();

    // Get current date for snapshot
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const snapshotDate = `${year}-${month}`;

    for (const client of clients) {
      try {
        // Fetch current data
        const metrics = await sheetsService.getMetrics(client);
        const influencers = await sheetsService.getInfluencers(client);

        const snapshot = {
          clientSlug: client.slug,
          snapshotDate,
          createdAt: now.toISOString(),
          metrics,
          influencers,
        };

        // Save snapshot to file
        const snapshotsDir = path.join(process.cwd(), "snapshots", client.slug);
        if (!fs.existsSync(snapshotsDir)) {
          fs.mkdirSync(snapshotsDir, { recursive: true });
        }

        const snapshotPath = path.join(snapshotsDir, `${snapshotDate}.json`);

        // Only save if snapshot doesn't already exist for this month
        if (!fs.existsSync(snapshotPath)) {
          fs.writeFileSync(snapshotPath, JSON.stringify(snapshot, null, 2));
          results.push({
            client: client.slug,
            success: true,
            snapshotDate,
            message: "Snapshot created",
          });
        } else {
          results.push({
            client: client.slug,
            success: true,
            snapshotDate,
            message: "Snapshot already exists",
          });
        }
      } catch (error: any) {
        results.push({
          client: client.slug,
          success: false,
          error: error.message,
        });
      }
    }

    return NextResponse.json({
      success: true,
      snapshotDate,
      timestamp: now.toISOString(),
      results,
    });
  } catch (error: any) {
    console.error("Error in monthly snapshot cron:", error);
    return NextResponse.json(
      { error: "Failed to create monthly snapshots", details: error.message },
      { status: 500 }
    );
  }
}
