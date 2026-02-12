// Find totalStories in specific rows of Live Content & Engagement Tracker
import { google } from 'googleapis';
import * as fs from 'fs';
import * as path from 'path';

const CREDENTIALS_PATH = path.join(process.cwd(), 'google-credentials.json');
const credentials = JSON.parse(fs.readFileSync(CREDENTIALS_PATH, 'utf-8'));

const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
});

const sheets = google.sheets({ version: 'v4', auth });

async function findTotalStories() {
    const sheetId = '1v6DeuuRfl_DNB6z1ll4l4avs_OChDBr06FsdJZ5X5dg';

    // Check rows 85-115 which often have totals
    console.log('=== Rows 85-115 ===');
    const response = await sheets.spreadsheets.values.get({
        spreadsheetId: sheetId,
        range: "'Live Content & Engagement Tracker'!A85:Z115",
    });

    const rows = response.data.values || [];
    for (let i = 0; i < rows.length; i++) {
        const rowNum = 85 + i;
        const row = rows[i] || [];
        // Show all columns with values
        const cells = row.map((c, j) => c ? `${String.fromCharCode(65 + j)}:${c.toString().substring(0, 20)}` : null).filter(Boolean);
        if (cells.length > 0) {
            console.log(`Row ${rowNum}: ${cells.join(' | ')}`);
        }
    }

    // Also check rows 290-315
    console.log('\n=== Rows 290-315 ===');
    const response2 = await sheets.spreadsheets.values.get({
        spreadsheetId: sheetId,
        range: "'Live Content & Engagement Tracker'!A290:Z315",
    });

    const rows2 = response2.data.values || [];
    for (let i = 0; i < rows2.length; i++) {
        const rowNum = 290 + i;
        const row = rows2[i] || [];
        const cells = row.map((c, j) => c ? `${String.fromCharCode(65 + j)}:${c.toString().substring(0, 20)}` : null).filter(Boolean);
        if (cells.length > 0) {
            console.log(`Row ${rowNum}: ${cells.join(' | ')}`);
        }
    }
}

findTotalStories().catch(console.error);
