'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, PenSquare, Image as ImageIcon, ArrowLeft, Trash2, X } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useCategories } from '@/hooks/useCategories';
import { MultiSelect } from '@/components/ui/MultiSelect';
import { PostMedia } from '@/components/post/PostMedia';
import Link from 'next/link';
import { useUploadMediaMutation } from '@/hooks/mutations/useUploadMediaMutation';
import { useCreatePostMutation } from '@/hooks/mutations/useCreatePostMutation';

export default function CreatePostPage() {
  const router = useRouter();
  const { currentUser, isAuthenticated, loading: authLoading } = useAuth();
  const categoriesList = useCategories();

  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [content, setContent] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<{ file: File; previewUrl: string; type: 'IMAGE' | 'VIDEO' }[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const uploadMediaMutation = useUploadMediaMutation();
  const createPostMutation = useCreatePostMutation();

  // Filter out "Tất cả" from categories for posting
  const categoriesOptions = categoriesList
    .filter(c => c.slug !== 'tat-ca')
    .map(c => c.name);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login?redirect=/create-post');
    }
  }, [authLoading, isAuthenticated, router]);

  // Clean up Object URLs to prevent memory leaks on unmount
  useEffect(() => {
    return () => {
      selectedFiles.forEach(sf => URL.revokeObjectURL(sf.previewUrl));
    };
  }, [selectedFiles]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newFiles: typeof selectedFiles = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const previewUrl = URL.createObjectURL(file);
      const type = file.type.startsWith('video/') ? 'VIDEO' : 'IMAGE';
      newFiles.push({ file, previewUrl, type });
    }
    setSelectedFiles(prev => [...prev, ...newFiles]);

    // Reset input value so same file can be selected again
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemoveFile = (index: number) => {
    setSelectedFiles(prev => {
      const target = prev[index];
      if (target) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleClearMedia = () => {
    selectedFiles.forEach(sf => URL.revokeObjectURL(sf.previewUrl));
    setSelectedFiles([]);
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setError(null);
    setSuccess(null);
    setIsSubmitting(true);

    try {
      // 1. Upload files first if any are selected
      let uploadedMedias: { url: string; type: 'IMAGE' | 'VIDEO' }[] = [];
      if (selectedFiles.length > 0) {
        const filesToUpload = selectedFiles.map(sf => sf.file);
        uploadedMedias = await uploadMediaMutation.mutateAsync(filesToUpload);
      }

      // 2. Map selected category names back to database category IDs
      const categoryIds = selectedCats
        .map(catName => categoriesList.find(c => c.name === catName)?.id)
        .filter((id): id is string => !!id);

      // 3. Submit post creation mutation
      await createPostMutation.mutateAsync({
        content,
        categoryIds,
        medias: uploadedMedias,
      });

      setSuccess('Đăng bài viết mới thành công!');
      setContent('');
      setSelectedCats([]);
      handleClearMedia();

      // Redirect back to home feed
      setTimeout(() => {
        router.push('/');
      }, 1500);

    } catch (err: any) {
      console.error('Publish error:', err);
      const serverMsg = err.response?.data?.message;
      const displayMsg = Array.isArray(serverMsg) ? serverMsg[0] : serverMsg;
      setError(displayMsg || err.message || 'Đã xảy ra lỗi khi đăng bài. Vui lòng thử lại sau.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (authLoading || !currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-page font-sans text-text-sub text-sm">
        Đang tải...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-page py-10 px-4 md:px-6 transition-colors duration-200">
      <div className="max-w-2xl mx-auto">
        {/* Back Link */}
        <Link href="/" className="inline-flex items-center gap-1.5 text-text-sub hover:text-primary font-sans font-semibold text-xs mb-6 group transition-colors duration-200">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-200" />
          <span>Quay lại trang chủ</span>
        </Link>

        {/* Form Card */}
        <div className="bg-bg-card border border-border-custom rounded-3xl p-6 md:p-8 shadow-xl transition-colors duration-200">
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-border-custom pb-5 mb-6">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/25">
              <PenSquare className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-sans font-bold text-lg md:text-xl text-text-main tracking-tight">Chia sẻ mẹo mới</h2>
              <p className="text-xs text-text-sub font-sans mt-0.5">Giúp đỡ mọi người bằng kiến thức quý báu của bạn</p>
            </div>
          </div>

          {/* Error and Success banners */}
          {error && (
            <div className="p-4 mb-4 text-sm text-red-800 bg-red-50 dark:bg-red-950/20 rounded-2xl border border-red-100 dark:border-red-900/30 flex items-center justify-between font-sans">
              <span>{error}</span>
              <button type="button" onClick={() => setError(null)} className="text-red-500 hover:text-red-700 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {success && (
            <div className="p-4 mb-4 text-sm text-green-800 bg-green-50 dark:bg-green-950/20 rounded-2xl border border-green-100 dark:border-green-900/30 font-sans animate-pulse">
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handlePublish} className="space-y-6">
            {/* Category Select */}
            <div className="space-y-1.5">
              <label className="text-xs font-sans font-bold text-text-sub">Thể loại (Tùy chọn)</label>
              <MultiSelect options={categoriesOptions} selected={selectedCats} onChange={setSelectedCats} />
            </div>

            {/* Content Textarea */}
            <div className="space-y-1.5">
              <label className="text-xs font-sans font-bold text-text-sub">Nội dung chi tiết</label>
              <textarea
                value={content}
                onChange={e => setContent(e.target.value)}
                placeholder="Nhập nội dung mẹo của bạn. Hãy ghi rõ các bước chuẩn bị, các bước thực hiện và lưu ý để người đọc dễ làm theo nhé..."
                rows={6}
                className="w-full bg-gray-50/50 dark:bg-neutral-800/40 hover:bg-neutral-100/50 focus:bg-bg-card border border-border-custom focus:border-primary rounded-xl p-4 text-sm text-text-main placeholder-neutral-400 focus:outline-none transition-all duration-300 font-sans resize-y min-h-[120px]"
                required
                disabled={isSubmitting}
              />
            </div>

            {/* Media Upload Actions */}
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  multiple
                  accept="image/*,video/*"
                  className="hidden"
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isSubmitting}
                  className="flex items-center gap-1.5 px-4 py-2 border border-border-custom hover:border-primary/40 hover:bg-primary/5 rounded-xl font-sans font-semibold text-xs text-text-sub hover:text-primary transition-all duration-300 cursor-pointer disabled:opacity-50"
                >
                  <ImageIcon className="w-4 h-4 text-primary" />
                  <span>Ảnh & Video</span>
                </button>
              </div>

              {selectedFiles.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearMedia}
                  disabled={isSubmitting}
                  className="flex items-center gap-1.5 px-3 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/10 rounded-xl font-sans font-semibold text-xs transition-colors duration-200 cursor-pointer disabled:opacity-50"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Xóa tất cả</span>
                </button>
              )}
            </div>

            {/* Live Media Grid Preview */}
            {selectedFiles.length > 0 && (
              <div className="border-t border-dashed border-border-custom pt-5 mt-4 space-y-3">
                <p className="text-[11px] font-sans font-bold text-text-sub uppercase tracking-wider mb-2">Xem trước bố cục ảnh</p>
                <PostMedia media={selectedFiles.map(sf => sf.previewUrl)} />
                
                {/* Individual File List with delete action */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                  {selectedFiles.map((sf, index) => (
                    <div key={sf.previewUrl} className="flex items-center justify-between p-2.5 bg-gray-50/50 dark:bg-neutral-800/40 rounded-xl border border-border-custom">
                      <span className="text-xs text-text-main truncate font-sans max-w-[80%]" title={sf.file.name}>
                        {sf.file.name} ({(sf.file.size / (1024 * 1024)).toFixed(2)} MB)
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(index)}
                        disabled={isSubmitting}
                        className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 dark:hover:bg-red-950/10 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                        title="Xóa file này"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t border-border-custom justify-end">
              <Link
                href="/"
                className="px-5 py-3 border border-border-custom hover:bg-neutral-50 dark:hover:bg-neutral-800/40 text-text-sub rounded-xl font-sans font-bold text-sm transition-all duration-300"
              >
                Hủy bỏ
              </Link>
              <button
                type="submit"
                disabled={!content.trim() || isSubmitting}
                className="px-6 py-3 bg-primary hover:bg-primary-hover text-white rounded-xl font-sans font-bold text-sm shadow-md shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer disabled:opacity-50 disabled:hover:translate-y-0"
              >
                {isSubmitting ? 'Đang xử lý...' : 'Đăng bài ngay'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
