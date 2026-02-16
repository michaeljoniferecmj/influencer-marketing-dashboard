import { google } from "googleapis";
import * as fs from "fs";
import * as path from "path";

async function findEMVRow() {
  const CREDENTIALS_PATH = path.join(process.cwd(), "google-credentials.json");
  const credentials = JSON.parse(fs.readFileSync(CREDENTIALS_PATH, "utf-8"));

  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });

  const sheets = google.sheets({ version: "v4", auth });
  const sheetId = "1rZP_bKSZ2nlCLKVy_4jJjTsOBhH3EenSw8BhKqtTxWg";

  // Get all rows in columns O, P, Q
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range: "'Live Content & Engagement Tracker'!O1:Q200",
  });

  const rows = response.data.values || [];

  console.log("\n🔍 Looking for EMV totals...\n");

  rows.forEach((row, idx) => {
    const rowNum = idx + 1;
    const o = row[0] || "";
    const p = row[1] || "";
    const q = row[2] || "";

    // Look for rows with currency symbols or totals
    if (
      o.includes("€") ||
      p.includes("€") ||
      q.includes("€") ||
      o.toLowerCase().includes("total") ||
      (o && p && q && !o.includes("Est."))
    ) {
      console.log(`Row ${rowNum}: O="${o}", P="${p}", Q="${q}"`);
    }
  });
}

findEMVRow().catch(console.error);
