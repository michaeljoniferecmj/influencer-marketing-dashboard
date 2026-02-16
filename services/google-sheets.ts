import { google } from "googleapis";
import * as fs from "fs";
import * as path from "path";
import { ClientConfig, DashboardMetrics, Influencer } from "../types/client";

const CREDENTIALS_PATH = path.join(process.cwd(), "google-credentials.json");

export class GoogleSheetsService {
  private sheets: any;

  constructor() {
    let credentials;

    // Try to load from environment variable first (for Vercel deployment)
    if (process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON) {
      credentials = JSON.parse(process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON);
    } else if (fs.existsSync(CREDENTIALS_PATH)) {
      // Fall back to file (for local development)
      credentials = JSON.parse(fs.readFileSync(CREDENTIALS_PATH, "utf-8"));
    } else {
      throw new Error(
        "Google credentials not found. Set GOOGLE_APPLICATION_CREDENTIALS_JSON environment variable or add google-credentials.json file."
      );
    }

    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
    });

    this.sheets = google.sheets({ version: "v4", auth });
  }

  /**
   * Fetch all data from the sheet
   */
  async fetchSheetData(sheetId: string, range: string = "A:Z"): Promise<any[][]> {
    const response = await this.sheets.spreadsheets.values.get({
      spreadsheetId: sheetId,
      range,
    });

    return response.data.values || [];
  }

  /**
   * Fetch sheet data with formatting information (including cell colors)
   */
  async fetchSheetDataWithFormatting(sheetId: string, sheetName?: string): Promise<any> {
    // Get the first sheet if no sheet name is specified
    const sheetsResponse = await this.sheets.spreadsheets.get({
      spreadsheetId: sheetId,
      fields: "sheets.properties.title",
    });

    const firstSheetName = sheetsResponse.data.sheets[0].properties.title;
    const targetSheet = sheetName || firstSheetName;
    const range = `'${targetSheet}'!A:Z`;

    const response = await this.sheets.spreadsheets.get({
      spreadsheetId: sheetId,
      ranges: [range],
      fields: "sheets.data.rowData.values(userEnteredValue,effectiveFormat.backgroundColor)",
    });

    return response.data.sheets[0].data[0].rowData || [];
  }

  /**
   * Check if a cell has a red background color
   */
  private isRedBackground(backgroundColor: any): boolean {
    if (!backgroundColor) return false;

    const { red = 0, green = 0, blue = 0 } = backgroundColor;

    // Check if it's red-ish (red component is significantly higher than green and blue)
    // Red highlights typically have red > 0.7 and green/blue < 0.5
    return red > 0.7 && green < 0.5 && blue < 0.5;
  }

  /**
   * Helper to fetch a single cell value
   */
  private async fetchCellValue(sheetId: string, cellRef: string | undefined): Promise<number> {
    if (!cellRef) return 0;
    try {
      const data = await this.fetchSheetData(sheetId, cellRef);
      return this.parseNumber(data[0]?.[0] || 0);
    } catch (error) {
      console.error(`Error fetching cell ${cellRef}:`, error);
      return 0;
    }
  }

  /**
   * Batch fetch multiple cell values in a single API call
   */
  private async batchFetchCellValues(
    sheetId: string,
    cellRefs: (string | undefined)[]
  ): Promise<number[]> {
    // Filter out undefined cell refs and keep track of their original indices
    const validRefs: string[] = [];
    const indexMap: number[] = [];

    cellRefs.forEach((ref, idx) => {
      if (ref) {
        validRefs.push(ref);
        indexMap.push(idx);
      }
    });

    if (validRefs.length === 0) {
      return cellRefs.map(() => 0);
    }

    try {
      const response = await this.sheets.spreadsheets.values.batchGet({
        spreadsheetId: sheetId,
        ranges: validRefs,
      });

      // Initialize results array with 0s
      const results: number[] = new Array(cellRefs.length).fill(0);

      // Map batch results back to original positions
      response.data.valueRanges.forEach((range: any, idx: number) => {
        const originalIdx = indexMap[idx];
        const value = range.values?.[0]?.[0];
        results[originalIdx] = this.parseNumber(value || 0);
      });

      return results;
    } catch (error) {
      console.error("Error in batch fetch:", error);
      return cellRefs.map(() => 0);
    }
  }

  /**
   * Get dashboard metrics using configurable cell references
   */
  async getMetrics(config: ClientConfig): Promise<DashboardMetrics> {
    const cells = config.metricCells || {};
    const hardcoded = config.hardcodedMetrics || {};

    // Use batch fetch to get all metrics in ONE API call instead of 18+ individual calls
    const [
      dataReviewed,
      postViews,
      storyViews,
      impressions,
      totalViews,
      totalEngagement,
      engagementRate,
      earnedMediaValue,
      totalContacts,
      totalAgreedFromCell,
      costPerViewFromCell,
      costPerEngagementFromCell,
      competitorAudienceSize,
      marketAudienceSize,
      percentageCompetitorAudienceCoverage,
      percentageCompetitorAudienceCoverage2,
      percentageMarketAudienceCoverage,
      percentageMarketAudienceCoverage2,
      totalPosts,
      totalStories,
      emvViews,
      emvEngagement,
    ] = await this.batchFetchCellValues(config.googleSheetId, [
      cells.dataReviewed,
      cells.postViews,
      cells.storyViews,
      cells.impressions,
      cells.totalViews,
      cells.totalEngagement,
      cells.engagementRate,
      cells.earnedMediaValue,
      cells.totalContacts,
      cells.totalAgreed,
      cells.costPerView,
      cells.costPerEngagement,
      cells.competitorAudienceSize,
      cells.marketAudienceSize,
      cells.percentageCompetitorAudienceCoverage,
      cells.percentageCompetitorAudienceCoverage2,
      cells.percentageMarketAudienceCoverage,
      cells.percentageMarketAudienceCoverage2,
      cells.totalPosts,
      cells.totalStories,
      cells.emvViews,
      cells.emvEngagement,
    ]);

    // Use hardcoded values if provided, otherwise use cell values
    const metrics: DashboardMetrics = {
      impressions: Math.round(impressions),
      totalViews: Math.round(totalViews),
      storyViews: Math.round(storyViews),
      postViews: Math.round(postViews),
      totalEngagement: totalEngagement,
      engagementRate: engagementRate,
      dataReviewed: dataReviewed,
      earnedMediaValue: earnedMediaValue,
      totalContacts: totalContacts,
      totalAgreed: hardcoded.totalAgreed ?? totalAgreedFromCell,
      costPerView: hardcoded.costPerView ?? costPerViewFromCell,
      costPerEngagement: hardcoded.costPerEngagement ?? costPerEngagementFromCell,
      competitorAudienceSize: competitorAudienceSize,
      marketAudienceSize: marketAudienceSize,
      percentageCompetitorAudienceCoverage: percentageCompetitorAudienceCoverage,
      percentageCompetitorAudienceCoverage2: percentageCompetitorAudienceCoverage2,
      percentageMarketAudienceCoverage: percentageMarketAudienceCoverage,
      percentageMarketAudienceCoverage2: percentageMarketAudienceCoverage2,
      totalPosts: totalPosts || undefined,
      totalStories: totalStories || undefined,
      emvViews: emvViews || undefined,
      emvEngagement: emvEngagement || undefined,
    };

    return metrics;
  }

  /**
   * Get list of influencers from sheet
   */
  /**
   * Get list of influencers from sheet
   */
  async getInfluencers(config: ClientConfig): Promise<Influencer[]> {
    // Normalize sheet names to an array
    const sheetNames = Array.isArray(config.influencerSheet)
      ? config.influencerSheet
      : [config.influencerSheet];

    // If no sheet is specified (undefined), use [undefined] to fetch the default sheet
    const targetSheets = sheetNames.length > 0 ? sheetNames : [undefined];

    const allInfluencers: Influencer[] = [];

    // Process each sheet sequentially (could be parallelized)
    for (const sheetName of targetSheets) {
      const range = sheetName ? `'${sheetName}'!A:Z` : "A:Z";

      try {
        // Fetch both values and formatting data
        const [rows, formattedRows] = await Promise.all([
          this.fetchSheetData(config.googleSheetId, range),
          this.fetchSheetDataWithFormatting(config.googleSheetId, sheetName),
        ]);

        const sheetInfluencers = this.processInfluencerRows(rows, formattedRows, config);
        allInfluencers.push(...sheetInfluencers);
      } catch (error) {
        console.error(`Error fetching influencers from sheet "${sheetName}":`, error);
        // Continue to next sheet even if one fails
      }
    }

    return allInfluencers;
  }

  /**
   * Helper to process raw rows into Influencer objects
   */
  private processInfluencerRows(
    rows: any[][],
    formattedRows: any,
    config: ClientConfig
  ): Influencer[] {
    const influencers: Influencer[] = [];
    let lastUsername: string | null = null;
    let lastFollowers: number = 0;
    let lastCountries: string = "";
    let lastCountry: string = "";

    // Skip header row
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      if (!row) continue;

      // Use configurable column indices or defaults
      const cols = config.influencerColumns || {};
      const accountColIndex = cols.account ?? 0; // Default: Column A

      // Check if account column has a red background
      const cellFormatting = formattedRows[i]?.values?.[accountColIndex];
      const backgroundColor = cellFormatting?.effectiveFormat?.backgroundColor;

      if (this.isRedBackground(backgroundColor)) {
        continue;
      }

      // Account column should have Instagram or TikTok URL
      const accountCol = row[accountColIndex];

      // Skip rows that look like totals/summary rows
      // Check account column first
      if (accountCol && typeof accountCol === "string") {
        const lowerAccountCol = accountCol.toLowerCase();
        if (
          lowerAccountCol.includes("total") ||
          lowerAccountCol.includes("sum") ||
          lowerAccountCol.includes("average") ||
          lowerAccountCol.includes("audience")
        ) {
          continue;
        }
      }

      // Also check first few columns for totals/summary keywords (handles cases where account column is empty)
      const isTotalsRow = row.slice(0, 10).some((cell: any) => {
        if (cell && typeof cell === "string") {
          const lowerCell = cell.toLowerCase();
          return (
            lowerCell.includes("total") ||
            lowerCell.includes("grand total") ||
            lowerCell.includes("sum") ||
            lowerCell.includes("campaign total") ||
            lowerCell === "totals"
          );
        }
        return false;
      });

      if (isTotalsRow) {
        // Reset last username so we don't carry forward to any remaining rows
        lastUsername = null;
        continue;
      }

      const isInstagram = accountCol?.includes("instagram.com");
      const isTikTok = accountCol?.includes("tiktok.com");

      let username: string | null = null;

      if (accountCol && (isInstagram || isTikTok)) {
        // Extract username from URL based on platform
        if (isInstagram) {
          const usernameMatch = accountCol.match(/instagram\.com\/([a-zA-Z0-9_.]+)/);
          if (usernameMatch) {
            username = usernameMatch[1].replace(/\/$/, "");
          }
        } else if (isTikTok) {
          const usernameMatch = accountCol.match(/tiktok\.com\/@([a-zA-Z0-9_.]+)/);
          if (usernameMatch) {
            username = usernameMatch[1].replace(/\/$/, "");
          }
        }
      }

      // Read data from configurable column indices
      const followers = accountCol ? this.parseNumber(row[cols.followers ?? 1]) : lastFollowers;
      const stories = this.parseNumber(row[cols.stories ?? 2]);
      const storyViews = this.parseNumber(row[cols.storyViews ?? 3]);
      const postLive = row[cols.postLive ?? 4];
      const postLikes = this.parseNumber(row[cols.postLikes ?? 5]);
      const postComments = this.parseNumber(row[cols.postComments ?? 6]);
      const totalEngagements = this.parseNumber(row[cols.totalEngagements ?? 7]);
      const postViews = this.parseNumber(row[cols.postViews ?? 9]);
      const totalStoryViews = this.parseNumber(row[cols.totalStoryViews ?? 13]);

      // Extract countries and country for geo-filtering (if columns are configured)
      let countries =
        cols.countries !== undefined ? (row[cols.countries] || "").toString().trim() : "";
      let country = cols.country !== undefined ? (row[cols.country] || "").toString().trim() : "";

      // Determine if this row has actionable data
      const hasLivePost =
        postLive && (postLive.includes("instagram.com") || postLive.includes("tiktok.com"));
      const hasStories = stories > 0;

      // If no username on this row, carry forward the last one if there is actionable data
      if (!username && (hasLivePost || hasStories)) {
        username = lastUsername;
        // Also carry forward geo-filtering data if not present on this row
        if (!countries) countries = lastCountries;
        if (!country) country = lastCountry;
      }

      if (!username) continue;

      // Update last valid info
      lastUsername = username;
      if (accountCol) {
        lastFollowers = followers;
      }
      // Update geo-data if present on this row (for future carry-forward)
      if (countries) lastCountries = countries;
      if (country) lastCountry = country;

      // Only show influencers with live posts OR stories
      if (!hasLivePost && !hasStories) {
        continue;
      }

      influencers.push({
        username,
        followers,
        stories,
        storyViews,
        postLive: postLive || "",
        postLikes,
        postComments,
        totalEngagements,
        postViews,
        totalStoryViews,
        countries,
        country,
      });
    }

    return influencers;
  }

  /**
   * Convert column letter to index (A=0, B=1, etc.)
   */
  private columnToIndex(column: string): number {
    let index = 0;
    for (let i = 0; i < column.length; i++) {
      index = index * 26 + (column.charCodeAt(i) - "A".charCodeAt(0) + 1);
    }
    return index - 1;
  }

  /**
   * Sum a column by letter
   */
  private sumColumn(rows: any[][], columnLetter: string): number {
    const index = this.columnToIndex(columnLetter);
    return rows.reduce((sum, row) => {
      const value = this.parseNumber(row[index]);
      return sum + value;
    }, 0);
  }

  /**
   * Average a column by letter
   */
  private averageColumn(rows: any[][], columnLetter: string): number {
    const index = this.columnToIndex(columnLetter);
    let sum = 0;
    let count = 0;

    rows.forEach((row) => {
      const value = this.parseNumber(row[index]);
      if (value > 0) {
        sum += value;
        count++;
      }
    });

    return count > 0 ? sum / count : 0;
  }

  /**
   * Parse number from cell (handles strings, percentages, etc.)
   */
  private parseNumber(value: any): number {
    if (typeof value === "number") return value;
    if (typeof value === "string") {
      // Remove commas, percentage signs, currency symbols
      const cleaned = value.replace(/[,%$£€]/g, "");
      const parsed = parseFloat(cleaned);
      return isNaN(parsed) ? 0 : parsed;
    }
    return 0;
  }
}
