'use client';

import React, { useState, useRef, useEffect } from 'react';
import { X, ImageIcon, Trash2, PenSquare, Loader2, Play } from 'lucide-react';
import { Post } from '@/types';
import { useCategories } from '@/hooks/useCategories';
import { MultiSelect } from '@/components/ui/MultiSelect';
import { MediaService } from '@/services/media.service';

interface EditPostModalProps {
  isOpen: boolean;
  onClose: () => void;
  post: Post;
  onUpdate: (postId: string, categories: string[], content: string, media: string[]) => void;
}

interface NewMediaFile {
  id: string;
  file: File;
  previewUrl: string;
  isVideo: boolean;
}

export function EditPostModal({ isOpen, onClose, post, onUpdate }: EditPostModalProps) {
  const categoriesList = useCategories();
  const [content, setContent] = useState(post.content);
  const [selectedCats, setSelectedCats] = useState<string[]>(post.categories);
  const [existingMedia, setExistingMedia] = useState<string[]>(post.media || []);
  const [newFiles, setNewFiles] = useState<NewMediaFile[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync state if post changes or modal opens
  useEffect(() => {
    if (isOpen) {
      setContent(post.content);
      setSelectedCats(post.categories);
      setExistingMedia(post.media || []);
      setNewFiles([]);
      setUploadError(null);
    }
  }, [isOpen, post]);

  if (!isOpen) return null;

  const categoriesOptions = categoriesList
    .filter(c => c.slug !== 'tat-ca')
    .map(c => c.name);

  const checkIsVideoUrl = (url: string) => {
    const ext = url.split('.').pop()?.split('?')[0]?.toLowerCase();
    const videoExtensions = ['mp4', 'mov', 'webm', 'mkv', 'avi'];
    return (ext && videoExtensions.includes(ext)) || url.includes('video');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadError(null);
    const addedFiles: NewMediaFile[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const isImg = file.type.startsWith('image/');
      const isVid = file.type.startsWith('video/');

      if (!isImg && !isVid) {
        setUploadError(`Tập tin "${file.name}" không hợp lệ. Chỉ chấp nhận ảnh hoặc video.`);
        continue;
      }

      if (isImg && file.size > 10 * 1024 * 1024) {
        setUploadError(`Ảnh "${file.name}" vượt quá dung lượng tối đa 10MB.`);
        continue;
      }

      if (isVid && file.size > 50 * 1024 * 1024) {
        setUploadError(`Video "${file.name}" vượt quá dung lượng tối đa 50MB.`);
        continue;
      }

      const previewUrl = URL.createObjectURL(file);
      addedFiles.push({
        id: `${file.name}-${Date.now()}-${Math.random()}`,
        file,
        previewUrl,
        isVideo: isVid,
      });
    }

    setNewFiles(prev => [...prev, ...addedFiles]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleRemoveExistingMedia = (index: number) => {
    setExistingMedia(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleRemoveNewFile = (id: string) => {
    setNewFiles(prev => {
      const target = prev.find(item => item.id === id);
      if (target) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter(item => item.id !== id);
    });
  };

  const handleClearAllMedia = () => {
    newFiles.forEach(f => URL.revokeObjectURL(f.previewUrl));
    setNewFiles([]);
    setExistingMedia([]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    if (selectedCats.length === 0) {
      alert('Vui lòng chọn ít nhất một thể loại.');
      return;
    }

    setUploadError(null);
    setIsSubmitting(true);

    try {
      let newlyUploadedUrls: string[] = [];

      // 1. Upload new files if any
      if (newFiles.length > 0) {
        const filesToUpload = newFiles.map(nf => nf.file);
        const uploadResults = await MediaService.uploadPost(filesToUpload);
        newlyUploadedUrls = uploadResults.map(r => r.url);
      }

      // 2. Combine remaining existing media URLs + newly uploaded URLs
      const finalMediaUrls = [...existingMedia, ...newlyUploadedUrls];

      // 3. Trigger update
      onUpdate(post.id, selectedCats, content, finalMediaUrls);

      // Clean up object URLs
      newFiles.forEach(f => URL.revokeObjectURL(f.previewUrl));
      onClose();
    } catch (err: any) {
      console.error('Update post media error:', err);
      setUploadError(err?.message || 'Có lỗi xảy ra khi tải file media lên Supabase Storage.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const totalMediaCount = existingMedia.length + newFiles.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={() => !isSubmitting && onClose()} 
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
      />

      {/* Modal Card */}
      <div className="relative bg-white dark:bg-[#212B36] border border-neutral-100 dark:border-gray-800 rounded-3xl w-full max-w-xl p-6 shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh] overflow-hidden transition-colors duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-100 dark:border-gray-800/80 pb-4 mb-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/20 flex items-center justify-center text-[#2065D1] dark:text-blue-400 border border-blue-100 dark:border-blue-900/30">
              <PenSquare className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-base text-neutral-800 dark:text-white">Chỉnh sửa bài viết</h3>
              <p className="text-[11px] text-neutral-400 dark:text-neutral-500 font-sans mt-0.5">Cập nhật nội dung chia sẻ của bạn</p>
            </div>
          </div>
          <button
            onClick={() => !isSubmitting && onClose()}
            disabled={isSubmitting}
            className="p-1.5 text-neutral-400 dark:text-neutral-500 hover:text-neutral-600 dark:hover:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/40 rounded-xl transition-all cursor-pointer disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Form Scroll area */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto pr-1 space-y-5 no-scrollbar">
          {uploadError && (
            <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 text-xs px-3.5 py-2.5 rounded-xl font-sans font-medium">
              {uploadError}
            </div>
          )}

          {/* Category Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-sans font-bold text-neutral-500 dark:text-gray-400">Thể loại</label>
            <MultiSelect options={categoriesOptions} selected={selectedCats} onChange={setSelectedCats} />
          </div>

          {/* Content input */}
          <div className="space-y-1.5">
            <label className="text-xs font-sans font-bold text-neutral-500 dark:text-gray-400">Nội dung chi tiết</label>
            <textarea
              value={content}
              onChange={e => setContent(e.target.value)}
              rows={5}
              disabled={isSubmitting}
              className="w-full bg-neutral-50 dark:bg-neutral-800/20 hover:bg-neutral-100/30 border border-neutral-200 dark:border-neutral-700/50 focus:border-[#2065D1] dark:focus:border-blue-500 rounded-xl p-3 text-sm text-neutral-800 dark:text-white placeholder-neutral-400 focus:outline-none transition-all duration-300 font-sans resize-y min-h-[100px] disabled:opacity-60"
              required
            />
          </div>

          {/* Media upload action bar */}
          <div className="flex items-center justify-between pt-1">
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
                className="flex items-center gap-1.5 px-3 py-2 border border-neutral-200 dark:border-neutral-700 hover:border-blue-200 dark:hover:border-blue-900/50 hover:bg-neutral-50 dark:hover:bg-neutral-800/40 rounded-xl font-sans font-semibold text-xs text-neutral-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 cursor-pointer disabled:opacity-50"
              >
                <ImageIcon className="w-4 h-4 text-blue-500" />
                <span>Thêm Ảnh & Video</span>
              </button>
            </div>

            {totalMediaCount > 0 && (
              <button
                type="button"
                onClick={handleClearAllMedia}
                disabled={isSubmitting}
                className="flex items-center gap-1 px-2.5 py-1.5 text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl font-sans font-semibold text-[11px] transition-colors duration-200 cursor-pointer disabled:opacity-50"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Xóa tất cả ({totalMediaCount})</span>
              </button>
            )}
          </div>

          {/* Media Thumbnail Manager Grid */}
          {totalMediaCount > 0 && (
            <div className="border-t border-dashed border-neutral-100 dark:border-neutral-800 pt-3">
              <p className="text-[10px] font-sans font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider mb-2">
                Quản lý media đính kèm ({totalMediaCount})
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                {/* Existing media items */}
                {existingMedia.map((url, idx) => {
                  const isVid = checkIsVideoUrl(url);
                  return (
                    <div
                      key={`existing-${idx}`}
                      className="relative group rounded-xl overflow-hidden aspect-square border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800"
                    >
                      {isVid ? (
                        <div className="w-full h-full flex items-center justify-center bg-black/80">
                          <video src={url} className="w-full h-full object-cover opacity-75" />
                          <Play className="w-5 h-5 text-white absolute" />
                        </div>
                      ) : (
                        <img src={url} alt={`Ảnh ${idx + 1}`} className="w-full h-full object-cover" />
                      )}
                      {/* Delete individual media button */}
                      <button
                        type="button"
                        onClick={() => handleRemoveExistingMedia(idx)}
                        disabled={isSubmitting}
                        className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/60 hover:bg-red-600 text-white flex items-center justify-center transition-all cursor-pointer shadow-sm"
                        title="Xóa ảnh này"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}

                {/* Newly selected media items */}
                {newFiles.map((item) => (
                  <div
                    key={item.id}
                    className="relative group rounded-xl overflow-hidden aspect-square border-2 border-blue-400 dark:border-blue-500 bg-neutral-100 dark:bg-neutral-800"
                  >
                    {item.isVideo ? (
                      <div className="w-full h-full flex items-center justify-center bg-black/80">
                        <video src={item.previewUrl} className="w-full h-full object-cover opacity-75" />
                        <Play className="w-5 h-5 text-white absolute" />
                      </div>
                    ) : (
                      <img src={item.previewUrl} alt="Ảnh mới" className="w-full h-full object-cover" />
                    )}
                    <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-blue-600 text-white text-[9px] font-bold">
                      Mới
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveNewFile(item.id)}
                      disabled={isSubmitting}
                      className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/60 hover:bg-red-600 text-white flex items-center justify-center transition-all cursor-pointer shadow-sm"
                      title="Xóa file mới này"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action buttons footer */}
          <div className="flex gap-3 pt-4 border-t border-neutral-100 dark:border-gray-800/80 justify-end shrink-0">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 text-xs border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-600 dark:text-gray-300 rounded-xl font-sans font-bold transition-all duration-300 cursor-pointer disabled:opacity-50"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              disabled={!content.trim() || selectedCats.length === 0 || isSubmitting}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#2065D1] hover:bg-blue-700 text-white rounded-xl font-sans font-bold text-xs shadow-md shadow-blue-500/10 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer disabled:opacity-50 disabled:hover:translate-y-0"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Đang lưu bài viết...</span>
                </>
              ) : (
                <span>Lưu thay đổi</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditPostModal;
