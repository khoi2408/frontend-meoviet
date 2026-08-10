'use client';

import React, { useState } from 'react';
import { Post, User } from '@/types';
import { PostMedia } from './PostMedia';
import { PostActions } from './PostActions';
import { PostMenuButton } from './PostMenuButton';
import { EditPostModal } from './EditPostModal';
import { CommentList } from '../comment/CommentList';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { formatDate } from '@/utils/date';

interface PostCardProps {
  post: Post;
  currentUser: User | null;
  onLike: (id: string) => void;
  onDislike: (id: string) => void;
  onSave: (id: string) => void;
  onHide: (id: string) => void;
  onDelete?: (id: string) => void;
  onUpdate?: (id: string, categories: string[], content: string, media: string[]) => void;
  onRefresh: () => void;
  defaultCommentsOpen?: boolean;
  onCommentsLoadComplete?: (comments: any[]) => void;
}

export function PostCard({
  post,
  currentUser,
  onLike,
  onDislike,
  onSave,
  onHide,
  onDelete,
  onUpdate,
  onRefresh,
  defaultCommentsOpen = false,
  onCommentsLoadComplete,
}: PostCardProps) {
  const [commentOpen, setCommentOpen] = useState(defaultCommentsOpen);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const hasLiked = currentUser ? post.likes.includes(currentUser.id) : false;
  const hasDisliked = currentUser ? post.dislikes.includes(currentUser.id) : false;
  const hasSaved = currentUser ? post.savedBy.includes(currentUser.id) : false;

  const CHAR_LIMIT = 250;
  const isContentTooLong = post.content.length > CHAR_LIMIT;
  const displayedContent = isExpanded
    ? post.content
    : isContentTooLong
      ? post.content.slice(0, CHAR_LIMIT) + '...'
      : post.content;

  return (
    <article className="bg-bg-card rounded-3xl border border-border-custom p-5 shadow-sm transition-all duration-300 hover:shadow-md">
      {/* Card Header */}
      <div className="flex items-start justify-between">
        <div className="flex gap-3">
          <UserAvatar
            fullName={post.user.fullName}
            avatarUrl={post.user.avatarUrl}
            size="md"
            className="border border-neutral-200 dark:border-gray-700"
          />
          <div>
            <h3 className="font-sans font-bold text-neutral-800 dark:text-gray-100 text-sm md:text-base">{post.user.fullName}</h3>
            <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
              <span className="text-[11px] text-neutral-400 dark:text-neutral-500 font-mono">{formatDate(post.createdAt)}</span>
              {post.categories.map(cat => (
                <span
                  key={cat}
                  className="bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded-full text-[10px] font-sans font-bold"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </div>

        {currentUser && (
          <PostMenuButton
            post={post}
            currentUser={currentUser}
            hasSaved={hasSaved}
            onSave={onSave}
            onHide={onHide}
            onEdit={() => setIsEditOpen(true)}
            onDelete={() => onDelete?.(post.id)}
          />
        )}
      </div>

      {/* Card Content */}
      <p className="mt-4 text-neutral-700 dark:text-gray-300 font-sans text-sm leading-relaxed whitespace-pre-wrap">
        {displayedContent}
        {isContentTooLong && !isExpanded && (
          <button
            onClick={() => setIsExpanded(true)}
            className="text-primary hover:underline font-bold ml-1 cursor-pointer font-sans text-xs"
          >
            Xem thêm
          </button>
        )}
        {isContentTooLong && isExpanded && (
          <button
            onClick={() => setIsExpanded(false)}
            className="text-primary hover:underline font-bold ml-1 cursor-pointer font-sans text-xs"
          >
            Ẩn bớt
          </button>
        )}
      </p>

      {/* Card Media */}
      <PostMedia media={post.media} />

      {/* Action Buttons: Like, Dislike, Bookmark, Comment */}
      <PostActions
        likesCount={post.likes.length}
        dislikesCount={post.dislikes.length}
        commentsCount={post.commentsCount}
        bookmarksCount={post.savedBy.length}
        userLiked={hasLiked}
        userDisliked={hasDisliked}
        userBookmarked={hasSaved}
        onLike={() => onLike(post.id)}
        onDislike={() => onDislike(post.id)}
        onBookmark={() => onSave(post.id)}
        onCommentToggle={() => setCommentOpen(!commentOpen)}
        isCommentOpen={commentOpen}
      />

      {/* Collapsible Comment Tray */}
      {commentOpen && (
        <CommentList 
          postId={post.id} 
          currentUser={currentUser} 
          onCommentCountChange={onRefresh} 
          onLoadComplete={onCommentsLoadComplete} 
        />
      )}

      {/* Edit Modal Component */}
      {isEditOpen && onUpdate && (
        <EditPostModal
          isOpen={isEditOpen}
          onClose={() => setIsEditOpen(false)}
          post={post}
          onUpdate={onUpdate}
        />
      )}
    </article>
  );
}

export default PostCard;
