import axios from "axios";
import * as fs from "fs";
import * as path from "path";

const SCRAPFLY_API_KEY = "scp-live-eb5e612e9593458a9a9fa3500f1d4c43";
const SCRAPFLY_API_URL = "https://api.scrapfly.io/scrape";
const INSTAGRAM_APP_ID = "936619743392459";
const OUTPUT_DIR = path.join(process.cwd(), "public", "profile-pics");

const missing = ["irene2m__"];

async function scrape(username: string) {
  console.log("Scraping:", username);
  const url = new URL(SCRAPFLY_API_URL);
  url.searchParams.append("key", SCRAPFLY_API_KEY);
  url.searchParams.append(
    "url",
    `https://i.instagram.com/api/v1/users/web_profile_info/?username=${username}`
  );
  url.searchParams.append("headers[x-ig-app-id]", INSTAGRAM_APP_ID);
  url.searchParams.append("asp", "true");
  url.searchParams.append("country", "gb");

  try {
    const res = await axios.get(url.toString(), { timeout: 30000 });
    const data = JSON.parse(res.data.result.content);
    const user = data.data?.user;
    if (!user) {
      console.log("  No user found");
      return;
    }

    const picUrl = user.profile_pic_url_hd || user.profile_pic_url;
    if (!picUrl) {
      console.log("  No pic URL");
      return;
    }

    const picRes = await axios.get(picUrl, { responseType: "arraybuffer", timeout: 15000 });
    fs.writeFileSync(path.join(OUTPUT_DIR, `${username}.jpg`), picRes.data);
    console.log("  OK");
  } catch (e: any) {
    console.log("  Error:", e.message?.slice(0, 60));
  }
}

async function main() {
  console.log(`Scraping ${missing.length} profiles...\n`);

  for (const u of missing) {
    await scrape(u);
    await new Promise((r) => setTimeout(r, 1500));
  }

  console.log("\nDone!");
}

main();
