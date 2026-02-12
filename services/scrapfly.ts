import axios from 'axios';

const SCRAPFLY_API_KEY = process.env.SCRAPFLY_API_KEY || '';
const SCRAPFLY_API_URL = 'https://api.scrapfly.io/scrape';
const INSTAGRAM_APP_ID = '936619743392459';

export interface InstagramProfilePic {
  username: string;
  profilePicUrl: string;
  fullName: string;
}

export class ScrapFlyService {
  private apiKey: string;

  constructor(apiKey: string = SCRAPFLY_API_KEY) {
    this.apiKey = apiKey;
  }

  /**
   * Scrape Instagram profile to get profile picture
   */
  async getProfilePicture(username: string): Promise<InstagramProfilePic | null> {
    try {
      console.log(`🔍 Fetching profile picture for @${username}`);

      // Use Instagram's internal API endpoint
      const instagramUrl = `https://i.instagram.com/api/v1/users/web_profile_info/?username=${username}`;

      // Build ScrapFly URL
      const url = new URL(SCRAPFLY_API_URL);
      url.searchParams.append('key', this.apiKey);
      url.searchParams.append('url', instagramUrl);
      url.searchParams.append('asp', 'true');
      url.searchParams.append('country', 'gb');

      const response = await axios.get(url.toString());
      const scrapflyResponse: any = response.data;

      // Parse the Instagram API response
      const instagramData = JSON.parse(scrapflyResponse.result.content);
      const user = instagramData.data?.user;

      if (!user) {
        console.error(`❌ No user data found for ${username}`);
        return null;
      }

      return {
        username: user.username || username,
        fullName: user.full_name || '',
        profilePicUrl: user.profile_pic_url_hd || user.profile_pic_url || '',
      };
    } catch (error: any) {
      console.error(`❌ Error fetching profile pic for ${username}:`, error.message);
      return null;
    }
  }

  /**
   * Get post thumbnail from Instagram post URL
   */
  async getPostThumbnail(postUrl: string): Promise<string | null> {
    try {
      // Extract shortcode from URL (e.g., https://www.instagram.com/p/ABC123/)
      const shortcodeMatch = postUrl.match(/\/p\/([^\/\?]+)/);
      if (!shortcodeMatch) {
        console.error(`❌ Invalid Instagram post URL: ${postUrl}`);
        return null;
      }

      const shortcode = shortcodeMatch[1];
      console.log(`🔍 Fetching thumbnail for post ${shortcode}`);

      // Use Instagram's internal API for post data
      const instagramUrl = `https://www.instagram.com/p/${shortcode}/`;

      const url = new URL(SCRAPFLY_API_URL);
      url.searchParams.append('key', this.apiKey);
      url.searchParams.append('url', instagramUrl);
      url.searchParams.append('asp', 'true');
      url.searchParams.append('country', 'gb');

      const response = await axios.get(url.toString());
      const htmlContent = response.data.result.content;

      // Extract thumbnail from Open Graph meta tags
      const ogImageMatch = htmlContent.match(
        /<meta property="og:image" content="([^"]+)"/
      );

      if (ogImageMatch) {
        return ogImageMatch[1];
      }

      console.error(`❌ No thumbnail found for ${shortcode}`);
      return null;
    } catch (error: any) {
      console.error(`❌ Error fetching thumbnail for ${postUrl}:`, error.message);
      return null;
    }
  }

  /**
   * Download image from URL and save locally
   */
  async downloadImage(imageUrl: string, savePath: string): Promise<boolean> {
    try {
      const response = await axios.get(imageUrl, {
        responseType: 'arraybuffer',
      });

      const fs = await import('fs');
      fs.writeFileSync(savePath, response.data);

      console.log(`✅ Downloaded image to ${savePath}`);
      return true;
    } catch (error: any) {
      console.error(`❌ Error downloading image:`, error.message);
      return false;
    }
  }
}
