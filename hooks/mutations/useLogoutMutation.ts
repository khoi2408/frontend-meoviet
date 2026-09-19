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
      setAccessToken(null);
    },
    mutationFn: async () => {
      await AuthService.logout();
    },
    onSuccess: () => {
      // 1. Cancel in-flight queries to prevent 401 triggers
      queryClient.cancelQueries();

      // 2. Set current user to null and remove user/notification queries
      queryClient.setQueryData(QUERY_KEYS.USER, null);
      queryClient.removeQueries({ queryKey: QUERY_KEYS.USER });
      queryClient.removeQueries({ queryKey: QUERY_KEYS.NOTIFICATIONS });

      // 3. Navigate to home
      router.push('/');

      // 4. Force full page reload after cookies are guaranteed cleared
      setTimeout(() => {
        setIsLoggingOut(false);
        if (typeof window !== 'undefined') {
          window.location.href = '/';
        }
      }, 150);
    },
    onError: (err) => {
      console.error('Logout error:', err);
      setIsLoggingOut(false);
      // Even if network fails, clear local user state
      queryClient.setQueryData(QUERY_KEYS.USER, null);
      router.push('/');
    },
  });
}
