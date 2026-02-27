import { ClientConfig } from "../types/client";

export const clients: Record<string, ClientConfig> = {
  "keystone-cosmetics": {
    name: "Keystone Cosmetics",
    slug: "keystone-cosmetics",
    password: "KeystoneInfluencer2025!",
    googleSheetId: "1ER9b0wclNacTVQ7AObvKRKwQ6nXI3vTdHwP0wmW7LPA",
    driveContentFolderId: "1yh7gTnrSmWidX2rvPhoUVUf9FgYISaPh",
    logo: "/keystone-logo.png",
    discoveryUrl: "#",
    themeColor: "#8B5CF6", // Purple for Keystone
    metricColumns: {
      impressions: "N", // Total Stories Reach (Column Q)
      totalViews: "J", // Total Est. Post Views (Column N)
      storyViews: "N", // Total Stories Reach (Column Q)
      postViews: "J", // Total Est. Post Views (Column N)
      totalEngagement: "I", // Total Engagements (Column M)
      engagementRate: "I", // Engagement Rate (Column P)
      dataReviewed: "O", // Total Post Reach (Column R)
      earnedMediaValue: "R", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3", // Total Audience Reach
      totalViews: "'Dashboard Stats'!B3", // Total Views
      storyViews: "'Dashboard Stats'!C3", // Story Views
      postViews: "'Dashboard Stats'!D3", // Post Views
      totalEngagement: "'Dashboard Stats'!A5", // Total Engagements
      engagementRate: "'Dashboard Stats'!B5", // Engagement Rate
      costPerView: "'Dashboard Stats'!C5", // Cost Per View
      costPerEngagement: "'Dashboard Stats'!D5", // Cost Per Engagement
      dataReviewed: "'Dashboard Stats'!A7", // Data Reviewed
      totalContacts: "'Dashboard Stats'!B7", // Total Contacted
      totalAgreed: "'Dashboard Stats'!C7", // Total Agreed
      earnedMediaValue: "'Dashboard Stats'!H11", // Total EMV
      competitorAudienceSize: "'Dashboard Stats'!F4", // Competitor Audience
      marketAudienceSize: "'Dashboard Stats'!G4", // Market Audience
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4",
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4",
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4",
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4",
      totalStories: "'Live Contact & Engagement Tracker'!C108", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Contact & Engagement Tracker",
    influencerColumns: {
      account: 0, // Column A (Account)
      followers: 1, // Column B (Followers)
      stories: 2, // Column C (Stories)
      storyViews: 3, // Column D (Stories Views)
      postLive: 4, // Column E (Post Live)
      postLikes: 5, // Column F (Likes)
      postComments: 6, // Column G (Comments)
      totalEngagements: 7, // Column H (Engagements)
      postViews: 8, // Column I (Est. Post Views)
      totalStoryViews: 13, // Column N (Total Stories Reach)
    },
  },

  "sons-uk": {
    name: "Sons UK",
    slug: "sons-uk",
    password: "SonsUK2025!",
    googleSheetId: "1Ej1_438lUAngtyHmcUAiPj-Twgk_ehrnhj3jj_p0Al0",
    driveContentFolderId: "", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/sons-uk-logo.png", // TODO: Add this file to /public
    themeColor: "#3B82F6", // Blue for Sons UK
    metricColumns: {
      impressions: "J", // Total Stories Reach (Column Q)
      totalViews: "I", // Total Est. Post Views (Column N)
      storyViews: "J", // Total Stories Reach (Column Q)
      postViews: "I", // Total Est. Post Views (Column N)
      totalEngagement: "H", // Total Engagements (Column M)
      engagementRate: "H", // Engagement Rate (Column P)
      dataReviewed: "K", // Total Post Reach (Column R)
      earnedMediaValue: "U", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3", // Total Audience Reach
      totalViews: "'Dashboard Stats'!B3", // Total Views
      storyViews: "'Dashboard Stats'!C3", // Story Views
      postViews: "'Dashboard Stats'!D3", // Post Views
      totalEngagement: "'Dashboard Stats'!A5", // Total Engagements
      engagementRate: "'Dashboard Stats'!B5", // Engagement Rate
      costPerView: "'Dashboard Stats'!C5", // Cost Per View
      costPerEngagement: "'Dashboard Stats'!D5", // Cost Per Engagement
      dataReviewed: "'Dashboard Stats'!A7", // Data Reviewed
      totalContacts: "'Dashboard Stats'!B7", // Total Contacted
      totalAgreed: "'Dashboard Stats'!C7", // Total Agreed
      earnedMediaValue: "'Dashboard Stats'!H11", // Total EMV
      competitorAudienceSize: "'Dashboard Stats'!F4", // Competitor Audience
      marketAudienceSize: "'Dashboard Stats'!G4", // Market Audience
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4",
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4",
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4",
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4",
      totalStories: "'Live Engagement Tracker'!C2638", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Engagement Tracker",
    influencerColumns: {
      account: 0, // Column A (Account)
      followers: 1, // Column B (Followers)
      stories: 2, // Column C (Stories)
      storyViews: 3, // Column D (Stories Views)
      postLive: 4, // Column E (Post Live)
      postLikes: 5, // Column F (Likes)
      postComments: 6, // Column G (Comments)
      totalEngagements: 7, // Column H (Engagements)
      postViews: 8, // Column I (Est. Post Views)
      totalStoryViews: 9, // Column N (Total Stories Reach)
    },
  },

  gtechniq: {
    name: "Gtechniq",
    slug: "gtechniq",
    password: "Gtechniq2025",
    googleSheetId: "1rZP_bKSZ2nlCLKVy_4jJjTsOBhH3EenSw8BhKqtTxWg",
    driveContentFolderId: "1TOwhH0wR41ofLViL2ZN2_KhM0zQDMdQD",
    logo: "/gtechniq-logo.png",
    discoveryUrl: "https://gtechniq-influencer-discovery.vercel.app/",
    themeColor: "#8B5CF6", // Purple (same as Keystone)
    metricColumns: {
      impressions: "O",
      totalViews: "J",
      storyViews: "N",
      postViews: "K",
      totalEngagement: "I",
      engagementRate: "L",
      dataReviewed: "M",
      earnedMediaValue: "H",
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3",
      totalViews: "'Dashboard Stats'!B3",
      storyViews: "'Dashboard Stats'!C3",
      postViews: "'Dashboard Stats'!D3",
      totalEngagement: "'Dashboard Stats'!A5",
      engagementRate: "'Dashboard Stats'!B5",
      costPerView: "'Dashboard Stats'!C5",
      costPerEngagement: "'Dashboard Stats'!D5",
      earnedMediaValue: "'Live Content & Engagement Tracker'!Q29",
      dataReviewed: "'Dashboard Stats'!A7",
      totalContacts: "'Dashboard Stats'!B7",
      totalAgreed: "'Dashboard Stats'!C7",
      competitorAudienceSize: "'Dashboard Stats'!F4",
      marketAudienceSize: "'Dashboard Stats'!G4",
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4",
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4",
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4",
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4",
      totalStories: "'Live Content & Engagement Tracker'!C34", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      postViews: 8, // Column I - "Total Est. Post Views"
    },
  },
  "ayu-cosmetics": {
    name: "Ayu Cosmetics",
    slug: "ayu-cosmetics",
    password: "AyuCosmetics2025!",
    googleSheetId: "1v6DeuuRfl_DNB6z1ll4l4avs_OChDBr06FsdJZ5X5dg",
    driveContentFolderId: "102Vb9IYrM-vVLDKv_IbysSN5OpqCJkM0",
    discoveryUrl: "#",
    logo: "/ayu-logo.png", // TODO: Add this file to /public
    themeColor: "#E6A6BE", // Placeholder pink
    metricColumns: {
      impressions: "N", // Total Stories Reach (Column Q)
      totalViews: "J", // Total Est. Post Views (Column N)
      storyViews: "N", // Total Stories Reach (Column Q)
      postViews: "J", // Total Est. Post Views (Column N)
      totalEngagement: "I", // Total Engagements (Column M)
      engagementRate: "I", // Engagement Rate (Column P)
      dataReviewed: "O", // Total Post Reach (Column R)
      earnedMediaValue: "R", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3", // Total Audience Reach
      totalViews: "'Dashboard Stats'!B3", // Total Views
      storyViews: "'Dashboard Stats'!C3", // Story Views
      postViews: "'Dashboard Stats'!D3", // Post Views
      totalEngagement: "'Dashboard Stats'!A5", // Total Engagements
      engagementRate: "'Dashboard Stats'!B5", // Engagement Rate
      costPerView: "'Dashboard Stats'!C5", // Cost Per View
      costPerEngagement: "'Dashboard Stats'!D5", // Cost Per Engagement
      dataReviewed: "'Dashboard Stats'!A7", // Data Reviewed
      totalContacts: "'Dashboard Stats'!B7", // Total Contacted
      totalAgreed: "'Dashboard Stats'!C7", // Total Agreed
      earnedMediaValue: "'Dashboard Stats'!H11", // Total EMV
      competitorAudienceSize: "'Dashboard Stats'!F4", // Competitor Audience
      marketAudienceSize: "'Dashboard Stats'!G4", // Market Audience
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4",
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4",
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4",
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4",
      totalStories: "'Live Content & Engagement Tracker'!C325", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Influencer Analysis",
    influencerColumns: {
      account: 0, // Column A (Account)
      followers: 1, // Column B (Followers)
      stories: 2, // Column C (Stories)
      storyViews: 3, // Column D (Stories Views)
      postLive: 4, // Column E (Post Live)
      postLikes: 5, // Column F (Likes)
      postComments: 6, // Column G (Comments)
      totalEngagements: 7, // Column H (Engagements)
      postViews: 8, // Column I (Est. Post Views)
      totalStoryViews: 13, // Column N (Total Stories Reach)
      countries: 16, // Column Q (Countries - Ireland/UK)
      country: 17, // Column R (Country - county/region)
    },
    geoFiltering: {
      enabled: true,
      countries: ["Ireland", "United Kingdom"],
      countryByCountries: {
        Ireland: [
          "Antrim",
          "Armagh",
          "Carlow",
          "Cavan",
          "Clare",
          "Cork",
          "Derry",
          "Donegal",
          "Down",
          "Dublin",
          "Fermanagh",
          "Galway",
          "Kerry",
          "Kildare",
          "Kilkenny",
          "Laois",
          "Leitrim",
          "Limerick",
          "Longford",
          "Louth",
          "Mayo",
          "Meath",
          "Monaghan",
          "Offaly",
          "Roscommon",
          "Sligo",
          "Tipperary",
          "Tyrone",
          "Waterford",
          "Westmeath",
          "Wexford",
          "Wicklow",
        ],
        "United Kingdom": [
          "London",
          "Greater Manchester",
          "West Midlands",
          "West Yorkshire",
          "South Yorkshire",
          "Merseyside",
          "Tyne and Wear",
          "Hampshire",
          "Kent",
          "Essex",
          "Lancashire",
          "Surrey",
          "Hertfordshire",
          "Norfolk",
          "Devon",
          "Oxfordshire",
          "Cambridgeshire",
          "Suffolk",
          "Derbyshire",
          "Nottinghamshire",
          "Bristol",
          "Edinburgh",
          "Glasgow",
          "Cardiff",
          "Belfast",
          "Berkshire",
          "Buckinghamshire",
          "Cheshire",
          "Cornwall",
          "Cumbria",
          "Dorset",
          "Durham",
          "East Sussex",
          "Gloucestershire",
          "Leicestershire",
          "Lincolnshire",
          "Newcastle",
          "Northamptonshire",
          "Somerset",
          "Staffordshire",
          "Warwickshire",
          "West Sussex",
          "Wiltshire",
          "Worcestershire",
          "Yorkshire",
          "Scotland",
          "Wales",
          "Northern Ireland",
        ],
      },
    },
  },
  "hair-tools": {
    name: "Hair Tools",
    slug: "hair-tools",
    password: "HairTools2025!",
    googleSheetId: "17PENg3DvQsZyCBL5usGbCc-L01LGbkkMaKlV90RQ5YU",
    driveContentFolderId: "1hNWnhReoj3gVePm_N3_x3WMgnAUu46T-", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/hair-tools-logo.png", // TODO: Add this file to /public
    themeColor: "#F59E0B", // Amber/Gold for Hair Tools
    metricColumns: {
      impressions: "N", // Total Stories Reach (Column Q)
      totalViews: "J", // Total Est. Post Views (Column N)
      storyViews: "N", // Total Stories Reach (Column Q)
      postViews: "J", // Total Est. Post Views (Column N)
      totalEngagement: "I", // Total Engagements (Column M)
      engagementRate: "I", // Engagement Rate (Column P)
      dataReviewed: "O", // Total Post Reach (Column R)
      earnedMediaValue: "R", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3", // Total Audience Reach
      totalViews: "'Dashboard Stats'!B3", // Total Views
      storyViews: "'Dashboard Stats'!C3", // Story Views
      postViews: "'Dashboard Stats'!D3", // Post Views
      totalEngagement: "'Dashboard Stats'!A5", // Total Engagements
      engagementRate: "'Dashboard Stats'!B5", // Engagement Rate
      costPerView: "'Dashboard Stats'!C5", // Cost Per View
      costPerEngagement: "'Dashboard Stats'!D5", // Cost Per Engagement
      dataReviewed: "'Dashboard Stats'!A7", // Data Reviewed
      totalContacts: "'Dashboard Stats'!B7", // Total Contacted
      totalAgreed: "'Dashboard Stats'!C7", // Total Agreed
      earnedMediaValue: "'Dashboard Stats'!H11", // Total EMV
      competitorAudienceSize: "'Dashboard Stats'!F4", // Competitor Audience
      marketAudienceSize: "'Dashboard Stats'!G4", // Market Audience
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4",
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4",
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4",
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4",
      totalStories: "'Live Content & Engagement Tracker'!C39", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 0, // Column A (Account)
      followers: 1, // Column B (Followers)
      stories: 2, // Column C (Stories)
      storyViews: 3, // Column D (Stories Views)
      postLive: 4, // Column E (Post Live)
      postLikes: 5, // Column F (Likes)
      postComments: 6, // Column G (Comments)
      totalEngagements: 7, // Column H (Engagements)
      postViews: 8, // Column I (Est. Post Views)
      totalStoryViews: 13, // Column N (Total Stories Reach)
    },
  },
  gymrace: {
    name: "Gymrace",
    slug: "gymrace",
    password: "Gymrace2025!",
    googleSheetId: "1XK5mT_h2mEax_ytmcCn68649wpkgS-Jcr7DNKmjSuPI",
    driveContentFolderId: "1ltkuc0-8iqCLm14QEXmE9l93LpyVlyyU", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/gymrace-logo.png", // TODO: Add this file to /public
    themeColor: "#10B981", // Emerald green for Gymrace
    metricColumns: {
      impressions: "N", // Total Stories Reach (Column Q)
      totalViews: "J", // Total Est. Post Views (Column N)
      storyViews: "N", // Total Stories Reach (Column Q)
      postViews: "J", // Total Est. Post Views (Column N)
      totalEngagement: "I", // Total Engagements (Column M)
      engagementRate: "I", // Engagement Rate (Column P)
      dataReviewed: "O", // Total Post Reach (Column R)
      earnedMediaValue: "R", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3", // Total Audience Reach
      totalViews: "'Dashboard Stats'!B3", // Total Views
      storyViews: "'Dashboard Stats'!C3", // Story Views
      postViews: "'Dashboard Stats'!D3", // Post Views
      totalEngagement: "'Dashboard Stats'!A5", // Total Engagements
      engagementRate: "'Dashboard Stats'!B5", // Engagement Rate
      costPerView: "'Dashboard Stats'!C5", // Cost Per View
      costPerEngagement: "'Dashboard Stats'!D5", // Cost Per Engagement
      dataReviewed: "'Dashboard Stats'!A7", // Data Reviewed
      totalContacts: "'Dashboard Stats'!B7", // Total Contacted
      totalAgreed: "'Dashboard Stats'!C7", // Total Agreed
      earnedMediaValue: "'Dashboard Stats'!H11", // Total EMV
      competitorAudienceSize: "'Dashboard Stats'!F4", // Competitor Audience
      marketAudienceSize: "'Dashboard Stats'!G4", // Market Audience
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4",
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4",
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4",
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4",
      totalStories: "'Live Content & Engagement Tracker'!C68", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 0, // Column A (Account)
      followers: 1, // Column B (Followers)
      stories: 2, // Column C (Stories)
      storyViews: 3, // Column D (Stories Views)
      postLive: 4, // Column E (Post Live)
      postLikes: 5, // Column F (Likes)
      postComments: 6, // Column G (Comments)
      totalEngagements: 8, // Column H (Engagements)
      postViews: 9, // Column I (Est. Post Views)
      totalStoryViews: 13, // Column N (Total Stories Reach)
    },
  },
  "secret-food-tours": {
    name: "Secret Food Tours",
    slug: "secret-food-tours",
    password: "SecretFoodTours2025!",
    googleSheetId: "120gw6c_xEffiI4Ur5nEDMBoa-1aofoyXfViS8C1BdWo",
    driveContentFolderId: "", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/secret-food-tours-logo.png", // TODO: Add this file to /public
    themeColor: "#EF4444", // Red for Secret Food Tours
    metricColumns: {
      impressions: "O", // Total Stories Reach (Column Q)
      totalViews: "K", // Total Est. Post Views (Column N)
      storyViews: "O", // Total Stories Reach (Column Q)
      postViews: "K", // Total Est. Post Views (Column N)
      totalEngagement: "J", // Total Engagements (Column M)
      engagementRate: "J", // Engagement Rate (Column P)
      dataReviewed: "P", // Total Post Reach (Column R)
      earnedMediaValue: "S", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3", // Total Audience Reach
      totalViews: "'Dashboard Stats'!B3", // Total Views
      storyViews: "'Dashboard Stats'!C3", // Story Views
      postViews: "'Dashboard Stats'!D3", // Post Views
      totalEngagement: "'Dashboard Stats'!A5", // Total Engagements
      engagementRate: "'Dashboard Stats'!B5", // Engagement Rate
      costPerView: "'Dashboard Stats'!C5", // Cost Per View
      costPerEngagement: "'Dashboard Stats'!D5", // Cost Per Engagement
      dataReviewed: "'Dashboard Stats'!A7", // Data Reviewed
      totalContacts: "'Dashboard Stats'!B7", // Total Contacted
      totalAgreed: "'Dashboard Stats'!C7", // Total Agreed
      earnedMediaValue: "'Dashboard Stats'!H11", // Total EMV
      competitorAudienceSize: "'Dashboard Stats'!F4", // Competitor Audience
      marketAudienceSize: "'Dashboard Stats'!G4", // Market Audience
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4",
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4",
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4",
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4",
      totalStories: "'Live Content & Engagement Tracker'!C29", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 1, // Column A (Account)
      followers: 2, // Column B (Followers)
      stories: 3, // Column C (Stories)
      storyViews: 4, // Column D (Stories Views)
      postLive: 5, // Column E (Post Live)
      postLikes: 6, // Column F (Likes)
      postComments: 7, // Column G (Comments)
      totalEngagements: 9, // Column H (Engagements)
      postViews: 10, // Column I (Est. Post Views)
      totalStoryViews: 14, // Column N (Total Stories Reach)
    },
  },
  "gold-crush-cocktails": {
    name: "Gold Crush Cocktails",
    slug: "gold-crush-cocktails",
    password: "GoldCrush2025!",
    googleSheetId: "1E-62xpwS4PoTZqD-L56bOWAt-Wy-7WhLkQ8EV1W9rxQ",
    driveContentFolderId: "", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/gold-crush-cocktails-logo.png", // TODO: Add this file to /public
    themeColor: "#D97706", // Gold/Amber for Gold Crush Cocktails
    metricColumns: {
      impressions: "N", // Total Stories Reach (Column Q)
      totalViews: "J", // Total Est. Post Views (Column N)
      storyViews: "N", // Total Stories Reach (Column Q)
      postViews: "J", // Total Est. Post Views (Column N)
      totalEngagement: "I", // Total Engagements (Column M)
      engagementRate: "I", // Engagement Rate (Column P)
      dataReviewed: "O", // Total Post Reach (Column R)
      earnedMediaValue: "R", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3", // Total Audience Reach
      totalViews: "'Dashboard Stats'!B3", // Total Views
      storyViews: "'Dashboard Stats'!C3", // Story Views
      postViews: "'Dashboard Stats'!D3", // Post Views
      totalEngagement: "'Dashboard Stats'!A5", // Total Engagements
      engagementRate: "'Dashboard Stats'!B5", // Engagement Rate
      costPerView: "'Dashboard Stats'!C5", // Cost Per View
      costPerEngagement: "'Dashboard Stats'!D5", // Cost Per Engagement
      dataReviewed: "'Dashboard Stats'!A7", // Data Reviewed
      totalContacts: "'Dashboard Stats'!B7", // Total Contacted
      totalAgreed: "'Dashboard Stats'!C7", // Total Agreed
      earnedMediaValue: "'Dashboard Stats'!H11", // Total EMV
      competitorAudienceSize: "'Dashboard Stats'!F4", // Competitor Audience
      marketAudienceSize: "'Dashboard Stats'!G4", // Market Audience
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4",
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4",
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4",
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4",
      totalStories: "'Live Content & Engagement Tracker'!C13", // Total Stories from totals row
    },
    hardcodedMetrics: {
      totalStories: 0,
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 0, // Column A (Account)
      followers: 1, // Column B (Followers)
      stories: 2, // Column C (Stories)
      storyViews: 3, // Column D (Stories Views)
      postLive: 4, // Column E (Post Live)
      postLikes: 5, // Column F (Likes)
      postComments: 6, // Column G (Comments)
      totalEngagements: 7, // Column H (Engagements)
      postViews: 8, // Column I (Est. Post Views)
      totalStoryViews: 13, // Column N (Total Stories Reach)
    },
  },
  "headquarters-hair-transplants": {
    name: "HeadQuarters Hair Transplants",
    slug: "headquarters-hair-transplants",
    password: "HeadQuarters2025!",
    googleSheetId: "169M3Ngpg67Nw-5-5EKAdVBagYlJgDDnbaiI9J1LtuEw",
    driveContentFolderId: "", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/headquarters-hair-transplants-logo.png", // TODO: Add this file to /public
    themeColor: "#0891B2", // Cyan/Teal for HeadQuarters
    metricColumns: {
      impressions: "O", // Total Stories Reach (Column Q)
      totalViews: "K", // Total Est. Post Views (Column N)
      storyViews: "O", // Total Stories Reach (Column Q)
      postViews: "K", // Total Est. Post Views (Column N)
      totalEngagement: "J", // Total Engagements (Column M)
      engagementRate: "J", // Engagement Rate (Column P)
      dataReviewed: "P", // Total Post Reach (Column R)
      earnedMediaValue: "S", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3", // Total Audience Reach
      totalViews: "'Dashboard Stats'!B3", // Total Views
      storyViews: "'Dashboard Stats'!C3", // Story Views
      postViews: "'Dashboard Stats'!D3", // Post Views
      totalEngagement: "'Dashboard Stats'!A5", // Total Engagements
      engagementRate: "'Dashboard Stats'!B5", // Engagement Rate
      costPerView: "'Dashboard Stats'!C5", // Cost Per View
      costPerEngagement: "'Dashboard Stats'!D5", // Cost Per Engagement
      dataReviewed: "'Dashboard Stats'!A7", // Data Reviewed
      totalContacts: "'Dashboard Stats'!B7", // Total Contacted
      totalAgreed: "'Dashboard Stats'!C7", // Total Agreed
      earnedMediaValue: "'Dashboard Stats'!H11", // Total EMV
      competitorAudienceSize: "'Dashboard Stats'!F4", // Competitor Audience
      marketAudienceSize: "'Dashboard Stats'!G4", // Market Audience
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4",
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4",
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4",
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4",
      totalStories: "'Live Content & Engagement Tracker'!C12", // Total Stories from totals row
    },
    hardcodedMetrics: {
      totalStories: 0,
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 1, // Column C (Account)
      followers: 2, // Column D (Followers)
      stories: 3, // Column E (Stories)
      storyViews: 4, // Column F (Stories Views)
      postLive: 5, // Column H (Post Live)
      postLikes: 6, // Column I (Likes)
      postComments: 7, // Column J (Comments)
      totalEngagements: 9, // Column M (Engagements)
      postViews: 10, // Column N (Est. Post Views)
      totalStoryViews: 14, // Column Q (Total Stories Reach)
    },
  },
  "kingsley-harper": {
    name: "Kingsley & Harper",
    slug: "kingsley-harper",
    password: "KingsleyHarper2025!",
    googleSheetId: "1Q2CvCf9_j3oRMqV36szv0VcRsft2v7A-vS1X1ommxYE",
    driveContentFolderId: "", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/kingsley-harper-logo.png", // TODO: Add this file to /public
    themeColor: "#1E40AF", // Navy Blue for Kingsley & Harper
    metricColumns: {
      impressions: "N", // Total Stories Reach (Column Q)
      totalViews: "I", // Total Est. Post Views (Column N)
      storyViews: "N", // Total Stories Reach (Column Q)
      postViews: "I", // Total Est. Post Views (Column N)
      totalEngagement: "H", // Total Engagements (Column M)
      engagementRate: "H", // Engagement Rate (Column P)
      dataReviewed: "M", // Total Post Reach (Column R)
      earnedMediaValue: "Q", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3", // Total Audience Reach
      totalViews: "'Dashboard Stats'!B3", // Total Views
      storyViews: "'Dashboard Stats'!C3", // Story Views
      postViews: "'Dashboard Stats'!D3", // Post Views
      totalEngagement: "'Dashboard Stats'!A5", // Total Engagements
      engagementRate: "'Dashboard Stats'!B5", // Engagement Rate
      costPerView: "'Dashboard Stats'!C5", // Cost Per View
      costPerEngagement: "'Dashboard Stats'!D5", // Cost Per Engagement
      dataReviewed: "'Dashboard Stats'!A7", // Data Reviewed
      totalContacts: "'Dashboard Stats'!B7", // Total Contacted
      totalAgreed: "'Dashboard Stats'!C7", // Total Agreed
      earnedMediaValue: "'Dashboard Stats'!H11", // Total EMV
      competitorAudienceSize: "'Dashboard Stats'!F4", // Competitor Audience
      marketAudienceSize: "'Dashboard Stats'!G4", // Market Audience
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4",
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4",
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4",
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4",
      totalStories: "'Live Content & Engagement Tracker'!C30", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 0, // Column C (Account)
      followers: 1, // Column D (Followers)
      stories: 2, // Column E (Stories)
      storyViews: 3, // Column F (Stories Views)
      postLive: 4, // Column H (Post Live)
      postLikes: 5, // Column I (Likes)
      postComments: 6, // Column J (Comments)
      totalEngagements: 8, // Column M (Engagements)
      postViews: 9, // Column N (Est. Post Views)
      totalStoryViews: 14, // Column Q (Total Stories Reach)
    },
  },
  cadello: {
    name: "Cadello",
    slug: "cadello",
    password: "Cadello2025!",
    googleSheetId: "1f7_Y05fKBO26jOo3w_UbbtremZwX4J5QJo-6f_djFxo",
    driveContentFolderId: "h_jA5ihS39TY7qksx-nWYs8gYzZxsekz", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/cadello-logo.png", // TODO: Add this file to /public
    themeColor: "#BE185D", // Rose/Pink for Cadello
    metricColumns: {
      impressions: "N", // Total Stories Reach (Column Q)
      totalViews: "J", // Total Est. Post Views (Column N)
      storyViews: "N", // Total Stories Reach (Column Q)
      postViews: "J", // Total Est. Post Views (Column N)
      totalEngagement: "I", // Total Engagements (Column M)
      engagementRate: "I", // Engagement Rate (Column P)
      dataReviewed: "O", // Total Post Reach (Column R)
      earnedMediaValue: "S", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3", // Total Audience Reach
      totalViews: "'Dashboard Stats'!B3", // Total Views
      storyViews: "'Dashboard Stats'!C3", // Story Views
      postViews: "'Dashboard Stats'!D3", // Post Views
      totalEngagement: "'Dashboard Stats'!A5", // Total Engagements
      engagementRate: "'Dashboard Stats'!B5", // Engagement Rate
      costPerView: "'Dashboard Stats'!C5", // Cost Per View
      costPerEngagement: "'Dashboard Stats'!D5", // Cost Per Engagement
      dataReviewed: "'Dashboard Stats'!A7", // Data Reviewed
      totalContacts: "'Dashboard Stats'!B7", // Total Contacted
      totalAgreed: "'Dashboard Stats'!C7", // Total Agreed
      earnedMediaValue: "'Dashboard Stats'!H11", // Total EMV
      competitorAudienceSize: "'Dashboard Stats'!F4", // Competitor Audience
      marketAudienceSize: "'Dashboard Stats'!G4", // Market Audience
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4",
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4",
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4",
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4",
      totalStories: "'Live Content & Engagement Tracker'!C128", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 0, // Column A (Account)
      followers: 1, // Column B (Followers)
      stories: 2, // Column C (Stories)
      storyViews: 3, // Column D (Stories Views)
      postLive: 4, // Column E (Post Live)
      postLikes: 5, // Column F (Likes)
      postComments: 6, // Column G (Comments)
      totalEngagements: 7, // Column H (Engagements)
      postViews: 8, // Column I (Est. Post Views)
      totalStoryViews: 13, // Column N (Total Stories Reach)
    },
  },
  "vinci-hair-clinic": {
    name: "Vinci Hair Clinic",
    slug: "vinci-hair-clinic",
    password: "VinciHairClinic2025!",
    googleSheetId: "1zZSmW67jJmj3tZruAiAZrrc3_SfzA8eM-VbkYRFerfY",
    driveContentFolderId: "1jd1U1eg0GWXnJEbNyuWFPQ0sEo33ZBEW", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/vinci-hair-clinic-logo.png", // TODO: Add this file to /public
    themeColor: "#475569", // Slate for Vinci Hair Clinic
    metricColumns: {
      impressions: "N", // Total Stories Reach (Column Q)
      totalViews: "J", // Total Est. Post Views (Column N)
      storyViews: "N", // Total Stories Reach (Column Q)
      postViews: "J", // Total Est. Post Views (Column N)
      totalEngagement: "I", // Total Engagements (Column M)
      engagementRate: "I", // Engagement Rate (Column P)
      dataReviewed: "O", // Total Post Reach (Column R)
      earnedMediaValue: "S", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3", // Total Audience Reach
      totalViews: "'Dashboard Stats'!B3", // Total Views
      storyViews: "'Dashboard Stats'!C3", // Story Views
      postViews: "'Dashboard Stats'!D3", // Post Views
      totalEngagement: "'Dashboard Stats'!A5", // Total Engagements
      engagementRate: "'Dashboard Stats'!B5", // Engagement Rate
      costPerView: "'Dashboard Stats'!C5", // Cost Per View
      costPerEngagement: "'Dashboard Stats'!D5", // Cost Per Engagement
      dataReviewed: "'Dashboard Stats'!A7", // Data Reviewed
      totalContacts: "'Dashboard Stats'!B7", // Total Contacted
      totalAgreed: "'Dashboard Stats'!C7", // Total Agreed
      earnedMediaValue: "'Dashboard Stats'!H11", // Total EMV
      competitorAudienceSize: "'Dashboard Stats'!F4", // Competitor Audience
      marketAudienceSize: "'Dashboard Stats'!G4", // Market Audience
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4",
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4",
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4",
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4",
      totalStories: "'Live Content & Engagement Tracker'!C40", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 0, // Column A (Account)
      followers: 1, // Column B (Followers)
      stories: 2, // Column C (Stories)
      storyViews: 3, // Column D (Stories Views)
      postLive: 4, // Column E (Post Live)
      postLikes: 5, // Column F (Likes)
      postComments: 6, // Column G (Comments)
      totalEngagements: 7, // Column H (Engagements)
      postViews: 8, // Column I (Est. Post Views)
      totalStoryViews: 13, // Column N (Total Stories Reach)
    },
  },
  "cole-and-mason": {
    name: "Cole & Mason",
    slug: "cole-and-mason",
    password: "ColeAndMason2025!",
    googleSheetId: "1QcXBQPlE52hy-nooPe0ix0ny1CF_bh28QSyagLDQEZs",
    driveContentFolderId: "11iYpnntdCKoPEjhVtiLp0i2TfDnXbaOx", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/cole-and-mason-logo.png", // TODO: Add this file to /public
    themeColor: "#4B5563", // Gray for Cole & Mason
    metricColumns: {
      impressions: "O", // Total Stories Reach (Column Q)
      totalViews: "J", // Total Est. Post Views (Column N)
      storyViews: "O", // Total Stories Reach (Column Q)
      postViews: "J", // Total Est. Post Views (Column N)
      totalEngagement: "I", // Total Engagements (Column M)
      engagementRate: "I", // Engagement Rate (Column P)
      dataReviewed: "N", // Total Post Reach (Column R)
      earnedMediaValue: "R", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3", // Total Audience Reach
      totalViews: "'Dashboard Stats'!B3", // Total Views
      storyViews: "'Dashboard Stats'!C3", // Story Views
      postViews: "'Dashboard Stats'!D3", // Post Views
      totalEngagement: "'Dashboard Stats'!A5", // Total Engagements
      engagementRate: "'Dashboard Stats'!B5", // Engagement Rate
      costPerView: "'Dashboard Stats'!C5", // Cost Per View
      costPerEngagement: "'Dashboard Stats'!D5", // Cost Per Engagement
      dataReviewed: "'Dashboard Stats'!A7", // Data Reviewed
      totalContacts: "'Dashboard Stats'!B7", // Total Contacted
      totalAgreed: "'Dashboard Stats'!C7", // Total Agreed
      earnedMediaValue: "'Dashboard Stats'!H11", // Total EMV
      competitorAudienceSize: "'Dashboard Stats'!F4", // Competitor Audience
      marketAudienceSize: "'Dashboard Stats'!G4", // Market Audience
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4",
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4",
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4",
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4",
      totalStories: "'Live Content & Engagement Tracker'!C1911", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "UK Live Content/Engagement Tracker",
    influencerColumns: {
      account: 1, // Column C (Account)
      followers: 2, // Column D (Followers)
      stories: 3, // Column E (Stories)
      storyViews: 4, // Column F (Stories Views)
      postLive: 5, // Column H (Post Live)
      postLikes: 6, // Column I (Likes)
      postComments: 7, // Column J (Comments)
      totalEngagements: 8, // Column M (Engagements)
      postViews: 9, // Column N (Est. Post Views)
      totalStoryViews: 11, // Column Q (Total Stories Reach)
    },
  },
  "instant-brands-uk": {
    name: "Instant Brands UK",
    slug: "instant-brands-uk",
    password: "InstantBrandsUK2025!",
    googleSheetId: "1KzicvgCINCSjEl5td-4GKxOZ_mkA1bX3UoIJQpbBtQ8",
    driveContentFolderId: "1xgxlrpYUcOE5CjqbEHT1KTUN8we3v8AY", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/instant-brands-logo.png", // TODO: Add this file to /public
    themeColor: "#E11D48", // Red/Rose for Instant Brands
    metricColumns: {
      impressions: "N", // Total Stories Reach (Column Q)
      totalViews: "J", // Total Est. Post Views (Column N)
      storyViews: "N", // Total Stories Reach (Column Q)
      postViews: "J", // Total Est. Post Views (Column N)
      totalEngagement: "I", // Total Engagements (Column M)
      engagementRate: "I", // Engagement Rate (Column P)
      dataReviewed: "O", // Total Post Reach (Column R)
      earnedMediaValue: "S", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3", // Total Audience Reach
      totalViews: "'Dashboard Stats'!B3", // Total Views
      storyViews: "'Dashboard Stats'!C3", // Story Views
      postViews: "'Dashboard Stats'!D3", // Post Views
      totalEngagement: "'Dashboard Stats'!A5", // Total Engagements
      engagementRate: "'Dashboard Stats'!B5", // Engagement Rate
      costPerView: "'Dashboard Stats'!C5", // Cost Per View
      costPerEngagement: "'Dashboard Stats'!D5", // Cost Per Engagement
      dataReviewed: "'Dashboard Stats'!A7", // Data Reviewed
      totalContacts: "'Dashboard Stats'!B7", // Total Contacted
      totalAgreed: "'Dashboard Stats'!C7", // Total Agreed
      earnedMediaValue: "'Dashboard Stats'!H11", // Total EMV
      competitorAudienceSize: "'Dashboard Stats'!F4", // Competitor Audience
      marketAudienceSize: "'Dashboard Stats'!G4", // Market Audience
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4",
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4",
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4",
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4",
      totalStories: "'Live Content & Engagement Tracker'!C1106", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 0, // Column A (Account)
      followers: 1, // Column B (Followers)
      stories: 2, // Column C (Stories)
      storyViews: 3, // Column D (Stories Views)
      postLive: 4, // Column E (Post Live)
      postLikes: 5, // Column F (Likes)
      postComments: 6, // Column G (Comments)
      totalEngagements: 7, // Column H (Engagements)
      postViews: 8, // Column I (Est. Post Views)
      totalStoryViews: 13, // Column N (Total Stories Reach)
    },
  },
  "sons-de": {
    name: "Sons DE",
    slug: "sons-de",
    password: "SonsDE2025!",
    googleSheetId: "1Ej1_438lUAngtyHmcUAiPj-Twgk_ehrnhj3jj_p0Al0",
    driveContentFolderId: "", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/sons-uk-logo.png", // Reusing UK logo
    themeColor: "#3B82F6", // Blue for Sons
    metricColumns: {
      impressions: "J", // Total Stories Reach (Column Q)
      totalViews: "I", // Total Est. Post Views (Column N)
      storyViews: "J", // Total Stories Reach (Column Q)
      postViews: "I", // Total Est. Post Views (Column N)
      totalEngagement: "H", // Total Engagements (Column M)
      engagementRate: "H", // Engagement Rate (Column P)
      dataReviewed: "K", // Total Post Reach (Column R)
      earnedMediaValue: "U", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3", // Total Audience Reach
      totalViews: "'Dashboard Stats'!B3", // Total Views
      storyViews: "'Dashboard Stats'!C3", // Story Views
      postViews: "'Dashboard Stats'!D3", // Post Views
      totalEngagement: "'Dashboard Stats'!A5", // Total Engagements
      engagementRate: "'Dashboard Stats'!B5", // Engagement Rate
      costPerView: "'Dashboard Stats'!C5", // Cost Per View
      costPerEngagement: "'Dashboard Stats'!D5", // Cost Per Engagement
      dataReviewed: "'Dashboard Stats'!A7", // Data Reviewed
      totalContacts: "'Dashboard Stats'!B7", // Total Contacted
      totalAgreed: "'Dashboard Stats'!C7", // Total Agreed
      earnedMediaValue: "'Dashboard Stats'!H11", // Total EMV
      competitorAudienceSize: "'Dashboard Stats'!F4", // Competitor Audience
      marketAudienceSize: "'Dashboard Stats'!G4", // Market Audience
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4",
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4",
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4",
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4",
      totalStories: "'Live Engagement Tracker'!C2638", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Engagement Tracker",
    influencerColumns: {
      account: 0, // Column A (Account)
      followers: 1, // Column B (Followers)
      stories: 2, // Column C (Stories)
      storyViews: 3, // Column D (Stories Views)
      postLive: 4, // Column E (Post Live)
      postLikes: 5, // Column F (Likes)
      postComments: 6, // Column G (Comments)
      totalEngagements: 7, // Column H (Engagements)
      postViews: 8, // Column I (Est. Post Views)
      totalStoryViews: 9, // Column N (Total Stories Reach)
    },
  },
  growers: {
    name: "Growers",
    slug: "growers", // keeping slug as requested, but name as per sheet title hint? Or standardizing on Growers? User said "Growers". I'll use Fresh & Naked as name if that's the brand, or "Growers". Let's stick to "Growers" but maybe "Fresh & Naked" is the brand. I'll use "Fresh & Naked" as display name as it looks better. Actually, user said "Growers", let's check if I should use "Growers" as name. I will Use "Growers (Fresh & Naked)" or just "Fresh & Naked". Let's go with "Fresh & Naked" based on sheet content "FRESH AND NAKED".
    password: "Growers2025!",
    googleSheetId: "1OtvXWfg56xi8n1lyOK7Dh3ns9WDfxQL0XfsjZXifSKg",
    driveContentFolderId: "11W_v2JmYubPzSbTSi8z9UHYXSgOBT8sR", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/fresh-and-naked-logo.png", // Placeholder
    themeColor: "#16A34A", // Green
    metricColumns: {
      impressions: "O", // Total Stories Reach (Column Q)
      totalViews: "J", // Total Est. Post Views (Column N)
      storyViews: "O", // Total Stories Reach (Column Q)
      postViews: "J", // Total Est. Post Views (Column N)
      totalEngagement: "I", // Total Engagements (Column M)
      engagementRate: "I", // Engagement Rate (Column P)
      dataReviewed: "O", // Total Post Reach (Column R)
      earnedMediaValue: "R", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3", // Total Audience Reach
      totalViews: "'Dashboard Stats'!B3", // Total Views
      storyViews: "'Dashboard Stats'!C3", // Story Views
      postViews: "'Dashboard Stats'!D3", // Post Views
      totalEngagement: "'Dashboard Stats'!A5", // Total Engagements
      engagementRate: "'Dashboard Stats'!B5", // Engagement Rate
      costPerView: "'Dashboard Stats'!C5", // Cost Per View
      costPerEngagement: "'Dashboard Stats'!D5", // Cost Per Engagement
      dataReviewed: "'Dashboard Stats'!A7", // Data Reviewed
      totalContacts: "'Dashboard Stats'!B7", // Total Contacted
      totalAgreed: "'Dashboard Stats'!C7", // Total Agreed
      earnedMediaValue: "'Dashboard Stats'!H11", // Total EMV
      competitorAudienceSize: "'Dashboard Stats'!F4", // Competitor Audience
      marketAudienceSize: "'Dashboard Stats'!G4", // Market Audience
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4",
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4",
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4",
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4",
      totalStories: "'Live Content & Engagement Tracker'!C283", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 0, // Column A (Account)
      followers: 1, // Column B (Followers)
      stories: 2, // Column C (Stories)
      storyViews: 3, // Column D (Stories Views)
      postLive: 4, // Column E (Post Live)
      postLikes: 5, // Column F (Likes)
      postComments: 6, // Column G (Comments)
      totalEngagements: 7, // Column H (Engagements)
      postViews: 8, // Column I (Est. Post Views)
      totalStoryViews: 13, // Column N (Total Stories Reach)
    },
  },
  "pan-euro-foods": {
    name: "Pan Euro Foods",
    slug: "pan-euro-foods",
    password: "PanEuroFoods2025!",
    googleSheetId: "1VeTZNScJJEjm7Nw_SW38qSS1RLjbw5xaABkTPKYaXF0",
    driveContentFolderId: "1OZKT3_F22Hc3z-4Bkndq4QA-qbF3EZ6g", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/pan-euro-foods-logo.png", // Placeholder
    themeColor: "#0EA5E9", // Sky Blue
    metricColumns: {
      impressions: "O", // Total Stories Reach (Column Q)
      totalViews: "J", // Total Est. Post Views (Column N)
      storyViews: "O", // Total Stories Reach (Column Q)
      postViews: "J", // Total Est. Post Views (Column N)
      totalEngagement: "I", // Total Engagements (Column M)
      engagementRate: "I", // Engagement Rate (Column P)
      dataReviewed: "O", // Total Post Reach (Column R)
      earnedMediaValue: "R", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3", // Total Audience Reach
      totalViews: "'Dashboard Stats'!B3", // Total Views
      storyViews: "'Dashboard Stats'!C3", // Story Views
      postViews: "'Dashboard Stats'!D3", // Post Views
      totalEngagement: "'Dashboard Stats'!A5", // Total Engagements
      engagementRate: "'Dashboard Stats'!B5", // Engagement Rate
      costPerView: "'Dashboard Stats'!C5", // Cost Per View
      costPerEngagement: "'Dashboard Stats'!D5", // Cost Per Engagement
      dataReviewed: "'Dashboard Stats'!A7", // Data Reviewed
      totalContacts: "'Dashboard Stats'!B7", // Total Contacted
      totalAgreed: "'Dashboard Stats'!C7", // Total Agreed
      earnedMediaValue: "'Dashboard Stats'!H11", // Total EMV
      competitorAudienceSize: "'Dashboard Stats'!F4", // Competitor Audience
      marketAudienceSize: "'Dashboard Stats'!G4", // Market Audience
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4", // Competitor Audience Coverage +1
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4", // Competitor Audience Coverage +3
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4", // Market Audience Coverage
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4", // Market Audience Coverage +3
      totalPosts: "'Dashboard Stats'!F17", // Total Posts (Pieces of Content)
      totalStories: "'Dashboard Stats'!G17", // Total Stories (Pieces of Content)
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 0, // Column A (Account)
      followers: 1, // Column B (Followers)
      stories: 2, // Column C (Stories)
      storyViews: 3, // Column D (Stories Views)
      postLive: 4, // Column E (Post Live)
      postLikes: 5, // Column F (Likes)
      postComments: 6, // Column G (Comments)
      totalEngagements: 7, // Column H (Engagements)
      postViews: 8, // Column I (Est. Post Views)
      totalStoryViews: 13, // Column N (Total Stories Reach)
    },
  },
  "freya-rose": {
    name: "Freya Rose",
    slug: "freya-rose",
    password: "FreyaRose2025!",
    googleSheetId: "  ",
    driveContentFolderId: "", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/freya-rose-logo.png", // Placeholder
    themeColor: "#D8B4E2", // Lilac/Lavender
    metricColumns: {
      impressions: "O", // Total Stories Reach (Column Q)
      totalViews: "J", // Total Est. Post Views (Column N)
      storyViews: "O", // Total Stories Reach (Column Q)
      postViews: "J", // Total Est. Post Views (Column N)
      totalEngagement: "I", // Total Engagements (Column M)
      engagementRate: "I", // Engagement Rate (Column P)
      dataReviewed: "O", // Total Post Reach (Column R)
      earnedMediaValue: "R", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3", // Total Audience Reach
      totalViews: "'Dashboard Stats'!B3", // Total Views
      storyViews: "'Dashboard Stats'!C3", // Story Views
      postViews: "'Dashboard Stats'!D3", // Post Views
      totalEngagement: "'Dashboard Stats'!A5", // Total Engagements
      engagementRate: "'Dashboard Stats'!B5", // Engagement Rate
      costPerView: "'Dashboard Stats'!C5", // Cost Per View
      costPerEngagement: "'Dashboard Stats'!D5", // Cost Per Engagement
      dataReviewed: "'Dashboard Stats'!A7", // Data Reviewed
      totalContacts: "'Dashboard Stats'!B7", // Total Contacted
      totalAgreed: "'Dashboard Stats'!C7", // Total Agreed
      earnedMediaValue: "'Dashboard Stats'!H11", // Total EMV
      competitorAudienceSize: "'Dashboard Stats'!F4", // Competitor Audience
      marketAudienceSize: "'Dashboard Stats'!G4", // Market Audience
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4",
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4",
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4",
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4",
      totalStories: "'Live Content & Engagement Tracker'!C25", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 0, // Column A (Account)
      followers: 1, // Column B (Followers)
      stories: 2, // Column C (Stories)
      storyViews: 3, // Column D (Stories Views)
      postLive: 4, // Column E (Post Live)
      postLikes: 5, // Column F (Likes)
      postComments: 6, // Column G (Comments)
      totalEngagements: 7, // Column H (Engagements)
      postViews: 8, // Column I (Est. Post Views)
      totalStoryViews: 13, // Column N (Total Stories Reach)
    },
  },
  hexmoor: {
    name: "Hexmoor",
    slug: "hexmoor",
    password: "Hexmoor2025!",
    googleSheetId: "1BdDNQ2CMg6IyLTWfoCjbWTlDHXZFNJ3amDendu6r1mc",
    driveContentFolderId: "1iuZuxrZHcL-fIxLiFQm_AiGuVf5xC6V0", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/hexmoor-logo.png", // Placeholder
    themeColor: "#ca8a04", // Yellow/Gold
    metricColumns: {
      impressions: "O", // Total Stories Reach (Column Q)
      totalViews: "K", // Total Est. Post Views (Column N)
      storyViews: "O", // Total Stories Reach (Column Q)
      postViews: "K", // Total Est. Post Views (Column N)
      totalEngagement: "J", // Total Engagements (Column M)
      engagementRate: "J", // Engagement Rate (Column P)
      dataReviewed: "P", // Total Post Reach (Column R)
      earnedMediaValue: "S", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3", // Total Audience Reach
      totalViews: "'Dashboard Stats'!B3", // Total Views
      storyViews: "'Dashboard Stats'!C3", // Story Views
      postViews: "'Dashboard Stats'!D3", // Post Views
      totalEngagement: "'Dashboard Stats'!A5", // Total Engagements
      engagementRate: "'Dashboard Stats'!B5", // Engagement Rate
      costPerView: "'Dashboard Stats'!C5", // Cost Per View
      costPerEngagement: "'Dashboard Stats'!D5", // Cost Per Engagement
      dataReviewed: "'Dashboard Stats'!A7", // Data Reviewed
      totalContacts: "'Dashboard Stats'!B7", // Total Contacted
      totalAgreed: "'Dashboard Stats'!C7", // Total Agreed
      earnedMediaValue: "'Dashboard Stats'!H11", // Total EMV
      competitorAudienceSize: "'Dashboard Stats'!F4", // Competitor Audience
      marketAudienceSize: "'Dashboard Stats'!G4", // Market Audience
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4",
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4",
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4",
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4",
      totalStories: "'Live Content & Engagement Tracker'!C70", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 1, // Column C (Account)
      followers: 2, // Column D (Followers)
      stories: 3, // Column E (Stories)
      storyViews: 4, // Column F (Stories Views)
      postLive: 5, // Column H (Post Live)
      postLikes: 6, // Column I (Likes)
      postComments: 7, // Column J (Comments)
      totalEngagements: 9, // Column M (Engagements)
      postViews: 10, // Column N (Est. Post Views)
      totalStoryViews: 14, // Column Q (Total Stories Reach)
    },
  },
  "ruta-maya": {
    name: "Ruta Maya",
    slug: "ruta-maya",
    password: "RutaMaya2025!",
    googleSheetId: "1obYXi8TDbAJa3Hv6eRhxThDE0pMO91f-UtvfX5hnZ4Q",
    driveContentFolderId: "1gjKQjZLlNb_-xONefU06HcijHbOFWTID", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/ruta-maya-logo.png", // Placeholder
    themeColor: "#10B981", // Emerald/Green
    metricColumns: {
      impressions: "N", // Total Stories Reach (Column Q)
      totalViews: "J", // Total Est. Post Views (Column N)
      storyViews: "N", // Total Stories Reach (Column Q)
      postViews: "J", // Total Est. Post Views (Column N)
      totalEngagement: "I", // Total Engagements (Column M)
      engagementRate: "I", // Engagement Rate (Column P)
      dataReviewed: "O", // Total Post Reach (Column R)
      earnedMediaValue: "R", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'Dashboard Stats'!A3", // Total Audience Reach
      totalViews: "'Dashboard Stats'!B3", // Total Views
      storyViews: "'Dashboard Stats'!C3", // Story Views
      postViews: "'Dashboard Stats'!D3", // Post Views
      totalEngagement: "'Dashboard Stats'!A5", // Total Engagements
      engagementRate: "'Dashboard Stats'!B5", // Engagement Rate
      costPerView: "'Dashboard Stats'!C5", // Cost Per View
      costPerEngagement: "'Dashboard Stats'!D5", // Cost Per Engagement
      dataReviewed: "'Dashboard Stats'!A7", // Data Reviewed
      totalContacts: "'Dashboard Stats'!B7", // Total Contacted
      totalAgreed: "'Dashboard Stats'!C7", // Total Agreed
      earnedMediaValue: "'Dashboard Stats'!H11", // Total EMV
      competitorAudienceSize: "'Dashboard Stats'!F4", // Competitor Audience
      marketAudienceSize: "'Dashboard Stats'!G4", // Market Audience
      percentageCompetitorAudienceCoverage: "'Dashboard Stats'!H4",
      percentageCompetitorAudienceCoverage2: "'Dashboard Stats'!I4",
      percentageMarketAudienceCoverage: "'Dashboard Stats'!J4",
      percentageMarketAudienceCoverage2: "'Dashboard Stats'!K4",
      totalStories: "'Live Content & Engagement Tracker'!C49", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 0, // Column A (Account)
      followers: 1, // Column B (Followers)
      stories: 2, // Column C (Stories)
      storyViews: 3, // Column D (Stories Views)
      postLive: 4, // Column E (Post Live)
      postLikes: 5, // Column F (Likes)
      postComments: 6, // Column G (Comments)
      totalEngagements: 7, // Column H (Engagements)
      postViews: 8, // Column I (Est. Post Views)
      totalStoryViews: 13, // Column N (Total Stories Reach)
    },
  },
  "ten-tops": {
    name: "Ten Tops",
    slug: "ten-tops",
    password: "TenTops2025!",
    googleSheetId: "1DynvIA2z2G7XL3TfaKJT_BQ2skyY6YOt3rs6J81UKpc",
    driveContentFolderId: "10_mxTZu8zuCwDS4soosaQ4iea4jOlsr7", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/ten-tops-logo.png", // TODO: Add this file to /public
    themeColor: "#14B8A6", // Teal
    currency: "AUD",
    metricColumns: {
      impressions: "Q", // Total Stories Reach (Column Q)
      totalViews: "M", // Total Est. Post Views (Column N)
      storyViews: "Q", // Total Stories Reach (Column Q)
      postViews: "M", // Total Est. Post Views (Column N)
      totalEngagement: "L", // Total Engagements (Column M)
      engagementRate: "L", // Engagement Rate (Column P)
      dataReviewed: "R", // Total Post Reach (Column R)
      earnedMediaValue: "U", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'DASHBOARD'!A3", // Total Audience Reach
      totalViews: "'DASHBOARD'!B3", // Total Views
      storyViews: "'DASHBOARD'!C3", // Story Views
      postViews: "'DASHBOARD'!D3", // Post Views
      totalEngagement: "'DASHBOARD'!A5", // Total Engagements
      engagementRate: "'DASHBOARD'!B5", // Engagement Rate
      costPerView: "'DASHBOARD'!C5", // Cost Per View
      costPerEngagement: "'DASHBOARD'!D5", // Cost Per Engagement
      dataReviewed: "'DASHBOARD'!A7", // Data Reviewed
      totalContacts: "'DASHBOARD'!B7", // Total Contacted
      totalAgreed: "'DASHBOARD'!C7", // Total Agreed
      earnedMediaValue: "'DASHBOARD'!H3", // Total EMV
      competitorAudienceSize: "'DASHBOARD'!C12", // Competitor Audience
      marketAudienceSize: "'DASHBOARD'!D12", // Market Audience
      totalStories: "'Live Content & Engagement Tracker'!F339", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 3, // Column C (Account)
      followers: 4, // Column D (Followers)
      stories: 5, // Column E (Stories)
      storyViews: 6, // Column F (Stories Views)
      postLive: 7, // Column H (Post Live)
      postLikes: 8, // Column I (Likes)
      postComments: 9, // Column J (Comments)
      totalEngagements: 11, // Column M (Engagements)
      postViews: 12, // Column N (Est. Post Views)
      totalStoryViews: 16, // Column Q (Total Stories Reach)
    },
  },
  "flying-tiger": {
    name: "Flying Tiger",
    slug: "flying-tiger",
    password: "FlyingTiger2025!",
    googleSheetId: "1KETYUT_i7A_VIrUJ4IEqYk_ErQ1ijywm-ELOFMqU8bU",
    driveContentFolderId: "1G5Okpa9wL6ZwfCYpJB5xrUZaYx4eihKB", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/flying-tiger-logo.png", // TODO: Add this file to /public
    themeColor: "#F97316", // Orange
    currency: "AUD",
    metricColumns: {
      impressions: "Q", // Total Stories Reach (Column Q)
      totalViews: "M", // Total Est. Post Views (Column N)
      storyViews: "Q", // Total Stories Reach (Column Q)
      postViews: "M", // Total Est. Post Views (Column N)
      totalEngagement: "L", // Total Engagements (Column M)
      engagementRate: "L", // Engagement Rate (Column P)
      dataReviewed: "R", // Total Post Reach (Column R)
      earnedMediaValue: "U", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'DASHBOARD'!A3", // Total Audience Reach
      totalViews: "'DASHBOARD'!B3", // Total Views
      storyViews: "'DASHBOARD'!C3", // Story Views
      postViews: "'DASHBOARD'!D3", // Post Views
      totalEngagement: "'DASHBOARD'!A5", // Total Engagements
      engagementRate: "'DASHBOARD'!B5", // Engagement Rate
      costPerView: "'DASHBOARD'!C5", // Cost Per View
      costPerEngagement: "'DASHBOARD'!D5", // Cost Per Engagement
      dataReviewed: "'DASHBOARD'!A7", // Data Reviewed
      totalContacts: "'DASHBOARD'!B7", // Total Contacted
      totalAgreed: "'DASHBOARD'!C7", // Total Agreed
      earnedMediaValue: "'DASHBOARD'!H3", // Total EMV
      competitorAudienceSize: "'DASHBOARD'!C12", // Competitor Audience
      marketAudienceSize: "'DASHBOARD'!D12", // Market Audience
      totalStories: "'Live Content & Engagement Tracker'!F211", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 3, // Column C (Account)
      followers: 4, // Column D (Followers)
      stories: 5, // Column E (Stories)
      storyViews: 6, // Column F (Stories Views)
      postLive: 7, // Column H (Post Live)
      postLikes: 8, // Column I (Likes)
      postComments: 9, // Column J (Comments)
      totalEngagements: 11, // Column M (Engagements)
      postViews: 12, // Column N (Est. Post Views)
      totalStoryViews: 16, // Column Q (Total Stories Reach)
    },
  },
  "il-locale-pizza": {
    name: "il Locale Pizza",
    slug: "il-locale-pizza",
    password: "IlLocalePizza2025!",
    googleSheetId: "11qx9rpnSSAJ2HlxKjasDxa7KBsGQ4M6m0uifvPOtpCQ",
    driveContentFolderId: "17e7R47Ib21GKnZB9QV63z8JnKYsQGcj-", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/il-locale-pizza-logo.png", // TODO: Add this file to /public
    themeColor: "#DC2626", // Red
    currency: "AUD",
    metricColumns: {
      impressions: "Q", // Total Stories Reach (Column Q)
      totalViews: "M", // Total Est. Post Views (Column N)
      storyViews: "Q", // Total Stories Reach (Column Q)
      postViews: "M", // Total Est. Post Views (Column N)
      totalEngagement: "L", // Total Engagements (Column M)
      engagementRate: "L", // Engagement Rate (Column P)
      dataReviewed: "R", // Total Post Reach (Column R)
      earnedMediaValue: "U", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'DASHBOARD'!A3", // Total Audience Reach
      totalViews: "'DASHBOARD'!B3", // Total Views
      storyViews: "'DASHBOARD'!C3", // Story Views
      postViews: "'DASHBOARD'!D3", // Post Views
      totalEngagement: "'DASHBOARD'!A5", // Total Engagements
      engagementRate: "'DASHBOARD'!B5", // Engagement Rate
      costPerView: "'DASHBOARD'!C5", // Cost Per View
      costPerEngagement: "'DASHBOARD'!D5", // Cost Per Engagement
      dataReviewed: "'DASHBOARD'!A7", // Data Reviewed
      totalContacts: "'DASHBOARD'!B7", // Total Contacted
      totalAgreed: "'DASHBOARD'!C7", // Total Agreed
      earnedMediaValue: "'DASHBOARD'!H3", // Total EMV
      competitorAudienceSize: "'DASHBOARD'!C12", // Competitor Audience
      marketAudienceSize: "'DASHBOARD'!D12", // Market Audience
      totalStories: "'Live Content & Engagement Tracker'!C325", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 2, // Column C (Account)
      followers: 3, // Column D (Followers)
      stories: 4, // Column E (Stories)
      storyViews: 5, // Column F (Stories Views)
      postLive: 7, // Column H (Post Live)
      postLikes: 8, // Column I (Likes)
      postComments: 9, // Column J (Comments)
      totalEngagements: 11, // Column M (Engagements)
      postViews: 12, // Column N (Est. Post Views)
      totalStoryViews: 16, // Column Q (Total Stories Reach)
    },
  },
  "san-churro": {
    name: "San Churro",
    slug: "san-churro",
    password: "SanChurro2025!",
    googleSheetId: "1RNlyxjdZPOzfqy_AK-xRlGRjVvjVrml64lfn7Jy36mU",
    driveContentFolderId: "1gjiBmUlj4nXkrbfo37_BiRPVIdWGn0Ka", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/san-churro-logo.png", // TODO: Add this file to /public
    themeColor: "#7C2D12", // Chocolate/Brown
    currency: "AUD",
    metricColumns: {
      impressions: "R", // Total Stories Reach (Column Q)
      totalViews: "N", // Total Est. Post Views (Column N)
      storyViews: "R", // Total Stories Reach (Column Q)
      postViews: "N", // Total Est. Post Views (Column N)
      totalEngagement: "M", // Total Engagements (Column M)
      engagementRate: "M", // Engagement Rate (Column P)
      dataReviewed: "S", // Total Post Reach (Column R)
      earnedMediaValue: "V", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'DASHBOARD'!A3", // Total Audience Reach
      totalViews: "'DASHBOARD'!B3", // Total Views
      storyViews: "'DASHBOARD'!C3", // Story Views
      postViews: "'DASHBOARD'!D3", // Post Views
      totalEngagement: "'DASHBOARD'!A5", // Total Engagements
      engagementRate: "'DASHBOARD'!B5", // Engagement Rate
      costPerView: "'DASHBOARD'!C5", // Cost Per View
      costPerEngagement: "'DASHBOARD'!D5", // Cost Per Engagement
      dataReviewed: "'DASHBOARD'!A7", // Data Reviewed
      totalContacts: "'DASHBOARD'!B7", // Total Contacted
      totalAgreed: "'DASHBOARD'!C7", // Total Agreed
      earnedMediaValue: "'DASHBOARD'!H3", // Total EMV
      competitorAudienceSize: "'DASHBOARD'!F11", // Competitor Audience
      marketAudienceSize: "'DASHBOARD'!G11", // Market Audience
      totalStories: "'Live Content & Engagement Tracker'!F434", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 3, // Column C (Account)
      followers: 4, // Column D (Followers)
      stories: 5, // Column E (Stories)
      storyViews: 6, // Column F (Stories Views)
      postLive: 8, // Column H (Post Live)
      postLikes: 9, // Column I (Likes)
      postComments: 10, // Column J (Comments)
      totalEngagements: 12, // Column M (Engagements)
      postViews: 13, // Column N (Est. Post Views)
      totalStoryViews: 17, // Column Q (Total Stories Reach)
    },
  },
  savvytouch: {
    name: "Savvytouch",
    slug: "savvytouch",
    password: "Savvytouch2025!",
    googleSheetId: "1NfB2IVN5sgJbKC58JA_17fo5Mar0BZihmKueQJimqys",
    driveContentFolderId: "", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/savvytouch-logo.png", // TODO: Add this file to /public
    themeColor: "#059669", // Emerald/Green
    currency: "AUD",
    metricColumns: {
      impressions: "O", // Total Stories Reach (Column Q)
      totalViews: "P", // Total Est. Post Views (Column N)
      storyViews: "K", // Total Stories Reach (Column Q)
      postViews: "P", // Total Est. Post Views (Column N)
      totalEngagement: "J", // Total Engagements (Column M)
      engagementRate: "J", // Engagement Rate (Column P)
      dataReviewed: "P", // Total Post Reach (Column R)
      earnedMediaValue: "S", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'DASHBOARD'!A3", // Total Audience Reach
      totalViews: "'DASHBOARD'!B3", // Total Views
      storyViews: "'DASHBOARD'!C3", // Story Views
      postViews: "'DASHBOARD'!D3", // Post Views
      totalEngagement: "'DASHBOARD'!A5", // Total Engagements
      engagementRate: "'DASHBOARD'!B5", // Engagement Rate
      costPerView: "'DASHBOARD'!C5", // Cost Per View
      costPerEngagement: "'DASHBOARD'!D5", // Cost Per Engagement
      dataReviewed: "'DASHBOARD'!A7", // Data Reviewed
      totalContacts: "'DASHBOARD'!B7", // Total Contacted
      totalAgreed: "'DASHBOARD'!C7", // Total Agreed
      earnedMediaValue: "'DASHBOARD'!H3", // Total EMV
      competitorAudienceSize: "'DASHBOARD'!F11", // Competitor Audience
      marketAudienceSize: "'DASHBOARD'!G11", // Market Audience
      totalStories: "'Live Content & Engagement Tracker'!C34", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 0, // Column C (Account)
      followers: 1, // Column D (Followers)
      stories: 2, // Column E (Stories)
      storyViews: 3, // Column F (Stories Views)
      postLive: 5, // Column H (Post Live)
      postLikes: 6, // Column I (Likes)
      postComments: 7, // Column J (Comments)
      totalEngagements: 8, // Column M (Engagements)
      postViews: 9, // Column N (Est. Post Views)
      totalStoryViews: 13, // Column Q (Total Stories Reach)
    },
  },
  "ihg-hotels-sydney": {
    name: "IHG Hotels Sydney",
    slug: "ihg-hotels-sydney",
    password: "IHGHotels2025!",
    googleSheetId: "1a93WhC3NcXgUjZHC_N-8LQivFZMle1qYHYcVHe6Cako",
    driveContentFolderId: "1eetwUwDcpFqg3IRqxgKlPePnAeQq5yVw", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/ihg-hotels-logo.png", // Placeholder
    themeColor: "#3730A3", // Indigo for IHG
    currency: "AUD",
    metricColumns: {
      impressions: "Q", // Total Stories Reach (Column Q)
      totalViews: "N", // Total Est. Post Views (Column N)
      storyViews: "Q", // Total Stories Reach (Column Q)
      postViews: "N", // Total Est. Post Views (Column N)
      totalEngagement: "M", // Total Engagements (Column M)
      engagementRate: "P", // Engagement Rate (Column P)
      dataReviewed: "R", // Total Post Reach (Column R)
      earnedMediaValue: "U", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'DASHBOARD'!A3", // Total Audience Reach
      totalViews: "'DASHBOARD'!B3", // Total Views
      storyViews: "'DASHBOARD'!C3", // Story Views
      postViews: "'DASHBOARD'!D3", // Post Views
      totalEngagement: "'DASHBOARD'!A5", // Total Engagements
      engagementRate: "'DASHBOARD'!B5", // Engagement Rate
      costPerView: "'DASHBOARD'!C5", // Cost Per View
      costPerEngagement: "'DASHBOARD'!D5", // Cost Per Engagement
      dataReviewed: "'DASHBOARD'!A7", // Data Reviewed
      totalContacts: "'DASHBOARD'!B7", // Total Contacted
      totalAgreed: "'DASHBOARD'!C7", // Total Agreed
      earnedMediaValue: "'DASHBOARD'!H3", // Total EMV
      emvViews: "'DASHBOARD'!F3", // EMV Views
      emvEngagement: "'DASHBOARD'!G3", // EMV Engagement
      competitorAudienceSize: "'DASHBOARD'!J4", // Competitor Audience
      marketAudienceSize: "'DASHBOARD'!K4", // Market Audience
      percentageCompetitorAudienceCoverage: "'DASHBOARD'!L4", // Percentage Competitor Audience Coverage +1
      percentageCompetitorAudienceCoverage2: "'DASHBOARD'!M4", // Percentage Competitor Audience Coverage +3
      percentageMarketAudienceCoverage: "'DASHBOARD'!N4", // Percentage Market Audience Coverage +1
      percentageMarketAudienceCoverage2: "'DASHBOARD'!O4", // Percentage Market Audience Coverage +3
      totalStories: "'Sydney: Live Tracker'!E44", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Sydney: Live Tracker",
    influencerColumns: {
      account: 2, // Column C (Account)
      followers: 3, // Column D (Followers)
      stories: 4, // Column E (Stories)
      storyViews: 5, // Column F (Stories Views)
      postLive: 6, // Column H (Post Live)
      postLikes: 7, // Column I (Likes)
      postComments: 8, // Column J (Comments)
      totalEngagements: 10, // Column M (Engagements)
      postViews: 11, // Column N (Est. Post Views)
      totalStoryViews: 15, // Column Q (Total Stories Reach)
    },
  },

  "ihg-hotels-canberra": {
    name: "IHG Hotels Canberra",
    slug: "ihg-hotels-canberra",
    password: "IHGHotels2025!",
    googleSheetId: "1a93WhC3NcXgUjZHC_N-8LQivFZMle1qYHYcVHe6Cako",
    driveContentFolderId: "1eetwUwDcpFqg3IRqxgKlPePnAeQq5yVw", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/ihg-hotels-logo.png", // Placeholder
    themeColor: "#3730A3", // Indigo for IHG
    currency: "AUD",
    metricColumns: {
      impressions: "Q", // Total Stories Reach (Column Q)
      totalViews: "N", // Total Est. Post Views (Column N)
      storyViews: "Q", // Total Stories Reach (Column Q)
      postViews: "N", // Total Est. Post Views (Column N)
      totalEngagement: "M", // Total Engagements (Column M)
      engagementRate: "P", // Engagement Rate (Column P)
      dataReviewed: "R", // Total Post Reach (Column R)
      earnedMediaValue: "U", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'DASHBOARD'!A12", // Total Audience Reach
      totalViews: "'DASHBOARD'!B12", // Total Views
      storyViews: "'DASHBOARD'!C12", // Story Views
      postViews: "'DASHBOARD'!D12", // Post Views
      totalEngagement: "'DASHBOARD'!A14", // Total Engagements
      engagementRate: "'DASHBOARD'!B14", // Engagement Rate
      costPerView: "'DASHBOARD'!C14", // Cost Per View
      costPerEngagement: "'DASHBOARD'!D14", // Cost Per Engagement
      dataReviewed: "'DASHBOARD'!A16", // Data Reviewed
      totalContacts: "'DASHBOARD'!B16", // Total Contacted
      totalAgreed: "'DASHBOARD'!C16", // Total Agreed
      earnedMediaValue: "'DASHBOARD'!H12", // Total EMV
      emvViews: "'DASHBOARD'!F12", // EMV Views
      emvEngagement: "'DASHBOARD'!G12", // EMV Engagement
      competitorAudienceSize: "'DASHBOARD'!J12", // Competitor Audience
      marketAudienceSize: "'DASHBOARD'!K12", // Market Audience
      percentageCompetitorAudienceCoverage: "'DASHBOARD'!L12", // Percentage Competitor Audience Coverage +1
      percentageCompetitorAudienceCoverage2: "'DASHBOARD'!M12", // Percentage Competitor Audience Coverage +3
      percentageMarketAudienceCoverage: "'DASHBOARD'!N12", // Percentage Market Audience Coverage +1
      percentageMarketAudienceCoverage2: "'DASHBOARD'!O12", // Percentage Market Audience Coverage +3
      totalStories: "'Canberra: Live Tracker'!E44", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Canberra: Live Tracker",
    influencerColumns: {
      account: 2, // Column C (Account)
      followers: 3, // Column D (Followers)
      stories: 4, // Column E (Stories)
      storyViews: 5, // Column F (Stories Views)
      postLive: 6, // Column H (Post Live)
      postLikes: 7, // Column I (Likes)
      postComments: 8, // Column J (Comments)
      totalEngagements: 10, // Column M (Engagements)
      postViews: 11, // Column N (Est. Post Views)
      totalStoryViews: 15, // Column Q (Total Stories Reach)
    },
  },
  "north-side-socials": {
    name: "North Side Socials",
    slug: "north-side-socials",
    password: "NorthSideSocials2025!",
    googleSheetId: "1KP6GjbkjxQtrfZjYici8e0byvmWDn6B5-lcN6lU6o2E",
    driveContentFolderId: "1cl-utnYDjST-yd3fyInUPrgODK3yRZK_", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/north-side-socials-logo.png", // Placeholder
    themeColor: "#2563EB", // Blue for North Side Socials
    currency: "AUD",
    metricColumns: {
      impressions: "Q", // Total Stories Reach (Column Q)
      totalViews: "N", // Total Est. Post Views (Column N)
      storyViews: "Q", // Total Stories Reach (Column Q)
      postViews: "N", // Total Est. Post Views (Column N)
      totalEngagement: "M", // Total Engagements (Column M)
      engagementRate: "P", // Engagement Rate (Column P)
      dataReviewed: "R", // Total Post Reach (Column R)
      earnedMediaValue: "U", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'DASHBOARD'!B3", // Total Audience Reac
      totalViews: "'DASHBOARD'!B3", // Total Views
      storyViews: "'DASHBOARD'!C3", // Story Views
      postViews: "'DASHBOARD'!D3", // Post Views
      totalEngagement: "'DASHBOARD'!A5", // Total Engagements
      engagementRate: "'DASHBOARD'!B5", // Engagement Rate
      costPerView: "'DASHBOARD'!C5", // Cost Per View
      costPerEngagement: "'DASHBOARD'!D5", // Cost Per Engagement
      dataReviewed: "'DASHBOARD'!A7", // Data Reviewed
      totalContacts: "'DASHBOARD'!B7", // Total Contacted
      totalAgreed: "'DASHBOARD'!C7", // Total Agreed
      earnedMediaValue: "'DASHBOARD'!H3", // Total EMV
      competitorAudienceSize: "'DASHBOARD'!C12", // Competitor Audience
      marketAudienceSize: "'DASHBOARD'!D12", // Market Audience
      totalStories: "'Live Content & Engagement Tracker'!E45", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 2, // Column C (Account)
      followers: 3, // Column D (Followers)
      stories: 4, // Column E (Stories)
      storyViews: 5, // Column F (Stories Views)
      postLive: 7, // Column H (Post Live)
      postLikes: 8, // Column I (Likes)
      postComments: 9, // Column J (Comments)
      totalEngagements: 11, // Column M (Engagements)
      postViews: 12, // Column N (Est. Post Views)
      totalStoryViews: 17, // Column Q (Total Stories Reach)
    },
  },
  "australian-butchers-store": {
    name: "Australian Butchers Store",
    slug: "australian-butchers-store",
    password: "AustralianButchersStore2025!",
    googleSheetId: "1-0mE3Qb461avOelnFdGG_i9XF9s11OlIT079KbPUbeI",
    driveContentFolderId: "1ekEtSKVDwZrvVsGNKoIYLrcFk1vk73w4", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/australian-butchers-store-logo.png", // Placeholder
    themeColor: "#DC2626", // Red for Butchers
    currency: "AUD",
    metricColumns: {
      impressions: "Q", // Total Stories Reach (Column Q)
      totalViews: "M", // Total Est. Post Views (Column M)
      storyViews: "Q", // Total Stories Reach (Column Q)
      postViews: "M", // Total Est. Post Views (Column M)
      totalEngagement: "L", // Total Engagements (Column L)
      engagementRate: "L", // Engagement Rate (Column P)
      dataReviewed: "R", // Total Post Reach (Column R)
      earnedMediaValue: "U", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'DASHBOARD'!A3", // Total Audience Reach
      totalViews: "'DASHBOARD'!B3", // Total Views
      storyViews: "'DASHBOARD'!C3", // Story Views
      postViews: "'DASHBOARD'!D3", // Post Views
      totalEngagement: "'DASHBOARD'!A5", // Total Engagements
      engagementRate: "'DASHBOARD'!B5", // Engagement Rate
      costPerView: "'DASHBOARD'!C5", // Cost Per View
      costPerEngagement: "'DASHBOARD'!D5", // Cost Per Engagement
      dataReviewed: "'DASHBOARD'!A7", // Data Reviewed
      totalContacts: "'DASHBOARD'!B7", // Total Contacted
      totalAgreed: "'DASHBOARD'!C7", // Total Agreed
      earnedMediaValue: "'DASHBOARD'!H3", // Total EMV
      competitorAudienceSize: "'DASHBOARD'!C12", // Competitor Audience
      marketAudienceSize: "'DASHBOARD'!D12", // Market Audience
      totalStories: "'Live Content & Engagement Tracker'!E45", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 2, // Column C (Account)
      followers: 3, // Column D (Followers)
      stories: 4, // Column E (Stories)
      storyViews: 5, // Column F (Stories Views)
      postLive: 7, // Column H (Post Live)
      postLikes: 8, // Column I (Likes)
      postComments: 9, // Column J (Comments)
      totalEngagements: 11, // Column M (Engagements)
      postViews: 12, // Column M (Est. Post Views)
      totalStoryViews: 16, // Column Q (Total Stories Reach)
    },
  },
  "kitchenaid-australia": {
    name: "Kitchen Aid Australia",
    slug: "kitchenaid-australia",
    password: "KitchenAid2025!",
    googleSheetId: "1gNxBXv6tyxVTD1BkiAeL4vvCYI_NAJ1Z6akfFaK32Rs",
    driveContentFolderId: "1vJncgiRSOMBpOCYgsVpx8X4pwn0E5-XM", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/kitchenaid-australia-logo.png", // Placeholder
    themeColor: "#D11438", // Cardinal Red for KitchenAid
    currency: "AUD",
    metricColumns: {
      impressions: "P", // Total Stories Reach (Column Q)
      totalViews: "L", // Total Est. Post Views (Column N)
      storyViews: "P", // Total Stories Reach (Column Q)
      postViews: "L", // Total Est. Post Views (Column N)
      totalEngagement: "K", // Total Engagements (Column M)
      engagementRate: "K", // Engagement Rate (Column P)
      dataReviewed: "Q", // Total Post Reach (Column R)
      earnedMediaValue: "T", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'DASHBOARD'!A3", // Total Audience Reach
      totalViews: "'DASHBOARD'!B3", // Total Views
      storyViews: "'DASHBOARD'!C3", // Story Views
      postViews: "'DASHBOARD'!D3", // Post Views
      totalEngagement: "'DASHBOARD'!A5", // Total Engagements
      engagementRate: "'DASHBOARD'!B5", // Engagement Rate
      costPerView: "'DASHBOARD'!C5", // Cost Per View
      costPerEngagement: "'DASHBOARD'!D5", // Cost Per Engagement
      dataReviewed: "'DASHBOARD'!A7", // Data Reviewed
      totalContacts: "'DASHBOARD'!B7", // Total Contacted
      totalAgreed: "'DASHBOARD'!C7", // Total Agreed
      earnedMediaValue: "'DASHBOARD'!H3", // Total EMV
      competitorAudienceSize: "'DASHBOARD'!H4", // Competitor Audience
      marketAudienceSize: "'DASHBOARD'!H5", // Market Audience
      totalStories: "'2026: Live Content & Engagement Tracker'!D48", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "2026: Live Content & Engagement Tracker",
    influencerColumns: {
      account: 1, // Column C (Account)
      followers: 2, // Column D (Followers)
      stories: 3, // Column E (Stories)
      storyViews: 4, // Column F (Stories Views)
      postLive: 6, // Column H (Post Live)
      postLikes: 7, // Column I (Likes)
      postComments: 8, // Column J (Comments)
      totalEngagements: 10, // Column M (Engagements)
      postViews: 11, // Column N (Est. Post Views)
      totalStoryViews: 15, // Column Q (Total Stories Reach)
    },
  },

  "meat-wine-co": {
    name: "Meat & Wine Co",
    slug: "meat-wine-co",
    password: "MeatWineCo2025!",
    googleSheetId: "1VrgfAuoQRtyAp9LOcNsM7IodcQOawkDXYIlBSP7IFfo",
    driveContentFolderId: "1eetwUwDcpFqg3IRqxgKlPePnAeQq5yVw", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/the-meat.jpg", // Placeholder
    themeColor: "#3730A3", // Indigo for IHG
    currency: "AUD",
    metricColumns: {
      impressions: "Q", // Total Stories Reach (Column Q)
      totalViews: "M", // Total Est. Post Views (Column N)
      storyViews: "Q", // Total Stories Reach (Column Q)
      postViews: "M", // Total Est. Post Views (Column N)
      totalEngagement: "P", // Total Engagements (Column M)
      engagementRate: "P", // Engagement Rate (Column P)
      dataReviewed: "M", // Total Post Reach (Column R)
      earnedMediaValue: "T", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'DASHBOARD'!A12", // Total Audience Reach
      totalViews: "'DASHBOARD'!B12", // Total Views
      storyViews: "'DASHBOARD'!C12", // Story Views
      postViews: "'DASHBOARD'!D12", // Post Views
      totalEngagement: "'DASHBOARD'!A14", // Total Engagements
      engagementRate: "'DASHBOARD'!B14", // Engagement Rate
      costPerView: "'DASHBOARD'!C14", // Cost Per View
      costPerEngagement: "'DASHBOARD'!D14", // Cost Per Engagement
      dataReviewed: "'DASHBOARD'!A16", // Data Reviewed
      totalContacts: "'DASHBOARD'!B16", // Total Contacted
      totalAgreed: "'DASHBOARD'!C16", // Total Agreed
      earnedMediaValue: "'DASHBOARD'!H12", // Total EMV
      emvViews: "'DASHBOARD'!F12", // EMV Views
      emvEngagement: "'DASHBOARD'!G12", // EMV Engagement
      competitorAudienceSize: "'DASHBOARD'!J12", // Competitor Audience
      marketAudienceSize: "'DASHBOARD'!K12", // Market Audience
      percentageCompetitorAudienceCoverage: "'DASHBOARD'!L12", // Percentage Competitor Audience Coverage +1
      percentageCompetitorAudienceCoverage2: "'DASHBOARD'!M12", // Percentage Competitor Audience Coverage +3
      percentageMarketAudienceCoverage: "'DASHBOARD'!N12", // Percentage Market Audience Coverage +1
      percentageMarketAudienceCoverage2: "'DASHBOARD'!O12", // Percentage Market Audience Coverage +3
      totalStories: "'2026: MWCO Live Tracker'!E44", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "2026: MWCO Live Tracker",
    influencerColumns: {
      account: 4, // Column C (Account)
      followers: 5, // Column D (Followers)
      stories: 6, // Column E (Stories)
      storyViews: 7, // Column F (Stories Views)
      postLive: 8, // Column H (Post Live)
      postLikes: 9, // Column I (Likes)
      postComments: 18, // Column J (Comments)
      totalEngagements: 11, // Column M (Engagements)
      postViews: 12, // Column N (Est. Post Views)
      totalStoryViews: 16, // Column Q (Total Stories Reach)
    },
  },

  "hunter-barrel": {
    name: "Hunter & Barrel",
    slug: "hunter-barrel",
    password: "HunterBarrel2025!",
    googleSheetId: "1VrgfAuoQRtyAp9LOcNsM7IodcQOawkDXYIlBSP7IFfo",
    driveContentFolderId: "1eetwUwDcpFqg3IRqxgKlPePnAeQq5yVw", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/hunter-barrel.jpg", // Placeholder
    themeColor: "#3730A3", // Indigo for IHG
    currency: "AUD",
    metricColumns: {
      impressions: "O", // Total Stories Reach (Column Q)
      totalViews: "K", // Total Est. Post Views (Column N)
      storyViews: "O", // Total Stories Reach (Column Q)
      postViews: "O", // Total Est. Post Views (Column N)
      totalEngagement: "J", // Total Engagements (Column M)
      engagementRate: "J", // Engagement Rate (Column P)
      dataReviewed: "P", // Total Post Reach (Column R)
      earnedMediaValue: "Q", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'DASHBOARD'!A3", // Total Audience Reach
      totalViews: "'DASHBOARD'!B3", // Total Views
      storyViews: "'DASHBOARD'!C3", // Story Views
      postViews: "'DASHBOARD'!D3", // Post Views
      totalEngagement: "'DASHBOARD'!A5", // Total Engagements
      engagementRate: "'DASHBOARD'!B5", // Engagement Rate
      costPerView: "'DASHBOARD'!C5", // Cost Per View
      costPerEngagement: "'DASHBOARD'!D5", // Cost Per Engagement
      dataReviewed: "'DASHBOARD'!A7", // Data Reviewed
      totalContacts: "'DASHBOARD'!B7", // Total Contacted
      totalAgreed: "'DASHBOARD'!C7", // Total Agreed
      earnedMediaValue: "'DASHBOARD'!H3", // Total EMV
      emvViews: "'DASHBOARD'!F3", // EMV Views
      emvEngagement: "'DASHBOARD'!G3", // EMV Engagement
      competitorAudienceSize: "'DASHBOARD'!J4", // Competitor Audience
      marketAudienceSize: "'DASHBOARD'!K4", // Market Audience
      percentageCompetitorAudienceCoverage: "'DASHBOARD'!L4", // Percentage Competitor Audience Coverage +1
      percentageCompetitorAudienceCoverage2: "'DASHBOARD'!M4", // Percentage Competitor Audience Coverage +3
      percentageMarketAudienceCoverage: "'DASHBOARD'!N4", // Percentage Market Audience Coverage +1
      percentageMarketAudienceCoverage2: "'DASHBOARD'!O4", // Percentage Market Audience Coverage +3

      totalStories: "'2026: H&B Live Tracker'!E44", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "2026: H&B Live Tracker",
    influencerColumns: {
      account: 4, // Column C (Account)
      followers: 5, // Column D (Followers)
      stories: 6, // Column E (Stories)
      storyViews: 7, // Column F (Stories Views)
      postLive: 8, // Column H (Post Live)
      postLikes: 9, // Column I (Likes)
      postComments: 18, // Column J (Comments)
      totalEngagements: 11, // Column M (Engagements)
      postViews: 12, // Column N (Est. Post Views)
      totalStoryViews: 16, // Column Q (Total Stories Reach)
    },
  },


  "roar-active": {
    name: " ROAR ACTIVE",
    slug: "roar-active",
    password: "RoarActive2025!",
    googleSheetId: "13akIvIl9AT5EcdiR5n4mtRVb-ux5l7xFhp3u267JC0Y",
    driveContentFolderId: "#", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/roar-active.png", // Placeholder
    themeColor: "#3730A3", // Indigo for IHG
    currency: "AUD",
    metricColumns: {
      impressions: "Q", // Total Stories Reach (Column Q)
      totalViews: "M", // Total Est. Post Views (Column N)
      storyViews: "Q", // Total Stories Reach (Column Q)
      postViews: "M", // Total Est. Post Views (Column N)
      totalEngagement: "L", // Total Engagements (Column M)
      engagementRate: "P", // Engagement Rate (Column P)
      dataReviewed: "M", // Total Post Reach (Column R)
      earnedMediaValue: "H", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'DASHBOARD'!A3", // Total Audience Reach
      totalViews: "'DASHBOARD'!B3", // Total Views
      storyViews: "'DASHBOARD'!C3", // Story Views
      postViews: "'DASHBOARD'!D3", // Post Views
      totalEngagement: "'DASHBOARD'!A5", // Total Engagements
      engagementRate: "'DASHBOARD'!B5", // Engagement Rate
      costPerView: "'DASHBOARD'!C5", // Cost Per View
      costPerEngagement: "'DASHBOARD'!D5", // Cost Per Engagement
      dataReviewed: "'DASHBOARD'!A7", // Data Reviewed
      totalContacts: "'DASHBOARD'!B7", // Total Contacted
      totalAgreed: "'DASHBOARD'!C7", // Total Agreed
      earnedMediaValue: "'DASHBOARD'!H3", // Total EMV
      emvViews: "'DASHBOARD'!F3", // EMV Views
      emvEngagement: "'DASHBOARD'!G3", // EMV Engagement
      competitorAudienceSize: "'DASHBOARD'!J4", // Competitor Audience
      marketAudienceSize: "'DASHBOARD'!K4", // Market Audience
      percentageCompetitorAudienceCoverage: "'DASHBOARD'!L4", // Percentage Competitor Audience Coverage +1
      percentageCompetitorAudienceCoverage2: "'DASHBOARD'!M4", // Percentage Competitor Audience Coverage +3
      percentageMarketAudienceCoverage: "'DASHBOARD'!N4", // Percentage Market Audience Coverage +1
      percentageMarketAudienceCoverage2: "'DASHBOARD'!O4", // Percentage Market Audience Coverage +3

      totalStories: "'Live Content & Engagement Tracker'!E44", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 1, // Column C (Account)
      followers: 2, // Column D (Followers)
      stories: 3, // Column E (Stories)
      storyViews: 4, // Column F (Stories Views)
      postLive: 5, // Column H (Post Live)
      postLikes: 6, // Column I (Likes)
      postComments: 7, // Column J (Comments)
      totalEngagements: 9, // Column M (Engagements)
      postViews: 10, // Column N (Est. Post Views)
      totalStoryViews: 12, // Column Q (Total Stories Reach)
    },
  },



  "rocomamas": {
    name: " Rocomamas",
    slug: "rocomamas",
    password: "Rocomamas2025!",
    googleSheetId: "1WDjzDhEcCfkORmvDLYl4lzy4onkILKl2PiylAlyyhcA",
    driveContentFolderId: "#", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/rocomamas-logo.jpg", // Placeholder
    themeColor: "#3730A3", // Indigo for IHG
    currency: "AUD",
    metricColumns: {
      impressions: "P", // Total Stories Reach (Column Q)
      totalViews: "L", // Total Est. Post Views (Column N)
      storyViews: "P", // Total Stories Reach (Column Q)
      postViews: "L", // Total Est. Post Views (Column N)
      totalEngagement: "K", // Total Engagements (Column M)
      engagementRate: "K", // Engagement Rate (Column P)
      dataReviewed: "Q", // Total Post Reach (Column R)
      earnedMediaValue: "T", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'DASHBOARD'!A3", // Total Audience Reach
      totalViews: "'DASHBOARD'!B3", // Total Views
      storyViews: "'DASHBOARD'!C3", // Story Views
      postViews: "'DASHBOARD'!D3", // Post Views
      totalEngagement: "'DASHBOARD'!A5", // Total Engagements
      engagementRate: "'DASHBOARD'!B5", // Engagement Rate
      costPerView: "'DASHBOARD'!C5", // Cost Per View
      costPerEngagement: "'DASHBOARD'!D5", // Cost Per Engagement
      dataReviewed: "'DASHBOARD'!A7", // Data Reviewed
      totalContacts: "'DASHBOARD'!B7", // Total Contacted
      totalAgreed: "'DASHBOARD'!C7", // Total Agreed
      earnedMediaValue: "'DASHBOARD'!H3", // Total EMV
      emvViews: "'DASHBOARD'!F3", // EMV Views
      emvEngagement: "'DASHBOARD'!G3", // EMV Engagement
      competitorAudienceSize: "'DASHBOARD'!J4", // Competitor Audience
      marketAudienceSize: "'DASHBOARD'!K4", // Market Audience
      percentageCompetitorAudienceCoverage: "'DASHBOARD'!L4", // Percentage Competitor Audience Coverage +1
      percentageCompetitorAudienceCoverage2: "'DASHBOARD'!M4", // Percentage Competitor Audience Coverage +3
      percentageMarketAudienceCoverage: "'DASHBOARD'!N4", // Percentage Market Audience Coverage +1
      percentageMarketAudienceCoverage2: "'DASHBOARD'!O4", // Percentage Market Audience Coverage +3

      totalStories: "'Live Content & Engagement Tracker'!E44", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 1, // Column C (Account)
      followers: 2, // Column D (Followers)
      stories: 3, // Column E (Stories)
      storyViews: 4, // Column F (Stories Views)
      postLive: 6, // Column H (Post Live)
      postLikes: 7, // Column I (Likes)
      postComments: 8, // Column J (Comments)
      totalEngagements: 10, // Column M (Engagements)
      postViews: 11, // Column N (Est. Post Views)
      totalStoryViews: 15, // Column Q (Total Stories Reach)
    },
  },



  "trinity-hill": {
    name: " Trinity Hill",
    slug: "trinity-hill",
    password: "TrinityHill2025!",
    googleSheetId: "1kD99qJZZV-KJ3pDlPKAoLXqxWLN2D54-s87qOmwsO70",
    driveContentFolderId: "#", // TODO: Add folder ID
    discoveryUrl: "#",
    logo: "/trinity-hill.jpg", // Placeholder
    themeColor: "#3730A3", // Indigo for IHG
    currency: "AUD",
    metricColumns: {
      impressions: "O", // Total Stories Reach (Column Q)
      totalViews: "K", // Total Est. Post Views (Column N)
      storyViews: "O", // Total Stories Reach (Column Q)
      postViews: "K", // Total Est. Post Views (Column N)
      totalEngagement: "J", // Total Engagements (Column M)
      engagementRate: "J", // Engagement Rate (Column P)
      dataReviewed: "P", // Total Post Reach (Column R)
      earnedMediaValue: "T", // Total EMV (Column U)
    },
    metricCells: {
      impressions: "'DASHBOARD'!A3", // Total Audience Reach
      totalViews: "'DASHBOARD'!B3", // Total Views
      storyViews: "'DASHBOARD'!C3", // Story Views
      postViews: "'DASHBOARD'!D3", // Post Views
      totalEngagement: "'DASHBOARD'!A5", // Total Engagements
      engagementRate: "'DASHBOARD'!B5", // Engagement Rate
      costPerView: "'DASHBOARD'!C5", // Cost Per View
      costPerEngagement: "'DASHBOARD'!D5", // Cost Per Engagement
      dataReviewed: "'DASHBOARD'!A7", // Data Reviewed
      totalContacts: "'DASHBOARD'!B7", // Total Contacted
      totalAgreed: "'DASHBOARD'!C7", // Total Agreed
      earnedMediaValue: "'DASHBOARD'!H3", // Total EMV
      emvViews: "'DASHBOARD'!F3", // EMV Views
      emvEngagement: "'DASHBOARD'!G3", // EMV Engagement
      competitorAudienceSize: "'DASHBOARD'!J4", // Competitor Audience
      marketAudienceSize: "'DASHBOARD'!K4", // Market Audience
      percentageCompetitorAudienceCoverage: "'DASHBOARD'!L4", // Percentage Competitor Audience Coverage +1
      percentageCompetitorAudienceCoverage2: "'DASHBOARD'!M4", // Percentage Competitor Audience Coverage +3
      percentageMarketAudienceCoverage: "'DASHBOARD'!N4", // Percentage Market Audience Coverage +1
      percentageMarketAudienceCoverage2: "'DASHBOARD'!O4", // Percentage Market Audience Coverage +3

      totalStories: "'Live Content & Engagement Tracker'!E44", // Total Stories from totals row
    },
    hardcodedMetrics: {
      // totalStories calculated dynamically from influencer data
    },
    influencerSheet: "Live Content & Engagement Tracker",
    influencerColumns: {
      account: 0, // Column C (Account)
      followers: 1, // Column D (Followers)
      stories: 2, // Column E (Stories)
      storyViews: 3, // Column F (Stories Views)
      postLive: 5, // Column H (Post Live)
      postLikes: 6, // Column I (Likes)
      postComments: 7, // Column J (Comments)
      totalEngagements: 9, // Column M (Engagements)
      postViews: 10, // Column N (Est. Post Views)
      totalStoryViews: 14, // Column Q (Total Stories Reach)
    },
  },
};



export function getClient(slug: string): ClientConfig | null {
  return clients[slug] || null;
}

export function getAllClientSlugs(): string[] {
  return Object.keys(clients);
}

export function getAllClients(): ClientConfig[] {
  return Object.values(clients);
}
