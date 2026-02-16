"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { getClient } from "@/config/clients";
import { DashboardMetrics, Influencer } from "@/types/client";
import ContentCarousel from "@/components/ContentCarousel";
import {
  Eye,
  Heart,
  TrendingUp,
  DollarSign,
  Users,
  MessageCircle,
  Target,
  Award,
  BarChart3,
  Percent,
  Globe,
  ArrowUpRight,
  Instagram,
  CheckCircle2,
  Mail,
  UserCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface PageProps {
  params: Promise<{ clientSlug: string }>;
}

export default function ReportPage({ params }: PageProps) {
  const { clientSlug } = use(params);
  const client = getClient(clientSlug);
  const router = useRouter();

  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [influencers, setInfluencers] = useState<Influencer[]>([]);
  const [loading, setLoading] = useState(true);
  const [availableSnapshots, setAvailableSnapshots] = useState<any[]>([]);
  const [selectedSnapshot, setSelectedSnapshot] = useState<string>("current");
  const [content, setContent] = useState<any>(null);
  const [contentLoading, setContentLoading] = useState(true);
  const [hardcodedMetrics, setHardcodedMetrics] = useState<any>(null);
  const [scrapedPosts, setScrapedPosts] = useState<any[]>([]);
  const [postsLoading, setPostsLoading] = useState(true);

  // Fetch available snapshots
  useEffect(() => {
    const fetchSnapshots = async () => {
      try {
        const response = await fetch(`/api/${clientSlug}/snapshot/list`);
        if (response.ok) {
          const data = await response.json();
          setAvailableSnapshots(data.snapshots || []);
        }
      } catch (error) {
        console.error("Error fetching snapshots:", error);
      }
    };

    fetchSnapshots();
  }, [clientSlug]);

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        let response;

        if (selectedSnapshot === "current") {
          response = await fetch(`/api/${clientSlug}/data`);
        } else {
          response = await fetch(`/api/${clientSlug}/snapshot/${selectedSnapshot}`);
        }

        if (!response.ok) throw new Error("Failed to fetch");

        const data = await response.json();
        setMetrics(data.metrics);
        setHardcodedMetrics(data.hardcodedMetrics);
        setInfluencers(data.influencers);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [clientSlug, selectedSnapshot]);

  // Fetch content (stories and posts)
  useEffect(() => {
    const fetchContent = async () => {
      setContentLoading(true);
      try {
        const response = await fetch(`/api/${clientSlug}/report-content`);
        if (!response.ok) throw new Error("Failed to fetch content");
        const data = await response.json();
        setContent(data);
      } catch (error) {
        console.error("Error fetching content:", error);
      } finally {
        setContentLoading(false);
      }
    };

    fetchContent();
  }, [clientSlug]);

  // Fetch scraped posts from Column E
  useEffect(() => {
    const fetchPosts = async () => {
      setPostsLoading(true);
      try {
        const response = await fetch(`/api/${clientSlug}/posts`);
        if (!response.ok) throw new Error("Failed to fetch posts");
        const data = await response.json();
        setScrapedPosts(data.posts || []);
      } catch (error) {
        console.error("Error fetching scraped posts:", error);
      } finally {
        setPostsLoading(false);
      }
    };

    fetchPosts();
  }, [clientSlug]);

  if (!client) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Client not found</p>
      </div>
    );
  }

  if (loading || !metrics) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50">
        <p className="text-xl text-gray-900">Loading report...</p>
      </div>
    );
  }

  const currentDate =
    selectedSnapshot === "current"
      ? new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })
      : availableSnapshots.find((s) => s.date === selectedSnapshot)?.label || "Unknown";

  // Extract year and month from selected snapshot for content filtering
  const selectedYearMonth =
    selectedSnapshot === "current"
      ? `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, "0")}`
      : selectedSnapshot;

  // Helper function to convert hex to rgba
  const hexToRgba = (hex: string, alpha: number) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return `rgba(139, 92, 246, ${alpha})`;
    const r = parseInt(result[1], 16);
    const g = parseInt(result[2], 16);
    const b = parseInt(result[3], 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  // Calculate derived metrics - filter unique influencers first
  const uniqueInfluencers = influencers.filter(
    (inf, index, self) => index === self.findIndex((t) => t.username === inf.username)
  );
  const totalInfluencers = uniqueInfluencers.length;
  const totalFollowers = uniqueInfluencers.reduce((sum, inf) => sum + inf.followers, 0);
  // Use metrics from Google Sheets if available, otherwise calculate from influencers
  const calculatedStories = uniqueInfluencers.reduce((sum, inf) => sum + inf.stories, 0);
  const calculatedPosts = uniqueInfluencers.filter((inf) => inf.postLive).length;
  const totalStories = hardcodedMetrics?.totalStories || metrics.totalStories || calculatedStories;
  const totalPosts = hardcodedMetrics?.totalPosts || metrics.totalPosts || calculatedPosts;
  // Filter influencers with valid followers count to avoid division by zero (NaN/Infinity)
  const influencersWithFollowers = influencers.filter((inf) => inf.followers > 0);
  const avgEngagementRate =
    influencersWithFollowers.length > 0
      ? influencersWithFollowers.reduce(
          (sum, inf) => sum + (inf.totalEngagements / inf.followers) * 100,
          0
        ) / influencersWithFollowers.length
      : 0;

  // Top performers
  const topByEngagement = [...influencers]
    .sort((a, b) => b.totalEngagements - a.totalEngagements)
    .slice(0, 3);
  const topByReach = [...influencers]
    .filter((inf) => inf.postViews > 0) // Only show influencers with post views
    .sort((a, b) => b.postViews - a.postViews)
    .slice(0, 3);

  // Filter content by selected period
  const filterContentByPeriod = (items: any[]) => {
    if (!items || items.length === 0) return [];

    // If current period, show all content
    if (selectedSnapshot === "current") return items;

    // Filter by matching year-month in filename date
    return items.filter((item) => {
      if (!item.date) return false; // No date = don't show
      return item.date.startsWith(selectedYearMonth);
    });
  };

  const filteredStories = content ? filterContentByPeriod(content.allStories) : [];
  const filteredPosts = content ? filterContentByPeriod(content.allPosts) : [];

  // Transform scraped posts to ContentItem format
  const transformedScrapedPosts = scrapedPosts.map((post: any) => ({
    url: post.localImagePath || post.imageUrl,
    type: post.isVideo ? "video" : "image",
    filename: post.shortcode,
    username: post.username,
    postLikes: post.likesCount,
    postComments: post.commentsCount,
    date: new Date(post.timestamp).toISOString().split("T")[0],
  }));

  return (
    <div className="min-h-screen bg-slate-50 relative">
      {/* Gradient Blob - Top Right Corner */}
      <div
        className="fixed top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none z-0 opacity-20 blur-3xl"
        style={{ backgroundColor: client.themeColor }}
      />
      <div className="relative z-10">
        {/* Header */}
        <header className="bg-gradient-to-r from-orange-600 to-orange-500 border-b border-orange-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <div>
                <h1 className="text-xl sm:text-3xl font-bold text-white">{client.name}</h1>
                <p className="text-orange-100 text-xs sm:text-sm mt-1">
                  Influencer Campaign Report
                </p>
              </div>
              <img
                src={client.logo || "/keystone-logo.png"}
                alt={`${client.name} Logo`}
                className="h-8 sm:h-12 w-auto"
                style={{ filter: "brightness(0) invert(1)" }}
              />
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="text-white">
                <p className="text-xs sm:text-sm text-orange-100">Report Period</p>
                <p className="text-base sm:text-lg font-semibold">{currentDate}</p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
                <select
                  value={selectedSnapshot}
                  onChange={(e) => setSelectedSnapshot(e.target.value)}
                  className="bg-white/10 backdrop-blur border border-white/20 text-white rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-white/50"
                >
                  <option value="current" className="text-gray-900">
                    Current (Live Data)
                  </option>
                  {availableSnapshots.map((snapshot) => (
                    <option key={snapshot.date} value={snapshot.date} className="text-gray-900">
                      {snapshot.label}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => router.push(`/${clientSlug}`)}
                  className="bg-white text-orange-600 px-3 sm:px-4 py-2 rounded-lg font-medium hover:bg-orange-50 transition-colors text-xs sm:text-sm whitespace-nowrap"
                >
                  Back to Dashboard
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
          {/* Key Metrics Grid - 4 Columns */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* Total Views */}
            <div className="rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div
                className="px-3 sm:px-5 pt-2 sm:pt-3 pb-2"
                style={{ backgroundColor: hexToRgba(client.themeColor || "#8B5CF6", 0.08) }}
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-700">
                    Total Views
                  </p>
                  <Eye className="w-4 h-4" style={{ color: client.themeColor }} />
                </div>
              </div>
              <div className="bg-white px-3 sm:px-5 py-3 sm:py-4">
                <p className="text-xl sm:text-3xl font-bold text-gray-900">
                  {metrics.totalViews.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Story Views */}
            <div className="rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div
                className="px-3 sm:px-5 pt-2 sm:pt-3 pb-2"
                style={{ backgroundColor: hexToRgba(client.themeColor || "#8B5CF6", 0.08) }}
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-700">
                    Story Views
                  </p>
                  <Instagram className="w-4 h-4" style={{ color: client.themeColor }} />
                </div>
              </div>
              <div className="bg-white px-3 sm:px-5 py-3 sm:py-4">
                <p className="text-xl sm:text-3xl font-bold text-gray-900">
                  {metrics.storyViews.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Post Views */}
            <div className="rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div
                className="px-3 sm:px-5 pt-2 sm:pt-3 pb-2"
                style={{ backgroundColor: hexToRgba(client.themeColor || "#8B5CF6", 0.08) }}
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-700">
                    Post Views
                  </p>
                  <BarChart3 className="w-4 h-4" style={{ color: client.themeColor }} />
                </div>
              </div>
              <div className="bg-white px-3 sm:px-5 py-3 sm:py-4">
                <p className="text-xl sm:text-3xl font-bold text-gray-900">
                  {metrics.postViews.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Total Engagement */}
            <div className="rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div
                className="px-3 sm:px-5 pt-2 sm:pt-3 pb-2"
                style={{ backgroundColor: hexToRgba(client.themeColor || "#8B5CF6", 0.08) }}
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-700">
                    <span className="hidden sm:inline">Total Engagement</span>
                    <span className="sm:hidden">Engagement</span>
                  </p>
                  <Heart className="w-4 h-4" style={{ color: client.themeColor }} />
                </div>
              </div>
              <div className="bg-white px-3 sm:px-5 py-3 sm:py-4">
                <p className="text-xl sm:text-3xl font-bold text-gray-900">
                  {metrics.totalEngagement.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Impressions */}
            <div className="rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div
                className="px-3 sm:px-5 pt-2 sm:pt-3 pb-2"
                style={{ backgroundColor: hexToRgba(client.themeColor || "#8B5CF6", 0.08) }}
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-700">
                    Impressions
                  </p>
                  <TrendingUp className="w-4 h-4" style={{ color: client.themeColor }} />
                </div>
              </div>
              <div className="bg-white px-3 sm:px-5 py-3 sm:py-4">
                <p className="text-xl sm:text-3xl font-bold text-gray-900">
                  {metrics.impressions.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Engagement Rate */}
            <div className="rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div
                className="px-3 sm:px-5 pt-2 sm:pt-3 pb-2"
                style={{ backgroundColor: hexToRgba(client.themeColor || "#8B5CF6", 0.08) }}
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-700">
                    <span className="hidden sm:inline">Engagement Rate</span>
                    <span className="sm:hidden">Eng. Rate</span>
                  </p>
                  <Percent className="w-4 h-4" style={{ color: client.themeColor }} />
                </div>
              </div>
              <div className="bg-white px-3 sm:px-5 py-3 sm:py-4">
                <p className="text-xl sm:text-3xl font-bold text-gray-900">
                  {metrics.engagementRate.toFixed(2)}%
                </p>
              </div>
            </div>

            {/* Data Reviewed */}
            <div className="rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div
                className="px-3 sm:px-5 pt-2 sm:pt-3 pb-2"
                style={{ backgroundColor: hexToRgba(client.themeColor || "#8B5CF6", 0.08) }}
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-700">
                    Data Reviewed
                  </p>
                  <CheckCircle2 className="w-4 h-4" style={{ color: client.themeColor }} />
                </div>
              </div>
              <div className="bg-white px-3 sm:px-5 py-3 sm:py-4">
                <p className="text-xl sm:text-3xl font-bold text-gray-900">
                  {metrics.dataReviewed.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Earned Media Value */}
            <div className="rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div
                className="px-3 sm:px-5 pt-2 sm:pt-3 pb-2"
                style={{ backgroundColor: hexToRgba(client.themeColor || "#8B5CF6", 0.08) }}
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-700">
                    <span className="hidden sm:inline">Earned Media Value</span>
                    <span className="sm:hidden">EMV</span>
                  </p>
                  <DollarSign className="w-4 h-4" style={{ color: client.themeColor }} />
                </div>
              </div>
              <div className="bg-white px-3 sm:px-5 py-3 sm:py-4">
                <p className="text-xl sm:text-3xl font-bold text-gray-900">
                  ${Math.round(metrics.earnedMediaValue).toLocaleString()}
                </p>
                {(metrics.emvViews !== undefined || metrics.emvEngagement !== undefined) && (
                  <div className="mt-2 pt-2 border-t border-gray-100 grid grid-cols-2 gap-2">
                    {metrics.emvViews !== undefined && (
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase font-semibold">
                          From Views
                        </p>
                        <p className="text-sm font-bold text-gray-700">
                          ${Math.round(metrics.emvViews).toLocaleString()}
                        </p>
                      </div>
                    )}
                    {metrics.emvEngagement !== undefined && (
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase font-semibold">
                          From Eng.
                        </p>
                        <p className="text-sm font-bold text-gray-700">
                          ${Math.round(metrics.emvEngagement).toLocaleString()}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Audience & Outreach Section - Compact 2 Column */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Audience Reach */}
            <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-4 sm:mb-5">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />
                <h2 className="text-base sm:text-lg font-bold text-gray-900">Audience Reach</h2>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                <div className="text-center p-2 sm:p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs sm:text-sm text-gray-600 mb-1">Total Audience</p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900">
                    {totalFollowers.toLocaleString()}
                  </p>
                </div>
                <div className="text-center p-2 sm:p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs sm:text-sm text-gray-600 mb-1">Influencers</p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900">{totalInfluencers}</p>
                </div>
                <div className="text-center p-2 sm:p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs sm:text-sm text-gray-600 mb-1">Avg Eng.</p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900">
                    {avgEngagementRate.toFixed(2)}%
                  </p>
                </div>
              </div>
            </div>

            {/* Campaign Outreach */}
            <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-4 sm:mb-5">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />
                <h2 className="text-base sm:text-lg font-bold text-gray-900">Campaign Outreach</h2>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                <div className="text-center p-2 sm:p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs sm:text-sm text-gray-600 mb-1">Contacted</p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900">
                    {metrics.totalContacts}
                  </p>
                </div>
                <div className="text-center p-2 sm:p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs sm:text-sm text-gray-600 mb-1">Agreed</p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900">
                    {metrics.totalAgreed}
                  </p>
                </div>
                <div className="text-center p-2 sm:p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs sm:text-sm text-gray-600 mb-1">Response</p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900">
                    {metrics.totalContacts > 0
                      ? `${((metrics.totalAgreed / metrics.totalContacts) * 100).toFixed(1)}%`
                      : "0%"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Competitor & Market Analysis */}
          <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4 sm:mb-5">
              <Target className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />
              <h2 className="text-base sm:text-lg font-bold text-gray-900">
                Competitor & Market Analysis
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
              <div className="p-3 sm:p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                <p className="text-xs text-indigo-700 font-medium mb-1">Competitor Audience Size</p>
                <p className="text-lg sm:text-2xl font-bold text-indigo-900">
                  {metrics.competitorAudienceSize?.toLocaleString() || "N/A"}
                </p>
              </div>
              <div className="p-3 sm:p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                <p className="text-xs text-indigo-700 font-medium mb-1">
                  Competitor Audience Coverage
                </p>
                <p className="text-lg sm:text-2xl font-bold text-indigo-900">
                  {metrics.percentageCompetitorAudienceCoverage != null
                    ? `${metrics.percentageCompetitorAudienceCoverage.toFixed(2)}%`
                    : "N/A"}
                </p>
              </div>
              <div className="p-3 sm:p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                <p className="text-xs text-indigo-700 font-medium mb-1">
                  Competitor Audience Coverage x3
                </p>
                <p className="text-lg sm:text-2xl font-bold text-indigo-900">
                  {metrics.percentageCompetitorAudienceCoverage2 != null
                    ? `${metrics.percentageCompetitorAudienceCoverage2.toFixed(2)}%`
                    : "N/A"}
                </p>
              </div>
              <div className="p-3 sm:p-4 bg-violet-50 rounded-lg border border-violet-100">
                <p className="text-xs text-violet-700 font-medium mb-1">Market Audience Size</p>
                <p className="text-lg sm:text-2xl font-bold text-violet-900">
                  {metrics.marketAudienceSize?.toLocaleString() || "N/A"}
                </p>
              </div>
              <div className="p-3 sm:p-4 bg-violet-50 rounded-lg border border-violet-100">
                <p className="text-xs text-violet-700 font-medium mb-1">Market Audience Coverage</p>
                <p className="text-lg sm:text-2xl font-bold text-violet-900">
                  {metrics.percentageMarketAudienceCoverage != null
                    ? `${metrics.percentageMarketAudienceCoverage.toFixed(2)}%`
                    : "N/A"}
                </p>
              </div>
              <div className="p-3 sm:p-4 bg-violet-50 rounded-lg border border-violet-100">
                <p className="text-xs text-violet-700 font-medium mb-1">
                  Market Audience Coverage x3
                </p>
                <p className="text-lg sm:text-2xl font-bold text-violet-900">
                  {metrics.percentageMarketAudienceCoverage2 != null
                    ? `${metrics.percentageMarketAudienceCoverage2.toFixed(2)}%`
                    : "N/A"}
                </p>
              </div>
            </div>
          </div>

          {/* Content Performance */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <Instagram className="w-5 h-5 text-purple-600" />
                <h3 className="font-bold text-gray-900">Instagram Stories</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <span className="text-sm text-purple-700 font-medium">Total Stories</span>
                  <span className="text-xl font-bold text-purple-900">{totalStories}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <span className="text-sm text-purple-700 font-medium">Story Views</span>
                  <span className="text-xl font-bold text-purple-900">
                    {metrics.storyViews.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <span className="text-sm text-purple-700 font-medium">Avg Views per Story</span>
                  <span className="text-xl font-bold text-purple-900">
                    {totalStories > 0
                      ? Math.round(metrics.storyViews / totalStories).toLocaleString()
                      : 0}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 page-break-before">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-gray-900">Instagram & TikTok Posts</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm text-blue-700 font-medium">Total Posts</span>
                  <span className="text-xl font-bold text-blue-900">{totalPosts}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm text-blue-700 font-medium">Post Views</span>
                  <span className="text-xl font-bold text-blue-900">
                    {metrics.postViews.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm text-blue-700 font-medium">Avg Views per Post</span>
                  <span className="text-xl font-bold text-blue-900">
                    {totalPosts > 0
                      ? Math.round(metrics.postViews / totalPosts).toLocaleString()
                      : 0}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Stories Content Carousel */}
          {contentLoading ? (
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-5">
                <div className="h-6 bg-gray-200 rounded w-48 animate-pulse"></div>
                <div className="flex gap-2">
                  <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse"></div>
                  <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse"></div>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i}>
                    <div className="aspect-[9/16] rounded-lg bg-gray-200 animate-pulse"></div>
                    <div className="mt-2 h-4 bg-gray-200 rounded w-24 animate-pulse"></div>
                  </div>
                ))}
              </div>
            </div>
          ) : filteredStories.length > 0 ? (
            <div className="print-minimize print-limit-stories">
              <ContentCarousel
                items={filteredStories}
                title="Instagram Stories"
                aspectRatio="vertical"
                borderColor="border-purple-200"
              />
            </div>
          ) : null}

          {/* Campaign Instagram Posts with Engagement Metrics */}
          {postsLoading ? (
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-5">
                <div className="h-6 bg-gray-200 rounded w-48 animate-pulse"></div>
                <div className="flex gap-2">
                  <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse"></div>
                  <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse"></div>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i}>
                    <div className="aspect-square rounded-lg bg-gray-200 animate-pulse"></div>
                    <div className="mt-2 h-4 bg-gray-200 rounded w-24 animate-pulse"></div>
                    <div className="mt-1 h-3 bg-gray-200 rounded w-20 animate-pulse"></div>
                  </div>
                ))}
              </div>
            </div>
          ) : transformedScrapedPosts.length > 0 ? (
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 print-minimize">
              <div className="flex items-center gap-2 mb-5">
                <Instagram className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-bold text-gray-900">
                  Campaign Instagram Posts ({transformedScrapedPosts.length})
                </h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {transformedScrapedPosts.map((post: any, index: number) => (
                  <div key={post.filename} className="group">
                    <a
                      href={`https://instagram.com/p/${post.filename}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div className="relative rounded-lg overflow-hidden border-2 border-gray-100 hover:border-blue-400 transition-all">
                        <div className="aspect-square bg-gray-100">
                          <img
                            src={post.url}
                            alt={`Post by @${post.username}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              const img = e.currentTarget;
                              img.style.display = "none";
                            }}
                          />
                        </div>
                      </div>
                      <div className="mt-2">
                        <p className="text-sm font-semibold text-gray-900">@{post.username}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <div className="flex items-center gap-1">
                            <Heart className="w-3.5 h-3.5 text-red-500" fill="currentColor" />
                            <span className="text-xs font-medium text-gray-700">
                              {post.postLikes?.toLocaleString() || 0}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MessageCircle className="w-3.5 h-3.5 text-blue-500" />
                            <span className="text-xs font-medium text-gray-700">
                              {post.postComments?.toLocaleString() || 0}
                            </span>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Posts Content Carousel */}
          {contentLoading ? (
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-5">
                <div className="h-6 bg-gray-200 rounded w-48 animate-pulse"></div>
                <div className="flex gap-2">
                  <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse"></div>
                  <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse"></div>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i}>
                    <div className="aspect-square rounded-lg bg-gray-200 animate-pulse"></div>
                    <div className="mt-2 h-4 bg-gray-200 rounded w-24 animate-pulse"></div>
                  </div>
                ))}
              </div>
            </div>
          ) : filteredPosts.length > 0 ? (
            <div className="print-minimize">
              <ContentCarousel
                items={filteredPosts}
                title="Instagram & TikTok Posts"
                aspectRatio="square"
                borderColor="border-blue-200"
              />
            </div>
          ) : null}

          {/* Top Performers */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 keep-together">
            <div className="flex items-center gap-2 mb-5">
              <Award className="w-5 h-5 text-orange-600" />
              <h2 className="text-lg font-bold text-gray-900">Top Performers</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* By Engagement */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Highest Engagement</h3>
                <div className="space-y-3">
                  {topByEngagement.map((influencer, index) => (
                    <div
                      key={influencer.username}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="text-lg font-bold text-orange-600 w-6">#{index + 1}</div>
                      <a
                        href={`https://www.instagram.com/${influencer.username}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-orange-500 overflow-hidden border-2 border-orange-200 flex-shrink-0 hover:border-orange-400 transition-colors"
                      >
                        <img
                          src={`/profile-pics/${influencer.username}.jpg`}
                          alt={influencer.username}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                      </a>
                      <div className="flex-1 min-w-0">
                        <a
                          href={`https://www.instagram.com/${influencer.username}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-gray-900 hover:text-orange-600 transition-colors truncate block"
                        >
                          @{influencer.username}
                        </a>
                        <p className="text-sm text-gray-600">
                          {influencer.totalEngagements.toLocaleString()} engagements
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* By Reach */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Best Reach</h3>
                <div className="space-y-3">
                  {topByReach.map((influencer, index) => (
                    <div
                      key={influencer.username}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="text-lg font-bold text-orange-600 w-6">#{index + 1}</div>
                      <a
                        href={`https://www.instagram.com/${influencer.username}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-orange-500 overflow-hidden border-2 border-orange-200 flex-shrink-0 hover:border-orange-400 transition-colors"
                      >
                        <img
                          src={`/profile-pics/${influencer.username}.jpg`}
                          alt={influencer.username}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                      </a>
                      <div className="flex-1 min-w-0">
                        <a
                          href={`https://www.instagram.com/${influencer.username}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-gray-900 hover:text-orange-600 transition-colors truncate block"
                        >
                          @{influencer.username}
                        </a>
                        <p className="text-sm text-gray-600">
                          {influencer.postViews.toLocaleString()} post views
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Earned Media Value Breakdown */}

          {/* Campaign Summary Footer */}
          <div className="bg-gradient-to-r from-orange-600 to-orange-500 rounded-lg p-6 text-white flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">Campaign Summary</h3>
              <p className="text-orange-100">
                {totalInfluencers} influencers · {totalStories} stories · {totalPosts} posts ·{" "}
                {metrics.totalViews.toLocaleString()} total views
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-orange-200 mb-1">Powered by</p>
              <img src="/bark-social-logo.png" alt="Bark Social" className="h-10 w-auto" />
            </div>
          </div>

          {/* Print Button */}
          <div className="text-center pb-8">
            <button
              onClick={() => window.print()}
              className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors shadow-lg inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                />
              </svg>
              Print Report
            </button>
          </div>
        </main>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 8mm;
          }

          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
            font-size: 10pt;
          }

          /* Hide interactive elements */
          button,
          select,
          nav,
          .no-print {
            display: none !important;
          }

          /* Header optimization */
          header {
            padding: 8px 12px !important;
            margin-bottom: 12px !important;
          }

          header h1 {
            font-size: 18pt !important;
          }

          header p {
            font-size: 9pt !important;
          }

          header img {
            height: 24px !important;
          }

          /* Main content optimization */
          main {
            padding: 0 8px !important;
          }

          main > * {
            margin-bottom: 8px !important;
          }

          /* Compact metric cards */
          .grid {
            gap: 6px !important;
          }

          /* Reduce padding on all cards */
          .bg-white,
          .rounded-lg {
            padding: 8px !important;
          }

          /* Compact text */
          h2 {
            font-size: 12pt !important;
            margin-bottom: 6px !important;
          }

          h3 {
            font-size: 10pt !important;
          }

          /* Make metric cards more compact */
          .text-3xl {
            font-size: 16pt !important;
          }

          .text-2xl {
            font-size: 14pt !important;
          }

          .text-xl {
            font-size: 12pt !important;
          }

          .text-lg {
            font-size: 11pt !important;
          }

          .text-5xl {
            font-size: 20pt !important;
          }

          /* Optimize icon sizes */
          svg {
            width: 12px !important;
            height: 12px !important;
          }

          /* Content images - much smaller */
          [class*="aspect-"] {
            max-height: 80px !important;
          }

          /* Hide or minimize large image sections */
          .print-minimize img {
            max-height: 60px !important;
            max-width: 60px !important;
            object-fit: cover !important;
          }

          /* Compact grids for print */
          .grid-cols-2 {
            grid-template-columns: repeat(2, 1fr) !important;
          }

          .grid-cols-4 {
            grid-template-columns: repeat(4, 1fr) !important;
          }

          .md\\:grid-cols-4 {
            grid-template-columns: repeat(6, 1fr) !important;
          }

          /* Prevent page breaks in key sections - but allow if needed */
          .bg-white,
          section,
          .rounded-lg {
            page-break-inside: auto;
            break-inside: auto;
          }

          /* Allow page breaks between major sections */
          main > div {
            page-break-after: auto;
            page-break-before: auto;
          }

          /* Keep metric cards together */
          .border-t-4 {
            page-break-inside: avoid;
            break-inside: avoid;
          }

          /* Allow stories carousel to break if needed */
          .print-minimize {
            page-break-before: auto !important;
            page-break-after: auto !important;
            page-break-inside: auto !important;
          }

          /* Force page break before Instagram & TikTok Posts section */
          .page-break-before {
            page-break-before: always !important;
            break-before: page !important;
          }

          /* Keep Top Performers section together on one page */
          .keep-together {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }

          /* Make Top Performers more compact */
          .keep-together .space-y-3 {
            gap: 4px !important;
          }

          .keep-together .space-y-3 > * {
            margin-top: 2px !important;
            margin-bottom: 2px !important;
          }

          /* Limit Instagram Stories to first 2 items in print only */
          .print-limit-stories > div > div > div:nth-child(n + 3) {
            display: none !important;
          }

          /* Reduce min-height on all sections */
          .bg-white {
            min-height: auto !important;
          }

          /* Make content performance sections more compact */
          .space-y-3 > * {
            margin-top: 2px !important;
            margin-bottom: 2px !important;
          }

          /* Tighten up the content sections */
          .bg-gray-50 {
            padding: 3px 4px !important;
          }

          /* Reduce gap in flex containers */
          .flex {
            gap: 4px !important;
          }

          .flex-col {
            gap: 2px !important;
          }

          /* Remove shadows and transitions */
          * {
            transition: none !important;
            transform: none !important;
            box-shadow: none !important;
          }

          /* Keep theme color strips and inline styles in print */
          [style*="backgroundColor"],
          [style*="color"] {
            print-color-adjust: exact !important;
            -webkit-print-color-adjust: exact !important;
          }

          /* Optimize borders */
          .border,
          .border-t-4 {
            border-width: 1px !important;
          }

          /* Compact spacing */
          .p-6 {
            padding: 6px !important;
          }

          .p-5 {
            padding: 5px !important;
          }

          .p-4 {
            padding: 4px !important;
          }

          .p-3 {
            padding: 3px !important;
          }

          .py-8 {
            padding-top: 6px !important;
            padding-bottom: 6px !important;
          }

          .py-6 {
            padding-top: 4px !important;
            padding-bottom: 4px !important;
          }

          .mb-8,
          .mb-6,
          .mb-5 {
            margin-bottom: 6px !important;
          }

          .gap-6,
          .gap-4 {
            gap: 4px !important;
          }

          /* Make profile pics smaller */
          .rounded-full {
            width: 20px !important;
            height: 20px !important;
          }

          /* Optimize gradient sections */
          .from-emerald-500,
          .from-orange-600 {
            padding: 10px !important;
          }

          /* Summary footer - make more compact */
          .text-orange-100 {
            font-size: 8pt !important;
          }
        }
      `}</style>
    </div>
  );
}
