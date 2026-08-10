import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { AuthService } from '@/services/auth.service';
import { QUERY_KEYS } from '@/api/query-keys';
import { User } from '@/types';

export function useCurrentUserQuery(options?: Partial<UseQueryOptions<User | null, Error>>) {
  return useQuery<User | null, Error>({
    queryKey: QUERY_KEYS.USER,
    queryFn: async () => {
      try {
        return await AuthService.getCurrentUser();
      } catch (err: any) {
        // If unauthorized, return null representing guest status
        if (err.response?.status === 401) {
          return null;
        }
        throw err;
      }
    },
    staleTime: Infinity, // Rely on explicit invalidation
    ...options,
  });
}
