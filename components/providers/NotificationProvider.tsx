'use client';

import React, { createContext, useContext, useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from '@/hooks/useAuth';
import { getAccessToken } from '@/api/axios';
import { useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/api/query-keys';
import { notificationService, Notification, PaginatedNotifications } from '@/services/notificationService';

interface NotificationContextType {
  socket: Socket | null;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  deleteNotification: (id: string) => Promise<void>;
  deleteAllNotifications: () => Promise<void>;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, currentUser } = useAuth();
  const socketRef = useRef<Socket | null>(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!isAuthenticated || !currentUser) {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
      return;
    }

    const token = getAccessToken();
    const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5000';

    const socket = io(socketUrl, {
      auth: {
        token,
      },
      transports: ['websocket'],
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('Connected to notification gateway');
    });

    socket.on('notification', (newNotif: Notification) => {
      console.log('Received realtime notification:', newNotif);

      // 1. Update unread count cache
      queryClient.setQueryData<{ count: number }>(
        [...QUERY_KEYS.NOTIFICATIONS, 'unread-count'],
        (old) => {
          const currentCount = old?.count || 0;
          // Check if it already exists as unread in our latest cache to prevent double-counting
          const latestList = queryClient.getQueryData<Notification[]>([...QUERY_KEYS.NOTIFICATIONS, 'latest']) || [];
          const existingNotif = latestList.find(n => n.id === newNotif.id);
          
          if (existingNotif) {
            // If it was already unread, count doesn't change
            if (!existingNotif.isRead && !newNotif.isRead) {
              return { count: currentCount };
            }
            // If it became unread from read (unlikely), increment
            if (existingNotif.isRead && !newNotif.isRead) {
              return { count: currentCount + 1 };
            }
            return { count: currentCount };
          }
          
          return { count: newNotif.isRead ? currentCount : currentCount + 1 };
        }
      );

      // 2. Update latest list cache
      queryClient.setQueryData<Notification[]>(
        [...QUERY_KEYS.NOTIFICATIONS, 'latest'],
        (old) => {
          const list = old || [];
          const idx = list.findIndex((n) => n.id === newNotif.id);
          if (idx > -1) {
            const updated = [...list];
            updated[idx] = newNotif;
            return updated.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
          }
          return [newNotif, ...list].slice(0, 20);
        }
      );

      // 3. Update infinite scroll list cache
      queryClient.setQueryData<{ pages: PaginatedNotifications[]; pageParams: any[] }>(
        [...QUERY_KEYS.NOTIFICATIONS, 'list'],
        (old) => {
          if (!old) return old;
          
          let found = false;
          const updatedPages = old.pages.map((page) => {
            const idx = page.notifications.findIndex((n) => n.id === newNotif.id);
            if (idx > -1) {
              found = true;
              const updatedNotifs = [...page.notifications];
              updatedNotifs[idx] = newNotif;
              return {
                ...page,
                notifications: updatedNotifs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
              };
            }
            return page;
          });

          if (found) {
            return { ...old, pages: updatedPages };
          }

          // Prepend to first page
          const firstPage = old.pages[0];
          if (!firstPage) return old;

          const updatedFirstPage = {
            ...firstPage,
            notifications: [newNotif, ...firstPage.notifications],
            meta: {
              ...firstPage.meta,
              total: firstPage.meta.total + 1,
            },
          };

          return {
            ...old,
            pages: [updatedFirstPage, ...old.pages.slice(1)],
          };
        }
      );
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from notification gateway');
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [isAuthenticated, currentUser, queryClient]);

  const markAsRead = async (id: string) => {
    try {
      const updated = await notificationService.markAsRead(id);

      // Update unread count
      queryClient.setQueryData<{ count: number }>(
        [...QUERY_KEYS.NOTIFICATIONS, 'unread-count'],
        (old) => ({ count: Math.max(0, (old?.count || 1) - 1) })
      );

      // Update latest list
      queryClient.setQueryData<Notification[]>(
        [...QUERY_KEYS.NOTIFICATIONS, 'latest'],
        (old) => (old || []).map((n) => (n.id === id ? updated : n))
      );

      // Update infinite scroll list
      queryClient.setQueryData<{ pages: PaginatedNotifications[]; pageParams: any[] }>(
        [...QUERY_KEYS.NOTIFICATIONS, 'list'],
        (old) => {
          if (!old) return old;
          return {
            ...old,
            pages: old.pages.map((page) => ({
              ...page,
              notifications: page.notifications.map((n) => (n.id === id ? updated : n)),
            })),
          };
        }
      );
    } catch (err) {
      console.error('Failed to mark notification as read:', err);
    }
  };

  const markAllAsRead = async () => {
    try {
      await notificationService.markAllAsRead();

      // Reset unread count to 0
      queryClient.setQueryData<{ count: number }>(
        [...QUERY_KEYS.NOTIFICATIONS, 'unread-count'],
        { count: 0 }
      );

      // Update latest list
      queryClient.setQueryData<Notification[]>(
        [...QUERY_KEYS.NOTIFICATIONS, 'latest'],
        (old) => (old || []).map((n) => ({ ...n, isRead: true }))
      );

      // Update infinite scroll list
      queryClient.setQueryData<{ pages: PaginatedNotifications[]; pageParams: any[] }>(
        [...QUERY_KEYS.NOTIFICATIONS, 'list'],
        (old) => {
          if (!old) return old;
          return {
            ...old,
            pages: old.pages.map((page) => ({
              ...page,
              notifications: page.notifications.map((n) => ({ ...n, isRead: true })),
            })),
          };
        }
      );
    } catch (err) {
      console.error('Failed to mark all notifications as read:', err);
    }
  };

  const deleteNotification = async (id: string) => {
    try {
      // Check if the notification was unread before deleting
      const latestList = queryClient.getQueryData<Notification[]>([...QUERY_KEYS.NOTIFICATIONS, 'latest']) || [];
      const notifToDelete = latestList.find(n => n.id === id);
      const isUnread = notifToDelete ? !notifToDelete.isRead : false;

      await notificationService.deleteNotification(id);

      // Update unread count if needed
      if (isUnread) {
        queryClient.setQueryData<{ count: number }>(
          [...QUERY_KEYS.NOTIFICATIONS, 'unread-count'],
          (old) => ({ count: Math.max(0, (old?.count || 1) - 1) })
        );
      }

      // Update latest list
      queryClient.setQueryData<Notification[]>(
        [...QUERY_KEYS.NOTIFICATIONS, 'latest'],
        (old) => (old || []).filter((n) => n.id !== id)
      );

      // Update infinite scroll list
      queryClient.setQueryData<{ pages: PaginatedNotifications[]; pageParams: any[] }>(
        [...QUERY_KEYS.NOTIFICATIONS, 'list'],
        (old) => {
          if (!old) return old;
          return {
            ...old,
            pages: old.pages.map((page) => ({
              ...page,
              notifications: page.notifications.filter((n) => n.id !== id),
              meta: {
                ...page.meta,
                total: Math.max(0, page.meta.total - 1),
              },
            })),
          };
        }
      );
    } catch (err) {
      console.error('Failed to delete notification:', err);
    }
  };

  const deleteAllNotifications = async () => {
    try {
      await notificationService.deleteAllNotifications();

      // Reset unread count to 0
      queryClient.setQueryData<{ count: number }>(
        [...QUERY_KEYS.NOTIFICATIONS, 'unread-count'],
        { count: 0 }
      );

      // Clear latest list
      queryClient.setQueryData<Notification[]>(
        [...QUERY_KEYS.NOTIFICATIONS, 'latest'],
        []
      );

      // Clear infinite scroll list
      queryClient.setQueryData<{ pages: PaginatedNotifications[]; pageParams: any[] }>(
        [...QUERY_KEYS.NOTIFICATIONS, 'list'],
        (old) => {
          if (!old) return old;
          return {
            ...old,
            pages: old.pages.map((page) => ({
              ...page,
              notifications: [],
              meta: {
                ...page.meta,
                total: 0,
                totalPages: 0,
                hasNextPage: false,
              },
            })),
          };
        }
      );
    } catch (err) {
      console.error('Failed to delete all notifications:', err);
    }
  };

  return (
    <NotificationContext.Provider
      value={{
        socket: socketRef.current,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        deleteAllNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotificationContext() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotificationContext must be used within a NotificationProvider');
  }
  return context;
}
