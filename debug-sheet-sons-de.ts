
import { google } from 'googleapis';
import * as fs from 'fs';
import * as path from 'path';

const CREDENTIALS_PATH = path.join(process.cwd(), 'google-credentials.json');
const SHEET_ID = '1Ej1_438lUAngtyHmcUAiPj-Twgk_ehrnhj3jj_p0Al0';
const OUTPUT_FILE = 'debug-output-sons-de.txt';

async function main() {
    try {
        const auth = new google.auth.GoogleAuth({
            keyFile: CREDENTIALS_PATH,
            scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
        });

        const sheets = google.sheets({ version: 'v4', auth });
        let log = '';

        const meta = await sheets.spreadsheets.get({
            spreadsheetId: SHEET_ID,
        });

        log += '--- SHEETS ---\n';
        meta.data.sheets?.forEach(s => {
            log += `"${s.properties?.title}" (ID: ${s.properties?.sheetId})\n`;
        });

        // Inspect "Live Engagement Tracker" and "DE Live Engagement Tracker" if it exists, or anything with "DE"
        const sheetsToInspect = ["Live Engagement Tracker", "UK Live Engagement Tracker", "DE Live Engagement Tracker", "Dashboard Stats", "DE Tracker", "Sydney: Live Tracker"];

        // Add sheets found in the list that contain "DE" or "German"
        meta.data.sheets?.forEach(s => {
            if (s.properties?.title?.includes('DE') || s.properties?.title?.includes('German')) {
                sheetsToInspect.push(s.properties.title);
            }
        });

        // Remove duplicates
        const uniqueSheets = [...new Set(sheetsToInspect)];

        for (const sheetName of uniqueSheets) {
            try {
                const response = await sheets.spreadsheets.values.get({
                    spreadsheetId: SHEET_ID,
                    range: `'${sheetName}'!A1:Z10`, // Get first 10 rows
                });
                log += `\n--- DATA for "${sheetName}" ---\n`;

                // Log headers
                log += 'HEADERS (Row 1): ' + JSON.stringify(response.data.values?.[0] || [], null, 2) + '\n';

                // Log potential metric cells
                if (response.data.values) {
                    if (response.data.values.length > 2) log += 'ROW 3: ' + JSON.stringify(response.data.values[2] || [], null, 2) + '\n';
                    if (response.data.values.length > 4) log += 'ROW 5: ' + JSON.stringify(response.data.values[4] || [], null, 2) + '\n';
                    if (response.data.values.length > 6) log += 'ROW 7: ' + JSON.stringify(response.data.values[6] || [], null, 2) + '\n';
                }

            } catch (e) {
                log += `\n(Could not fetch "${sheetName}")\n`;
            }
        }

        fs.writeFileSync(OUTPUT_FILE, log);

    } catch (error) {
        fs.writeFileSync(OUTPUT_FILE, 'Error: ' + (error as any).message);
    }
}

main();
