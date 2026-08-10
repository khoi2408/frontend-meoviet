'use client';

import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Reply, CornerDownRight, Trash2, Pencil } from 'lucide-react';
import { Comment, User } from '@/types';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { ConfirmationModal } from '@/components/ui/ConfirmationModal';
import { CommentMedia } from './CommentMedia';
import { CommentEditor } from './CommentEditor';
import { formatDate } from '@/utils/date';

interface CommentItemProps {
  comment: Comment;
  currentUser: User | null;
  onReply: (parentCommentId: string, content: string, media?: string[]) => void;
  onEdit?: (commentId: string, content: string, media?: string[]) => void;
  onLike: (commentId: string) => void;
  onDislike: (commentId: string) => void;
  onDelete?: (commentId: string) => void;
  isReply?: boolean;
  parentUserName?: string;
}

function flattenReplies(replies: Comment[]): Comment[] {
  const flat: Comment[] = [];
  const traverse = (list: Comment[]) => {
    for (const item of list) {
      flat.push(item);
      if (item.replies && item.replies.length > 0) {
        traverse(item.replies);
      }
    }
  };
  traverse(replies);
  return flat.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
}

export function CommentItem({
  comment,
  currentUser,
  onReply,
  onEdit,
  onLike,
  onDislike,
  onDelete,
  isReply = false,
  parentUserName,
}: CommentItemProps) {
  const [showReplyEditor, setShowReplyEditor] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showAllReplies, setShowAllReplies] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const hasLiked = currentUser ? comment.likes.includes(currentUser.id) : false;
  const hasDisliked = currentUser ? (comment.dislikes || []).includes(currentUser.id) : false;
  const canEdit = currentUser && comment.user.id === currentUser.id;
  const canDelete = currentUser && (comment.user.id === currentUser.id || currentUser.role === 'ADMIN');

  const CHAR_LIMIT = 200;
  const isContentTooLong = comment.content.length > CHAR_LIMIT;
  const displayedContent = isExpanded
    ? comment.content
    : isContentTooLong
      ? comment.content.slice(0, CHAR_LIMIT) + '...'
      : comment.content;

  // Flatten nested replies and construct a lookup map for Level 1 root comment
  const flatReplies = React.useMemo(() => {
    return !isReply && comment.replies ? flattenReplies(comment.replies) : [];
  }, [comment.replies, isReply]);

  const allCommentsMap = React.useMemo(() => {
    const map = new Map<string, Comment>();
    if (!isReply) {
      map.set(comment.id, comment);
      flatReplies.forEach(r => map.set(r.id, r));
    }
    return map;
  }, [comment, flatReplies, isReply]);

  const handleDelete = () => {
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = () => {
    if (onDelete) {
      onDelete(comment.id);
    }
    setShowDeleteConfirm(false);
  };

  return (
    <div id={`comment-${comment.id}`} className="flex flex-col gap-2 p-1.5 rounded-xl transition-colors duration-500">
      <div className="flex gap-2.5 items-start">
        <UserAvatar
          fullName={comment.user.fullName}
          avatarUrl={comment.user.avatarUrl}
          size="sm"
          className="mt-0.5"
        />

        <div className="flex-1 bg-white p-3 rounded-2xl border border-neutral-100 shadow-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-sans font-semibold text-neutral-800 text-xs">
              {comment.user.fullName}
            </span>
            <span className="text-[11px] text-neutral-400 font-sans">
              {formatDate(comment.createdAt)}
            </span>
          </div>

          {isEditing ? (
            <CommentEditor
              initialContent={comment.content}
              initialMedia={comment.media}
              onSubmit={(content, media) => {
                if (onEdit) {
                  onEdit(comment.id, content, media);
                }
                setIsEditing(false);
              }}
              onCancel={() => setIsEditing(false)}
              submitLabel="Lưu"
              compact
            />
          ) : (
            <>
              <p className="text-neutral-700 font-sans text-xs mt-1.5 leading-relaxed whitespace-pre-wrap">
                {parentUserName && (
                  <span className="text-blue-700 font-bold mr-1.5 cursor-pointer hover:underline">
                    {parentUserName}
                  </span>
                )}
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

              {/* Comment attachments preview with Lightbox zoom modal */}
              <CommentMedia media={comment.media} />
            </>
          )}

          {/* Actions: Like, Dislike, Reply, Edit, Delete */}
          {!isEditing && (
            <div className="flex items-center gap-4 mt-2.5 pt-1.5 border-t border-neutral-50/80 flex-wrap">
              <button
                onClick={() => onLike(comment.id)}
                className={`flex items-center gap-1 text-[11px] font-sans font-bold cursor-pointer transition-colors duration-200 ${
                  hasLiked ? 'text-blue-600' : 'text-neutral-400 hover:text-blue-600'
                }`}
              >
                <ThumbsUp className={`w-3.5 h-3.5 ${hasLiked && 'fill-current'}`} />
                <span>{comment.likes.length}</span>
              </button>

              <button
                onClick={() => onDislike(comment.id)}
                className={`flex items-center gap-1 text-[11px] font-sans font-bold cursor-pointer transition-colors duration-200 ${
                  hasDisliked ? 'text-amber-600' : 'text-neutral-400 hover:text-amber-600'
                }`}
              >
                <ThumbsDown className={`w-3.5 h-3.5 ${hasDisliked && 'fill-current'}`} />
                <span>{(comment.dislikes || []).length}</span>
              </button>

              {currentUser && (
                <button
                  onClick={() => setShowReplyEditor(!showReplyEditor)}
                  className={`flex items-center gap-1 text-[11px] font-sans font-bold cursor-pointer hover:text-blue-600 transition-colors duration-200 ${
                    showReplyEditor ? 'text-blue-600' : 'text-neutral-400'
                  }`}
                >
                  <Reply className="w-3.5 h-3.5" />
                  <span>Trả lời</span>
                </button>
              )}

              {canEdit && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-1 text-[11px] font-sans font-bold cursor-pointer text-neutral-400 hover:text-blue-600 transition-colors duration-200"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Sửa</span>
                </button>
              )}

              {canDelete && (
                <button
                  onClick={handleDelete}
                  className="flex items-center gap-1 text-[11px] font-sans font-bold cursor-pointer text-red-500 hover:text-red-700 transition-colors duration-200"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Xóa</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Inline Reply Box with Media Upload support */}
      {showReplyEditor && (
        <div className="pl-9 pr-2 mt-1 animate-in fade-in duration-200">
          <CommentEditor
            onSubmit={(content, media) => {
              onReply(comment.id, content, media);
              setShowReplyEditor(false);
            }}
            onCancel={() => setShowReplyEditor(false)}
            placeholder={`Phản hồi @${comment.user.fullName.split(' ').pop()}...`}
            submitLabel="Gửi"
            compact
          />
        </div>
      )}

      {/* Nested Child Replies Recursive Render */}
      {!isReply && flatReplies.length > 0 && (
        <div className="flex flex-col gap-2 pl-7.5 border-l border-neutral-100 mt-2">
          {flatReplies.length > 2 && !showAllReplies && (
            <button
              onClick={() => setShowAllReplies(true)}
              className="text-text-sub hover:text-primary font-bold font-sans text-[11px] py-1 transition-colors duration-200 cursor-pointer hover:underline text-left flex items-center gap-1.5 mb-1.5"
            >
              <CornerDownRight className="w-3.5 h-3.5" />
              <span>Xem {flatReplies.length - 2} phản hồi</span>
            </button>
          )}
          {(showAllReplies ? flatReplies : flatReplies.slice(0, 2)).map(reply => {
            const parentComment = reply.parentId ? allCommentsMap.get(reply.parentId) : undefined;
            const isSelfReply = parentComment && (parentComment.user.id === reply.user.id || parentComment.user.fullName === reply.user.fullName);
            const showTag = parentComment && parentComment.id !== comment.id && !isSelfReply;
            const userName = showTag ? parentComment.user.fullName : undefined;

            return (
              <div key={reply.id} className="relative flex flex-col">
                <div className="absolute -left-5 top-4 w-4 h-5 border-l border-b border-neutral-100 rounded-bl-lg" />
                <CommentItem
                  comment={reply}
                  currentUser={currentUser}
                  onReply={onReply}
                  onEdit={onEdit}
                  onLike={onLike}
                  onDislike={onDislike}
                  onDelete={onDelete}
                  isReply={true}
                  parentUserName={userName}
                />
              </div>
            );
          })}
        </div>
      )}

      <ConfirmationModal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleConfirmDelete}
        title="Xóa bình luận?"
        message="Bạn có chắc chắn muốn xóa bình luận này không? Hành động này không thể hoàn tác."
        confirmText="Xóa"
        type="danger"
      />
    </div>
  );
}

export default CommentItem;
