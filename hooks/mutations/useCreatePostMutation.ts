import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostService, CreatePostParams } from '@/services/post.service';
import { QUERY_KEYS } from '@/api/query-keys';

export function useCreatePostMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: CreatePostParams) => PostService.createPost(params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.POSTS });
    },
  });
}
