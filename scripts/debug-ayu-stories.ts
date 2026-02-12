// Debug script to check Ayu stories count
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

async function debugAyuStories() {
    const sheetId = '1v6DeuuRfl_DNB6z1ll4l4avs_OChDBr06FsdJZ5X5dg';
    const sheetName = 'Influencer Analysis';

    console.log('Fetching data from Ayu sheet...\n');

    const response = await sheets.spreadsheets.values.get({
        spreadsheetId: sheetId,
        range: `'${sheetName}'!A:Z`,
    });

    const rows = response.data.values || [];
    console.log(`Total rows: ${rows.length}`);

    // Column indices from config
    const accountCol = 0;  // Column A
    const storiesCol = 2;  // Column C

    let totalStories = 0;
    let rowsWithStories = 0;
    let rowsWithAccount = 0;

    // Skip header
    for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        if (!row) continue;

        const account = row[accountCol] || '';
        const stories = parseFloat((row[storiesCol] || '0').toString().replace(/[,%]/g, '')) || 0;

        if (account && account.includes('instagram.com')) {
            rowsWithAccount++;
        }

        if (stories > 0) {
            rowsWithStories++;
            totalStories += stories;
            console.log(`Row ${i + 1}: Stories=${stories}, Account=${account ? account.substring(0, 50) : '(empty)'}`);
        }
    }

    console.log('\n=== SUMMARY ===');
    console.log(`Rows with Instagram account: ${rowsWithAccount}`);
    console.log(`Rows with stories > 0: ${rowsWithStories}`);
    console.log(`Total stories sum: ${totalStories}`);
}

debugAyuStories().catch(console.error);
