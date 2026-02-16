import { NextRequest, NextResponse } from "next/server";
import { getClient } from "@/config/clients";
import { GoogleDriveService } from "@/services/google-drive";
import { GoogleSheetsService } from "@/services/google-sheets";
import { cache } from "@/lib/cache";

/**
 * Get all content (stories and posts) for all influencers in a campaign
 * Used for generating comprehensive reports
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ clientSlug: string }> }
) {
  try {
    const { clientSlug } = await params;

    // Check cache first (5 minute TTL)
    const cacheKey = `report-content:${clientSlug}`;
    const cached = cache.get(cacheKey);
    if (cached) {
      console.log(`✅ Returning cached content for ${clientSlug}`);
      return NextResponse.json(cached);
    }

    const client = getClient(clientSlug);

    if (!client) {
      return NextResponse.json({ error: "Client not found" }, { status: 404 });
    }

    console.log(`⏳ Fetching fresh content for ${clientSlug}...`);
    const driveService = new GoogleDriveService();
    const sheetsService = new GoogleSheetsService();

    // Get list of influencers from Google Sheets
    const influencers = await sheetsService.getInfluencers(client);

    // Fetch content for each influencer
    const contentByInfluencer = await Promise.all(
      influencers.map(async (influencer) => {
        try {
          const content = await driveService.getInfluencerContent(
            client.driveContentFolderId,
            influencer.username,
            influencer.email
          );

          return {
            username: influencer.username,
            followers: influencer.followers,
            stories: content.stories,
            posts: content.posts,
          };
        } catch (error) {
          console.error(`Error fetching content for ${influencer.username}:`, error);
          return {
            username: influencer.username,
            followers: influencer.followers,
            stories: [],
            posts: [],
          };
        }
      })
    );

    // Aggregate all content
    const allStoriesWithDuplicates = contentByInfluencer.flatMap((inf) =>
      inf.stories.map((story) => ({
        ...story,
        username: inf.username,
        followers: inf.followers,
      }))
    );

    const allPostsWithDuplicates = contentByInfluencer.flatMap((inf) =>
      inf.posts.map((post) => ({
        ...post,
        username: inf.username,
        followers: inf.followers,
      }))
    );

    // Deduplicate based on filename or URL
    const allStories = Array.from(
      new Map(allStoriesWithDuplicates.map((item) => [item.filename || item.url, item])).values()
    );

    const allPosts = Array.from(
      new Map(allPostsWithDuplicates.map((item) => [item.filename || item.url, item])).values()
    );

    const responseData = {
      contentByInfluencer,
      allStories,
      allPosts,
      totalStories: allStories.length,
      totalPosts: allPosts.length,
    };

    // Store in cache for 5 minutes
    cache.set(cacheKey, responseData, 300);

    console.log(
      `✅ Content cached for ${clientSlug} (${allStories.length} stories, ${allPosts.length} posts)`
    );

    return NextResponse.json(responseData);
  } catch (error: any) {
    console.error("Error fetching report content:", error);
    return NextResponse.json(
      { error: "Failed to fetch report content", details: error.message },
      { status: 500 }
    );
  }
}
