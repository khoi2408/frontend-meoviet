'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Image as ImageIcon, Video, X, Send, Loader2 } from 'lucide-react';
import { MediaService } from '@/services/media.service';

interface CommentEditorProps {
  onSubmit: (content: string, media: string[]) => void;
  onCancel?: () => void;
  initialContent?: string;
  initialMedia?: string[];
  placeholder?: string;
  submitLabel?: string;
  compact?: boolean;
}

interface MediaFile {
  file: File | null;
  previewUrl: string;
  type: 'image' | 'video';
  backendUrl: string | null;
  isExisting?: boolean;
}

const isVideoUrl = (url: string) => {
  if (!url) return false;
  const ext = url.split('.').pop()?.split('?')[0]?.toLowerCase();
  const videoExtensions = ['mp4', 'mov', 'webm', 'mkv', 'avi'];
  return (
    (ext && videoExtensions.includes(ext)) ||
    url.includes('video') ||
    url.includes('player')
  );
};

export function CommentEditor({
  onSubmit,
  onCancel,
  initialContent = '',
  initialMedia = [],
  placeholder = 'Viết bình luận...',
  submitLabel = 'Gửi',
  compact = false,
}: CommentEditorProps) {
  const [content, setContent] = useState(initialContent);
  const [selectedFile, setSelectedFile] = useState<MediaFile | null>(() => {
    if (initialMedia && initialMedia.length > 0) {
      const url = initialMedia[0];
      return {
        file: null,
        previewUrl: url,
        type: isVideoUrl(url) ? 'video' : 'image',
        backendUrl: url,
        isExisting: true,
      };
    }
    return null;
  });
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Clean up preview url on unmount or file change if created via URL.createObjectURL
  useEffect(() => {
    return () => {
      if (selectedFile && !selectedFile.isExisting) {
        URL.revokeObjectURL(selectedFile.previewUrl);
      }
    };
  }, [selectedFile]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Revoke previous URL if any local preview
    if (selectedFile && !selectedFile.isExisting) {
      URL.revokeObjectURL(selectedFile.previewUrl);
    }

    const previewUrl = URL.createObjectURL(file);
    const type = file.type.startsWith('video/') ? 'video' : 'image';

    setSelectedFile({
      file,
      previewUrl,
      type,
      backendUrl: null,
      isExisting: false,
    });
    setUploadError(null);
    setIsUploading(true);

    try {
      const result = await MediaService.uploadComment(file);
      setSelectedFile(prev => {
        if (!prev || prev.file !== file) return prev;
        return {
          ...prev,
          backendUrl: result.url,
        };
      });
    } catch (err: any) {
      console.error('Comment media upload error:', err);
      setUploadError(err.message || 'Lỗi khi tải ảnh/video lên.');
      setSelectedFile(null);
      URL.revokeObjectURL(previewUrl);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleRemoveMedia = () => {
    if (selectedFile && !selectedFile.isExisting) {
      URL.revokeObjectURL(selectedFile.previewUrl);
    }
    setSelectedFile(null);
    setUploadError(null);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (isUploading) return;
    if (!content.trim() && !selectedFile?.backendUrl) return;

    const mediaUrls = selectedFile?.backendUrl ? [selectedFile.backendUrl] : [];
    onSubmit(content, mediaUrls);
    if (!onCancel) {
      setContent('');
      if (selectedFile && !selectedFile.isExisting) {
        URL.revokeObjectURL(selectedFile.previewUrl);
      }
      setSelectedFile(null);
    }
  };

  return (
    <form
      onSubmit={handleSend}
      className={`bg-neutral-50 rounded-2xl p-3 border border-neutral-100 flex flex-col gap-3 ${
        compact ? 'mt-2' : 'mt-4'
      }`}
    >
      <textarea
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder={placeholder}
        rows={compact ? 2 : 2}
        className="w-full bg-transparent resize-none font-sans text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none min-h-[48px]"
      />

      {/* Preview container */}
      {selectedFile && (
        <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-900/10">
          {selectedFile.type === 'image' ? (
            <img src={selectedFile.previewUrl} alt="preview" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-neutral-950 flex items-center justify-center relative">
              <video src={selectedFile.previewUrl} className="w-full h-full object-cover opacity-80" />
              <Video className="w-6 h-6 text-white absolute" />
            </div>
          )}
          {isUploading && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <Loader2 className="w-5 h-5 text-white animate-spin" />
            </div>
          )}
          <button
            type="button"
            disabled={isUploading}
            onClick={handleRemoveMedia}
            className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center cursor-pointer disabled:opacity-50 z-10"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {uploadError && (
        <p className="text-red-500 text-[11px] font-sans font-medium px-1">
          {uploadError}
        </p>
      )}

      {/* Editor footer actions */}
      <div className="flex items-center justify-between border-t border-neutral-100/60 pt-2.5">
        <div className="flex items-center gap-1">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*,video/*"
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-2 text-neutral-500 hover:text-blue-600 hover:bg-white rounded-xl transition-all duration-300 cursor-pointer"
            title="Thêm ảnh/video"
          >
            <ImageIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-3.5 py-1.5 text-neutral-500 hover:text-neutral-700 hover:bg-neutral-200/50 rounded-xl font-sans font-semibold text-xs transition-all duration-200 cursor-pointer"
            >
              Hủy
            </button>
          )}
          <button
            type="submit"
            disabled={isUploading || (!content.trim() && !selectedFile?.backendUrl)}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white rounded-xl font-sans font-semibold text-xs hover:bg-blue-700 disabled:opacity-40 disabled:hover:bg-blue-600 hover:-translate-y-0.5 disabled:translate-y-0 shadow-sm transition-all duration-300 cursor-pointer"
          >
            <span>{submitLabel}</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </form>
  );
}

export default CommentEditor;
