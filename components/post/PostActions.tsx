'use client';

import React from 'react';
import { Heart, ThumbsDown, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PawIcon } from '@/components/ui/CatIllustrations';

interface PostActionsProps {
  likesCount: number;
  dislikesCount: number;
  commentsCount: number;
  bookmarksCount?: number;
  userLiked: boolean;
  userDisliked: boolean;
  userBookmarked?: boolean;
  onLike: () => void;
  onDislike: () => void;
  onBookmark?: () => void;
  onCommentToggle: () => void;
  isCommentOpen: boolean;
}

export function PostActions({
  likesCount,
  dislikesCount,
  commentsCount,
  bookmarksCount = 0,
  userLiked,
  userDisliked,
  userBookmarked = false,
  onLike,
  onDislike,
  onBookmark,
  onCommentToggle,
  isCommentOpen,
}: PostActionsProps) {
  return (
    <div className="flex items-center justify-between py-2 mt-4 gap-2 border-gray-100 dark:border-gray-800/80">
      {/* Like Button */}
      <button
        onClick={onLike}
        className={cn(
          "flex items-center justify-center gap-1.5 flex-1 py-2 rounded-xl transition-all duration-300 font-sans text-xs md:text-sm font-bold cursor-pointer select-none",
          userLiked 
            ? "text-primary bg-primary/10 dark:bg-primary/20" 
            : "text-neutral-500 hover:text-primary hover:bg-primary/5 dark:hover:bg-primary/10"
        )}
      >
        <Heart className={cn("w-4.5 h-4.5 transition-transform duration-300", userLiked && "fill-current scale-110")} />
        
        <span className="text-neutral-600 dark:text-neutral-300 text-[14px] md:text-sm px-2 py-0.5 rounded-full font-sans font-bold">
          {likesCount}
        </span>
      </button>

      {/* Dislike Button */}
      <button
        onClick={onDislike}
        className={cn(
          "flex items-center justify-center gap-1.5 flex-1 py-2 rounded-xl transition-all duration-300 font-sans text-xs md:text-sm font-bold cursor-pointer select-none",
          userDisliked 
            ? "text-neutral-800 dark:text-neutral-200 bg-neutral-100 dark:bg-neutral-800" 
            : "text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800/50"
        )}
      >
        <ThumbsDown className={cn("w-4 h-4 md:w-4.5 md:h-4.5 transition-transform duration-300", userDisliked && "fill-current scale-110")} />
        
        <span className="text-neutral-600 dark:text-neutral-300 text-[14px] md:text-sm px-2 py-0.5 rounded-full font-sans font-bold">
          {dislikesCount}
        </span>
      </button>

      {/* Comment Button */}
      <button
        onClick={onCommentToggle}
        className={cn(
          "flex items-center justify-center gap-1.5 flex-1 py-2 rounded-xl transition-all duration-300 font-sans text-xs md:text-sm font-bold cursor-pointer select-none",
          isCommentOpen 
            ? "text-primary bg-primary/10 dark:bg-primary/20" 
            : "text-neutral-500 hover:text-primary hover:bg-primary/5 dark:hover:bg-primary/10"
        )}
      >
        <MessageSquare className={cn("w-4 h-4 md:w-4.5 md:h-4.5", isCommentOpen && "fill-current")} />
        
        <span className="text-neutral-600 dark:text-neutral-300 text-[14px] md:text-sm px-2 py-0.5 rounded-full font-sans font-bold">
          {commentsCount}
        </span>
      </button>
    </div>
  );
}

export default PostActions;
