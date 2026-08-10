'use client';

import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import {
  HelpCircle,
  ArrowUp,
  FolderTree,
  Search,
  SlidersHorizontal,
  Check
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { usePosts } from '@/hooks/usePosts';
import { useCategories } from '@/hooks/useCategories';
import { useDebounce } from '@/hooks/useDebounce';
import { useBackToTop } from '@/hooks/useBackToTop';
import { Header } from '@/components/layout/Header';
import { LeftSidebar } from '@/components/layout/LeftSidebar';
import { RightSidebar } from '@/components/layout/RightSidebar';
import { PostCard } from '@/components/post/PostCard';
import { PostSkeleton } from '@/components/post/PostSkeleton';
import { motion } from 'motion/react';
import { FooterCatLeft, FooterCatRight, BrandPawIcon } from '@/components/ui/CatIllustrations';

export default function HomePage() {
  const { currentUser } = useAuth();
  const {
    posts,
    selectedCategories,
    setSelectedCategories,
    sortBy,
    setSortBy,
    searchQuery,
    setSearchQuery,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    isError,
    error,
    toggleLike,
    toggleDislike,
    savePost,
    hidePost,
    deletePost,
    updatePost,
    refreshPosts,
  } = usePosts(currentUser);

  const categories = useCategories();
  const [activeTab, setActiveTab] = useState<'home' | 'saved' | 'my-posts' | 'liked'>('home');
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const debouncedSearch = useDebounce(localSearch, 400);

  // Sync debounced search to query hook
  useEffect(() => {
    setSearchQuery(debouncedSearch);
  }, [debouncedSearch, setSearchQuery]);

  // Sync local search with external changes (e.g. hashtag click)
  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  const [followedAuthors, setFollowedAuthors] = useState<string[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [mobileSortDropdownOpen, setMobileSortDropdownOpen] = useState(false);
  const mobileSortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (mobileSortRef.current && !mobileSortRef.current.contains(event.target as Node)) {
        setMobileSortDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const { showBackToTop, scrollToTop } = useBackToTop(300);

  const handleFollowToggle = useCallback((author: string) => {
    setFollowedAuthors((prev) =>
      prev.includes(author) ? prev.filter((a) => a !== author) : [...prev, author]
    );
  }, []);

  // Filter posts dynamically based on selected LeftSidebar active navigation tab
  const displayedPosts = useMemo(() => {
    return posts.filter((post) => {
      if (activeTab === 'saved') {
        return currentUser && post.savedBy.includes(currentUser.id);
      }
      if (activeTab === 'my-posts') {
        return currentUser && post.user.id === currentUser.id;
      }
      if (activeTab === 'liked') {
        return currentUser && post.likes.includes(currentUser.id);
      }
      return true;
    });
  }, [posts, activeTab, currentUser]);

  // Infinite Scroll state and logic
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasNextPage || isFetchingNextPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );

    const currentLoader = loaderRef.current;
    if (currentLoader) {
      observer.observe(currentLoader);
    }

    return () => {
      if (currentLoader) {
        observer.unobserve(currentLoader);
      }
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const showAuthRequired = (activeTab === 'saved' || activeTab === 'my-posts' || activeTab === 'liked') && !currentUser;

  return (
    <div className="min-h-screen bg-bg-page font-sans text-text-main transition-colors duration-200 flex flex-col justify-between select-none">
      <div className="flex-1 flex flex-col">
        <Header
          showSearch={true}
          searchQuery={localSearch}
          onSearchChange={setLocalSearch}
          sortBy={sortBy}
          onSortByChange={setSortBy}
        />

        <div className="max-w-7xl mx-auto w-full flex-1 flex px-4 md:px-8 py-4 gap-4">
          {/* Left Sidebar */}
          <LeftSidebar
            activeTab={activeTab}
            setActiveTab={(tab) => {
              setActiveTab(tab);
              setSelectedCategories([]);
            }}
            isAuthenticated={!!currentUser}
            categories={categories}
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />

          {/* Central Feed */}
          <main className="flex-1 flex flex-col gap-4 min-w-0" id="main-content">
            {/* Mobile Search, Filter & Category Bar */}
            <div className="md:hidden flex items-center gap-2 bg-bg-card p-2.5 rounded-2xl border border-border-custom shadow-xs transition-colors duration-200">
              {/* Search input */}
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="Tìm kiếm mẹo..."
                  className="w-full bg-white dark:bg-[#161F30] border border-border-custom focus:border-primary rounded-xl pl-9 pr-3 py-2 text-xs text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none transition-all font-sans"
                />
              </div>

              {/* Sort Filter dropdown */}
              <div className="relative shrink-0" ref={mobileSortRef}>
                <button
                  onClick={() => setMobileSortDropdownOpen(!mobileSortDropdownOpen)}
                  aria-label="Sắp xếp bài viết"
                  className="w-9 h-9 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary border border-primary/10 flex items-center justify-center cursor-pointer transition-all duration-300 shadow-xs"
                  title="Sắp xếp bài viết"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                </button>

                {mobileSortDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-40 rounded-xl bg-bg-card border border-border-custom shadow-xl p-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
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
                            setSortBy(type);
                            setMobileSortDropdownOpen(false);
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

              {/* Category Drawer Button (icon only, no text) */}
              <button
                onClick={() => setIsSidebarOpen(true)}
                aria-label="Xem danh mục"
                className="w-9 h-9 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 transition-all cursor-pointer flex items-center justify-center shrink-0"
                title="Xem danh mục"
              >
                <FolderTree className="w-4 h-4" />
              </button>
            </div>

            {/* Post Feed or Login warning */}
            {showAuthRequired ? (
              <div className="bg-white dark:bg-[#212B36] rounded-2xl border border-gray-100 dark:border-gray-800/80 p-12 text-center shadow-xs transition-colors">
                <HelpCircle className="w-12 h-12 text-[#2065D1]/30 dark:text-blue-400/30 mx-auto mb-4" />
                <h3 className="font-sans font-extrabold text-[#212B36] dark:text-white text-sm md:text-base">Yêu cầu đăng nhập</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-sans mt-2 max-w-xs mx-auto leading-relaxed">
                  Vui lòng đăng nhập tài khoản để xem các mẹo đã lưu hoặc quản lý bài viết của riêng bạn.
                </p>
                <div className="mt-6 flex justify-center gap-3">
                  <Link
                    href="/login?redirect=/"
                    className="px-5 py-2.5 bg-[#2065D1] hover:bg-[#103996] text-white rounded-xl font-sans font-bold text-xs shadow-md shadow-blue-500/10 transition-all duration-200"
                  >
                    Đăng nhập ngay
                  </Link>
                </div>
              </div>
            ) : isError ? (
              <div className="bg-white dark:bg-[#212B36] rounded-2xl border border-red-100 dark:border-red-950/30 p-12 text-center shadow-xs transition-colors">
                <HelpCircle className="w-12 h-12 text-red-500/30 mx-auto mb-4" />
                <h3 className="font-sans font-extrabold text-[#212B36] dark:text-white text-sm md:text-base">Không thể tải bài viết</h3>
                <p className="text-xs text-red-500/80 dark:text-red-400/80 font-sans mt-2 max-w-xs mx-auto leading-relaxed">
                  {error?.message || 'Đã xảy ra lỗi khi kết nối với máy chủ. Vui lòng thử lại sau.'}
                </p>
                <div className="mt-6 flex justify-center">
                  <button
                    onClick={() => refreshPosts()}
                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-sans font-bold text-xs shadow-md shadow-blue-500/10 transition-all duration-200 cursor-pointer"
                  >
                    Thử lại
                  </button>
                </div>
              </div>
            ) : isLoading ? (
              <div className="flex flex-col gap-4">
                <PostSkeleton />
                <PostSkeleton />
                <PostSkeleton />
              </div>
            ) : displayedPosts.length > 0 ? (
              <div className="flex flex-col gap-4">
                {displayedPosts.map((post) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  >
                    <PostCard
                      post={post}
                      currentUser={currentUser}
                      onLike={toggleLike}
                      onDislike={toggleDislike}
                      onSave={savePost}
                      onHide={hidePost}
                      onDelete={deletePost}
                      onUpdate={updatePost}
                      onRefresh={refreshPosts}
                    />
                  </motion.div>
                ))}

                {/* Infinite Scroll Loader/Sentinel */}
                {hasNextPage && (
                  <div ref={loaderRef} className="py-4 flex flex-col items-center justify-center gap-2">
                    {isFetchingNextPage ? (
                      <div className="flex flex-col gap-4 w-full mt-2">
                        <PostSkeleton />
                      </div>
                    ) : (
                      <div className="h-4 w-full"></div>
                    )}
                  </div>
                )}

                {/* End of list message */}
                {!hasNextPage && (
                  <div className="py-6 text-center text-xs text-gray-400 dark:text-gray-500 font-sans font-semibold tracking-wide">
                    — Bạn đã xem hết tất cả bài viết —
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white dark:bg-[#212B36] rounded-2xl border border-gray-100/80 dark:border-gray-800/80 p-12 text-center shadow-xs transition-colors">
                <HelpCircle className="w-12 h-12 text-neutral-300 dark:text-neutral-600 mx-auto mb-3" />
                <h3 className="font-sans font-bold text-neutral-700 dark:text-neutral-200 text-sm md:text-base">Không tìm thấy bài viết nào</h3>
                <p className="text-xs text-neutral-400 dark:text-neutral-500 font-sans mt-1.5">Bạn hãy thử tìm kiếm từ khóa khác hoặc chuyển danh mục xem sao nhé.</p>
              </div>
            )}
          </main>

          {/* Right Sidebar */}
          <RightSidebar
            onHashtagClick={(tag) => setLocalSearch(tag)}
            followedAuthors={followedAuthors}
            onFollowToggle={handleFollowToggle}
          />
        </div>
      </div>

      {/* Global Footer */}
      <footer className="w-full bg-bg-page py-8 px-4 md:px-8 mt-12 select-none">
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-6 md:gap-12">
          <div className="hidden sm:block shrink-0">
            <FooterCatLeft className="w-36 h-28 md:w-44 md:h-32" />
          </div>

          <div className="text-center py-2 flex flex-col items-center">
            <p className="text-xs md:text-sm font-sans font-bold text-text-main flex items-center justify-center gap-1.5 whitespace-nowrap">
              Cùng chia sẻ – Cùng học hỏi – Cùng yêu mèo
              <BrandPawIcon className="w-3.5 h-3.5 text-primary animate-pulse shrink-0" />
            </p>
            <p className="text-[10px] text-text-sub font-mono mt-1 whitespace-nowrap">
              © 2026 Mẹo Việt (meoviet). All rights reserved.
            </p>
            <div className="px-2 mt-2">
              <nav className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-gray-400 dark:text-gray-500 font-bold font-sans">
                <Link href="/policy" className="hover:text-primary transition-colors duration-200">Chính sách</Link>
                <span className="text-gray-300 dark:text-gray-700 select-none">•</span>
                <Link href="/terms" className="hover:text-primary transition-colors duration-200">Điều khoản</Link>
                <span className="text-gray-300 dark:text-gray-700 select-none">•</span>
                <Link href="/help" className="hover:text-primary transition-colors duration-200">Trợ giúp</Link>
              </nav>
            </div>
          </div>

          <div className="hidden sm:block shrink-0">
            <FooterCatRight className="w-36 h-28 md:w-44 md:h-32" />
          </div>
        </div>
      </footer>

      {/* Floating Back To Top Button */}
      {showBackToTop && (
        <button
          id="btn-back-to-top"
          onClick={scrollToTop}
          aria-label="Lên đầu trang"
          className="fixed bottom-6 right-6 p-3 bg-white hover:bg-neutral-50 text-neutral-600 hover:text-primary rounded-full border border-neutral-200 hover:border-primary/45 shadow-lg hover:shadow-xl transition-all duration-300 z-50 cursor-pointer group flex items-center justify-center animate-in fade-in zoom-in-75 duration-200"
          title="Lên đầu trang"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform duration-300" />
        </button>
      )}
    </div>
  );
}
