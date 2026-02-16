"use client";

import { useState, useEffect } from "react";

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
}

interface ContentModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: ContentItem[];
  initialIndex: number;
}

export default function ContentModal({ isOpen, onClose, items, initialIndex }: ContentModalProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        handlePrevious();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentIndex]);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
  };

  if (!isOpen) return null;

  const currentItem = items[currentIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 no-print">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 flex items-center justify-center text-white transition-colors z-10"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      {/* Navigation - Previous */}
      <button
        onClick={handlePrevious}
        className="absolute left-4 w-12 h-12 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 flex items-center justify-center text-white transition-colors z-10"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Navigation - Next */}
      <button
        onClick={handleNext}
        className="absolute right-4 w-12 h-12 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 flex items-center justify-center text-white transition-colors z-10"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Content */}
      <div className="max-w-4xl max-h-[90vh] flex flex-col items-center">
        <div className="relative bg-black rounded-lg overflow-hidden shadow-2xl">
          {currentItem.type === "image" ? (
            <img
              src={currentItem.url}
              alt={`Content by @${currentItem.username}`}
              className="max-h-[80vh] max-w-[90vw] object-contain"
            />
          ) : (
            <video
              src={currentItem.url}
              controls
              autoPlay
              className="max-h-[80vh] max-w-[90vw] object-contain"
            />
          )}
        </div>

        {/* Info bar */}
        <div className="mt-4 bg-gray-900 bg-opacity-90 backdrop-blur-sm rounded-lg px-6 py-4 text-white">
          <div className="flex items-center justify-between gap-8">
            <div>
              <p className="font-bold text-lg text-white">@{currentItem.username}</p>
              {currentItem.followers && (
                <p className="text-sm text-gray-300">
                  {currentItem.followers.toLocaleString()} followers
                </p>
              )}
            </div>

            {/* Performance Metrics */}
            <div className="flex gap-6 text-sm">
              {currentItem.storyViews !== undefined && (
                <div className="text-center">
                  <p className="text-gray-400">Views</p>
                  <p className="font-bold text-white">{currentItem.storyViews.toLocaleString()}</p>
                </div>
              )}
              {currentItem.postViews !== undefined && (
                <div className="text-center">
                  <p className="text-gray-400">Views</p>
                  <p className="font-bold text-white">{currentItem.postViews.toLocaleString()}</p>
                </div>
              )}
              {currentItem.postLikes !== undefined && (
                <div className="text-center">
                  <p className="text-gray-400">Likes</p>
                  <p className="font-bold text-white">{currentItem.postLikes.toLocaleString()}</p>
                </div>
              )}
              {currentItem.postComments !== undefined && (
                <div className="text-center">
                  <p className="text-gray-400">Comments</p>
                  <p className="font-bold text-white">
                    {currentItem.postComments.toLocaleString()}
                  </p>
                </div>
              )}
            </div>

            <div className="text-right text-sm text-gray-300">
              {currentIndex + 1} / {items.length}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
