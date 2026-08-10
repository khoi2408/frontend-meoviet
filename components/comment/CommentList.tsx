'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useComments } from '@/hooks/useComments';
import { CommentItem } from './CommentItem';
import { CommentEditor } from './CommentEditor';
import { User, Comment } from '@/types';

interface CommentListProps {
  postId: string;
  currentUser: User | null;
  onCommentCountChange?: () => void;
  onLoadComplete?: (comments: Comment[]) => void;
}

function countAllReplies(replies?: any[]): number {
  if (!replies) return 0;
  let count = 0;
  const traverse = (list: any[]) => {
    for (const item of list) {
      count++;
      if (item.replies && item.replies.length > 0) {
        traverse(item.replies);
      }
    }
  };
  traverse(replies);
  return count;
}

export function CommentList({ postId, currentUser, onCommentCountChange, onLoadComplete }: CommentListProps) {
  const [showAllComments, setShowAllComments] = React.useState(false);
  const {
    comments,
    isLoading,
    addComment,
    addReply,
    updateComment,
    toggleCommentLike,
    toggleCommentDislike,
    deleteComment,
  } = useComments(postId, currentUser, onCommentCountChange);

  const visibleComments = showAllComments ? comments : comments.slice(0, 3);

  useEffect(() => {
    if (!isLoading && onLoadComplete) {
      onLoadComplete(comments);
    }
  }, [isLoading, onLoadComplete, comments]);

  const handleCreateComment = (content: string, media?: string[]) => {
    addComment(content, media);
  };

  const handleReplyComment = (parentCommentId: string, content: string, media?: string[]) => {
    addReply(parentCommentId, content, media);
  };

  const handleEditComment = (commentId: string, content: string, media?: string[]) => {
    updateComment(commentId, content, media);
  };

  return (
    <div className="pt-4 border-neutral-100 mt-4 animate-in fade-in duration-300">
      <h4 className="font-sans font-semibold text-text-main text-sm mb-3">
        Bình luận ({comments.length + comments.reduce((acc, curr) => acc + countAllReplies(curr.replies), 0)})
      </h4>

      {/* Editor Section */}
      {currentUser ? (
        <CommentEditor onSubmit={handleCreateComment} placeholder="Chia sẻ cảm nghĩ của bạn về mẹo này..." />
      ) : (
        <div className="bg-neutral-50 rounded-2xl p-4 border border-neutral-100 text-center">
          <p className="text-xs text-neutral-500 font-sans">
            Bạn cần{' '}
            <Link href="/login" className="text-blue-600 font-semibold hover:underline">
              đăng nhập
            </Link>{' '}
            hoặc{' '}
            <Link href="/register" className="text-blue-600 font-semibold hover:underline">
              đăng ký
            </Link>{' '}
            để thảo luận và chia sẻ kinh nghiệm.
          </p>
        </div>
      )}

      {/* List Section */}
      {isLoading ? (
        <div className="flex flex-col gap-4 mt-5 animate-pulse">
          {[1, 2].map((n) => (
            <div key={n} className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-neutral-800 shrink-0" />
              <div className="flex-1 space-y-2 py-0.5">
                <div className="h-3 w-28 bg-neutral-200 dark:bg-neutral-800 rounded" />
                <div className="h-3 w-5/6 bg-neutral-150 dark:bg-neutral-900 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : comments.length > 0 ? (
        <div className="flex flex-col gap-4 mt-5 max-h-[500px] overflow-y-auto pr-1 scrollbar-thin">
          {comments.length > 3 && !showAllComments && (
            <button
              onClick={() => setShowAllComments(true)}
              className="text-text-sub hover:text-primary font-bold font-sans text-xs py-1 transition-colors duration-200 cursor-pointer hover:underline text-left"
            >
              Xem thêm bình luận
            </button>
          )}
          {visibleComments.map(comment => (
            <CommentItem
              key={comment.id}
              comment={comment}
              currentUser={currentUser}
              onReply={handleReplyComment}
              onEdit={handleEditComment}
              onLike={toggleCommentLike}
              onDislike={toggleCommentDislike}
              onDelete={deleteComment}
            />
          ))}
        </div>
      ) : (
        <div className="py-8 text-center">
          <p className="text-xs text-neutral-400 font-sans">Chưa có bình luận nào. Hãy là người đầu tiên thảo luận!</p>
        </div>
      )}
    </div>
  );
}

export default CommentList;
