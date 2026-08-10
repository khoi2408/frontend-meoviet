export interface User {
  id: string;
  userName: string;
  fullName: string;
  avatarUrl?: string | null;
  role?: string;
  status?: string;
  createdAt?: string;
}

export interface Post {
  id: string;
  user: User;
  createdAt: string; // ISO String
  categories: string[]; // Category names or IDs
  content: string;
  media: string[]; // URLs or base64 paths
  likes: string[]; // User IDs who liked
  dislikes: string[]; // User IDs who disliked
  commentsCount: number;
  savedBy: string[]; // User IDs who saved
  hiddenBy: string[]; // User IDs who hid this post
}

export interface Comment {
  id: string;
  postId: string;
  parentId?: string; // For nested replies
  user: User;
  createdAt: string; // ISO String
  content: string;
  media?: string[]; // Multiple images/videos
  likes: string[]; // User IDs who liked
  dislikes: string[]; // User IDs who disliked
  replies: Comment[]; // Nested replies
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string;
}
