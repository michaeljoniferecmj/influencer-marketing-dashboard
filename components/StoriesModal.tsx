"use client";

import { useState, useEffect } from "react";
import { ContentItem } from "@/types/client";

interface StoriesModalProps {
  isOpen: boolean;
  onClose: () => void;
  username: string;
  clientSlug: string;
}

export default function StoriesModal({ isOpen, onClose, username, clientSlug }: StoriesModalProps) {
  const [stories, setStories] = useState<ContentItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      fetchStories();
    }
  }, [isOpen, username]);

  const fetchStories = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/${clientSlug}/influencer/${username}/content`);
      const data = await response.json();
      setStories(data.stories || []);
      setCurrentIndex(0);
    } catch (error) {
      console.error("Error fetching stories:", error);
    } finally {
      setLoading(false);
    }
  };

  const nextStory = () => {
    setCurrentIndex((prev) => (prev + 1) % stories.length);
  };

  const prevStory = () => {
    setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75">
      <div className="relative w-full max-w-md h-[90vh] bg-white rounded-lg overflow-hidden">
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/50 to-transparent p-4 flex justify-between items-center">
          <h3 className="text-white font-semibold">@{username} - Stories</h3>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-300 text-2xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div
          className="w-full h-full flex items-center justify-center"
          style={{ backgroundColor: "#F1890F" }}
        >
          {loading ? (
            <p className="text-white">Loading stories...</p>
          ) : stories.length === 0 ? (
            <p className="text-white">No stories available</p>
          ) : (
            <>
              {/* Current Story */}
              <div className="relative w-full h-full flex items-center justify-center">
                {stories[currentIndex].type === "video" ? (
                  <video
                    src={stories[currentIndex].url}
                    controls
                    className="w-full h-full object-cover"
                    autoPlay
                  />
                ) : (
                  <img
                    src={stories[currentIndex].url}
                    alt={`Story ${currentIndex + 1}`}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              {/* Navigation */}
              {stories.length > 1 && (
                <>
                  <button
                    onClick={prevStory}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full transition-all shadow-lg"
                    aria-label="Previous story"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2.5}
                      stroke="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 19.5L8.25 12l7.5-7.5"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={nextStory}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full transition-all shadow-lg"
                    aria-label="Next story"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2.5}
                      stroke="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8.25 4.5l7.5 7.5-7.5 7.5"
                      />
                    </svg>
                  </button>
                </>
              )}

              {/* Progress Indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {stories.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-8 h-1 rounded-full transition-colors ${
                      index === currentIndex ? "bg-orange-500" : "bg-white/50 hover:bg-white/75"
                    }`}
                  />
                ))}
              </div>

              {/* Story Counter */}
              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white text-sm">
                {currentIndex + 1} / {stories.length}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
