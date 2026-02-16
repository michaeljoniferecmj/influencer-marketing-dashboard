import axios from "axios";
import * as fs from "fs";
import * as dns from "dns";

dns.setDefaultResultOrder("ipv4first");

const httpClient = axios.create({ timeout: 30000 });
(httpClient.defaults as any).family = 4;

const SCRAPFLY_API_KEY = "scp-live-eb5e612e9593458a9a9fa3500f1d4c43";
const SCRAPFLY_API_URL = "https://api.scrapfly.io/scrape";

async function testPost() {
  const shortcode = "DFvhuS2KD8k";
  const instagramUrl = `https://www.instagram.com/p/${shortcode}/`;

  console.log(`Testing: ${instagramUrl}`);

  const url = new URL(SCRAPFLY_API_URL);
  url.searchParams.append("key", SCRAPFLY_API_KEY);
  url.searchParams.append("url", instagramUrl);
  url.searchParams.append("render_js", "true");
  url.searchParams.append("asp", "true");
  url.searchParams.append("country", "gb");

  const response = await httpClient.get(url.toString());
  const html = response.data.result.content;

  // Save HTML to file
  fs.writeFileSync("/tmp/instagram-post.html", html);
  console.log("✅ Saved HTML to /tmp/instagram-post.html");

  // Try to find window._sharedData
  const sharedDataMatch = html.match(/window\._sharedData\s*=\s*({.+?});<\/script>/s);
  if (sharedDataMatch) {
    const data = JSON.parse(sharedDataMatch[1]);
    fs.writeFileSync("/tmp/instagram-sharedData.json", JSON.stringify(data, null, 2));
    console.log("✅ Found window._sharedData - saved to /tmp/instagram-sharedData.json");

    const media = data?.entry_data?.PostPage?.[0]?.graphql?.shortcode_media;
    if (media) {
      console.log("\n📊 Post Data:");
      console.log(`  Username: ${media.owner?.username}`);
      console.log(`  Likes: ${media.edge_media_preview_like?.count}`);
      console.log(`  Comments: ${media.edge_media_to_comment?.count}`);
      console.log(`  Image URL: ${media.display_url?.substring(0, 50)}...`);
    }
  } else {
    console.log("❌ window._sharedData not found");
  }

  // Try application/ld+json
  const ldJsonMatch = html.match(/<script type="application\/ld\+json">({.+?})<\/script>/s);
  if (ldJsonMatch) {
    const ldJson = JSON.parse(ldJsonMatch[1]);
    fs.writeFileSync("/tmp/instagram-ldJson.json", JSON.stringify(ldJson, null, 2));
    console.log("✅ Found ld+json - saved to /tmp/instagram-ldJson.json");
  } else {
    console.log("❌ ld+json not found");
  }

  // Look for any JSON data
  const allScripts = html.match(/<script[^>]*>(.+?)<\/script>/gs) || [];
  console.log(`\n📝 Found ${allScripts.length} script tags`);

  // Check for any data structures
  if (html.includes("__additionalDataLoaded")) {
    console.log("✅ Found __additionalDataLoaded");
  }
  if (html.includes("PolarisViewer")) {
    console.log("✅ Found PolarisViewer");
  }
}

testPost().catch(console.error);
