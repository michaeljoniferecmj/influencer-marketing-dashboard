"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import MetricCard from "@/components/MetricCard";
import InfluencerCircle from "@/components/InfluencerCircle";
import PasswordGate from "@/components/PasswordGate";
import StoriesModal from "@/components/StoriesModal";
import InfluencerCard from "@/components/InfluencerCard";
import CountriesFilter from "@/components/CountriesFilter";
import { DashboardLoadingSkeleton } from "@/components/SkeletonLoader";
import { getClient } from "@/config/clients";
import { DashboardMetrics, Influencer } from "@/types/client";
import {
  Users,
  Eye,
  Instagram,
  BarChart3,
  Heart,
  Percent,
  DollarSign,
  TrendingUp,
  Award,
  Target,
  ChevronRight,
  CheckCircle2,
  Mail,
  UserCheck,
  ExternalLink,
  ArrowUpRight,
  Zap,
  Layout,
} from "lucide-react";

interface PageProps {
  params: Promise<{ clientSlug: string }>;
}

export default function DashboardPage({ params }: PageProps) {
  const { clientSlug } = use(params);
  const client = getClient(clientSlug);
  const router = useRouter();

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [influencers, setInfluencers] = useState<Influencer[]>([]);
  const [loading, setLoading] = useState(true);
  const [storiesModalOpen, setStoriesModalOpen] = useState(false);
  const [selectedInfluencer, setSelectedInfluencer] = useState<string>("");
  const [sortColumn, setSortColumn] = useState<string | null>("followers");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [availableSnapshots, setAvailableSnapshots] = useState<any[]>([]);
  const [selectedSnapshot, setSelectedSnapshot] = useState<string>("current");
  const [hardcodedMetrics, setHardcodedMetrics] = useState<any>(null);

  // Geo-filtering state (for clients with geoFiltering enabled)
  const [selectedCountries, setSelectedCountries] = useState<string>("All");
  const [selectedCountry, setSelectedCountry] = useState<string>("All");

  // Check authentication on mount
  useEffect(() => {
    const authKey = `auth_${clientSlug}`;
    const isAuth = sessionStorage.getItem(authKey) === "true";
    setIsAuthenticated(isAuth);
  }, [clientSlug]);

  // Fetch available snapshots
  useEffect(() => {
    if (!isAuthenticated) return;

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
  }, [isAuthenticated, clientSlug]);

  // Fetch data when authenticated or snapshot changes
  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        let response;

        if (selectedSnapshot === "current") {
          // Build URL with geo-filtering params if applicable
          let url = `/api/${clientSlug}/data`;
          if (client?.geoFiltering?.enabled) {
            const params = new URLSearchParams();
            if (selectedCountries !== "All") {
              params.set("countries", selectedCountries);
              if (selectedCountry !== "All") {
                params.set("country", selectedCountry);
              }
            }
            if (params.toString()) {
              url += `?${params.toString()}`;
            }
          }
          response = await fetch(url);
        } else {
          // Fetch snapshot data
          response = await fetch(`/api/${clientSlug}/snapshot/${selectedSnapshot}`);
        }

        if (!response.ok) throw new Error("Failed to fetch");

        const data = await response.json();
        setMetrics(data.metrics);
        setHardcodedMetrics(data.hardcodedMetrics);
        // Filter out influencers without profile pictures
        const hiddenUsers = ["jamesgmin", "inked_keifer93", "michaeljosephhardwick"];
        setInfluencers(
          data.influencers.filter((inf: Influencer) => !hiddenUsers.includes(inf.username))
        );
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [
    isAuthenticated,
    clientSlug,
    selectedSnapshot,
    selectedCountries,
    selectedCountry,
    client?.geoFiltering?.enabled,
  ]);

  if (!client) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Client not found</p>
      </div>
    );
  }

  const handleAuthenticated = () => {
    const authKey = `auth_${clientSlug}`;
    sessionStorage.setItem(authKey, "true");
    setIsAuthenticated(true);
  };

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(column);
      setSortDirection("desc");
    }
  };

  // Ensure influencers are unique by username
  const uniqueInfluencers = influencers.filter(
    (inf, index, self) => index === self.findIndex((t) => t.username === inf.username)
  );

  const sortedInfluencers = [...uniqueInfluencers].sort((a, b) => {
    if (!sortColumn) return 0;

    let aValue: any = a[sortColumn as keyof Influencer];
    let bValue: any = b[sortColumn as keyof Influencer];

    if (typeof aValue === "number" && typeof bValue === "number") {
      return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
    }

    if (typeof aValue === "string" && typeof bValue === "string") {
      return sortDirection === "asc" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
    }

    return 0;
  });

  const topInfluencers = [...uniqueInfluencers]
    .sort((a, b) => b.totalEngagements - a.totalEngagements)
    .slice(0, 3);

  const bestReachInfluencer = [...uniqueInfluencers].sort((a, b) => b.postViews - a.postViews)[0];
  const bestStoryInfluencer = [...uniqueInfluencers].sort(
    (a, b) => b.totalStoryViews - a.totalStoryViews
  )[0];

  const totalInfluencers = uniqueInfluencers.length;
  // Sum stories across ALL rows (influencer may have multiple rows = multiple posts)
  const calculatedStories = influencers.reduce((sum, inf) => sum + inf.stories, 0);
  // Count ALL rows with postLive (each row with a post URL is a separate post)
  const calculatedPosts = influencers.filter((inf) => inf.postLive).length;
  // When filtering is active, use metrics from API (which are recalculated for filtered data)
  // When not filtering, use hardcoded values if present, then metrics, then calculated
  const isFiltering = selectedCountries !== "All";
  const totalStories = isFiltering
    ? metrics?.totalStories || calculatedStories
    : hardcodedMetrics?.totalStories || metrics?.totalStories || calculatedStories;
  const totalPosts = isFiltering
    ? metrics?.totalPosts || calculatedPosts
    : hardcodedMetrics?.totalPosts || metrics?.totalPosts || calculatedPosts;

  if (!isAuthenticated) {
    return (
      <PasswordGate
        onAuthenticated={handleAuthenticated}
        expectedPassword={client.password}
        clientName={client.name}
        clientSlug={client.slug}
        clientLogo={client.logo}
      />
    );
  }

  if (loading) {
    return <DashboardLoadingSkeleton />;
  }

  return (
    <div className="min-h-screen bg-slate-50 relative">
      {/* Gradient Blob - Top Right Corner */}
      <div
        className="fixed top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none z-0 opacity-20 blur-3xl"
        style={{ backgroundColor: client.themeColor }}
      />
      <div className="relative z-10">
        {/* Header */}
        <header className="bg-gradient-to-r from-orange-300 via-orange-500 to-orange-700 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 py-4 sm:py-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              {/* Logo and Title */}
              <div className="flex items-center gap-3 sm:gap-4">
                <img
                  src={client.logo || "/keystone-logo.png"}
                  alt={client.name}
                  className="h-12 sm:h-16 w-auto max-w-[150px] sm:max-w-[200px] object-contain"
                />
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-white">{client.name}</h1>
                  <p className="text-orange-50 mt-1 text-sm sm:text-base">
                    Influencer Marketing Dashboard
                  </p>
                </div>
              </div>

              {/* Controls */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-4 w-full sm:w-auto">
                {/* Month Selector */}
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 sm:px-4 py-2 min-w-[160px]">
                  <label className="text-xs text-orange-50 block mb-1">View Period</label>
                  <select
                    value={selectedSnapshot}
                    onChange={(e) => setSelectedSnapshot(e.target.value)}
                    className="bg-white text-gray-900 rounded px-2 sm:px-3 py-1 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-orange-300 w-full min-h-[36px]"
                  >
                    <option value="current">Current (Live Data)</option>
                    {availableSnapshots.map((snapshot) => (
                      <option key={snapshot.date} value={snapshot.date}>
                        {snapshot.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Geo-Filtering (only for clients with geoFiltering enabled) */}
                {client.geoFiltering?.enabled && (
                  <CountriesFilter
                    countries={client.geoFiltering.countries}
                    countryByCountries={client.geoFiltering.countryByCountries || {}}
                    selectedCountries={selectedCountries}
                    selectedCountry={selectedCountry}
                    onCountriesChange={setSelectedCountries}
                    onCountryChange={setSelectedCountry}
                  />
                )}

                {/* Action Buttons */}
                {client.discoveryUrl && (
                  <button
                    onClick={() => window.open(client.discoveryUrl, "_blank")}
                    className="bg-white text-orange-600 px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg font-semibold text-sm hover:bg-orange-50 transition-colors shadow-md active:scale-95 min-h-[44px] sm:min-h-[40px] flex-1 sm:flex-none"
                  >
                    Discovery
                  </button>
                )}
                <button
                  onClick={() => router.push(`/${clientSlug}/report`)}
                  className="bg-white text-orange-600 px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg font-semibold text-sm hover:bg-orange-50 transition-colors shadow-md active:scale-95 min-h-[44px] sm:min-h-[40px] flex-1 sm:flex-none"
                >
                  Report
                </button>

                <button
                  onClick={() => window.open("https://campaign-wizard-eight.vercel.app/", "_blank")}
                  className="bg-white text-orange-600 px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg font-semibold text-sm hover:bg-orange-50 transition-colors shadow-md active:scale-95 min-h-[44px] sm:min-h-[40px] flex-1 sm:flex-none"
                >
                  Campaign Builder
                </button>

                <img
                  src="/bark-social-logo.png"
                  alt="Bark Social"
                  className="h-12 sm:h-16 w-auto hidden sm:block"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-8">
          {/* Metrics Grid */}
          {metrics && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <MetricCard
                title="Total Audience Reach"
                value={metrics.impressions}
                icon={Users}
                themeColor={client.themeColor}
              />
              <MetricCard
                title="Total Views"
                value={metrics.totalViews}
                icon={Eye}
                themeColor={client.themeColor}
              />
              <MetricCard
                title="Story Views"
                value={metrics.storyViews}
                icon={Instagram}
                themeColor={client.themeColor}
              />
              <MetricCard
                title="Post Views"
                value={metrics.postViews}
                icon={BarChart3}
                themeColor={client.themeColor}
              />
              <MetricCard
                title="Total Engagement"
                value={metrics.totalEngagement}
                icon={Heart}
                themeColor={client.themeColor}
              />
              <MetricCard
                title="Engagement Rate"
                value={metrics.engagementRate}
                format="percentage"
                icon={Percent}
                benchmarkKey="engagementRate"
                themeColor={client.themeColor}
              />
              <MetricCard
                title="Cost Per View"
                value={metrics.costPerView}
                format="currency"
                icon={Eye}
                benchmarkKey="costPerView"
                themeColor={client.themeColor}
                currency={client.currency}
              />
              <MetricCard
                title="Cost Per Engagement"
                value={metrics.costPerEngagement}
                format="currency"
                icon={DollarSign}
                benchmarkKey="costPerEngagement"
                themeColor={client.themeColor}
                currency={client.currency}
              />
            </div>
          )}

          {/* Outreach Highlights Section - Moved Up */}
          {metrics && (
            <div
              className="mb-8 bg-white rounded-lg shadow-sm p-6 border-l-4"
              style={{ borderLeftColor: client.themeColor }}
            >
              <div className="flex items-center gap-2 mb-6">
                <UserCheck className="w-5 h-5 text-orange-600" />
                <h2 className="text-xl font-bold text-gray-900">Outreach Funnel</h2>
              </div>
              <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
                {/* Step 1: Data Reviewed */}
                <div className="flex-1 bg-white rounded-lg p-5 border-2 border-gray-200 hover:border-orange-300 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-700">Data Reviewed</h3>
                      <p className="text-xs text-gray-500">Profiles analyzed</p>
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-gray-900 ml-13">
                    {metrics.dataReviewed.toLocaleString()}
                  </p>
                </div>

                {/* Arrow */}
                <div className="flex items-center justify-center md:flex-shrink-0">
                  <ChevronRight className="w-6 h-6 text-gray-300 hidden md:block" />
                  <ChevronRight className="w-6 h-6 text-gray-300 md:hidden rotate-90" />
                </div>

                {/* Step 2: Total Contacted */}
                <div className="flex-1 bg-white rounded-lg p-5 border-2 border-gray-200 hover:border-blue-300 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-700">Contacted</h3>
                      <p className="text-xs text-gray-500">Influencers reached</p>
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-gray-900 ml-13">
                    {metrics.totalContacts.toLocaleString()}
                  </p>
                </div>

                {/* Arrow */}
                <div className="flex items-center justify-center md:flex-shrink-0">
                  <ChevronRight className="w-6 h-6 text-gray-300 hidden md:block" />
                  <ChevronRight className="w-6 h-6 text-gray-300 md:hidden rotate-90" />
                </div>

                {/* Step 3: Total Agreed */}
                <div className="flex-1 bg-white rounded-lg p-5 border-2 border-green-300 hover:border-green-400 transition-colors relative">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <UserCheck className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-700">Agreed</h3>
                      <p className="text-xs text-gray-500">Partnerships confirmed</p>
                    </div>
                  </div>
                  <div className="flex items-end justify-between ml-13">
                    <p className="text-3xl font-bold text-gray-900">
                      {metrics.totalAgreed.toLocaleString()}
                    </p>
                    <div className="inline-flex items-center gap-1 px-2.5 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                      <TrendingUp className="w-3 h-3" />
                      {metrics.totalContacts > 0
                        ? `${((metrics.totalAgreed / metrics.totalContacts) * 100).toFixed(0)}%`
                        : "0%"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Live Stats Section */}

          {/* Combined Live Stats & Highlights Section */}
          {uniqueInfluencers.length > 0 && (
            <div
              className="mb-8 bg-white rounded-lg shadow-sm p-6 border-l-4"
              style={{ borderLeftColor: client.themeColor }}
            >
              {/* Live Stats Subsection */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-6">
                  <Zap className="w-5 h-5 text-orange-600" />
                  <h2 className="text-xl font-bold text-gray-900">Live Stats</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-orange-50 rounded-lg p-5 border border-orange-100 flex items-center gap-4">
                    <div className="p-3 bg-white rounded-full shadow-sm">
                      <Users className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-600">Live Influencers</h3>
                      <p className="text-2xl font-bold text-gray-900">{totalInfluencers}</p>
                    </div>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-5 border border-purple-100 flex items-center gap-4">
                    <div className="p-3 bg-white rounded-full shadow-sm">
                      <Layout className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-600">Live Posts</h3>
                      <p className="text-2xl font-bold text-gray-900">{totalPosts}</p>
                    </div>
                  </div>
                  <div className="bg-pink-50 rounded-lg p-5 border border-pink-100 flex items-center gap-4">
                    <div className="p-3 bg-white rounded-full shadow-sm">
                      <Instagram className="w-6 h-6 text-pink-600" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-600">Live Stories</h3>
                      <p className="text-2xl font-bold text-gray-900">{totalStories}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Campaign Highlights Header */}
              <div className="flex items-center gap-2 mb-6">
                <Award className="w-5 h-5 text-orange-600" />
                <h2 className="text-xl font-bold text-gray-900">Campaign Highlights</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Top Performer */}
                <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg p-5 border border-purple-200 hover:border-purple-300 transition-colors">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="w-4 h-4 text-purple-600" />
                    <h3 className="text-sm font-semibold text-purple-900">Top Performer</h3>
                  </div>
                  {topInfluencers[0] && (
                    <>
                      <div className="flex items-center gap-4 mb-4">
                        <a
                          href={
                            topInfluencers[0].postLive ||
                            `https://www.instagram.com/${topInfluencers[0].username}`
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-20 h-20 rounded-full bg-purple-500 overflow-hidden border-3 border-purple-300 flex-shrink-0 hover:border-purple-500 transition-all hover:scale-105"
                        >
                          <img
                            src={`/profile-pics/${topInfluencers[0].username}.jpg`}
                            alt={topInfluencers[0].username}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = "none";
                            }}
                          />
                        </a>
                        <div className="flex-1">
                          <a
                            href={
                              topInfluencers[0].postLive ||
                              `https://www.instagram.com/${topInfluencers[0].username}`
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-lg font-bold text-gray-900 hover:text-purple-600 transition-colors block"
                          >
                            @{topInfluencers[0].username}
                          </a>
                          <p className="text-sm text-gray-600 mt-1">
                            {topInfluencers[0].totalEngagements.toLocaleString()} engagements
                          </p>
                        </div>
                      </div>
                      <a
                        href={
                          topInfluencers[0].postLive ||
                          `https://www.instagram.com/${topInfluencers[0].username}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-purple-600 hover:text-purple-700 font-medium group"
                      >
                        View Profile
                        <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </a>
                    </>
                  )}
                </div>

                {/* Best Reach */}
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-5 border border-blue-200 hover:border-blue-300 transition-colors">
                  <div className="flex items-center gap-2 mb-4">
                    <Target className="w-4 h-4 text-blue-600" />
                    <h3 className="text-sm font-semibold text-blue-900">Best Reach</h3>
                  </div>
                  {bestReachInfluencer && (
                    <>
                      <div className="flex items-center gap-4 mb-4">
                        <a
                          href={`https://www.instagram.com/${bestReachInfluencer.username}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-20 h-20 rounded-full bg-blue-500 overflow-hidden border-3 border-blue-300 flex-shrink-0 hover:border-blue-500 transition-all hover:scale-105"
                        >
                          <img
                            src={`/profile-pics/${bestReachInfluencer.username}.jpg`}
                            alt={bestReachInfluencer.username}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = "none";
                            }}
                          />
                        </a>
                        <div className="flex-1">
                          <a
                            href={`https://www.instagram.com/${bestReachInfluencer.username}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-lg font-bold text-gray-900 hover:text-blue-600 transition-colors block"
                          >
                            @{bestReachInfluencer.username}
                          </a>
                          <p className="text-sm text-gray-600 mt-1">
                            {bestReachInfluencer.postViews.toLocaleString()} post views
                          </p>
                        </div>
                      </div>
                      <a
                        href={`https://www.instagram.com/${bestReachInfluencer.username}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium group"
                      >
                        View Profile
                        <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </a>
                    </>
                  )}
                </div>

                {/* Best Story Reach */}
                <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-lg p-5 border border-pink-200 hover:border-pink-300 transition-colors">
                  <div className="flex items-center gap-2 mb-4">
                    <Instagram className="w-4 h-4 text-pink-600" />
                    <h3 className="text-sm font-semibold text-pink-900">Best Story Reach</h3>
                  </div>
                  {bestStoryInfluencer && (
                    <>
                      <div className="flex items-center gap-4 mb-4">
                        <a
                          href={`https://www.instagram.com/${bestStoryInfluencer.username}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-20 h-20 rounded-full bg-pink-500 overflow-hidden border-3 border-pink-300 flex-shrink-0 hover:border-pink-500 transition-all hover:scale-105"
                        >
                          <img
                            src={`/profile-pics/${bestStoryInfluencer.username}.jpg`}
                            alt={bestStoryInfluencer.username}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = "none";
                            }}
                          />
                        </a>
                        <div className="flex-1">
                          <a
                            href={`https://www.instagram.com/${bestStoryInfluencer.username}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-lg font-bold text-gray-900 hover:text-pink-600 transition-colors block"
                          >
                            @{bestStoryInfluencer.username}
                          </a>
                          <p className="text-sm text-gray-600 mt-1">
                            {bestStoryInfluencer.totalStoryViews.toLocaleString()} story views
                          </p>
                        </div>
                      </div>
                      <a
                        href={`https://www.instagram.com/${bestStoryInfluencer.username}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-pink-600 hover:text-pink-700 font-medium group"
                      >
                        View Profile
                        <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </a>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Influencers Section */}
          <div
            className="bg-white rounded-lg border-l-4 shadow-sm overflow-hidden"
            style={{ borderLeftColor: client.themeColor }}
          >
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Campaign Influencers</h2>
            </div>

            {/* Mobile Card View */}
            <div className="block lg:hidden p-4 space-y-4">
              {sortedInfluencers.map((influencer) => (
                <InfluencerCard
                  key={influencer.username}
                  influencer={influencer}
                  onStoriesClick={() => {
                    setSelectedInfluencer(influencer.username);
                    setStoriesModalOpen(true);
                  }}
                />
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-x-auto -webkit-overflow-scrolling-touch">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50/50">
                  <tr>
                    <th
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:text-gray-900 transition-colors"
                      onClick={() => handleSort("username")}
                    >
                      <div className="flex items-center gap-2">
                        <Instagram className="w-4 h-4" />
                        Influencer
                        {sortColumn === "username" && (
                          <ArrowUpRight
                            className={`w-3 h-3 transition-transform ${sortDirection === "desc" ? "rotate-90" : "-rotate-90"}`}
                          />
                        )}
                      </div>
                    </th>
                    <th
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:text-gray-900 transition-colors"
                      onClick={() => handleSort("followers")}
                    >
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Followers
                        {sortColumn === "followers" && (
                          <ArrowUpRight
                            className={`w-3 h-3 transition-transform ${sortDirection === "desc" ? "rotate-90" : "-rotate-90"}`}
                          />
                        )}
                      </div>
                    </th>
                    <th
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:text-gray-900 transition-colors"
                      onClick={() => handleSort("stories")}
                    >
                      <div className="flex items-center gap-2">
                        Stories
                        {sortColumn === "stories" && (
                          <ArrowUpRight
                            className={`w-3 h-3 transition-transform ${sortDirection === "desc" ? "rotate-90" : "-rotate-90"}`}
                          />
                        )}
                      </div>
                    </th>
                    <th
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:text-gray-900 transition-colors"
                      onClick={() => handleSort("totalStoryViews")}
                    >
                      <div className="flex items-center gap-2">
                        <Eye className="w-4 h-4" />
                        Story Views
                        {sortColumn === "totalStoryViews" && (
                          <ArrowUpRight
                            className={`w-3 h-3 transition-transform ${sortDirection === "desc" ? "rotate-90" : "-rotate-90"}`}
                          />
                        )}
                      </div>
                    </th>
                    <th
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:text-gray-900 transition-colors"
                      onClick={() => handleSort("postViews")}
                    >
                      <div className="flex items-center gap-2">
                        <Eye className="w-4 h-4" />
                        Post Views
                        {sortColumn === "postViews" && (
                          <ArrowUpRight
                            className={`w-3 h-3 transition-transform ${sortDirection === "desc" ? "rotate-90" : "-rotate-90"}`}
                          />
                        )}
                      </div>
                    </th>
                    <th
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:text-gray-900 transition-colors"
                      onClick={() => handleSort("totalEngagements")}
                    >
                      <div className="flex items-center gap-2">
                        <Heart className="w-4 h-4" />
                        Engagement
                        {sortColumn === "totalEngagements" && (
                          <ArrowUpRight
                            className={`w-3 h-3 transition-transform ${sortDirection === "desc" ? "rotate-90" : "-rotate-90"}`}
                          />
                        )}
                      </div>
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        <ExternalLink className="w-4 h-4" />
                        Post
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {sortedInfluencers.map((influencer, index) => (
                    <tr
                      key={influencer.username}
                      className="hover:bg-gray-50 transition-colors duration-150"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <a
                            href={`https://www.instagram.com/${influencer.username}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-400 via-pink-500 to-orange-400 overflow-hidden flex-shrink-0 hover:scale-110 transition-transform duration-200 shadow-sm"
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
                          <a
                            href={`https://www.instagram.com/${influencer.username}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-medium text-gray-900 hover:text-orange-600 transition-colors"
                          >
                            @{influencer.username}
                          </a>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {influencer.followers.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {influencer.stories > 0 ? (
                          <button
                            onClick={() => {
                              setSelectedInfluencer(influencer.username);
                              setStoriesModalOpen(true);
                            }}
                            className="text-orange-600 hover:text-orange-700 font-semibold underline decoration-2 underline-offset-2 transition-colors"
                          >
                            {influencer.stories}
                          </button>
                        ) : (
                          <span className="text-gray-400 font-medium">0</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {influencer.totalStoryViews.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {influencer.postViews.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {influencer.totalEngagements.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {influencer.postLive ? (
                          <a
                            href={influencer.postLive}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-orange-600 hover:text-orange-700 font-medium transition-colors"
                          >
                            View
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <span className="text-gray-300">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>

        {/* Stories Modal */}
        <StoriesModal
          isOpen={storiesModalOpen}
          onClose={() => setStoriesModalOpen(false)}
          username={selectedInfluencer}
          clientSlug={clientSlug}
        />
      </div>
    </div>
  );
}
