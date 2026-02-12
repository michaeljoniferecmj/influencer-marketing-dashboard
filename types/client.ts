export interface ClientConfig {
  name: string;
  slug: string;
  password: string;
  googleSheetId: string;
  driveContentFolderId: string;
  driveReportsFolderId?: string;
  logo?: string;
  discoveryUrl?: string;
  themeColor?: string;
  currency?: 'GBP' | 'AUD' | 'USD' | 'EUR'; // Currency for cost metrics (CPV, CPE)
  metricColumns: {
    impressions: string;
    totalViews: string;
    storyViews: string;
    postViews: string;
    totalEngagement: string;
    engagementRate: string;
    dataReviewed: string;
    earnedMediaValue: string;
  };
  // Cell references for metrics (e.g., "'Sheet Name'!A1")
  metricCells?: {
    dataReviewed?: string;
    postViews?: string;
    storyViews?: string;
    impressions?: string;
    totalViews?: string;
    totalEngagement?: string;
    engagementRate?: string;
    earnedMediaValue?: string;
    emvViews?: string;
    emvEngagement?: string;
    totalContacts?: string;
    totalAgreed?: string;
    costPerView?: string;
    costPerEngagement?: string;
    competitorAudienceSize?: string;
    marketAudienceSize?: string;
    percentageCompetitorAudienceCoverage?: string;
    percentageCompetitorAudienceCoverage2?: string;
    percentageMarketAudienceCoverage?: string;
    percentageMarketAudienceCoverage2?: string;
    totalPosts?: string;
    totalStories?: string;
  };
  // Hardcoded values (override cell lookups)
  hardcodedMetrics?: {
    totalAgreed?: number;
    costPerView?: number;
    costPerEngagement?: number;
    totalStories?: number;
    totalPosts?: number;
  };
  // Sheet name for influencer list (can be single sheet or array of sheets)
  influencerSheet?: string | string[];
  // Column indices for influencer data (0-based)
  influencerColumns?: {
    account?: number; // Default: 0 (Column A)
    followers?: number; // Default: 1 (Column B)
    stories?: number; // Default: 2 (Column C)
    storyViews?: number; // Default: 3 (Column D)
    postLive?: number; // Default: 4 (Column E)
    postLikes?: number; // Default: 5 (Column F)
    postComments?: number; // Default: 6 (Column G)
    totalEngagements?: number; // Default: 7 (Column H)
    postViews?: number; // Default: 9 (Column J)
    totalStoryViews?: number; // Default: 13 (Column N)
    countries?: number; // Column for "Countries" (Ireland/UK)
    country?: number; // Column for "Country" (county/region)
  };
  // Geo-filtering configuration (for region-based filtering)
  geoFiltering?: {
    enabled: boolean;
    countries: string[]; // e.g., ["Ireland", "United Kingdom"]
    countryByCountries?: Record<string, string[]>; // counties/regions per country
  };
}

export interface DashboardMetrics {
  impressions: number;
  totalViews: number;
  storyViews: number;
  postViews: number;
  totalEngagement: number;
  engagementRate: number;
  dataReviewed: number;
  earnedMediaValue: number;
  emvViews?: number;
  emvEngagement?: number;
  totalContacts: number;
  totalAgreed: number;
  costPerView: number;
  costPerEngagement: number;
  competitorAudienceSize?: number;
  marketAudienceSize?: number;
  percentageCompetitorAudienceCoverage?: number;
  percentageCompetitorAudienceCoverage2?: number;
  percentageMarketAudienceCoverage?: number;
  percentageMarketAudienceCoverage2?: number;
  totalPosts?: number;
  totalStories?: number;
}

export interface Influencer {
  username: string;
  email?: string;
  followers: number;
  stories: number;
  storyViews: number;
  postLive?: string; // Instagram post URL
  postLikes?: number;
  postComments?: number;
  totalEngagements: number;
  postViews: number;
  totalStoryViews: number;
  profilePicUrl?: string;
  countries?: string; // "Ireland" or "United Kingdom"
  country?: string; // county/region name
}

export interface ContentItem {
  filename: string;
  url: string;
  type: 'image' | 'video';
  date?: string;
}

export interface Report {
  filename: string;
  url: string;
  month: string;
}
