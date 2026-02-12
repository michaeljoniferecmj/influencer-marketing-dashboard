import { google } from 'googleapis';
import * as fs from 'fs';
import * as path from 'path';

const CREDENTIALS_PATH = path.join(process.cwd(), 'google-credentials.json');

async function inspectKingsleyHarperSheet() {
    const credentials = JSON.parse(fs.readFileSync(CREDENTIALS_PATH, 'utf-8'));

    const auth = new google.auth.GoogleAuth({
        credentials,
        scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });

    const sheets = google.sheets({ version: 'v4', auth });
    const SHEET_ID = '1Q2CvCf9_j3oRMqV36szv0VcRsft2v7A-vS1X1ommxYE'; // Kingsley & Harper
    const SHEET_NAME = 'Live Content & Engagement Tracker';

    console.log('📊 Inspecting Kingsley & Harper Spreadsheet\n');
    console.log('='.repeat(80));

    // Get header row
    const headerResponse = await sheets.spreadsheets.values.get({
        spreadsheetId: SHEET_ID,
        range: `'${SHEET_NAME}'!A1:Z1`,
    });

    const headers = headerResponse.data.values?.[0] || [];
    console.log('\n📋 Column Headers:\n');
    headers.forEach((header, idx) => {
        const colLetter = String.fromCharCode(65 + idx);
        console.log(`  ${colLetter} (${idx}): ${header}`);
    });

    // Get a sample influencer row (look for iulia.giulia)
    const dataResponse = await sheets.spreadsheets.values.get({
        spreadsheetId: SHEET_ID,
        range: `'${SHEET_NAME}'!A2:Z20`,
    });

    const rows = dataResponse.data.values || [];
    console.log('\n\n📋 Sample Data (first 5 rows with Instagram URLs):\n');
    console.log('='.repeat(80));

    let count = 0;
    for (const row of rows) {
        if (row[0]?.includes('instagram.com') && count < 5) {
            const username = row[0].match(/instagram\.com\/([a-zA-Z0-9_.]+)/)?.[1] || 'unknown';
            console.log(`\n@${username}:`);
            console.log(`  B (Followers): ${row[1] || 'N/A'}`);
            console.log(`  C (Stories): ${row[2] || 'N/A'}`);
            console.log(`  D (Story Views): ${row[3] || 'N/A'}`);
            console.log(`  E (Post Link): ${row[4] ? 'Has link' : 'N/A'}`);
            console.log(`  H (Engagements): ${row[7] || 'N/A'}`);
            console.log(`  I (Col I): ${row[8] || 'N/A'}`);
            console.log(`  J (Col J): ${row[9] || 'N/A'}`);
            console.log(`  K (Col K): ${row[10] || 'N/A'}`);
            console.log(`  N (Total Story Views): ${row[13] || 'N/A'}`);
            count++;
        }
    }

    console.log('\n\n✅ Done!');
}

inspectKingsleyHarperSheet().catch(console.error);
