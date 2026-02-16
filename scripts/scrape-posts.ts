import axios from "axios";
import * as fs from "fs";
import * as path from "path";
import * as dns from "dns";
import { GoogleSheetsService } from "../services/google-sheets";
import { getClient } from "../config/clients";

// ScrapFly works most reliably over IPv4. Force DNS resolution accordingly to avoid ENOTFOUND errors.
dns.setDefaultResultOrder("ipv4first");

const SCRAPFLY_API_KEY =
  process.env.SCRAPFLY_API_KEY || "scp-live-eb5e612e9593458a9a9fa3500f1d4c43";
const SCRAPFLY_API_URL = "https://api.scrapfly.io/scrape";
const INSTAGRAM_APP_ID = "936619743392459";

// Configure axios to use IPv4
const httpClient = axios.create({
  timeout: 30000,
});
(httpClient.defaults as any).family = 4;

interface PostData {
  shortcode: string;
  url: string;
  username: string;
  caption: string | null;
  likesCount: number;
  commentsCount: number;
  imageUrl: string;
  localImagePath: string;
  timestamp: number;
  isVideo: boolean;
}

/**
 * Extract Instagram post shortcode from URL
 */
function extractShortcode(url: string): string | null {
  // Handle various Instagram URL formats:
  // https://www.instagram.com/p/SHORTCODE/
  // https://www.instagram.com/reel/SHORTCODE/
  // https://www.instagram.com/username/p/SHORTCODE/
  // https://www.instagram.com/username/reel/SHORTCODE/
  const match = url.match(/instagram\.com\/(?:[^\/]+\/)?(p|reel)\/([^\/\?#]+)/);
  return match ? match[2] : null;
}

/**
 * Scrape a single Instagram post using Scrapfly
 */
async function scrapePost(postUrl: string, username: string): Promise<PostData | null> {
  try {
    const shortcode = extractShortcode(postUrl);
    if (!shortcode) {
      console.error(`❌ Invalid Instagram URL: ${postUrl}`);
      return null;
    }

    console.log(`🔍 Scraping post: ${shortcode} from ${username}`);

    // Use Instagram's post page with render_js
    const instagramUrl = `https://www.instagram.com/p/${shortcode}/`;

    const url = new URL(SCRAPFLY_API_URL);
    url.searchParams.append("key", SCRAPFLY_API_KEY);
    url.searchParams.append("url", instagramUrl);
    url.searchParams.append("render_js", "true");
    url.searchParams.append("asp", "true");
    url.searchParams.append("country", "gb");

    const response = await httpClient.get(url.toString());
    const scrapflyResponse: any = response.data;

    if (scrapflyResponse?.error) {
      console.error(`❌ ScrapFly error for ${shortcode}:`, scrapflyResponse.error);
      return null;
    }

    if (!scrapflyResponse?.result?.content) {
      console.error(`❌ No content returned for ${shortcode}`);
      return null;
    }

    const html = scrapflyResponse.result.content;

    // Instagram now uses <script type="application/json"> tags
    // Extract like_count, comment_count, and image URLs
    const likeMatch = html.match(/"like_count":(\d+)/);
    const commentMatch = html.match(/"comment_count":(\d+)/);
    const imageMatch = html.match(/https:\/\/scontent[^"]*\.jpg[^"]*/);

    if (likeMatch && commentMatch && imageMatch) {
      const postData: PostData = {
        shortcode,
        url: postUrl,
        username,
        caption: null,
        likesCount: parseInt(likeMatch[1]) || 0,
        commentsCount: parseInt(commentMatch[1]) || 0,
        imageUrl: imageMatch[0],
        localImagePath: "",
        timestamp: Date.now(),
        isVideo: postUrl.includes("/reel/"),
      };
      return postData;
    }

    // Save HTML for debugging if parsing failed
    const debugPath = `/tmp/instagram-post-${shortcode}.html`;
    fs.writeFileSync(debugPath, html);
    console.error(`❌ Could not parse post data for ${shortcode} - HTML saved to ${debugPath}`);
    return null;
  } catch (error: any) {
    console.error(`❌ Error scraping post ${postUrl}:`, error.message);
    return null;
  }
}

/**
 * Download image from URL and save locally
 */
async function downloadImage(imageUrl: string, shortcode: string): Promise<string> {
  try {
    const response = await httpClient.get(imageUrl, {
      responseType: "arraybuffer",
    });

    const extension = imageUrl.includes(".jpg") ? "jpg" : "png";
    const filename = `${shortcode}.${extension}`;
    const filepath = path.join(process.cwd(), "public", "post-thumbnails", filename);

    fs.writeFileSync(filepath, response.data);
    console.log(`✅ Downloaded image: ${filename}`);

    return `/post-thumbnails/${filename}`;
  } catch (error: any) {
    console.error(`❌ Error downloading image for ${shortcode}:`, error.message);
    return "";
  }
}

/**
 * Main scraping function
 */
async function main() {
  const clientSlug = process.argv[2] || "keystone-cosmetics";
  const client = getClient(clientSlug);

  if (!client) {
    console.error(`❌ Client not found: ${clientSlug}`);
    process.exit(1);
  }

  console.log(`🚀 Scraping Instagram posts for: ${client.name}\n`);

  const sheetsService = new GoogleSheetsService();

  // Fetch all rows from the sheet
  const rows = await sheetsService.fetchSheetData(client.googleSheetId);

  const posts: PostData[] = [];
  let scrapedCount = 0;

  // Skip header row
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];

    // Column A has Instagram profile URL
    const profileUrl = row[0];
    if (!profileUrl || !profileUrl.includes("instagram.com")) continue;

    // Extract username
    const usernameMatch = profileUrl.match(/instagram\.com\/([^\/\?]+)/);
    if (!usernameMatch) continue;
    const username = usernameMatch[1];

    // Column E has post URL
    const postUrl = row[4]; // Column E (0-indexed = 4)
    if (!postUrl || !postUrl.includes("instagram.com")) continue;

    console.log(`\n📊 Processing: ${username} - ${postUrl}`);

    // Scrape the post
    const postData = await scrapePost(postUrl, username);
    if (!postData) {
      console.log(`⏭️  Skipping ${username}'s post`);
      continue;
    }

    // Download image
    if (postData.imageUrl) {
      const localPath = await downloadImage(postData.imageUrl, postData.shortcode);
      postData.localImagePath = localPath;
    }

    posts.push(postData);
    scrapedCount++;

    console.log(`✅ Successfully scraped post from ${username} (${scrapedCount} total)`);

    // Rate limiting
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }

  // Save all posts to JSON
  const outputPath = path.join(process.cwd(), "public", "post-thumbnails", "posts.json");
  fs.writeFileSync(outputPath, JSON.stringify(posts, null, 2));

  console.log(`\n✅ Scraping complete!`);
  console.log(`📊 Total posts scraped: ${scrapedCount}`);
  console.log(`💾 Data saved to: ${outputPath}`);
}

main().catch(console.error);
