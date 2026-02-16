"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import ContentModal from "./ContentModal";

interface ContentItem {
  url: string;
  type: "image" | "video";
  filename: string;
  username: string;
  followers?: number;
  storyViews?: number;
  postViews?: number;
  postLikes?: number;
  postComments?: number;
  date?: string;
}

interface ContentCarouselProps {
  items: ContentItem[];
  title: string;
  aspectRatio?: "square" | "vertical";
  borderColor?: string;
  onItemClick?: (item: ContentItem, index: number) => void;
}

export default function ContentCarousel({
  items,
  title,
  aspectRatio = "square",
  borderColor = "border-blue-200",
  onItemClick,
}: ContentCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedInfluencer, setSelectedInfluencer] = useState<string>("all");
  const [contentTypeFilter, setContentTypeFilter] = useState<"all" | "image" | "video">("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalStartIndex, setModalStartIndex] = useState(0);
  const [isPrinting, setIsPrinting] = useState(false);
  const itemsPerPage = isPrinting ? 8 : 4;
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Listen for print events to show more items
  useEffect(() => {
    const handleBeforePrint = () => setIsPrinting(true);
    const handleAfterPrint = () => setIsPrinting(false);

    window.addEventListener("beforeprint", handleBeforePrint);
    window.addEventListener("afterprint", handleAfterPrint);

    // Also detect print media query
    const printMediaQuery = window.matchMedia("print");
    const handlePrintChange = (e: MediaQueryListEvent) => {
      setIsPrinting(e.matches);
    };
    printMediaQuery.addEventListener("change", handlePrintChange as any);

    return () => {
      window.removeEventListener("beforeprint", handleBeforePrint);
      window.removeEventListener("afterprint", handleAfterPrint);
      printMediaQuery.removeEventListener("change", handlePrintChange as any);
    };
  }, []);

  // Get unique influencers
  const influencers = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.username))).sort();
    return unique;
  }, [items]);

  // Filter items
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (selectedInfluencer !== "all" && item.username !== selectedInfluencer) {
        return false;
      }
      if (contentTypeFilter !== "all" && item.type !== contentTypeFilter) {
        return false;
      }
      return true;
    });
  }, [items, selectedInfluencer, contentTypeFilter]);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

  const handlePrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - itemsPerPage));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(filteredItems.length - itemsPerPage, prev + itemsPerPage));
  };

  const handleItemClick = (item: ContentItem, index: number) => {
    setModalStartIndex(currentIndex + index);
    setModalOpen(true);
    if (onItemClick) {
      onItemClick(item, index);
    }
  };

  const visibleItems = filteredItems.slice(currentIndex, currentIndex + itemsPerPage);
  const currentPage = Math.floor(currentIndex / itemsPerPage) + 1;

  // Force video thumbnails to load for first 8 items
  useEffect(() => {
    const timer = setTimeout(() => {
      // Find all video elements in the first 8 items and force them to load a frame
      const videos = document.querySelectorAll(
        ".grid.grid-cols-2 video, .grid-cols-2.md\\:grid-cols-4 video"
      );
      videos.forEach((video, index) => {
        if (index < 8 && video instanceof HTMLVideoElement) {
          video.load();
          video.currentTime = 0.1;
        }
      });
    }, 500);

    return () => clearTimeout(timer);
  }, [filteredItems]);

  // Reset to first page when filters change
  const handleInfluencerChange = (value: string) => {
    setSelectedInfluencer(value);
    setCurrentIndex(0);
  };

  const handleContentTypeChange = (value: "all" | "image" | "video") => {
    setContentTypeFilter(value);
    setCurrentIndex(0);
  };

  // Swipe handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      // Swiped left - go to next
      handleNext();
    }

    if (touchStart - touchEnd < -75) {
      // Swiped right - go to previous
      handlePrevious();
    }
  };

  if (items.length === 0) return null;

  return (
    <>
      <section className="bg-white rounded-xl shadow-lg p-8 border border-amber-200">
        <div className="flex items-center justify-between mb-4 border-b border-amber-200 pb-4">
          <h2 className="text-3xl font-bold text-amber-900">
            {title} ({filteredItems.length})
          </h2>
          <div className="flex items-center gap-4">
            <span className="text-sm text-amber-700">
              Page {currentPage} of {totalPages}
            </span>
            <div className="flex gap-2">
              <button
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                className="w-10 h-10 rounded-full bg-amber-100 hover:bg-amber-200 disabled:bg-gray-100 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-5 h-5 text-amber-900"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={handleNext}
                disabled={currentIndex + itemsPerPage >= filteredItems.length}
                className="w-10 h-10 rounded-full bg-amber-100 hover:bg-amber-200 disabled:bg-gray-100 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-5 h-5 text-amber-900"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-6 no-print">
          {/* Influencer Filter */}
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-amber-700">Influencer:</label>
            <select
              value={selectedInfluencer}
              onChange={(e) => handleInfluencerChange(e.target.value)}
              className="bg-amber-50 border border-amber-300 text-amber-900 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="all">All ({items.length})</option>
              {influencers.map((username) => (
                <option key={username} value={username}>
                  @{username} ({items.filter((i) => i.username === username).length})
                </option>
              ))}
            </select>
          </div>

          {/* Content Type Filter */}
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-amber-700">Type:</label>
            <div className="flex gap-1 bg-amber-50 rounded-lg p-1">
              <button
                onClick={() => handleContentTypeChange("all")}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  contentTypeFilter === "all"
                    ? "bg-amber-500 text-white"
                    : "text-amber-700 hover:bg-amber-100"
                }`}
              >
                All
              </button>
              <button
                onClick={() => handleContentTypeChange("image")}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  contentTypeFilter === "image"
                    ? "bg-amber-500 text-white"
                    : "text-amber-700 hover:bg-amber-100"
                }`}
              >
                Images
              </button>
              <button
                onClick={() => handleContentTypeChange("video")}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  contentTypeFilter === "video"
                    ? "bg-amber-500 text-white"
                    : "text-amber-700 hover:bg-amber-100"
                }`}
              >
                Videos
              </button>
            </div>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {filteredItems.map((item, index) => {
            // Always show first 8 items for print, use CSS class to hide in normal view
            const shouldAlwaysRender = index < 8;
            const isVisible = index >= currentIndex && index < currentIndex + itemsPerPage;

            return (
              <div
                key={item.filename + index}
                className={`relative group ${!isVisible && shouldAlwaysRender ? "hidden-for-screen" : ""}`}
                style={{
                  display: shouldAlwaysRender || isVisible ? "block" : "none",
                }}
              >
                <div
                  onClick={() => handleItemClick(item, index - currentIndex)}
                  style={{
                    width: "100%",
                    paddingBottom: aspectRatio === "vertical" ? "177.78%" : "100%",
                    position: "relative",
                    border: "2px solid #fed7aa",
                    borderRadius: "8px",
                    overflow: "hidden",
                    cursor: "pointer",
                    backgroundColor: "#f3f4f6",
                  }}
                >
                  {item.type === "image" ? (
                    <img
                      src={item.url}
                      alt={item.username}
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                      onLoad={(e) => console.log("Image loaded:", item.url)}
                      onError={(e) => {
                        console.error("Image failed:", item.url);
                        const img = e.currentTarget;
                        img.style.display = "none";
                        if (img.parentElement) {
                          const errorDiv = document.createElement("div");
                          errorDiv.style.cssText =
                            "position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: #ef4444; display: flex; align-items: center; justify-content: center; color: white; padding: 20px; text-align: center; font-size: 12px;";
                          errorDiv.textContent = "Image failed to load";
                          img.parentElement.appendChild(errorDiv);
                        }
                      }}
                    />
                  ) : (
                    <>
                      <video
                        src={item.url}
                        muted
                        playsInline
                        preload={
                          (index >= currentIndex && index < currentIndex + itemsPerPage) ||
                          index < 8
                            ? "auto"
                            : "none"
                        }
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                        onLoadedData={(e) => {
                          const video = e.currentTarget;
                          if (video.readyState >= 2) {
                            video.currentTime = 0.1;
                          }
                        }}
                        onCanPlay={(e) => {
                          const video = e.currentTarget;
                          if (video.currentTime === 0) {
                            video.currentTime = 0.1;
                          }
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          color: "white",
                          fontSize: "48px",
                          textShadow: "0 2px 4px rgba(0,0,0,0.5)",
                          pointerEvents: "none",
                          zIndex: 1,
                        }}
                      >
                        ▶
                      </div>
                    </>
                  )}
                </div>
                <div className="mt-2">
                  <p className="text-sm font-medium text-gray-900">@{item.username}</p>
                  <div className="flex items-center justify-between">
                    {item.followers && (
                      <p className="text-xs text-gray-500">
                        {item.followers.toLocaleString()} followers
                      </p>
                    )}
                    {(item.storyViews || item.postViews) && (
                      <p className="text-xs text-amber-600 font-medium">
                        {(item.storyViews || item.postViews || 0).toLocaleString()} views
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CSS to hide items 5-8 on screen but show in print */}
        <style jsx>{`
          @media screen {
            .hidden-for-screen {
              visibility: hidden !important;
              position: absolute !important;
              pointer-events: none !important;
              height: 0 !important;
              overflow: hidden !important;
            }
          }

          @media print {
            .hidden-for-screen {
              visibility: visible !important;
              position: relative !important;
              pointer-events: auto !important;
              height: auto !important;
              overflow: visible !important;
            }
          }
        `}</style>

        {/* Page indicators */}
        <div className="flex justify-center gap-2 mt-6 no-print">
          {Array.from({ length: totalPages }).map((_, pageIndex) => (
            <button
              key={pageIndex}
              onClick={() => setCurrentIndex(pageIndex * itemsPerPage)}
              className={`w-2 h-2 rounded-full transition-colors ${
                pageIndex === currentPage - 1
                  ? "bg-amber-600 w-8"
                  : "bg-amber-200 hover:bg-amber-300"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Content Modal */}
      <ContentModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        items={filteredItems}
        initialIndex={modalStartIndex}
      />
    </>
  );
}
