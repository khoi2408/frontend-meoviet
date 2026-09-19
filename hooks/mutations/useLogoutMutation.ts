import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { AuthService } from '@/services/auth.service';
import { QUERY_KEYS } from '@/api/query-keys';
import { setIsLoggingOut, setAccessToken } from '@/api/axios';

export function useLogoutMutation() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    onMutate: () => {
      setIsLoggingOut(true);
    },
    mutationFn: async () => {
      await AuthService.logout();
    },
    onSuccess: () => {
      // 1. Clear memory access token
      setAccessToken(null);

      // 2. Cancel in-flight queries to prevent 401 triggers
      queryClient.cancelQueries();

      // 3. Set current user to null and remove user/notification queries
      queryClient.setQueryData(QUERY_KEYS.USER, null);
      queryClient.removeQueries({ queryKey: QUERY_KEYS.USER });
      queryClient.removeQueries({ queryKey: QUERY_KEYS.NOTIFICATIONS });

      // 4. Navigate to home
      router.push('/');

      // 5. Keep isLoggingOut flag active for 1s to absorb any delayed background requests
      setTimeout(() => {
        setIsLoggingOut(false);
      }, 1000);
    },
    onError: (err) => {
      console.error('Logout error:', err);
      setAccessToken(null);
      queryClient.setQueryData(QUERY_KEYS.USER, null);
      router.push('/');
      setTimeout(() => {
        setIsLoggingOut(false);
      }, 1000);
    },
  });
}
