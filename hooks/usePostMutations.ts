import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostService, CreatePostParams } from '@/services/post.service';
import { QUERY_KEYS } from '@/api/query-keys';
import { Post, User } from '@/types';

export function usePostMutations(postId: string, currentUser: User | null) {
  const queryClient = useQueryClient();

  const updatePostInCache = (updater: (post: Post) => Post) => {
    // 1. Update single post detail cache
    queryClient.setQueryData<Post>([...QUERY_KEYS.POSTS, postId], (old) => {
      if (!old) return old;
      return updater(old);
    });

    // 2. Update infinite posts cache
    queryClient.setQueriesData<{ pages: { posts: Post[] }[] }>({ queryKey: QUERY_KEYS.POSTS }, (oldData) => {
      if (!oldData || !oldData.pages) return oldData;
      return {
        ...oldData,
        pages: oldData.pages.map((page) => ({
          ...page,
          posts: page.posts.map((post) => (post.id === postId ? updater(post) : post)),
        })),
      };
    });
  };

  const likeMutation = useMutation({
    mutationFn: () => PostService.likePost(postId),
    onMutate: async () => {
      if (!currentUser) return;
      updatePostInCache((post) => {
        const hasLiked = post.likes.includes(currentUser.id);
        const likes = hasLiked
          ? post.likes.filter((id) => id !== currentUser.id)
          : [...post.likes, currentUser.id];
        const dislikes = post.dislikes.filter((id) => id !== currentUser.id);
        return { ...post, likes, dislikes };
      });
    },
  });

  const dislikeMutation = useMutation({
    mutationFn: () => PostService.dislikePost(postId),
    onMutate: async () => {
      if (!currentUser) return;
      updatePostInCache((post) => {
        const hasDisliked = post.dislikes.includes(currentUser.id);
        const dislikes = hasDisliked
          ? post.dislikes.filter((id) => id !== currentUser.id)
          : [...post.dislikes, currentUser.id];
        const likes = post.likes.filter((id) => id !== currentUser.id);
        return { ...post, likes, dislikes };
      });
    },
  });

  const saveMutation = useMutation({
    mutationFn: (isSaved: boolean) =>
      isSaved ? PostService.unbookmarkPost(postId) : PostService.bookmarkPost(postId),
    onMutate: async (isSaved) => {
      if (!currentUser) return;
      updatePostInCache((post) => {
        const savedBy = isSaved
          ? post.savedBy.filter((id) => id !== currentUser.id)
          : [...post.savedBy, currentUser.id];
        return { ...post, savedBy };
      });
    },
  });

  const hideMutation = useMutation({
    mutationFn: () => PostService.hidePost(postId),
    onSuccess: () => {
      if (!currentUser) return;
      updatePostInCache((post) => {
        const hiddenBy = [...post.hiddenBy, currentUser.id];
        return { ...post, hiddenBy };
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => PostService.deletePost(postId),
    onSuccess: () => {
      queryClient.setQueryData([...QUERY_KEYS.POSTS, postId], null);
      queryClient.setQueriesData<{ pages: { posts: Post[] }[] }>({ queryKey: QUERY_KEYS.POSTS }, (oldData) => {
        if (!oldData || !oldData.pages) return oldData;
        return {
          ...oldData,
          pages: oldData.pages.map((page) => ({
            ...page,
            posts: page.posts.filter((post) => post.id !== postId),
          })),
        };
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: (params: CreatePostParams) => PostService.updatePost(postId, params),
    onSuccess: (updatedPost) => {
      updatePostInCache(() => updatedPost);
    },
  });

  return {
    likeMutation,
    dislikeMutation,
    saveMutation,
    hideMutation,
    deleteMutation,
    updateMutation,
  };
}
export default usePostMutations;
