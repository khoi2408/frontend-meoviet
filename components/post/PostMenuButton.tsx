'use client';

import React, { useState, useRef, useEffect } from 'react';
import { MoreHorizontal, Bookmark, EyeOff, Edit, Trash2 } from 'lucide-react';
import { Post, User } from '@/types';
import { ConfirmationModal } from '@/components/ui/ConfirmationModal';

interface PostMenuButtonProps {
  post: Post;
  currentUser: User | null;
  hasSaved: boolean;
  onSave: (id: string) => void;
  onHide: (id: string) => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function PostMenuButton({
  post,
  currentUser,
  hasSaved,
  onSave,
  onHide,
  onEdit,
  onDelete,
}: PostMenuButtonProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showHideConfirm, setShowHideConfirm] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isAuthor = currentUser && post.user.id === currentUser.id;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="p-2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/40 rounded-xl transition-colors duration-300 cursor-pointer"
        title="Tùy chọn"
      >
        <MoreHorizontal className="w-5 h-5" />
      </button>

      {menuOpen && (
        <div className="absolute right-0 mt-1 w-48 rounded-xl bg-white dark:bg-[#212B36] border border-neutral-100 dark:border-gray-800 shadow-xl p-1 z-10 animate-in fade-in slide-in-from-top-2 duration-150">
          {/* Options for all authenticated users except author */}
          {!isAuthor && (
            <>
              <button
                onClick={() => {
                  onSave(post.id);
                  setMenuOpen(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 text-neutral-700 dark:text-gray-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 rounded-lg transition-colors duration-150 text-left font-sans text-xs font-semibold cursor-pointer"
              >
                <Bookmark className={`w-4 h-4 ${hasSaved ? 'fill-blue-600 text-blue-600' : 'text-neutral-400'}`} />
                <span>{hasSaved ? 'Hủy lưu mẹo' : 'Lưu mẹo'}</span>
              </button>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  setShowHideConfirm(true);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors duration-150 text-left font-sans text-xs font-semibold cursor-pointer"
              >
                <EyeOff className="w-4 h-4 text-red-400" />
                <span>Ẩn bài viết này</span>
              </button>
            </>
          )}

          {/* Edit option (Author only) */}
          {isAuthor && (
            <button
              onClick={() => {
                setMenuOpen(false);
                onEdit();
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-neutral-700 dark:text-gray-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 rounded-lg transition-colors duration-150 text-left font-sans text-xs font-semibold cursor-pointer"
            >
              <Edit className="w-4 h-4 text-blue-500" />
              <span>Sửa bài viết</span>
            </button>
          )}

          {/* Delete option (Author or Admin) */}
          {(isAuthor || (currentUser && currentUser.role === 'ADMIN')) && (
            <button
              onClick={() => {
                setMenuOpen(false);
                setShowDeleteConfirm(true);
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors duration-150 text-left font-sans text-xs font-semibold cursor-pointer"
            >
              <Trash2 className="w-4 h-4 text-red-500" />
              <span>Xóa bài viết</span>
            </button>
          )}
        </div>
      )}

      <ConfirmationModal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={onDelete}
        title="Xóa bài viết?"
        message="Bạn có chắc chắn muốn xóa bài viết này không? Hành động này không thể hoàn tác và tất cả bình luận liên quan sẽ bị xóa."
        confirmText="Xóa bài"
        type="danger"
      />

      <ConfirmationModal
        isOpen={showHideConfirm}
        onClose={() => setShowHideConfirm(false)}
        onConfirm={() => onHide(post.id)}
        title="Ẩn bài viết?"
        message="Bạn có chắc chắn muốn ẩn bài viết này? Bạn sẽ không còn nhìn thấy bài viết này xuất hiện trên trang chủ nữa."
        confirmText="Ẩn bài"
        type="warning"
      />
    </div>
  );
}
