'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/api/query-keys';
import {
  notificationService,
  Notification,
  PaginatedNotifications,
} from '@/services/notificationService';
import { useNotificationContext } from '@/components/providers/NotificationProvider';
import {
  Bell,
  Heart,
  MessageSquare,
  AlertTriangle,
  Sparkles,
  CheckCheck,
  Trash2,
  X,
} from 'lucide-react';

export function NotificationBell() {
  const router = useRouter();
  const { markAsRead, markAllAsRead, deleteNotification, deleteAllNotifications } =
    useNotificationContext();

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Click outside handler
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch unread count
  const { data: unreadCountData } = useQuery({
    queryKey: [...QUERY_KEYS.NOTIFICATIONS, 'unread-count'],
    queryFn: () => notificationService.getUnreadCount(),
    refetchInterval: 60000, // Fallback polling every 60s
  });

  const unreadCount = unreadCountData?.count || 0;

  // Infinite query for paginated notifications
  const {
    data: paginatedData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useInfiniteQuery<PaginatedNotifications>({
    queryKey: [...QUERY_KEYS.NOTIFICATIONS, 'list'],
    queryFn: ({ pageParam = 1 }) =>
      notificationService.getNotifications(pageParam as number, 10),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.meta.hasNextPage ? lastPage.meta.page + 1 : undefined,
    enabled: isOpen, // Only load when dropdown is open
  });

  // Extract flat notifications list
  const notifications =
    paginatedData?.pages.flatMap((page) => page.notifications) || [];

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    if (target.scrollHeight - target.scrollTop <= target.clientHeight + 30) {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    }
  };

  const handleNotificationClick = async (notif: Notification) => {
    if (!notif.isRead) {
      await markAsRead(notif.id);
    }
    setIsOpen(false);

    // Redirect behavior based on type
    if (notif.postId) {
      if (notif.commentId) {
        router.push(`/posts/${notif.postId}?commentId=${notif.commentId}`);
      } else {
        router.push(`/posts/${notif.postId}`);
      }
    }
  };

  const formatTimeAgo = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMin = Math.floor(diffMs / 60000);
    const diffHr = Math.floor(diffMin / 600);
    const diffDay = Math.floor(diffHr / 24);

    if (diffMin < 1) return 'Vừa xong';
    if (diffMin < 60) return `${diffMin} phút trước`;
    if (diffHr < 24) return `${diffHr} giờ trước`;
    return `${diffDay} ngày trước`;
  };

  const getNotifIcon = (type: Notification['type']) => {
    switch (type) {
      case 'LIKE_POST':
      case 'LIKE_COMMENT':
        return (
          <div className="w-9 h-9 rounded-xl bg-pink-50 dark:bg-pink-950/30 flex items-center justify-center text-pink-500 shrink-0">
            <Heart className="w-4.5 h-4.5 fill-pink-500" />
          </div>
        );
      case 'COMMENT_POST':
      case 'REPLY_COMMENT':
        return (
          <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center text-blue-500 shrink-0">
            <MessageSquare className="w-4.5 h-4.5" />
          </div>
        );
      case 'ADMIN_DELETE_POST':
      case 'ADMIN_DELETE_COMMENT':
        return (
          <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/30 flex items-center justify-center text-amber-500 shrink-0">
            <AlertTriangle className="w-4.5 h-4.5" />
          </div>
        );
      case 'SYSTEM_WELCOME':
        return (
          <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/30 flex items-center justify-center text-purple-500 shrink-0">
            <Sparkles className="w-4.5 h-4.5" />
          </div>
        );
      default:
        return (
          <div className="w-9 h-9 rounded-xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-gray-500 shrink-0">
            <Bell className="w-4.5 h-4.5" />
          </div>
        );
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/10 flex items-center justify-center text-primary transition-all duration-300 cursor-pointer shadow-sm"
        aria-label="Thông báo"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-red-500 text-white rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white dark:border-[#161C24] animate-pulse">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Card */}
      {isOpen && (
        <div className="fixed inset-x-3 top-16 sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mt-3.5 sm:w-96 rounded-2xl bg-white dark:bg-[#212B36] backdrop-blur-xl border-neutral-150/40 dark:border-neutral-800/85 shadow-2xl p-1 z-50 animate-in fade-in slide-in-from-top-4 duration-200">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-100 dark:border-neutral-800/60">
            <div className="min-w-0 pr-2">
              <h3 className="font-semibold text-[#212B36] dark:text-white text-base truncate">Thông báo</h3>
              <p className="text-xs text-neutral-400 dark:text-neutral-500 truncate">
                Bạn có {unreadCount} thông báo chưa đọc
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => markAllAsRead()}
                disabled={unreadCount === 0}
                className="p-1.5 rounded-lg text-neutral-500 dark:text-neutral-400 hover:bg-neutral-150/50 dark:hover:bg-neutral-800/60 disabled:opacity-40 transition-all duration-200 cursor-pointer"
                title="Đánh dấu tất cả là đã đọc"
              >
                <CheckCheck className="w-4 h-4" />
              </button>
              <button
                onClick={() => deleteAllNotifications()}
                disabled={notifications.length === 0}
                className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 disabled:opacity-40 transition-all duration-200 cursor-pointer"
                title="Xóa tất cả"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* List Content */}
          <div
            onScroll={handleScroll}
            className="max-h-[360px] overflow-y-auto custom-scrollbar flex flex-col"
          >
            {isLoading ? (
              <div className="flex flex-col divide-y divide-neutral-50 dark:divide-neutral-800/40 animate-pulse p-1">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="p-3.5 flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-neutral-800 shrink-0" />
                    <div className="flex-1 space-y-2 py-0.5">
                      <div className="h-3 w-5/6 bg-neutral-200 dark:bg-neutral-800 rounded" />
                      <div className="h-2 w-1/3 bg-neutral-100 dark:bg-neutral-900 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            ) : notifications.length === 0 ? (
              <div className="py-12 flex flex-col items-center justify-center text-center px-4">
                <div className="w-12 h-12 bg-neutral-50 dark:bg-neutral-800/40 rounded-full flex items-center justify-center text-neutral-300 dark:text-neutral-600 mb-3">
                  <Bell className="w-6 h-6" />
                </div>
                <p className="text-sm font-semibold text-neutral-500 dark:text-neutral-400">Không có thông báo nào</p>
                <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">Khi có hoạt động mới, thông báo của bạn sẽ hiển thị ở đây.</p>
              </div>
            ) : (
              <div className="divide-y divide-neutral-50 dark:divide-neutral-800/40">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    onClick={() => handleNotificationClick(notif)}
                    className={`relative p-3.5 flex gap-3 hover:bg-neutral-50/80 dark:hover:bg-neutral-800/40 transition-colors duration-250 cursor-pointer group ${
                      !notif.isRead ? 'bg-blue-50/20 dark:bg-blue-900/10' : ''
                    }`}
                  >
                    {/* Icon */}
                    {getNotifIcon(notif.type)}

                    {/* Text Details */}
                    <div className="flex-1 min-w-0 pr-4">
                      <div className="flex items-start justify-between gap-1">
                        <p className={`text-xs font-semibold text-neutral-400 dark:text-neutral-500 truncate`}>
                          {notif.title}
                        </p>
                        <span className="text-[10px] text-neutral-450 dark:text-neutral-500 whitespace-nowrap shrink-0 mt-0.5">
                          {formatTimeAgo(notif.createdAt)}
                        </span>
                      </div>
                      
                      {/* Message with potential styled username/body */}
                      <p className={`text-xs mt-1 text-neutral-700 dark:text-neutral-300 leading-relaxed font-sans ${
                        !notif.isRead ? 'font-medium' : ''
                      }`}>
                        {notif.message}
                      </p>
                    </div>

                    {/* Read indicator / Delete button */}
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteNotification(notif.id);
                        }}
                        className="p-1 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:text-red-500 dark:hover:text-red-400 transition-colors duration-150 cursor-pointer"
                        title="Xóa thông báo"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>

                    {!notif.isRead && (
                      <span className="absolute right-3.5 top-4 w-2 h-2 rounded-full bg-blue-500 group-hover:hidden" />
                    )}
                  </div>
                ))}
              </div>
            )}

            {isFetchingNextPage && (
              <div className="flex flex-col divide-y divide-neutral-50 dark:divide-neutral-800/40 animate-pulse p-1 bg-neutral-50/20 dark:bg-neutral-800/10">
                <div className="p-3.5 flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-neutral-800 shrink-0" />
                  <div className="flex-1 space-y-2 py-0.5">
                    <div className="h-3 w-5/6 bg-neutral-200 dark:bg-neutral-800 rounded" />
                    <div className="h-2 w-1/3 bg-neutral-100 dark:bg-neutral-900 rounded" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
export default NotificationBell;
