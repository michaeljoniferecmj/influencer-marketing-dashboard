'use client';

import { Influencer } from '@/types/client';

interface InfluencerCardProps {
  influencer: Influencer;
  onStoriesClick: () => void;
}

export default function InfluencerCard({ influencer, onStoriesClick }: InfluencerCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-4 hover:shadow-lg transition-shadow active:scale-[0.98] transition-transform">
      {/* Header with profile pic and name */}
      <div className="flex items-start gap-3 mb-4">
        <a
          href={`https://www.instagram.com/${influencer.username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0"
        >
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 p-0.5">
            <div className="w-full h-full rounded-full bg-white p-0.5">
              <img
                src={`/profile-pics/${influencer.username}.jpg`}
                alt={influencer.username}
                className="w-full h-full object-cover rounded-full"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          </div>
        </a>
        <div className="flex-1 min-w-0">
          <a
            href={`https://www.instagram.com/${influencer.username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-bold text-gray-900 hover:text-orange-600 transition-colors block truncate"
          >
            @{influencer.username}
          </a>
          <p className="text-sm text-gray-600">
            {influencer.followers.toLocaleString()} followers
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {/* Stories */}
        <div className="bg-orange-50 rounded-lg p-3">
          <div className="text-xs text-orange-700 font-medium mb-1">Stories</div>
          {influencer.stories > 0 ? (
            <button
              onClick={onStoriesClick}
              className="text-2xl font-bold text-orange-600 hover:text-orange-700 underline"
            >
              {influencer.stories}
            </button>
          ) : (
            <div className="text-2xl font-bold text-gray-400">{influencer.stories}</div>
          )}
        </div>

        {/* Story Views */}
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="text-xs text-blue-700 font-medium mb-1">Story Views</div>
          <div className="text-2xl font-bold text-blue-600">
            {influencer.totalStoryViews.toLocaleString()}
          </div>
        </div>

        {/* Post Views */}
        <div className="bg-purple-50 rounded-lg p-3">
          <div className="text-xs text-purple-700 font-medium mb-1">Post Views</div>
          <div className="text-2xl font-bold text-purple-600">
            {influencer.postViews.toLocaleString()}
          </div>
        </div>

        {/* Engagement */}
        <div className="bg-green-50 rounded-lg p-3">
          <div className="text-xs text-green-700 font-medium mb-1">Engagement</div>
          <div className="text-2xl font-bold text-green-600">
            {influencer.totalEngagements.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Post Link */}
      {influencer.postLive && (
        <a
          href={influencer.postLive}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white text-center py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-colors shadow-md active:scale-95"
        >
          View Post
        </a>
      )}
    </div>
  );
}
