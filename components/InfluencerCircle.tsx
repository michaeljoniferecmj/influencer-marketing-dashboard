'use client';

import Image from 'next/image';

interface InfluencerCircleProps {
  username: string;
  profilePic?: string;
  onClick?: () => void;
}

export default function InfluencerCircle({
  username,
  profilePic,
  onClick,
}: InfluencerCircleProps) {
  const instagramUrl = `https://www.instagram.com/${username}`;
  const defaultPic = `/profile-pics/${username}.jpg`;

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      window.open(instagramUrl, '_blank');
    }
  };

  return (
    <div
      className="flex flex-col items-center cursor-pointer hover:opacity-80 transition-opacity"
      onClick={handleClick}
    >
      <div className="w-20 h-20 rounded-full bg-orange-500 overflow-hidden border-2 border-gray-200">
        <Image
          src={profilePic || defaultPic}
          alt={username}
          width={80}
          height={80}
          className="object-cover w-full h-full"
          onError={(e) => {
            // Fallback to blue circle if image fails to load
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      </div>
      <p className="text-xs mt-2 text-gray-700">@{username}</p>
    </div>
  );
}
