import { useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useCurrentUserQuery } from './queries/useCurrentUserQuery';
import { useLoginMutation } from './mutations/useLoginMutation';
import { useRegisterMutation } from './mutations/useRegisterMutation';
import { useLogoutMutation } from './mutations/useLogoutMutation';
import { QUERY_KEYS } from '@/api/query-keys';
import { getErrorMessage } from '@/utils/error-handler';

export function useAuth() {
  const queryClient = useQueryClient();
  const { data: currentUser, isLoading: isUserLoading, isFetching: isUserFetching, error: userError } = useCurrentUserQuery();
  
  const loginMutation = useLoginMutation();
  const registerMutation = useRegisterMutation();
  const logoutMutation = useLogoutMutation();

  const login = useCallback(
    async (userName: string, password?: string, remember?: boolean) => {
      try {
        const result = await loginMutation.mutateAsync({ userName, password });
        return result.user;
      } catch (err) {
        throw new Error(getErrorMessage(err));
      }
    },
    [loginMutation]
  );

  const register = useCallback(
    async (userName: string, fullName: string, password?: string) => {
      try {
        const result = await registerMutation.mutateAsync({ userName, fullName, password });
        return result;
      } catch (err) {
        throw new Error(getErrorMessage(err));
      }
    },
    [registerMutation]
  );

  const logout = useCallback(() => {
    logoutMutation.mutate();
  }, [logoutMutation]);

  const refreshUser = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: QUERY_KEYS.USER });
  }, [queryClient]);

  // Combine error states
  const combinedError = 
    loginMutation.error 
      ? getErrorMessage(loginMutation.error)
      : registerMutation.error
      ? getErrorMessage(registerMutation.error)
      : userError
      ? getErrorMessage(userError)
      : null;

  return {
    currentUser: currentUser || null,
    loading: isUserLoading || isUserFetching || loginMutation.isPending || registerMutation.isPending || logoutMutation.isPending,
    error: combinedError,
    login,
    register,
    logout,
    isAuthenticated: !!currentUser,
    refreshUser,
  };
}

export default useAuth;
