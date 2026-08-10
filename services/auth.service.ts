import { axiosInstance, setAccessToken } from '@/api/axios';
import { API_ENDPOINTS } from '@/api/endpoints';
import { User } from '@/types';

export interface RegisterParams {
  userName: string;
  fullName: string;
  password?: string;
}

export interface LoginParams {
  userName: string;
  password?: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
}

export const AuthService = {
  async register(params: RegisterParams): Promise<User> {
    const { data } = await axiosInstance.post<User>(API_ENDPOINTS.AUTH.REGISTER, params);
    return data;
  },

  async login(params: LoginParams): Promise<AuthResponse> {
    const { data } = await axiosInstance.post<AuthResponse>(API_ENDPOINTS.AUTH.LOGIN, params);
    setAccessToken(data.accessToken);
    return data;
  },

  async getCurrentUser(): Promise<User> {
    const { data } = await axiosInstance.get<User>(API_ENDPOINTS.AUTH.ME);
    return data;
  },

  async logout(): Promise<void> {
    try {
      await axiosInstance.post(API_ENDPOINTS.AUTH.LOGOUT);
    } finally {
      setAccessToken(null);
    }
  },

  async getProfile(): Promise<User> {
    const { data } = await axiosInstance.get<User>(API_ENDPOINTS.AUTH.PROFILE);
    return data;
  },

  async updateProfile(params: { fullName: string; avatarUrl?: string | null }): Promise<User> {
    const { data } = await axiosInstance.patch<User>(API_ENDPOINTS.AUTH.PROFILE, params);
    return data;
  },

  async changePassword(params: { currentPassword: string; newPassword: string }): Promise<{ success: boolean; message: string }> {
    const { data } = await axiosInstance.patch<{ success: boolean; message: string }>(API_ENDPOINTS.AUTH.CHANGE_PASSWORD, params);
    return data;
  },
};
