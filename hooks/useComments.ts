import { useState, useEffect, useCallback } from 'react';
import { Comment, User } from '@/types';
import { CommentService } from '@/services/commentService';

export function useComments(postId: string, currentUser: User | null, onCommentAdded?: () => void) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadComments = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await CommentService.getComments(postId);
      setComments(data);
    } catch (e) {
      console.error('Error loading comments', e);
    } finally {
      setIsLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    loadComments();
  }, [loadComments]);

  const addComment = useCallback(
    async (content: string, media?: string[]) => {
      if (!currentUser) return null;
      try {
        const newComment = await CommentService.createComment(postId, content, media, currentUser);
        await loadComments();
        if (onCommentAdded) {
          onCommentAdded();
        }
        return newComment;
      } catch (e) {
        console.error('Error adding comment', e);
        return null;
      }
    },
    [postId, currentUser, loadComments, onCommentAdded]
  );

  const addReply = useCallback(
    async (parentCommentId: string, content: string, media?: string[]) => {
      if (!currentUser) return null;
      try {
        const newReply = await CommentService.replyComment(postId, parentCommentId, content, media, currentUser);
        await loadComments();
        if (onCommentAdded) {
          onCommentAdded();
        }
        return newReply;
      } catch (e) {
        console.error('Error replying to comment', e);
        return null;
      }
    },
    [postId, currentUser, loadComments, onCommentAdded]
  );

  const updateComment = useCallback(
    async (commentId: string, content: string, media?: string[]) => {
      try {
        const updated = await CommentService.updateComment(commentId, content, media);
        await loadComments();
        return updated;
      } catch (e) {
        console.error('Error updating comment', e);
        return null;
      }
    },
    [loadComments]
  );

  const toggleCommentLike = useCallback(
    async (commentId: string) => {
      if (!currentUser) return;
      try {
        await CommentService.toggleCommentLike(commentId, currentUser.id);
        await loadComments();
      } catch (e) {
        console.error('Error toggling comment like', e);
      }
    },
    [currentUser, loadComments]
  );

  const toggleCommentDislike = useCallback(
    async (commentId: string) => {
      if (!currentUser) return;
      try {
        await CommentService.toggleCommentDislike(commentId, currentUser.id);
        await loadComments();
      } catch (e) {
        console.error('Error toggling comment dislike', e);
      }
    },
    [currentUser, loadComments]
  );

  const deleteComment = useCallback(
    async (commentId: string) => {
      try {
        await CommentService.deleteComment(commentId);
        await loadComments();
        if (onCommentAdded) {
          onCommentAdded();
        }
      } catch (e) {
        console.error('Error deleting comment', e);
      }
    },
    [loadComments, onCommentAdded]
  );

  return {
    comments,
    isLoading,
    addComment,
    addReply,
    updateComment,
    toggleCommentLike,
    toggleCommentDislike,
    deleteComment,
    refreshComments: loadComments,
  };
}
export default useComments;
