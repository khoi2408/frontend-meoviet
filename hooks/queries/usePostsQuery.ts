import { useQuery } from '@tanstack/react-query';
import { PostService, GetPostsParams } from '@/services/post.service';
import { QUERY_KEYS } from '@/api/query-keys';

export function usePostsQuery(params: GetPostsParams) {
  return useQuery({
    queryKey: [...QUERY_KEYS.POSTS, params],
    queryFn: () => PostService.getPosts(params),
    placeholderData: (previousData) => previousData, // keep previous data while fetching new pages/filters
  });
}
