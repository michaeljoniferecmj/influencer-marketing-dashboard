import { google } from "googleapis";
import * as fs from "fs";
import * as path from "path";

async function getSheetNames() {
  const CREDENTIALS_PATH = path.join(process.cwd(), "google-credentials.json");

  if (!fs.existsSync(CREDENTIALS_PATH)) {
    throw new Error("google-credentials.json not found");
  }

  const credentials = JSON.parse(fs.readFileSync(CREDENTIALS_PATH, "utf-8"));

  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });

  const sheets = google.sheets({ version: "v4", auth });
  const sheetId = process.env.GOOGLE_SHEET_ID;

  if (!sheetId) {
    throw new Error("GOOGLE_SHEET_ID environment variable is required");
  }

  const response = await sheets.spreadsheets.get({
    spreadsheetId: sheetId,
  });

  console.log("\n📋 Available sheets in this Google Sheet:\n");
  response.data.sheets?.forEach((sheet, index) => {
    console.log(`${index + 1}. ${sheet.properties?.title}`);
  });
  console.log("");
}

getSheetNames().catch(console.error);
