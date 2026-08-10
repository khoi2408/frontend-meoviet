import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AuthService } from '@/services/auth.service';
import { QUERY_KEYS } from '@/api/query-keys';
import { User } from '@/types';

export function useUpdateProfileMutation() {
  const queryClient = useQueryClient();

  return useMutation<User, Error, { fullName: string; avatarUrl?: string | null }>({
    mutationFn: (params) => AuthService.updateProfile(params),
    onSuccess: (updatedUser) => {
      // Instantly update user cache
      queryClient.setQueryData<User | null>(QUERY_KEYS.USER, (old) => {
        if (!old) return old;
        return {
          ...old,
          ...updatedUser,
        };
      });
      // Invalidate to synchronize
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.USER });
    },
  });
}
