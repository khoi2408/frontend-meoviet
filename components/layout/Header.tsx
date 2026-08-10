'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PenSquare, LogOut, ChevronDown, User, Search, SlidersHorizontal, Check } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { NotificationBell } from './NotificationBell';
import { BrandPawIcon } from '@/components/ui/CatIllustrations';
import { useTheme } from '@/components/ui/ThemeProvider';
import logoBlackCat from '@/assets/images/logo/logo-black-cat.png';
import logoBlueCat from '@/assets/images/logo/logo-blue-cat.png';
import logoOrangeCat from '@/assets/images/logo/logo-orange-cat.png';

interface HeaderProps {
  showSearch?: boolean;
  searchQuery?: string;
  onSearchChange?: (val: string) => void;
  sortBy?: 'latest' | 'likes' | 'saves';
  onSortByChange?: (val: 'latest' | 'likes' | 'saves') => void;
}

export function Header({
  showSearch = false,
  searchQuery = '',
  onSearchChange,
  sortBy = 'latest',
  onSortByChange,
}: HeaderProps) {
  const { currentUser, logout, isAuthenticated, loading } = useAuth();
  const { resolvedTheme, mounted } = useTheme();
  const router = useRouter();
  const logoImg = resolvedTheme === 'black' ? logoBlackCat : resolvedTheme === 'blue' ? logoBlueCat : logoOrangeCat;
  const aspect = logoImg.width / logoImg.height;
  const logoHeight = 44;
  const logoWidth = logoHeight * aspect;
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setSortDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCreatePostClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      router.push('/login?redirect=/create-post');
    } else {
      router.push('/create-post');
    }
  };

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    router.push('/');
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  const activeModeColor = resolvedTheme === 'black' ? '#8B5CF6' : resolvedTheme === 'blue' ? '#2065D1' : '#FF8A00';

  return (
    <header className="sticky top-0 z-40 w-full h-16 bg-white/70 dark:bg-[#212B36]/80 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-800/80 transition-all duration-300 flex items-center">
      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group shrink-0 select-none">
          <div className="flex items-center justify-center scale-150 mt-2 transition-transform duration-300 shrink-0" style={{ width: `${logoWidth}px`, height: `${logoHeight}px` }}>
            {resolvedTheme ? (
              <img src={logoImg.src} alt="Mẹo Việt" className="w-full h-full object-contain" />
            ) : (
              <div className="w-full h-full rounded-xl bg-gray-200/40 dark:bg-neutral-800/40 animate-pulse" />
            )}
          </div>
          <div className="hidden sm:flex flex-col justify-center leading-none">
            <div className="font-sans font-black text-xl tracking-tight flex items-baseline select-none">
              <span className={resolvedTheme === 'black' ? 'text-white' : 'text-black'}>meo</span>
              <span style={{ color: activeModeColor }}>viet</span>
            </div>
            <span className="text-[10px] text-text-sub font-sans font-semibold flex items-center gap-1 mt-0.5 leading-none">
              Mẹo nhỏ, niềm vui to
              <BrandPawIcon className="w-2.5 h-2.5 animate-pulse" fill={activeModeColor} />
            </span>
          </div>
        </Link>

        {/* Search & Sort inside Header (Desktop only) */}
        {showSearch && (
          <div className="hidden md:flex flex-1 max-w-lg mx-2 md:mx-6 items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange?.(e.target.value)}
                placeholder="Tìm kiếm mẹo..."
                className="w-full bg-white border border-border-custom focus:border-primary rounded-2xl pl-10 pr-4 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all font-sans"
              />
            </div>

            {onSortByChange && (
              <div className="relative shrink-0 flex justify-end" ref={sortRef}>
                <button
                  onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
                  className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/10 flex items-center justify-center cursor-pointer transition-all duration-300 shadow-xs"
                  title="Sắp xếp bài viết"
                >
                  <SlidersHorizontal className="w-4.5 h-4.5" />
                </button>

                {sortDropdownOpen && (
                  <div className="absolute right-0 mt-11 w-40 rounded-xl bg-bg-card border border-border-custom shadow-xl p-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-2 py-1 border-b border-border-custom mb-1">
                      <p className="text-[9px] text-text-sub font-sans uppercase font-bold tracking-wider">Sắp xếp theo</p>
                    </div>
                    {(['latest', 'likes', 'saves'] as const).map((type) => {
                      const label = type === 'latest' ? 'Mới nhất' : type === 'likes' ? 'Lượt thích' : 'Lượt lưu';
                      const active = sortBy === type;
                      return (
                        <button
                          key={type}
                          onClick={() => {
                            onSortByChange(type);
                            setSortDropdownOpen(false);
                          }}
                          className="w-full flex items-center justify-between px-2 py-1.5 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 rounded-lg transition-colors duration-200 text-left font-sans text-[11px] font-bold cursor-pointer text-text-main"
                        >
                          <span>{label}</span>
                          {active && <Check className="w-3.5 h-3.5 text-primary" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Desktop Navigation */}
        <div className="flex items-center gap-2.5 md:gap-3 shrink-0">
          {/* Theme switcher */}
          <ThemeToggle />

          {/* Create Post Button */}
          {isAuthenticated && (
            <button
              onClick={handleCreatePostClick}
              className="flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-white px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-bold transition-all shadow-md shadow-primary/20 cursor-pointer shrink-0"
            >
              <PenSquare className="w-4 h-4 md:w-4.5 md:h-4.5" />
              <span className="hidden sm:inline">Đăng bài</span>
            </button>
          )}

          {isAuthenticated && currentUser && <NotificationBell />}

          {loading ? (
            /* User profile loading skeleton */
            <div className="flex items-center gap-2 p-1 animate-pulse">
              <div className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-neutral-800" />
              <div className="hidden md:block h-4 w-16 bg-neutral-200 dark:bg-neutral-800 rounded" />
            </div>
          ) : isAuthenticated && currentUser ? (
            /* User Authenticated Dropdown */
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 md:gap-3 p-1 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-colors duration-300 cursor-pointer"
              >
                <UserAvatar
                  fullName={currentUser.fullName}
                  avatarUrl={currentUser.avatarUrl}
                  size="sm"
                  className="border-2 border-white dark:border-neutral-700 shadow-sm"
                />
                <div className="hidden md:block text-left">
                  <p className="text-sm font-semibold text-[#212B36] dark:text-gray-200">{currentUser.fullName}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-neutral-400" />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-[#212B36] border border-neutral-100 dark:border-neutral-800 shadow-xl p-1.5 z-50 animate-in fade-in slide-in-from-top-3 duration-200">
                  <div className="px-3 py-2 border-b border-neutral-50 dark:border-neutral-800/50 mb-1">
                    <p className="text-xs text-neutral-400 dark:text-neutral-500 font-sans">Tài khoản</p>
                    <p className="text-sm font-semibold text-neutral-800 dark:text-neutral-200 font-sans truncate">@{currentUser.userName}</p>
                  </div>

                  <Link
                    href="/profile"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 rounded-lg transition-colors duration-200 text-left font-sans text-sm font-medium cursor-pointer"
                  >
                    <User className="w-4 h-4" />
                    <span>Hồ sơ cá nhân</span>
                  </Link>
                  
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors duration-200 text-left font-sans text-sm font-medium cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Đăng xuất</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Non-authenticated login/register buttons matching Image 2 */
            <div className="flex items-center gap-2 md:gap-3">
              <Link
                href="/login"
                className="px-3 md:px-4 py-2 text-[#374151] dark:text-gray-100 hover:text-primary dark:hover:text-primary font-sans font-extrabold text-sm md:text-base transition-colors duration-200 cursor-pointer"
              >
                Đăng nhập
              </Link>
              <Link
                href="/register"
                className="px-5 md:px-6 py-2.5 bg-primary hover:bg-primary-hover text-white rounded-xl font-sans font-extrabold text-sm md:text-base transition-all duration-300 shadow-md shadow-primary/20 hover:shadow-lg cursor-pointer"
              >
                Đăng ký
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
