import { google } from 'googleapis';
import * as fs from 'fs';
import * as path from 'path';

async function inspectSheet() {
  const CREDENTIALS_PATH = path.join(process.cwd(), 'google-credentials.json');

  if (!fs.existsSync(CREDENTIALS_PATH)) {
    throw new Error('google-credentials.json not found');
  }

  const credentials = JSON.parse(fs.readFileSync(CREDENTIALS_PATH, 'utf-8'));

  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
  });

  const sheets = google.sheets({ version: 'v4', auth });
  const sheetId = process.env.GOOGLE_SHEET_ID;
  const sheetName = 'Dashboard Stats';

  if (!sheetId) {
    throw new Error('GOOGLE_SHEET_ID environment variable is required');
  }

  // Fetch more rows to see full structure
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range: `'${sheetName}'!A1:Z10`,
  });

  const rows = response.data.values || [];

  console.log('\n📋 Dashboard Stats Structure:\n');

  rows.forEach((row, rowIdx) => {
    console.log(`\nRow ${rowIdx + 1}:`);
    row.forEach((value, colIdx) => {
      const colLetter = String.fromCharCode(65 + colIdx);
      if (value) {
        console.log(`  ${colLetter}${rowIdx + 1}: ${value}`);
      }
    });
  });

  console.log('\n');
}

inspectSheet().catch(console.error);
