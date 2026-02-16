import { google } from "googleapis";
import * as fs from "fs";
import * as path from "path";
import { ContentItem, Report } from "../types/client";

const CREDENTIALS_PATH = path.join(process.cwd(), "google-credentials.json");

export class GoogleDriveService {
  private drive: any;

  constructor() {
    let credentials;

    // Try to load from environment variable first (for Vercel deployment)
    if (process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON) {
      credentials = JSON.parse(process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON);
    } else if (fs.existsSync(CREDENTIALS_PATH)) {
      // Fall back to file (for local development)
      credentials = JSON.parse(fs.readFileSync(CREDENTIALS_PATH, "utf-8"));
    } else {
      throw new Error(
        "Google credentials not found. Set GOOGLE_APPLICATION_CREDENTIALS_JSON environment variable or add google-credentials.json file."
      );
    }

    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ["https://www.googleapis.com/auth/drive.readonly"],
    });

    this.drive = google.drive({ version: "v3", auth });
  }

  /**
   * List all files in a folder
   */
  async listFiles(folderId: string): Promise<any[]> {
    const response = await this.drive.files.list({
      q: `'${folderId}' in parents and trashed = false`,
      fields: "files(id, name, mimeType, webViewLink, webContentLink)",
      orderBy: "name",
    });

    return response.data.files || [];
  }

  /**
   * Get content for a specific influencer
   * Matches by username or email in folder names
   * Handles formats like: "email / @username" or just "username"
   */
  async getInfluencerContent(
    contentFolderId: string,
    username: string,
    email?: string
  ): Promise<{ stories: ContentItem[]; posts: ContentItem[] }> {
    // List all folders in Content Screenshots/ClientName/
    const folders = await this.listFiles(contentFolderId);

    // Clean username (remove @ if present)
    const cleanUsername = username.replace("@", "").toLowerCase();

    // Find the folder matching username or email
    const influencerFolder = folders.find((folder) => {
      const folderName = folder.name.toLowerCase();

      // Check if folder contains @username
      if (folderName.includes(`@${cleanUsername}`)) {
        return true;
      }

      // Check if folder contains username without @
      if (folderName.includes(cleanUsername)) {
        return true;
      }

      // Check email if provided
      if (email && folderName.includes(email.toLowerCase())) {
        return true;
      }

      return false;
    });

    if (!influencerFolder) {
      console.log(`❌ No folder found for @${username}`);
      return { stories: [], posts: [] };
    }

    console.log(`✅ Found folder: ${influencerFolder.name}`);

    // List contents of the influencer folder
    const contents = await this.listFiles(influencerFolder.id);

    // Separate folders and files
    const subfolders = contents.filter(
      (item) => item.mimeType === "application/vnd.google-apps.folder"
    );
    const files = contents.filter((item) => item.mimeType !== "application/vnd.google-apps.folder");

    // Check if there are subfolders for stories/posts
    const storiesFolder = subfolders.find(
      (f) => f.name.toLowerCase().includes("stories") || f.name.toLowerCase().includes("story")
    );
    const postsFolder = subfolders.find(
      (f) => f.name.toLowerCase().includes("posts") || f.name.toLowerCase().includes("post")
    );

    let stories: ContentItem[] = [];
    let posts: ContentItem[] = [];

    // If subfolders exist, get content from them
    if (storiesFolder) {
      stories = await this.getContentItems(storiesFolder.id);
    } else {
      // Otherwise, treat all image/video files in the main folder as stories
      stories = files.map((file) => this.fileToContentItem(file)).filter((item) => item !== null);
    }

    if (postsFolder) {
      posts = await this.getContentItems(postsFolder.id);
    }

    console.log(`📊 Found ${stories.length} stories, ${posts.length} posts`);

    return { stories, posts };
  }

  /**
   * Get all content items from a folder
   */
  private async getContentItems(folderId: string): Promise<ContentItem[]> {
    const files = await this.listFiles(folderId);
    return files.map((file) => this.fileToContentItem(file)).filter((item) => item !== null);
  }

  /**
   * Convert a Drive file to a ContentItem
   */
  private fileToContentItem(file: any): ContentItem {
    const isVideo = file.mimeType?.startsWith("video/");
    const isImage = file.mimeType?.startsWith("image/");

    // Skip non-media files
    if (!isVideo && !isImage) {
      return null as any;
    }

    // Extract date from filename (format: YYYY-MM-DD_1.ext)
    const dateMatch = file.name.match(/(\d{4}-\d{2}-\d{2})/);
    const date = dateMatch ? dateMatch[1] : undefined;

    // Use our proxy API endpoint to serve the media with proper authentication
    const proxyUrl = `/api/media/${file.id}`;

    return {
      filename: file.name,
      url: proxyUrl,
      type: isVideo ? "video" : "image",
      date,
    };
  }

  /**
   * Get list of monthly reports
   */
  async getReports(reportsFolderId: string): Promise<Report[]> {
    if (!reportsFolderId) return [];

    const files = await this.listFiles(reportsFolderId);

    return files
      .filter((file) => file.mimeType === "application/pdf")
      .map((file) => {
        // Extract month from filename (e.g., "2025-01.pdf" -> "January 2025")
        const monthMatch = file.name.match(/(\d{4})-(\d{2})/);
        let month = file.name;

        if (monthMatch) {
          const year = monthMatch[1];
          const monthNum = parseInt(monthMatch[2]);
          const monthNames = [
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December",
          ];
          month = `${monthNames[monthNum - 1]} ${year}`;
        }

        return {
          filename: file.name,
          url: file.webContentLink || file.webViewLink,
          month,
        };
      })
      .sort((a, b) => b.filename.localeCompare(a.filename)); // Newest first
  }

  /**
   * Get all influencer folders
   */
  async getAllInfluencerFolders(contentFolderId: string): Promise<string[]> {
    const folders = await this.listFiles(contentFolderId);
    return folders.map((folder) => folder.name);
  }
}
