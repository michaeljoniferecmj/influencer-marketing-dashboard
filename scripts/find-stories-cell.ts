// Debug script to find the 257 stories cell in Ayu sheet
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

async function findStoriesCell() {
    const sheetId = '1v6DeuuRfl_DNB6z1ll4l4avs_OChDBr06FsdJZ5X5dg';

    // Check the Influencer Analysis sheet - look for a "Total Stories" cell
    console.log('=== Checking Influencer Analysis Sheet ===');
    const response1 = await sheets.spreadsheets.values.get({
        spreadsheetId: sheetId,
        range: "'Influencer Analysis'!A:Z",
    });

    const rows1 = response1.data.values || [];
    for (let i = 0; i < Math.min(rows1.length, 50); i++) {
        const row = rows1[i];
        if (!row) continue;
        for (let j = 0; j < row.length; j++) {
            const cell = row[j]?.toString() || '';
            if (cell === '257' || cell.includes('257') || cell.toLowerCase().includes('total') && cell.toLowerCase().includes('stor')) {
                console.log(`Row ${i + 1}, Col ${String.fromCharCode(65 + j)}: "${cell}"`);
            }
        }
    }

    // Check Dashboard Stats sheet
    console.log('\n=== Checking Dashboard Stats Sheet ===');
    const response2 = await sheets.spreadsheets.values.get({
        spreadsheetId: sheetId,
        range: "'Dashboard Stats'!A:Z",
    });

    const rows2 = response2.data.values || [];
    for (let i = 0; i < rows2.length; i++) {
        const row = rows2[i];
        if (!row) continue;
        for (let j = 0; j < row.length; j++) {
            const cell = row[j]?.toString() || '';
            // Look for 257 or any stories-related cells
            if (cell === '257' || parseFloat(cell.replace(/[,%]/g, '')) === 257) {
                console.log(`Row ${i + 1}, Col ${String.fromCharCode(65 + j)}: "${cell}"`);
            }
        }
    }

    // Also check specific rows that might have totals in Influencer Analysis
    console.log('\n=== Checking bottom rows of Influencer Analysis ===');
    for (let i = Math.max(0, rows1.length - 20); i < rows1.length; i++) {
        const row = rows1[i];
        if (!row) continue;
        const preview = row.slice(0, 10).map(c => c?.toString().substring(0, 15) || '').join(' | ');
        console.log(`Row ${i + 1}: ${preview}`);
    }
}

findStoriesCell().catch(console.error);
