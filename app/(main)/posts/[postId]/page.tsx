'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, HelpCircle } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { usePostQuery } from '@/hooks/queries/usePostQuery';
import { usePostMutations } from '@/hooks/usePostMutations';
import { useCategories } from '@/hooks/useCategories';
import { Header } from '@/components/layout/Header';
import { LeftSidebar } from '@/components/layout/LeftSidebar';
import { RightSidebar } from '@/components/layout/RightSidebar';
import { PostCard } from '@/components/post/PostCard';
import { PostSkeleton } from '@/components/post/PostSkeleton';
import { ArticleJsonLd, BreadcrumbJsonLd } from '@/components/common/SEOComponents';

function PostDetailContent() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const postId = params?.postId as string;
  const commentId = searchParams?.get('commentId');

  const { currentUser } = useAuth();
  const categoriesList = useCategories();

  const { data: post, isLoading, isError, error, refetch } = usePostQuery(postId);

  const {
    likeMutation,
    dislikeMutation,
    saveMutation,
    hideMutation,
    deleteMutation,
    updateMutation,
  } = usePostMutations(postId, currentUser);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab] = useState<'home' | 'saved' | 'my-posts' | 'liked'>('home');
  const [selectedCategories] = useState<string[]>([]);
  const [followedAuthors, setFollowedAuthors] = useState<string[]>([]);

  const handleFollowToggle = (authorName: string) => {
    setFollowedAuthors((prev) =>
      prev.includes(authorName)
        ? prev.filter((name) => name !== authorName)
        : [...prev, authorName]
    );
  };

  const handleCommentsLoadComplete = () => {
    if (commentId) {
      setTimeout(() => {
        const el = document.getElementById(`comment-${commentId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.classList.add('bg-blue-50/50', 'dark:bg-blue-900/20');
          setTimeout(() => {
            el.classList.remove('bg-blue-50/50', 'dark:bg-blue-900/20');
          }, 3000);
        }
      }, 200);
    }
  };

  // Scroll to comment if it's already in the DOM on initial load
  useEffect(() => {
    if (post && commentId) {
      const el = document.getElementById(`comment-${commentId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('bg-blue-50/50', 'dark:bg-blue-900/20');
        const timer = setTimeout(() => {
          el.classList.remove('bg-blue-50/50', 'dark:bg-blue-900/20');
        }, 3000);
        return () => clearTimeout(timer);
      }
    }
  }, [post, commentId]);

  const handleUpdatePost = (
    id: string,
    categories: string[],
    content: string,
    media: string[]
  ) => {
    const categoryIds = categories
      .map((catName) => categoriesList.find((c) => c.name === catName)?.id)
      .filter((id): id is string => !!id);

    const medias = media.map((url) => ({
      url,
      type: url.endsWith('.mp4') || url.includes('video') ? ('VIDEO' as const) : ('IMAGE' as const),
    }));

    updateMutation.mutate({
      content,
      categoryIds,
      medias,
    });
  };

  const currentUrl = typeof window !== 'undefined' ? window.location.href : `https://meoviet.vn/posts/${postId}`;

  return (
    <div className="min-h-screen bg-neutral-50/50 dark:bg-[#161C24] transition-colors duration-300">
      {post && (
        <>
          <ArticleJsonLd
            url={currentUrl}
            title={post.content.slice(0, 100)}
            description={post.content.slice(0, 200)}
            images={post.media}
            datePublished={post.createdAt}
            authorName={post.user.fullName}
          />
          <BreadcrumbJsonLd
            items={[
              { name: 'Trang chủ', url: 'https://meoviet.vn' },
              { name: 'Chi tiết bài viết', url: currentUrl },
            ]}
          />
        </>
      )}

      {/* Global Header */}
      <Header />

      {/* Main Grid Layout Container */}
      <div className="max-w-7xl mx-auto w-full flex-1 flex px-4 md:px-8 py-6 gap-6">
        {/* Left Sidebar */}
        <LeftSidebar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            router.push(`/?tab=${tab}`);
          }}
          isAuthenticated={!!currentUser}
          categories={categoriesList}
          selectedCategories={selectedCategories}
          setSelectedCategories={(cats) => {
            if (cats.length > 0) {
              router.push(`/?categories=${encodeURIComponent(cats.join(','))}`);
            } else {
              router.push('/');
            }
          }}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        {/* Main workspace */}
        <main className="flex-1 flex flex-col gap-4 min-w-0" id="main-content">
          {/* Back navigation header */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.back()}
              aria-label="Quay lại"
              className="p-2 bg-white dark:bg-[#212B36] border border-neutral-100 dark:border-gray-800 text-neutral-600 dark:text-gray-300 rounded-xl hover:text-blue-600 dark:hover:text-blue-400 hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-colors duration-250 cursor-pointer shadow-sm"
              title="Quay lại"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="font-sans font-extrabold text-neutral-800 dark:text-white text-base md:text-lg">
              Chi tiết bài viết
            </h2>
          </div>

          {isLoading ? (
            <PostSkeleton />
          ) : isError || !post ? (
            <div className="bg-white dark:bg-[#212B36] rounded-2xl border border-red-100 dark:border-red-950/30 p-12 text-center shadow-xs transition-colors">
              <HelpCircle className="w-12 h-12 text-red-500/30 mx-auto mb-4" />
              <h3 className="font-sans font-extrabold text-[#212B36] dark:text-white text-sm md:text-base">
                Không thể tải bài viết
              </h3>
              <p className="text-xs text-red-500/80 dark:text-red-400/80 font-sans mt-2 max-w-xs mx-auto leading-relaxed">
                {error?.message || 'Bài viết không tồn tại hoặc đã bị gỡ bỏ.'}
              </p>
              <div className="mt-6 flex justify-center">
                <button
                  onClick={() => refetch()}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-sans font-bold text-xs shadow-md shadow-blue-500/10 transition-all duration-200 cursor-pointer"
                >
                  Thử lại
                </button>
              </div>
            </div>
          ) : (
            <PostCard
              post={post}
              currentUser={currentUser}
              onLike={() => likeMutation.mutate()}
              onDislike={() => dislikeMutation.mutate()}
              onSave={() => saveMutation.mutate(post.savedBy.includes(currentUser?.id || ''))}
              onHide={() => hideMutation.mutate()}
              onDelete={() => {
                deleteMutation.mutate(undefined, {
                  onSuccess: () => {
                    router.push('/');
                  },
                });
              }}
              onUpdate={handleUpdatePost}
              onRefresh={refetch}
              defaultCommentsOpen={true}
              onCommentsLoadComplete={handleCommentsLoadComplete}
            />
          )}
        </main>

        {/* Right Sidebar */}
        <RightSidebar
          onHashtagClick={(tag) => router.push(`/?search=${encodeURIComponent(tag)}`)}
          followedAuthors={followedAuthors}
          onFollowToggle={handleFollowToggle}
        />
      </div>
    </div>
  );
}

export default function PostDetailPage() {
  return (
    <React.Suspense fallback={<PostSkeleton />}>
      <PostDetailContent />
    </React.Suspense>
  );
}
