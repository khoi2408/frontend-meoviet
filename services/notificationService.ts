import { axiosInstance } from '@/api/axios';

export interface NotificationSender {
  id: string;
  fullName: string;
  userName: string;
}

export interface Notification {
  id: string;
  userId: string;
  type:
    | 'LIKE_POST'
    | 'LIKE_COMMENT'
    | 'COMMENT_POST'
    | 'REPLY_COMMENT'
    | 'ADMIN_DELETE_POST'
    | 'ADMIN_DELETE_COMMENT'
    | 'SYSTEM_WELCOME';
  title: string;
  message: string;
  isRead: boolean;
  postId?: string | null;
  commentId?: string | null;
  senderId?: string | null;
  sender?: NotificationSender | null;
  metadata?: any | null;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedNotifications {
  notifications: Notification[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
  };
}

export const notificationService = {
  async getNotifications(page: number = 1, limit: number = 10): Promise<PaginatedNotifications> {
    const { data } = await axiosInstance.get<PaginatedNotifications>('/notifications/list', {
      params: { page, limit },
    });
    return data;
  },

  async getLatestNotifications(): Promise<Notification[]> {
    const { data } = await axiosInstance.get<Notification[]>('/notifications/latest');
    return data;
  },

  async getUnreadCount(): Promise<{ count: number }> {
    const { data } = await axiosInstance.get<{ count: number }>('/notifications/unread-count');
    return data;
  },

  async markAsRead(id: string): Promise<Notification> {
    const { data } = await axiosInstance.patch<Notification>(`/notifications/read/${id}`);
    return data;
  },

  async markAllAsRead(): Promise<{ success: boolean }> {
    const { data } = await axiosInstance.patch<{ success: boolean }>('/notifications/read-all');
    return data;
  },

  async deleteNotification(id: string): Promise<{ success: boolean }> {
    const { data } = await axiosInstance.delete<{ success: boolean }>(`/notifications/delete/${id}`);
    return data;
  },

  async deleteAllNotifications(): Promise<{ success: boolean }> {
    const { data } = await axiosInstance.delete<{ success: boolean }>('/notifications/delete-all');
    return data;
  },
};
export default notificationService;
