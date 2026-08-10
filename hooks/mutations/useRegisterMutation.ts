import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { AuthService, RegisterParams } from '@/services/auth.service';

export function useRegisterMutation() {
  return useMutation({
    mutationFn: (params: RegisterParams) => AuthService.register(params),
  });
}
