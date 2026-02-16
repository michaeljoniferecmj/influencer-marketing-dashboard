import { NextRequest, NextResponse } from "next/server";
import { getClient } from "@/config/clients";
import { GoogleSheetsService } from "@/services/google-sheets";
import { cache } from "@/lib/cache";
import { Influencer } from "@/types/client";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ clientSlug: string }> }
) {
  try {
    const { clientSlug } = await params;
    const client = getClient(clientSlug);

    if (!client) {
      return NextResponse.json({ error: "Client not found" }, { status: 404 });
    }

    // Get filter parameters from query string
    const { searchParams } = new URL(request.url);
    const countriesFilter = searchParams.get("countries"); // "Ireland" or "United Kingdom"
    const countryFilter = searchParams.get("country"); // county/region name

    // Try to get from cache first (REDUCED TTL for debugging - normally 5 min)
    const cacheKey = `dashboard-data:${clientSlug}`;
    let cachedData = cache.get(cacheKey) as any;

    if (!cachedData) {
      console.log(`⏳ Cache miss for ${clientSlug} - fetching from Google Sheets`);
      const sheetsService = new GoogleSheetsService();

      // Fetch metrics and influencers
      const [metrics, influencers] = await Promise.all([
        sheetsService.getMetrics(client),
        sheetsService.getInfluencers(client),
      ]);

      // Calculate totals from raw influencer data
      const totalStories = influencers.reduce(
        (sum: number, inf: Influencer) => sum + (inf.stories || 0),
        0
      );
      const totalPosts = influencers.filter((inf: Influencer) => inf.postLive).length;

      console.log(
        `📊 ${clientSlug}: ${influencers.length} rows, ${totalStories} stories, ${totalPosts} posts`
      );

      cachedData = {
        metrics: {
          ...metrics,
          totalStories: metrics.totalStories || totalStories,
          totalPosts: metrics.totalPosts || totalPosts,
        },
        influencers,
        hardcodedMetrics: client.hardcodedMetrics,
        client: {
          name: client.name,
          slug: client.slug,
        },
        geoFiltering: client.geoFiltering,
      };

      // Cache for 30 seconds (reduced for debugging)
      cache.set(cacheKey, cachedData, 30);
    } else {
      console.log(`✅ Cache hit for ${clientSlug}`);
    }

    // Apply geo-filtering if parameters provided
    let filteredInfluencers: Influencer[] = cachedData.influencers;
    let filteredMetrics = { ...cachedData.metrics };

    if (countriesFilter && countriesFilter !== "All") {
      filteredInfluencers = filteredInfluencers.filter(
        (inf: Influencer) => inf.countries?.toLowerCase() === countriesFilter.toLowerCase()
      );

      if (countryFilter && countryFilter !== "All") {
        filteredInfluencers = filteredInfluencers.filter(
          (inf: Influencer) => inf.country?.toLowerCase() === countryFilter.toLowerCase()
        );
      }

      // Recalculate metrics from filtered influencers
      // Use unique usernames to sum followers to avoid overcounting
      const uniqueInfluencers = new Map<string, number>();
      filteredInfluencers.forEach((inf) => {
        if (
          !uniqueInfluencers.has(inf.username) ||
          inf.followers > (uniqueInfluencers.get(inf.username) || 0)
        ) {
          uniqueInfluencers.set(inf.username, inf.followers || 0);
        }
      });
      const totalFollowers = Array.from(uniqueInfluencers.values()).reduce((sum, f) => sum + f, 0);

      const totalStoryViews = filteredInfluencers.reduce(
        (sum, inf) => sum + (inf.totalStoryViews || 0),
        0
      );
      const totalPostViews = filteredInfluencers.reduce(
        (sum, inf) => sum + (inf.postViews || 0),
        0
      );
      const totalEngagement = filteredInfluencers.reduce(
        (sum, inf) => sum + (inf.totalEngagements || 0),
        0
      );
      const totalViews = totalStoryViews + totalPostViews;

      // Calculate totalStories and totalPosts from filtered influencers
      const totalStories = filteredInfluencers.reduce((sum, inf) => sum + (inf.stories || 0), 0);
      const totalPosts = filteredInfluencers.filter((inf) => inf.postLive).length;

      // Count unique live influencers
      const liveInfluencerUsernames = new Set(
        filteredInfluencers
          .filter((inf) => inf.postLive || inf.stories > 0)
          .map((inf) => inf.username)
      );

      // Override metrics with calculated values from filtered influencers
      filteredMetrics = {
        ...cachedData.metrics,
        impressions: totalFollowers,
        totalViews: totalViews,
        storyViews: totalStoryViews,
        postViews: totalPostViews,
        totalEngagement: totalEngagement,
        engagementRate: totalViews > 0 ? (totalEngagement / totalViews) * 100 : 0,
        totalAgreed: liveInfluencerUsernames.size,
        totalStories: totalStories,
        totalPosts: totalPosts,
      };
    }

    // Return response with filtered data
    return NextResponse.json({
      ...cachedData,
      metrics: filteredMetrics,
      influencers: filteredInfluencers,
      // Include applied filters in response for debugging
      appliedFilters: {
        countries: countriesFilter || "All",
        country: countryFilter || "All",
      },
    });
  } catch (error: any) {
    console.error("Error fetching data:", error);
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
  }
}
