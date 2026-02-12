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
  const sheetName = process.env.SHEET_NAME || 'Live Content & Engagement Tracker';

  if (!sheetId) {
    throw new Error('GOOGLE_SHEET_ID environment variable is required');
  }

  // Fetch first few rows to see structure
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range: `'${sheetName}'!A1:Z3`,
  });

  const rows = response.data.values || [];

  console.log('\n📋 Sheet Structure:\n');

  // Show header row with column letters
  if (rows[0]) {
    console.log('Header Row (Row 1):');
    rows[0].forEach((header, idx) => {
      const colLetter = String.fromCharCode(65 + idx); // A=65
      console.log(`  ${colLetter}: ${header}`);
    });
  }

  // Show first data row
  if (rows[1]) {
    console.log('\nFirst Data Row (Row 2):');
    rows[1].forEach((value, idx) => {
      const colLetter = String.fromCharCode(65 + idx);
      console.log(`  ${colLetter}: ${value}`);
    });
  }

  // Show second data row
  if (rows[2]) {
    console.log('\nSecond Data Row (Row 3):');
    rows[2].forEach((value, idx) => {
      const colLetter = String.fromCharCode(65 + idx);
      console.log(`  ${colLetter}: ${value}`);
    });
  }

  console.log('\n');
}

inspectSheet().catch(console.error);
