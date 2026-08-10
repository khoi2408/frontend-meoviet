import { useMutation } from '@tanstack/react-query';
import { AuthService } from '@/services/auth.service';

export function useChangePasswordMutation() {
  return useMutation<{ success: boolean; message: string }, Error, { currentPassword: string; newPassword: string }>({
    mutationFn: (params) => AuthService.changePassword(params),
  });
}
