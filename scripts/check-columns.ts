import { google } from 'googleapis';
import * as fs from 'fs';

async function main() {
  const credentials = JSON.parse(fs.readFileSync('google-credentials.json', 'utf-8'));
  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  const sheets = google.sheets({ version: 'v4', auth });
  const SHEET_ID = '1ER9b0wclNacTVQ7AObvKRKwQ6nXI3vTdHwP0wmW7LPA';

  console.log('=== CHECKING SUMMED COLUMNS ===\n');

  // Get row 2 (headers)
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: "'Live Contact & Engagement Tracker'!A2:R2",
  });
  const headers = response.data.values?.[0] || [];

  console.log('Column headers (Row 2):');
  console.log('J (index 9):', headers[9]);
  console.log('K (index 10):', headers[10]);
  console.log('N (index 13):', headers[13]);
  console.log('O (index 14):', headers[14]);
  console.log('P (index 15):', headers[15]);

  // Get the values from row 108
  const totals = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: "'Live Contact & Engagement Tracker'!J108:P108",
  });
  console.log('\nValues in row 108 (J-P):', totals.data.values?.[0]?.join(' | '));

  // Check what's in those TOTAL rows
  console.log('\n=== ROW 107 Headers ===');
  const row107 = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: "'Live Contact & Engagement Tracker'!A107:R107",
  });
  const h107 = row107.data.values?.[0] || [];
  h107.forEach((v, i) => {
    if (v) console.log(`  Col ${String.fromCharCode(65 + i)} (${i}): ${v}`);
  });

  console.log('\n=== ROW 108 Values ===');
  const row108 = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: "'Live Contact & Engagement Tracker'!A108:R108",
  });
  const v108 = row108.data.values?.[0] || [];
  v108.forEach((v, i) => {
    if (v) console.log(`  Col ${String.fromCharCode(65 + i)} (${i}): ${v}`);
  });

  // Check what values the dashboard SHOULD be showing based on config
  console.log('\n=== EXPECTED DASHBOARD VALUES ===');
  console.log('Based on config:');
  console.log('- impressions: sum of column O');
  console.log('- totalViews: sum of column J');
  console.log('- storyViews: sum of column N');
  console.log('- postViews: cell I108');
  console.log('- totalEngagement: cell I108');
  console.log('- engagementRate: cell I110');
  console.log('- earnedMediaValue: cell P112');
}

main().catch(console.error);
