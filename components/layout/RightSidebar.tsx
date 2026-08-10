'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { TrendingUp, Users } from 'lucide-react';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { PostService } from '@/services/post.service';
import { useTheme } from '@/components/ui/ThemeProvider';
import { useProcessedImage } from '@/hooks/useProcessedImage';
import blackCat2 from '@/assets/images/common/black-cat-2.png';
import orangeCat2 from '@/assets/images/common/orange-cat-2.png';
import blueCat2 from '@/assets/images/common/blue-cat-2.png';

interface RightSidebarProps {
  onHashtagClick: (hashtag: string) => void;
  followedAuthors: string[];
  onFollowToggle: (author: string) => void;
}

export function RightSidebar({ onHashtagClick, followedAuthors, onFollowToggle }: RightSidebarProps) {
  const { resolvedTheme, mounted } = useTheme();
  const rawImage = resolvedTheme === 'black' ? blackCat2 : resolvedTheme === 'blue' ? blueCat2 : orangeCat2;
  const processedSrc = useProcessedImage(rawImage.src);

  const [trends, setTrends] = useState<{ tag: string; label: string; count: string }[]>([
    { tag: '#meonauan', label: 'mẹo nấu ăn', count: '1,420 lượt thảo luận' },
    { tag: '#trigian', label: 'trị gián', count: '982 lượt thảo luận' },
    { tag: '#lamvuontainha', label: 'làm vườn', count: '756 lượt thảo luận' },
  ]);

  const [contributors, setContributors] = useState<{ name: string; avatar: string }[]>([
    { name: 'Minh Khôi', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Khoi' },
    { name: 'Anh Quân', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hieu' },
    { name: 'Lan Hương', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lan' },
  ]);

  useEffect(() => {
    async function loadSidebarData() {
      try {
        const [trendsData, contributorsData] = await Promise.all([
          PostService.getTrendingKeywords(),
          PostService.getActiveContributors(),
        ]);
        if (trendsData && trendsData.length > 0) {
          setTrends(trendsData);
        }
        if (contributorsData && contributorsData.length > 0) {
          setContributors(contributorsData);
        }
      } catch (err) {
        console.error('Error fetching sidebar data:', err);
      }
    }
    loadSidebarData();
  }, []);

  return (
    <aside className="w-72 shrink-0 hidden lg:flex flex-col gap-4 sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto no-scrollbar">
      {/* Trending Panel */}
      <div className="p-3 bg-white dark:bg-[#212B36] rounded-2xl shadow-xs border border-gray-100 dark:border-gray-800/80 transition-colors duration-200">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-4 h-4 text-primary" />
          <h4 className="font-sans font-extrabold text-sm text-[#212B36] dark:text-white">Xu hướng nổi bật</h4>
        </div>
        <div className="space-y-4">
          {trends.map((item, index) => (
            <div
              key={item.tag}
              onClick={() => onHashtagClick(item.label)}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <span className="text-lg font-bold text-gray-300 dark:text-gray-600 group-hover:text-primary transition-colors duration-300">
                0{index + 1}
              </span>
              <div>
                <p className="text-xs font-bold text-[#212B36] dark:text-gray-200 group-hover:text-primary transition-colors duration-300">
                  {item.tag}
                </p>
                <p className="text-[10px] text-gray-500 dark:text-gray-400">{item.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Active Contributors */}
      <div className="p-3 bg-white dark:bg-[#212B36] rounded-2xl shadow-xs border border-gray-100 dark:border-gray-800/80 transition-colors duration-200">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-4 h-4 text-primary" />
          <h4 className="font-sans font-extrabold text-sm text-[#212B36] dark:text-white">Thành viên tích cực</h4>
        </div>
        <div className="flex flex-col gap-2">
          {contributors.map((user) => {
            return (
              <div key={user.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <UserAvatar fullName={user.name} avatarUrl={user.avatar} size="sm" />
                  <span className="text-xs font-bold text-[#212B36] dark:text-gray-200">{user.name}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Decorative Cat card - Ngoan xinh yêu của bạn replaced */}
      <div className="p-3 bg-white dark:bg-[#212B36] rounded-2xl border border-gray-100 dark:border-gray-800/80 flex flex-col items-center justify-center text-center shadow-xs transition-colors duration-200 shrink-0">
        <div className="">
          <p className="text-sm font-sans font-extrabold text-[#212B36] dark:text-white leading-snug">Đăng bài hay Boss tặng tim 💖</p>
        </div>
        <div className="w-full max-w-[160px] aspect-square flex items-center justify-center">
          {resolvedTheme ? (
            <img
              src={processedSrc}
              alt="Cat with Heart"
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="w-full h-full rounded-2xl bg-gray-100/50 dark:bg-neutral-800/40 animate-pulse" />
          )}
        </div>
        <Link
          href="/create-post"
          className="w-full py-2.5 px-4 bg-primary hover:bg-primary-hover text-white rounded-xl font-sans font-bold text-xs shadow-md shadow-primary/10 hover:shadow-lg transition-all duration-300 text-center block cursor-pointer"
        >
          Đăng bài ngay
        </Link>
      </div>
    </aside>
  );
}

export default RightSidebar;
