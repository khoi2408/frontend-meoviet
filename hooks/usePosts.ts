import { useState, useCallback, useMemo } from 'react';
import { useQueryClient, useMutation } from '@tanstack/react-query';
import { Post, User } from '@/types';
import { PostService, CreatePostParams } from '@/services/post.service';
import { usePostsInfiniteQuery } from './queries/usePostsInfiniteQuery';
import { useCategories } from './useCategories';
import { QUERY_KEYS } from '@/api/query-keys';

export function usePosts(currentUser: User | null) {
  const queryClient = useQueryClient();
  const categoriesList = useCategories();

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'latest' | 'likes' | 'saves'>('latest');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Map category names to database category IDs
  const activeCategoryIds = useMemo(() => {
    if (selectedCategories.length === 0 || selectedCategories.includes('Tất cả')) return undefined;
    const ids = selectedCategories
      .map(name => categoriesList.find(c => c.name === name)?.id)
      .filter((id): id is string => !!id);
    return ids.length > 0 ? ids.join(',') : undefined;
  }, [selectedCategories, categoriesList]);

  // Map frontend sort key to backend sort parameter
  const backendSort = useMemo(() => {
    if (sortBy === 'likes') return 'most-liked';
    if (sortBy === 'saves') return 'most-bookmarked';
    return 'newest';
  }, [sortBy]);

  // React Query Infinite fetch hook
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
    refetch
  } = usePostsInfiniteQuery({
    search: searchQuery || undefined,
    categoryIds: activeCategoryIds,
    sort: backendSort,
    limit: 10,
  });

  const posts = useMemo(() => {
    if (!data) return [];
    return data.pages.flatMap(page => page.posts);
  }, [data]);

  // Mutations
  const likeMutation = useMutation({
    mutationFn: (id: string) => PostService.likePost(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.POSTS });
    },
  });

  const dislikeMutation = useMutation({
    mutationFn: (id: string) => PostService.dislikePost(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.POSTS });
    },
  });

  const bookmarkMutation = useMutation({
    mutationFn: (id: string) => PostService.bookmarkPost(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.POSTS });
    },
  });

  const unbookmarkMutation = useMutation({
    mutationFn: (id: string) => PostService.unbookmarkPost(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.POSTS });
    },
  });

  const hideMutation = useMutation({
    mutationFn: (id: string) => PostService.hidePost(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.POSTS });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => PostService.deletePost(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.POSTS });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, params }: { id: string; params: CreatePostParams }) => PostService.updatePost(id, params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.POSTS });
    },
  });

  const handleToggleLike = useCallback((postId: string) => {
    if (!currentUser) return;
    likeMutation.mutate(postId);
  }, [currentUser, likeMutation]);

  const handleToggleDislike = useCallback((postId: string) => {
    if (!currentUser) return;
    dislikeMutation.mutate(postId);
  }, [currentUser, dislikeMutation]);

  const handleSavePost = useCallback((postId: string) => {
    if (!currentUser) return;
    const targetPost = posts.find(p => p.id === postId);
    if (!targetPost) return;

    const isSaved = targetPost.savedBy.includes(currentUser.id);
    if (isSaved) {
      unbookmarkMutation.mutate(postId);
    } else {
      bookmarkMutation.mutate(postId);
    }
  }, [currentUser, posts, bookmarkMutation, unbookmarkMutation]);

  const handleHidePost = useCallback((postId: string) => {
    if (!currentUser) return;
    hideMutation.mutate(postId);
  }, [currentUser, hideMutation]);

  const handleDeletePost = useCallback((postId: string) => {
    if (!currentUser) return;
    deleteMutation.mutate(postId);
  }, [currentUser, deleteMutation]);

  const handleUpdatePost = useCallback((postId: string, categories: string[], content: string, media: string[]) => {
    if (!currentUser) return;

    const categoryIds = categories
      .map(catName => categoriesList.find(c => c.name === catName)?.id)
      .filter((id): id is string => !!id);

    const medias = media.map(url => ({
      url,
      type: url.endsWith('.mp4') || url.includes('video') ? 'VIDEO' as const : 'IMAGE' as const
    }));

    updateMutation.mutate({
      id: postId,
      params: {
        content,
        categoryIds,
        medias
      }
    });
  }, [currentUser, categoriesList, updateMutation]);

  return {
    posts,
    allPostsCount: posts.length,
    selectedCategories,
    setSelectedCategories,
    sortBy,
    setSortBy,
    searchQuery,
    setSearchQuery,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    isError,
    error,
    createPost: async () => {}, // Handled by separate useCreatePostMutation hook
    toggleLike: handleToggleLike,
    toggleDislike: handleToggleDislike,
    savePost: handleSavePost,
    hidePost: handleHidePost,
    deletePost: handleDeletePost,
    updatePost: handleUpdatePost,
    refreshPosts: refetch,
  };
}

export default usePosts;
