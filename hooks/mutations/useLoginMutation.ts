import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { AuthService, LoginParams } from '@/services/auth.service';
import { QUERY_KEYS } from '@/api/query-keys';

export function useLoginMutation() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (params: LoginParams) => AuthService.login(params),
    onSuccess: (data) => {
      queryClient.setQueryData(QUERY_KEYS.USER, data.user);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.USER });
      
      const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
      const redirect = searchParams ? (searchParams.get('redirect') || '/') : '/';
      router.push(redirect);
      
      setTimeout(() => {
        if (typeof window !== 'undefined') {
          window.location.href = redirect;
        }
      }, 100);
    },
  });
}
