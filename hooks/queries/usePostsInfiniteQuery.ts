import { useInfiniteQuery } from '@tanstack/react-query';
import { PostService, GetPostsParams } from '@/services/post.service';
import { QUERY_KEYS } from '@/api/query-keys';

export function usePostsInfiniteQuery(params: Omit<GetPostsParams, 'page'>) {
  return useInfiniteQuery({
    queryKey: [...QUERY_KEYS.POSTS, params],
    queryFn: ({ pageParam = 1 }) => 
      PostService.getPosts({ 
        ...params, 
        page: pageParam as number 
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.meta && lastPage.meta.hasNextPage) {
        return lastPage.meta.page + 1;
      }
      return undefined;
    },
    placeholderData: (previousData) => previousData,
  });
}
