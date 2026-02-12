import { GoogleSheetsService } from '../services/google-sheets';
import { ScrapFlyService } from '../services/scrapfly';
import { getClient } from '../config/clients';
import * as path from 'path';
import * as fs from 'fs';

const clientSlug = process.argv[2] || 'keystone-cosmetics';

async function main() {
  console.log(`🚀 Scraping post thumbnails for ${clientSlug}\n`);

  const client = getClient(clientSlug);
  if (!client) {
    console.error(`❌ Client not found: ${clientSlug}`);
    process.exit(1);
  }

  const sheetsService = new GoogleSheetsService();
  const scrapflyService = new ScrapFlyService();

  // Ensure output directory exists
  const outputDir = path.join(process.cwd(), 'public', 'post-thumbnails');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Get influencers from sheet
  const influencers = await sheetsService.getInfluencers(client);

  // Collect all unique post URLs
  const postUrls = new Set<string>();
  influencers.forEach((inf) => {
    if (inf.postLive && inf.postLive.includes('instagram.com')) {
      postUrls.add(inf.postLive);
    }
  });

  console.log(`📋 Found ${postUrls.size} unique posts\n`);

  let successCount = 0;
  let failCount = 0;
  const postsArray = Array.from(postUrls);

  for (let i = 0; i < postsArray.length; i++) {
    const postUrl = postsArray[i];

    // Extract shortcode
    const shortcodeMatch = postUrl.match(/\/p\/([^\/\?]+)/);
    if (!shortcodeMatch) continue;

    const shortcode = shortcodeMatch[1];
    console.log(`[${i + 1}/${postsArray.length}] Post ${shortcode}...`);

    try {
      const thumbnailUrl = await scrapflyService.getPostThumbnail(postUrl);

      if (!thumbnailUrl) {
        console.error(`❌ Failed to get thumbnail for ${shortcode}`);
        failCount++;
        continue;
      }

      // Download and save
      const filename = `${shortcode}.jpg`;
      const savePath = path.join(outputDir, filename);

      const downloaded = await scrapflyService.downloadImage(thumbnailUrl, savePath);

      if (downloaded) {
        successCount++;
      } else {
        failCount++;
      }

      // Rate limiting
      if (i < postsArray.length - 1) {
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
