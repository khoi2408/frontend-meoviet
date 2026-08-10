import { axiosInstance } from '@/api/axios';
import { Post } from '@/types';

export interface CreatePostParams {
  content: string;
  categoryIds?: string[];
  medias?: { url: string; type: 'IMAGE' | 'VIDEO' }[];
}

export interface GetPostsParams {
  page?: number;
  limit?: number;
  search?: string;
  categoryIds?: string;
  sort?: 'newest' | 'most-liked' | 'most-bookmarked';
}

export interface BackendPost {
  id: string;
  content: string;
  createdAt: string;
  user: {
    id: string;
    userName: string;
    fullName: string;
    avatarUrl?: string;
  };
  categories: { id: string; name: string }[];
  medias: { id: string; url: string; type: 'IMAGE' | 'VIDEO' }[];
  reactions?: { userId: string; postId: string; type: 'LIKE' | 'DISLIKE' }[];
  bookmarks?: { userId: string; postId: string }[];
  hiddenPosts?: { userId: string; postId: string }[];
  _count?: {
    comments: number;
  };
}

export function mapBackendPostToFrontend(post: BackendPost): Post {
  return {
    id: post.id,
    content: post.content,
    createdAt: post.createdAt,
    user: {
      id: post.user.id,
      userName: post.user.userName,
      fullName: post.user.fullName,
      avatarUrl: post.user.avatarUrl || '',
    },
    // Map categories relation to string array of names
    categories: post.categories ? post.categories.map(c => c.name) : [],
    // Map medias relation to string array of URLs
    media: post.medias ? post.medias.map(m => m.url) : [],
    // Map reactions to likes/dislikes user IDs
    likes: post.reactions ? post.reactions.filter(r => r.type === 'LIKE').map(r => r.userId) : [],
    dislikes: post.reactions ? post.reactions.filter(r => r.type === 'DISLIKE').map(r => r.userId) : [],
    savedBy: post.bookmarks ? post.bookmarks.map(b => b.userId) : [],
    hiddenBy: post.hiddenPosts ? post.hiddenPosts.map(h => h.userId) : [],
    commentsCount: post._count ? post._count.comments : 0,
  };
}

export const PostService = {
  async getPostById(id: string): Promise<Post> {
    const response = await axiosInstance.get<BackendPost>(`/posts/detail/${id}`);
    return mapBackendPostToFrontend(response.data);
  },

  async createPost(params: CreatePostParams): Promise<Post> {
    const response = await axiosInstance.post<BackendPost>('/posts/create', params);
    return mapBackendPostToFrontend(response.data);
  },

  async updatePost(id: string, params: CreatePostParams): Promise<Post> {
    const response = await axiosInstance.patch<BackendPost>(`/posts/update/${id}`, params);
    return mapBackendPostToFrontend(response.data);
  },

  async getPosts(params: GetPostsParams): Promise<{
    posts: Post[];
    meta: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
      hasNextPage: boolean;
    };
  }> {
    const response = await axiosInstance.get<{
      posts: BackendPost[];
      meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
        hasNextPage: boolean;
      };
    }>('/posts/list', { params });

    return {
      posts: response.data.posts.map(mapBackendPostToFrontend),
      meta: response.data.meta,
    };
  },

  async likePost(id: string): Promise<any> {
    const response = await axiosInstance.post(`/posts/${id}/like`);
    return response.data;
  },

  async dislikePost(id: string): Promise<any> {
    const response = await axiosInstance.post(`/posts/${id}/dislike`);
    return response.data;
  },

  async bookmarkPost(id: string): Promise<any> {
    const response = await axiosInstance.post(`/posts/${id}/bookmark`);
    return response.data;
  },

  async unbookmarkPost(id: string): Promise<any> {
    const response = await axiosInstance.delete(`/posts/${id}/bookmark`);
    return response.data;
  },

  async hidePost(id: string): Promise<any> {
    const response = await axiosInstance.post(`/posts/hide/${id}`);
    return response.data;
  },

  async deletePost(id: string): Promise<any> {
    const response = await axiosInstance.delete(`/posts/delete/${id}`);
    return response.data;
  },

  async getTrendingKeywords(): Promise<{ tag: string; label: string; count: string }[]> {
    const response = await axiosInstance.get<{ tag: string; label: string; count: string }[]>('/posts/trending-keywords');
    return response.data;
  },

  async getActiveContributors(): Promise<{ name: string; avatar: string; postsCount: number; commentsCount: number; likesCount: number; savesCount: number; score: number }[]> {
    const response = await axiosInstance.get<{ name: string; avatar: string; postsCount: number; commentsCount: number; likesCount: number; savesCount: number; score: number }[]>('/posts/active-contributors');
    return response.data;
  }
};
