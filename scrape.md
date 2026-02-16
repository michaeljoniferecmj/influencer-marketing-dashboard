# How to Get Profile Images

Profile images are **not** stored in the Google Sheet. They must be downloaded (scraped) separately using the built-in script.

## 1. Prerequisites

### A. ScrapFly API Key

This project uses **ScrapFly** to bypass Instagram protections and download profile pictures.

1.  **Register:** Go to [ScrapFly.io](https://scrapfly.io/) and create a free account.
2.  **Get Key:** Copy your API Key from the dashboard.
3.  **Configure Env:**
    - Open your `.env` file.
    - Add the key:
      ```env
      SCRAPFLY_KEY=scp-live-xxxxxxxxxxxxxxxxxxxxx
      ```

## 2. Running the Scraper

### Option A: Scrape All Missing Images

To download images for all influencers who are missing one:

```bash
npm run scrape:profiles ayu-cosmetics
```

### Option B: Scrape specific user (Force Update)

To download or update the image for a **single specific user** (e.g., `iqraaqadirkhan`):

```bash
npm run scrape:profiles ayu-cosmetics iqraaqadirkhan
```

**What this does:**

1.  Reads the list of influencers from the Ayu Cosmetics Google Sheet.
2.  Finds the specific user (if specified) or all missing users.
3.  Fetches the profile picture from Instagram via ScrapFly.
4.  Saves the image to `public/profile-pics/`.

## 3. Post-Scraping

- Once the script finishes, refresh your dashboard.
- The images should now appear next to the influencer names.

## 4. Troubleshooting

- **User Not Found:** The user MUST exist in the Google Sheet first. The script reads the sheet to find the Twitter/Insta handle.
- **API Errors:** Check your `SCRAPFLY_KEY`.
