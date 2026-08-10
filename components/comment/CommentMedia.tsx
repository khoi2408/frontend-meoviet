'use client';

import React, { useState } from 'react';
import { Play, X } from 'lucide-react';

interface CommentMediaProps {
  media?: string[];
}

export function CommentMedia({ media }: CommentMediaProps) {
  const [selectedUrl, setSelectedUrl] = useState<string | null>(null);

  if (!media || media.length === 0) return null;

  const isVideo = (url: string) => {
    if (!url) return false;
    const ext = url.split('.').pop()?.split('?')[0]?.toLowerCase();
    const videoExtensions = ['mp4', 'mov', 'webm', 'mkv', 'avi'];
    return (
      (ext && videoExtensions.includes(ext)) ||
      url.includes('video') ||
      url.includes('player')
    );
  };

  const handleMediaClick = (url: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedUrl(url);
  };

  return (
    <>
      <div className="flex gap-1.5 flex-wrap mt-2.5">
        {media.map((url, index) => {
          const video = isVideo(url);
          return (
            <div
              key={url + index}
              onClick={(e) => handleMediaClick(url, e)}
              className="relative w-20 h-20 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-700 cursor-pointer group shrink-0 bg-neutral-900"
            >
              {video ? (
                <div className="w-full h-full flex items-center justify-center relative">
                  <video
                    src={url}
                    preload="metadata"
                    className="w-full h-full object-cover opacity-80"
                    muted
                    playsInline
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                    <div className="w-7 h-7 rounded-full bg-white/90 flex items-center justify-center text-blue-600 shadow-md group-hover:scale-110 transition-transform duration-200">
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    </div>
                  </div>
                </div>
              ) : (
                <img
                  src={url}
                  alt="Comment attachment"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 bg-neutral-50"
                  loading="lazy"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal Overlay for Zooming Image/Video */}
      {selectedUrl && (
        <div
          className="fixed inset-0 bg-neutral-950/95 z-[999] flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedUrl(null)}
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedUrl(null)}
            aria-label="Đóng"
            className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-all duration-200 cursor-pointer z-[1000] border border-white/10"
            title="Đóng"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Media Centerpiece */}
          <div
            className="relative max-w-full max-h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {isVideo(selectedUrl) ? (
              <video
                src={selectedUrl}
                controls
                autoPlay
                className="max-w-[95vw] max-h-[85vh] md:max-w-[85vw] rounded-xl object-contain shadow-2xl animate-in zoom-in-95 duration-300"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={selectedUrl}
                alt="Comment Media Detail"
                className="max-w-[95vw] max-h-[85vh] md:max-w-[85vw] rounded-xl object-contain shadow-2xl select-none animate-in zoom-in-95 duration-300"
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default CommentMedia;
