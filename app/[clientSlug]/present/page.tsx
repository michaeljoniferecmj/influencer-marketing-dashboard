"use client";

import { useState, useEffect, useCallback, use } from "react";
import { useRouter } from "next/navigation";
import { getClient } from "@/config/clients";
import { getBenchmarkComparison, formatBenchmarkValue } from "@/config/benchmarks";
import { DashboardMetrics, Influencer } from "@/types/client";
import {
  keystoneSlideConfig,
  getNestedValue,
  formatValue,
  DataOverlay,
} from "@/config/slide-templates";

interface PageProps {
  params: Promise<{ clientSlug: string }>;
}

export default function PresentationPage({ params }: PageProps) {
  const { clientSlug } = use(params);
  const client = getClient(clientSlug);
  const router = useRouter();

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(false);
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [influencers, setInfluencers] = useState<Influencer[]>([]);
  const [loading, setLoading] = useState(true);

  const slideConfig = keystoneSlideConfig; // TODO: Make this dynamic per client
  const totalSlides = slideConfig.slides.length;

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`/api/${clientSlug}/data`);
        if (!response.ok) throw new Error("Failed to fetch");
        const data = await response.json();
        setMetrics(data.metrics);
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
  }, [clientSlug]);

  // Keyboard navigation
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case "ArrowRight":
      case " ":
        e.preventDefault();
        setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1));
        break;
      case "ArrowLeft":
        e.preventDefault();
        setCurrentSlide((prev) => Math.max(prev - 1, 0));
        break;
      case "f":
      case "F":
        toggleFullscreen();
        break;
      case "Escape":
        if (document.fullscreenElement) {
          document.exitFullscreen();
        }
        break;
      case "Home":
        setCurrentSlide(0);
        break;
      case "End":
        setCurrentSlide(totalSlides - 1);
        break;
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Auto-advance
  useEffect(() => {
    if (!autoAdvance) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 15000);
    return () => clearInterval(interval);
  }, [autoAdvance]);

  // Fullscreen handling
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  if (!client) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <p className="text-xl text-gray-400">Client not found</p>
      </div>
    );
  }

  if (loading || !metrics) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl text-gray-400">Loading presentation...</p>
        </div>
      </div>
    );
  }

  // Derived data
  const topByEngagement = [...influencers]
    .sort((a, b) => b.totalEngagements - a.totalEngagements)
    .slice(0, 5);
  const topByReach = [...influencers].sort((a, b) => b.postViews - a.postViews).slice(0, 5);
  const totalFollowers = influencers.reduce((sum, inf) => sum + inf.followers, 0);

  // Benchmark comparisons
  const engagementComparison = getBenchmarkComparison("engagementRate", metrics.engagementRate);
  const cpvComparison = getBenchmarkComparison("costPerView", metrics.costPerView);
  const cpeComparison = getBenchmarkComparison("costPerEngagement", metrics.costPerEngagement);

  // Data context for overlays
  const totalStories = influencers.reduce((sum, inf) => sum + inf.stories, 0);
  const postsLive = influencers.filter((inf) => inf.postLive).length;
  const totalStoriesReach = influencers.reduce((sum, inf) => sum + inf.followers * inf.stories, 0);

  // Placeholder calculations for outreach metrics (these would come from Google Sheets ideally)
  const paidOnly = Math.round(metrics.totalAgreed * 0.33); // Placeholder calculation
  const declined = metrics.totalContacts - metrics.totalAgreed - paidOnly;
  const responseRate =
    metrics.totalContacts > 0
      ? `${Math.round((metrics.totalAgreed / metrics.totalContacts) * 100)}%`
      : "0%";
  const pickUpRate =
    metrics.totalContacts > 0
      ? `${Math.round((metrics.totalAgreed / metrics.totalContacts) * 100 * 0.2)}%`
      : "0%";

  const dataContext = {
    metrics,
    influencers,
    topByEngagement,
    topByReach,
    totalFollowers,
    totalStories,
    postsLive,
    totalStoriesReach,
    paidOnly,
    declined,
    responseRate,
    pickUpRate,
    currentDate: new Date()
      .toLocaleDateString("en-GB", { month: "long", year: "numeric" })
      .toUpperCase(),
  };

  // Helper function to render data overlay
  const renderOverlay = (overlay: DataOverlay, index: number) => {
    const value = getNestedValue(dataContext, overlay.dataKey);
    const formattedValue = formatValue(value, overlay.format);

    const style: React.CSSProperties = {
      position: "absolute",
      ...overlay.position,
      fontSize: overlay.style?.fontSize,
      fontWeight: overlay.style?.fontWeight,
      color: overlay.style?.color,
      textAlign: overlay.style?.textAlign,
    };

    return (
      <div key={index} style={style} className={overlay.style?.className || ""}>
        {formattedValue}
      </div>
    );
  };

  // Generate slides from templates
  const slides = slideConfig.slides.map((slide, slideIndex) => {
    const imageSrc = `${slideConfig.slidesFolder}/${slide.templateNumber}.png`;

    return (
      <div key={slideIndex} className="w-full h-full">
        {/* Background template */}
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${imageSrc}')`,
          }}
        >
          {/* Data overlays */}
          {slide.overlays.map((overlay, overlayIndex) => renderOverlay(overlay, overlayIndex))}
        </div>
      </div>
    );
  });

  // Keep the old slides as fallback for now
  const oldSlides = [
    // Slide 1: Title
    <div key="title" className="flex flex-col items-center justify-center h-full text-center px-8">
      <img
        src={client.logo || "/keystone-logo.png"}
        alt={client.name}
        className="h-32 w-auto mb-8"
      />
      <h1 className="text-6xl font-bold text-white mb-4">{client.name}</h1>
      <p className="text-3xl text-orange-400 mb-8">Influencer Marketing Campaign</p>
      <p className="text-xl text-gray-400">
        {new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
      </p>
    </div>,

    // Slide 2: Key Metrics
    <div key="metrics" className="flex flex-col h-full px-12 py-8">
      <h2 className="text-4xl font-bold text-white mb-8 text-center">Campaign Performance</h2>
      <div className="grid grid-cols-2 gap-8 flex-1">
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 flex flex-col justify-center">
          <p className="text-orange-100 text-xl mb-2">Total Audience Reach</p>
          <p className="text-5xl font-bold text-white">{metrics.impressions.toLocaleString()}</p>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 flex flex-col justify-center">
          <p className="text-orange-100 text-xl mb-2">Total Views</p>
          <p className="text-5xl font-bold text-white">{metrics.totalViews.toLocaleString()}</p>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 flex flex-col justify-center">
          <p className="text-orange-100 text-xl mb-2">Total Engagement</p>
          <p className="text-5xl font-bold text-white">
            {metrics.totalEngagement.toLocaleString()}
          </p>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 flex flex-col justify-center">
          <p className="text-orange-100 text-xl mb-2">Live Influencers</p>
          <p className="text-5xl font-bold text-white">{influencers.length}</p>
        </div>
      </div>
    </div>,

    // Slide 3: Benchmark Comparison
    <div key="benchmarks" className="flex flex-col h-full px-12 py-8">
      <h2 className="text-4xl font-bold text-white mb-8 text-center">Performance vs Industry</h2>
      <div className="grid grid-cols-3 gap-8 flex-1">
        <div className="bg-gray-800 rounded-2xl p-8 flex flex-col justify-center text-center">
          <p className="text-gray-400 text-xl mb-4">Engagement Rate</p>
          <p className="text-5xl font-bold text-white mb-4">{metrics.engagementRate.toFixed(2)}%</p>
          {engagementComparison?.isBetter && (
            <div className="flex items-center justify-center gap-2 text-green-400">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-xl">
                {Math.round(engagementComparison.percentageDiff)}% above industry avg
              </span>
            </div>
          )}
          <p className="text-gray-500 mt-2">
            Industry avg: {formatBenchmarkValue("engagementRate")}
          </p>
        </div>
        <div className="bg-gray-800 rounded-2xl p-8 flex flex-col justify-center text-center">
          <p className="text-gray-400 text-xl mb-4">Cost Per View</p>
          <p className="text-5xl font-bold text-white mb-4">£{metrics.costPerView.toFixed(2)}</p>
          {cpvComparison?.isBetter && (
            <div className="flex items-center justify-center gap-2 text-green-400">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-xl">
                {Math.round(cpvComparison.percentageDiff)}% better than avg
              </span>
            </div>
          )}
          <p className="text-gray-500 mt-2">Industry avg: {formatBenchmarkValue("costPerView")}</p>
        </div>
        <div className="bg-gray-800 rounded-2xl p-8 flex flex-col justify-center text-center">
          <p className="text-gray-400 text-xl mb-4">Cost Per Engagement</p>
          <p className="text-5xl font-bold text-white mb-4">
            £{metrics.costPerEngagement.toFixed(2)}
          </p>
          {cpeComparison?.isBetter && (
            <div className="flex items-center justify-center gap-2 text-green-400">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-xl">
                {Math.round(cpeComparison.percentageDiff)}% better than avg
              </span>
            </div>
          )}
          <p className="text-gray-500 mt-2">
            Industry avg: {formatBenchmarkValue("costPerEngagement")}
          </p>
        </div>
      </div>
    </div>,

    // Slide 4: Top Performers
    <div key="performers" className="flex flex-col h-full px-12 py-8">
      <h2 className="text-4xl font-bold text-white mb-8 text-center">Top Performers</h2>
      <div className="grid grid-cols-2 gap-12 flex-1">
        <div>
          <h3 className="text-2xl font-semibold text-orange-400 mb-6">Highest Engagement</h3>
          <div className="space-y-4">
            {topByEngagement.map((inf, i) => (
              <div
                key={inf.username}
                className="flex items-center gap-4 bg-gray-800 rounded-xl p-4"
              >
                <span className="text-3xl font-bold text-orange-500 w-12">#{i + 1}</span>
                <img
                  src={`/profile-pics/${inf.username}.jpg`}
                  alt={inf.username}
                  className="w-14 h-14 rounded-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
                <div className="flex-1">
                  <p className="text-white font-semibold text-lg">@{inf.username}</p>
                  <p className="text-gray-400">
                    {inf.totalEngagements.toLocaleString()} engagements
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-semibold text-orange-400 mb-6">Best Reach</h3>
          <div className="space-y-4">
            {topByReach.map((inf, i) => (
              <div
                key={inf.username}
                className="flex items-center gap-4 bg-gray-800 rounded-xl p-4"
              >
                <span className="text-3xl font-bold text-orange-500 w-12">#{i + 1}</span>
                <img
                  src={`/profile-pics/${inf.username}.jpg`}
                  alt={inf.username}
                  className="w-14 h-14 rounded-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
                <div className="flex-1">
                  <p className="text-white font-semibold text-lg">@{inf.username}</p>
                  <p className="text-gray-400">{inf.postViews.toLocaleString()} views</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>,

    // Slide 5: Content Breakdown
    <div key="content" className="flex flex-col h-full px-12 py-8">
      <h2 className="text-4xl font-bold text-white mb-8 text-center">Content Performance</h2>
      <div className="grid grid-cols-2 gap-12 flex-1">
        <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-8 flex flex-col justify-center">
          <h3 className="text-2xl font-semibold text-white mb-6">Instagram Stories</h3>
          <div className="space-y-6">
            <div>
              <p className="text-purple-100 text-lg">Total Story Views</p>
              <p className="text-5xl font-bold text-white">{metrics.storyViews.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-purple-100 text-lg">Stories Posted</p>
              <p className="text-4xl font-bold text-white">
                {influencers.reduce((sum, inf) => sum + inf.stories, 0)}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-8 flex flex-col justify-center">
          <h3 className="text-2xl font-semibold text-white mb-6">Posts & Reels</h3>
          <div className="space-y-6">
            <div>
              <p className="text-blue-100 text-lg">Total Post Views</p>
              <p className="text-5xl font-bold text-white">{metrics.postViews.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-blue-100 text-lg">Posts Live</p>
              <p className="text-4xl font-bold text-white">
                {influencers.filter((inf) => inf.postLive).length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>,

    // Slide 6: Summary
    <div
      key="summary"
      className="flex flex-col items-center justify-center h-full text-center px-12"
    >
      <h2 className="text-4xl font-bold text-white mb-12">Campaign Summary</h2>
      <div className="grid grid-cols-4 gap-8 mb-12">
        <div>
          <p className="text-5xl font-bold text-orange-400">{influencers.length}</p>
          <p className="text-xl text-gray-400 mt-2">Influencers</p>
        </div>
        <div>
          <p className="text-5xl font-bold text-orange-400">
            {metrics.totalViews.toLocaleString()}
          </p>
          <p className="text-xl text-gray-400 mt-2">Total Views</p>
        </div>
        <div>
          <p className="text-5xl font-bold text-orange-400">
            {metrics.totalEngagement.toLocaleString()}
          </p>
          <p className="text-xl text-gray-400 mt-2">Engagements</p>
        </div>
        <div>
          <p className="text-5xl font-bold text-orange-400">{totalFollowers.toLocaleString()}</p>
          <p className="text-xl text-gray-400 mt-2">Audience Reached</p>
        </div>
      </div>
      <div className="flex items-center gap-8">
        <img
          src={client.logo || "/keystone-logo.png"}
          alt={client.name}
          className="h-16 w-auto opacity-80"
        />
        <div className="text-left">
          <p className="text-gray-500">Powered by</p>
          <img src="/bark-social-logo.png" alt="Bark Social" className="h-10 w-auto mt-1" />
        </div>
      </div>
    </div>,
  ];

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Controls Bar */}
      <div className="bg-gray-800 px-6 py-1 flex items-center justify-between text-xs">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push(`/${clientSlug}`)}
            className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Exit
          </button>
          <span className="text-gray-600">|</span>
          <span className="text-gray-400 text-sm">
            Slide {currentSlide + 1} of {totalSlides}
          </span>
          <span className="text-gray-600">|</span>
          {/* Progress Dots */}
          <div className="flex gap-2">
            {Array.from({ length: totalSlides }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === currentSlide ? "bg-orange-500" : "bg-gray-600 hover:bg-gray-500"
                }`}
              />
            ))}
          </div>
          <span className="text-gray-600">|</span>
          <span className="text-gray-600 text-xs">
            Arrow keys • F for fullscreen • Space to advance
          </span>
        </div>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-gray-400 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={autoAdvance}
              onChange={(e) => setAutoAdvance(e.target.checked)}
              className="rounded border-gray-600 bg-gray-700 text-orange-500 focus:ring-orange-500"
            />
            Auto-advance (15s)
          </label>
          <button
            onClick={toggleFullscreen}
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            {isFullscreen ? (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 9L4 4m0 0v5m0-5h5m6 0l5 5m0 0v-5m0 5h-5m-6 10l-5-5m0 0h5m-5 0v5m16 0l-5-5m0 0h5m-5 0v5"
                  />
                </svg>
                Exit Fullscreen
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                  />
                </svg>
                Fullscreen
              </>
            )}
          </button>
        </div>
      </div>

      {/* Slide Content */}
      <div
        className="flex-1 relative cursor-pointer overflow-hidden"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left;
          if (x > rect.width / 2) {
            setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1));
          } else {
            setCurrentSlide((prev) => Math.max(prev - 1, 0));
          }
        }}
      >
        <div className="absolute inset-0">{slides[currentSlide]}</div>

        {/* Navigation Arrows */}
        {currentSlide > 0 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setCurrentSlide((prev) => prev - 1);
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-gray-800/80 hover:bg-gray-700 text-white p-3 rounded-full transition-colors"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
        )}
        {currentSlide < totalSlides - 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setCurrentSlide((prev) => prev + 1);
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-gray-800/80 hover:bg-gray-700 text-white p-3 rounded-full transition-colors"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
