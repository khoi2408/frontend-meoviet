'use client';

import React from 'react';

export function PostSkeleton() {
  return (
    <div className="bg-white dark:bg-[#212B36] rounded-3xl border border-neutral-100 dark:border-gray-800/80 p-5 shadow-sm space-y-4 animate-pulse">
      {/* Header Skeleton */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-neutral-800" />
        <div className="space-y-2 flex-1">
          <div className="h-4 bg-gray-200 dark:bg-neutral-800 rounded w-1/4" />
          <div className="h-3 bg-gray-200 dark:bg-neutral-800 rounded w-1/6" />
        </div>
      </div>
      {/* Content Skeleton */}
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 dark:bg-neutral-800 rounded w-full" />
        <div className="h-4 bg-gray-200 dark:bg-neutral-800 rounded w-5/6" />
      </div>
      {/* Media Skeleton */}
      <div className="h-48 bg-gray-200 dark:bg-neutral-800 rounded-2xl w-full" />
    </div>
  );
}

export default PostSkeleton;
