// Find totalStories in Live Content & Engagement Tracker sheet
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

async function findInLiveTracker() {
    const sheetId = '1v6DeuuRfl_DNB6z1ll4l4avs_OChDBr06FsdJZ5X5dg';

    console.log('=== Checking Live Content & Engagement Tracker ===');
    const response = await sheets.spreadsheets.values.get({
        spreadsheetId: sheetId,
        range: "'Live Content & Engagement Tracker'!A:Z",
    });

    const rows = response.data.values || [];
    console.log(`Total rows: ${rows.length}`);

    // Look for 257 or "Total Stories" in any cell
    for (let i = 0; i < rows.length; i++) {
        const row = rows[i] || [];
        for (let j = 0; j < row.length; j++) {
            const cell = row[j]?.toString() || '';
            if (cell === '257' || parseFloat(cell.replace(/[,%]/g, '')) === 257) {
                console.log(`Found 257 at Row ${i + 1}, Col ${String.fromCharCode(65 + j)}: "${cell}"`);
            }
            if (cell.toLowerCase().includes('total') && cell.toLowerCase().includes('stor')) {
                console.log(`Found label at Row ${i + 1}, Col ${String.fromCharCode(65 + j)}: "${cell}"`);
            }
        }
    }

    // Show last 20 rows to find totals
    console.log('\n=== Last 30 rows ===');
    for (let i = Math.max(0, rows.length - 30); i < rows.length; i++) {
        const row = rows[i] || [];
        const preview = row.slice(0, 8).map((c, j) => `${String.fromCharCode(65 + j)}:${c?.toString().substring(0, 12) || ''}`).join(' | ');
        console.log(`Row ${i + 1}: ${preview}`);
    }
}

findInLiveTracker().catch(console.error);
