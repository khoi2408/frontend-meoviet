import { axiosInstance } from '@/api/axios';
import { Comment, User } from '@/types';

export interface BackendComment {
  id: number;
  postId: string;
  parentId?: number | null;
  content: string;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    userName: string;
    fullName: string;
    avatarUrl?: string;
  };
  mediaUrl?: string | null;
  mediaType?: 'IMAGE' | 'VIDEO' | null;
  medias?: { url: string; type: 'IMAGE' | 'VIDEO' }[];
  reactions?: { userId: string; commentId: number; type: 'LIKE' | 'DISLIKE' }[];
  replies?: BackendComment[];
}

export function mapBackendCommentToFrontend(c: BackendComment): Comment {
  const media: string[] = [];
  if (c.mediaUrl) {
    media.push(c.mediaUrl);
  } else if (c.medias && c.medias.length > 0) {
    media.push(c.medias[0].url);
  }

  const likes = c.reactions ? c.reactions.filter((r) => r.type === 'LIKE').map((r) => r.userId) : [];
  const dislikes = c.reactions ? c.reactions.filter((r) => r.type === 'DISLIKE').map((r) => r.userId) : [];
  const replies = Array.isArray(c.replies)
    ? c.replies.map(mapBackendCommentToFrontend)
    : [];

  return {
    id: c.id.toString(),
    postId: c.postId,
    parentId: c.parentId ? c.parentId.toString() : undefined,
    user: {
      id: c.user?.id || '',
      userName: c.user?.userName || '',
      fullName: c.user?.fullName || '',
      avatarUrl: c.user?.avatarUrl || '',
    },
    createdAt: c.createdAt,
    content: c.content,
    media,
    likes,
    dislikes,
    replies,
  };
}

export const CommentService = {
  async getComments(postId: string): Promise<Comment[]> {
    const response = await axiosInstance.get<BackendComment[]>('/comments/list', {
      params: { postId },
    });
    return response.data.map(mapBackendCommentToFrontend);
  },

  async createComment(
    postId: string,
    content: string,
    media: string[] | undefined,
    user: User
  ): Promise<Comment> {
    const mediaUrl = media && media.length > 0 ? media[0] : undefined;
    let mediaType: 'IMAGE' | 'VIDEO' | undefined = undefined;
    if (mediaUrl) {
      const ext = mediaUrl.split('.').pop()?.split('?')[0]?.toLowerCase();
      const videoExtensions = ['mp4', 'mov', 'webm', 'mkv'];
      mediaType = ext && videoExtensions.includes(ext) ? 'VIDEO' : 'IMAGE';
    }

    const response = await axiosInstance.post<BackendComment>('/comments/create', {
      postId,
      content,
      mediaUrl,
      mediaType,
    });
    return mapBackendCommentToFrontend(response.data);
  },

  async replyComment(
    postId: string,
    parentCommentId: string,
    content: string,
    media: string[] | undefined,
    user: User
  ): Promise<Comment> {
    const parentId = parseInt(parentCommentId, 10);
    const mediaUrl = media && media.length > 0 ? media[0] : undefined;
    let mediaType: 'IMAGE' | 'VIDEO' | undefined = undefined;
    if (mediaUrl) {
      const ext = mediaUrl.split('.').pop()?.split('?')[0]?.toLowerCase();
      const videoExtensions = ['mp4', 'mov', 'webm', 'mkv'];
      mediaType = ext && videoExtensions.includes(ext) ? 'VIDEO' : 'IMAGE';
    }

    const response = await axiosInstance.post<BackendComment>(
      `/comments/reply/${parentId}`,
      {
        content,
        mediaUrl,
        mediaType,
      }
    );
    return mapBackendCommentToFrontend(response.data);
  },

  async updateComment(
    commentId: string,
    content: string,
    media?: string[]
  ): Promise<Comment> {
    const id = parseInt(commentId, 10);
    const mediaUrl = media && media.length > 0 ? media[0] : null;
    let mediaType: 'IMAGE' | 'VIDEO' | null = null;
    if (mediaUrl) {
      const ext = mediaUrl.split('.').pop()?.split('?')[0]?.toLowerCase();
      const videoExtensions = ['mp4', 'mov', 'webm', 'mkv'];
      mediaType = ext && videoExtensions.includes(ext) ? 'VIDEO' : 'IMAGE';
    }

    const response = await axiosInstance.patch<BackendComment>(
      `/comments/update/${id}`,
      {
        content,
        mediaUrl,
        mediaType,
        medias: mediaUrl && mediaType ? [{ url: mediaUrl, type: mediaType }] : [],
      }
    );
    return mapBackendCommentToFrontend(response.data);
  },

  async toggleCommentLike(commentId: string, userId: string): Promise<any> {
    const id = parseInt(commentId, 10);
    const response = await axiosInstance.post(`/comments/${id}/like`);
    return response.data;
  },

  async toggleCommentDislike(commentId: string, userId: string): Promise<any> {
    const id = parseInt(commentId, 10);
    const response = await axiosInstance.post(`/comments/${id}/dislike`);
    return response.data;
  },

  async deleteComment(commentId: string): Promise<any> {
    const id = parseInt(commentId, 10);
    const response = await axiosInstance.delete(`/comments/delete/${id}`);
    return response.data;
  },
};
