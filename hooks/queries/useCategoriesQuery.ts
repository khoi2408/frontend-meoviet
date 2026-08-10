import { useQuery } from '@tanstack/react-query';
import { CategoryService } from '@/services/category.service';
import { QUERY_KEYS } from '@/api/query-keys';

export function useCategoriesQuery() {
  return useQuery({
    queryKey: QUERY_KEYS.CATEGORIES,
    queryFn: () => CategoryService.getCategories(),
    staleTime: 1000 * 60 * 30, // 30 minutes
  });
}
