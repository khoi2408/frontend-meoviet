import { useQuery } from '@tanstack/react-query';
import { PostService } from '@/services/post.service';
import { QUERY_KEYS } from '@/api/query-keys';

export function usePostQuery(postId: string) {
  return useQuery({
    queryKey: [...QUERY_KEYS.POSTS, postId],
    queryFn: () => PostService.getPostById(postId),
    enabled: !!postId,
  });
}
export default usePostQuery;
