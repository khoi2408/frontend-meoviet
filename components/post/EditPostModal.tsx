'use client';

import React, { useState, useRef } from 'react';
import { X, ImageIcon, Trash2, PenSquare } from 'lucide-react';
import { Post } from '@/types';
import { useCategories } from '@/hooks/useCategories';
import { MultiSelect } from '@/components/ui/MultiSelect';
import { PostMedia } from './PostMedia';

interface EditPostModalProps {
  isOpen: boolean;
  onClose: () => void;
  post: Post;
  onUpdate: (postId: string, categories: string[], content: string, media: string[]) => void;
}

export function EditPostModal({ isOpen, onClose, post, onUpdate }: EditPostModalProps) {
  const categoriesList = useCategories();
  const [content, setContent] = useState(post.content);
  const [selectedCats, setSelectedCats] = useState<string[]>(post.categories);
  const [mediaUrls, setMediaUrls] = useState<string[]>(post.media || []);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // Filter out "Tất cả" from categories options
  const categoriesOptions = categoriesList
    .filter(c => c.slug !== 'tat-ca')
    .map(c => c.name);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const urls: string[] = [];
    for (let i = 0; i < files.length; i++) {
      urls.push(URL.createObjectURL(files[i]));
    }
    setMediaUrls(prev => [...prev, ...urls]);
  };

  const handleClearMedia = () => {
    setMediaUrls([]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    if (selectedCats.length === 0) {
      alert('Vui lòng chọn ít nhất một thể loại.');
      return;
    }
    onUpdate(post.id, selectedCats, content, mediaUrls);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose} 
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
            onClick={onClose}
            className="p-1.5 text-neutral-400 dark:text-neutral-500 hover:text-neutral-600 dark:hover:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/40 rounded-xl transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Form Scroll area */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto pr-1 space-y-5 no-scrollbar">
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
              className="w-full bg-neutral-50 dark:bg-neutral-800/20 hover:bg-neutral-100/30 border border-neutral-200 dark:border-neutral-700/50 focus:border-[#2065D1] dark:focus:border-blue-500 rounded-xl p-3 text-sm text-neutral-800 dark:text-white placeholder-neutral-400 focus:outline-none transition-all duration-300 font-sans resize-y min-h-[100px]"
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
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1.5 px-3 py-2 border border-neutral-200 dark:border-neutral-700 hover:border-blue-200 dark:hover:border-blue-900/50 hover:bg-neutral-50 dark:hover:bg-neutral-800/40 rounded-xl font-sans font-semibold text-xs text-neutral-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 cursor-pointer"
              >
                <ImageIcon className="w-4 h-4 text-blue-500" />
                <span>Thêm Ảnh & Video</span>
              </button>
            </div>

            {mediaUrls.length > 0 && (
              <button
                type="button"
                onClick={handleClearMedia}
                className="flex items-center gap-1 px-2.5 py-1.5 text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl font-sans font-semibold text-[11px] transition-colors duration-200 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Xóa tất cả ảnh</span>
              </button>
            )}
          </div>

          {/* Media Grid Preview */}
          {mediaUrls.length > 0 && (
            <div className="border-t border-dashed border-neutral-100 dark:border-neutral-800 pt-4">
              <p className="text-[10px] font-sans font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider mb-2">Xem trước bố cục ảnh</p>
              <PostMedia media={mediaUrls} />
            </div>
          )}

          {/* Action buttons footer */}
          <div className="flex gap-3 pt-4 border-t border-neutral-100 dark:border-gray-800/80 justify-end shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-600 dark:text-gray-300 rounded-xl font-sans font-bold transition-all duration-300 cursor-pointer"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              disabled={!content.trim() || selectedCats.length === 0}
              className="px-5 py-2.5 bg-[#2065D1] hover:bg-blue-700 text-white rounded-xl font-sans font-bold text-xs shadow-md shadow-blue-500/10 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer disabled:opacity-50 disabled:hover:translate-y-0"
            >
              Lưu thay đổi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
