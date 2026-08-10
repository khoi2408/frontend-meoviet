'use client';

import React, { useState, useEffect } from 'react';

interface UserAvatarProps {
  fullName: string;
  avatarUrl?: string | null;
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

export function UserAvatar({ fullName, avatarUrl, className = '', size = 'md' }: UserAvatarProps) {
  const [imageError, setImageError] = useState(false);

  // Reset image error state when avatarUrl changes
  useEffect(() => {
    setImageError(false);
  }, [avatarUrl]);

  // Get initials: up to 2 characters
  const getInitials = (name: string): string => {
    if (!name) return '?';
    const cleanName = name.trim();
    if (!cleanName) return '?';
    const parts = cleanName.split(/\s+/);
    if (parts.length === 1) {
      return parts[0].slice(0, 2).toUpperCase();
    }
    const first = parts[0]?.[0] || '';
    const last = parts[parts.length - 1]?.[0] || '';
    return (first + last).toUpperCase();
  };

  // Stable random/hashed color based on name to keep colors vibrant yet consistent
  const getAvatarColors = (name: string) => {
    const bgColors = [
      'bg-red-500 text-white',
      'bg-blue-500 text-white',
      'bg-emerald-500 text-white',
      'bg-amber-500 text-white',
      'bg-violet-500 text-white',
      'bg-pink-500 text-white',
      'bg-cyan-500 text-white',
      'bg-teal-500 text-white',
      'bg-orange-500 text-white',
      'bg-purple-500 text-white',
    ];

    if (!name) return bgColors[0];
    
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % bgColors.length;
    return bgColors[index];
  };

  const initials = getInitials(fullName);
  const colorClasses = getAvatarColors(fullName);

  const sizeClasses = {
    xs: 'w-6 h-6 text-[10px]',
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-20 h-20 text-2xl',
  };

  if (avatarUrl && !imageError) {
    // Resolve absolute URL if relative
    const resolvedUrl = avatarUrl.startsWith('http')
      ? avatarUrl
      : `${process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '') || 'http://localhost:5000'}${avatarUrl}`;

    return (
      <img
        src={resolvedUrl}
        alt={fullName}
        onError={() => setImageError(true)}
        className={`rounded-full object-cover shrink-0 ${sizeClasses[size]} ${className}`}
      />
    );
  }

  return (
    <div
      className={`rounded-full flex items-center justify-center font-sans font-extrabold shadow-inner select-none shrink-0 uppercase border border-white/10 ${sizeClasses[size]} ${colorClasses} ${className}`}
    >
      {initials}
    </div>
  );
}

export default UserAvatar;
