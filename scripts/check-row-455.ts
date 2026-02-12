// Debug script to check row 455 and nearby rows for the 257 value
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

async function checkRow455() {
    const sheetId = '1v6DeuuRfl_DNB6z1ll4l4avs_OChDBr06FsdJZ5X5dg';

    // Get rows 450-460 with all columns
    console.log('=== Checking rows 450-460 ===');
    const response = await sheets.spreadsheets.values.get({
        spreadsheetId: sheetId,
        range: "'Influencer Analysis'!A450:Z460",
    });

    const rows = response.data.values || [];
    for (let i = 0; i < rows.length; i++) {
        const rowNum = 450 + i;
        const row = rows[i] || [];
        console.log(`\nRow ${rowNum}:`);
        for (let j = 0; j < row.length; j++) {
            const cell = row[j]?.toString() || '';
            if (cell) {
                console.log(`  Col ${String.fromCharCode(65 + j)}: "${cell}"`);
            }
        }
    }

    // Also check the header row to understand column meanings
    console.log('\n=== Header Row ===');
    const headerResponse = await sheets.spreadsheets.values.get({
        spreadsheetId: sheetId,
        range: "'Influencer Analysis'!A1:Z1",
    });
    const header = headerResponse.data.values?.[0] || [];
    header.forEach((cell, j) => {
        if (cell) console.log(`Col ${String.fromCharCode(65 + j)}: "${cell}"`);
    });
}

checkRow455().catch(console.error);
