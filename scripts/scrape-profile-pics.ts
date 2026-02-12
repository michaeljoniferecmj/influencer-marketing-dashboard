import 'dotenv/config';
import { GoogleSheetsService } from '../services/google-sheets';
import { ScrapFlyService } from '../services/scrapfly';
import { getClient } from '../config/clients';
import * as path from 'path';
import * as fs from 'fs';

const clientSlug = process.argv[2] || 'keystone-cosmetics';
const targetUsername = process.argv[3]; // Optional: specific username to scrape

async function main() {
  console.log(`🚀 Scraping profile pictures for ${clientSlug}\n`);

  const client = getClient(clientSlug);
  if (!client) {
    console.error(`❌ Client not found: ${clientSlug}`);
    process.exit(1);
  }

  const sheetsService = new GoogleSheetsService();
  const scrapflyService = new ScrapFlyService();

  // Ensure output directory exists
  const outputDir = path.join(process.cwd(), 'public', 'profile-pics');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Get all influencers from the sheet
  console.log(`📋 Fetching influencers from Google Sheet...\n`);
  let influencers = await sheetsService.getInfluencers(client);

  if (targetUsername) {
    console.log(`🎯 Targeting specific influencer: @${targetUsername}`);
    // If a specific user is requested, we ignore whether the file exists or not, 
    // effectively forcing a re-scrape/check for that user if they exist in the sheet.
    // Or strictly filter the list to just that user.
    influencers = influencers.filter(inf => inf.username.toLowerCase() === targetUsername.toLowerCase());

    if (influencers.length === 0) {
      console.error(`❌ User @${targetUsername} not found in the Google Sheet for ${client.name}`);
      // Optional: Allow scraping even if not in sheet? 
      // For now, let's strictly require them to be in the sheet to ensure consistency.
      process.exit(1);
    }
  }

  // Check which ones don't have profile pictures
  const missingProfilePics = influencers.filter(influencer => {
    // If targeting a specific user, we always process them (force update)
    if (targetUsername) return true;

    const picPath = path.join(outputDir, `${influencer.username}.jpg`);
    return !fs.existsSync(picPath);
  });

  if (missingProfilePics.length === 0) {
    console.log(`✅ All ${influencers.length} influencers already have profile pictures!`);
    return;
  }

  console.log(`📸 Found ${missingProfilePics.length} influencers missing profile pictures:`);
  missingProfilePics.forEach(inf => console.log(`   - @${inf.username}`));
  console.log('');

  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < missingProfilePics.length; i++) {
    const username = missingProfilePics[i].username;
    console.log(`[${i + 1}/${missingProfilePics.length}] @${username}...`);

    try {
      const profileData = await scrapflyService.getProfilePicture(username);

      if (!profileData || !profileData.profilePicUrl) {
        console.error(`❌ Failed to get profile pic for @${username}`);
        failCount++;
        continue;
      }

      // Download and save
      const filename = `${username}.jpg`;
      const savePath = path.join(outputDir, filename);

      const downloaded = await scrapflyService.downloadImage(
        profileData.profilePicUrl,
        savePath
      );

      if (downloaded) {
        successCount++;
      } else {
        failCount++;
      }

      // Rate limiting
      if (i < missingProfilePics.length - 1) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    } catch (error: any) {
      console.error(`❌ Error: ${error.message}`);
      failCount++;
    }
  }

  console.log(`\n✅ Complete!`);
  console.log(`   Success: ${successCount}`);
  console.log(`   Failed: ${failCount}`);
  console.log(`\n📁 Saved to: ${outputDir}`);
}

main().catch(console.error);
