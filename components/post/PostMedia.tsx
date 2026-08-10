'use client';

import React, { useState } from 'react';
import { Play, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface PostMediaProps {
  media: string[];
}

export function PostMedia({ media }: PostMediaProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  if (!media || media.length === 0) return null;

  const count = media.length;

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

  const handleMediaClick = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedIdx(index);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx === null) return;
    setSelectedIdx((prev) => (prev !== null && prev > 0 ? prev - 1 : count - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx === null) return;
    setSelectedIdx((prev) => (prev !== null && prev < count - 1 ? prev + 1 : 0));
  };

  const renderMediaItem = (url: string, index: number, containerClass: string) => {
    const video = isVideo(url);
    return (
      <div
        key={url + index}
        onClick={(e) => handleMediaClick(index, e)}
        className={`relative overflow-hidden group cursor-pointer ${containerClass}`}
      >
        {video ? (
          <div className="w-full h-full bg-neutral-900 flex items-center justify-center relative">
            <video
              src={url}
              preload="metadata"
              className="w-full h-full object-cover opacity-80"
              muted
              playsInline
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center text-blue-600 shadow-md group-hover:scale-110 transition-transform duration-300">
                <Play className="w-5 h-5 fill-current" />
              </div>
            </div>
          </div>
        ) : (
          <img
            src={url}
            alt={`Media ${index + 1}`}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500 bg-neutral-50"
            loading="lazy"
          />
        )}
      </div>
    );
  };

  const renderMorePlusLastItem = (index: number) => {
    const url = media[index];
    const video = isVideo(url);
    return (
      <div
        onClick={(e) => handleMediaClick(index, e)}
        className="relative overflow-hidden w-full h-full cursor-pointer group"
      >
        {video ? (
          <video
            src={url}
            preload="metadata"
            className="w-full h-full object-cover opacity-80"
            muted
            playsInline
          />
        ) : (
          <img
            src={url}
            alt="More media"
            className="w-full h-full object-cover bg-neutral-50 group-hover:scale-[1.02] transition-transform duration-500"
          />
        )}
        <div className="absolute inset-0 bg-neutral-900/60 backdrop-blur-[2px] flex items-center justify-center text-white font-sans font-bold text-2xl md:text-3xl">
          +{count - index}
        </div>
      </div>
    );
  };

  return (
    <>
      {count === 1 && (
        <div className="mt-4 rounded-2xl overflow-hidden border-neutral-100 max-h-[400px]">
          {renderMediaItem(media[0], 0, "w-full h-full aspect-video md:aspect-[4/3]")}
        </div>
      )}

      {count === 2 && (
        <div className="mt-4 grid grid-cols-2 gap-1 rounded-2xl overflow-hidden border-neutral-100">
          {media.map((url, idx) => renderMediaItem(url, idx, "aspect-[4/3] h-full"))}
        </div>
      )}

      {count === 3 && (
        <div className="mt-4 grid grid-cols-3 gap-1 rounded-2xl overflow-hidden border-neutral-100">
          {renderMediaItem(media[0], 0, "col-span-2 aspect-[4/3] h-full")}
          <div className="flex flex-col gap-1 h-full">
            {renderMediaItem(media[1], 1, "flex-1 aspect-square md:aspect-[4/3]")}
            {renderMediaItem(media[2], 2, "flex-1 aspect-square md:aspect-[4/3]")}
          </div>
        </div>
      )}

      {count === 4 && (
        <div className="mt-4 grid grid-cols-2 gap-1 rounded-2xl overflow-hidden border-neutral-100 aspect-video">
          {renderMediaItem(media[0], 0, "w-full h-full")}
          {renderMediaItem(media[1], 1, "w-full h-full")}
          {renderMediaItem(media[2], 2, "w-full h-full")}
          {renderMediaItem(media[3], 3, "w-full h-full")}
        </div>
      )}

      {count >= 5 && (
        <div className="mt-4 grid grid-cols-2 gap-1 rounded-2xl overflow-hidden border-neutral-100 aspect-square">
          {/* Left Column: 2 items */}
          <div className="grid grid-rows-2 gap-1 h-full min-h-0">
            {renderMediaItem(media[0], 0, "w-full h-full")}
            {renderMediaItem(media[1], 1, "w-full h-full")}
          </div>
          {/* Right Column: 3 items */}
          <div className="grid grid-rows-3 gap-1 h-full min-h-0">
            {renderMediaItem(media[2], 2, "w-full h-full")}
            {renderMediaItem(media[3], 3, "w-full h-full")}
            {count === 5 
              ? renderMediaItem(media[4], 4, "w-full h-full") 
              : renderMorePlusLastItem(4)
            }
          </div>
        </div>
      )}

      {/* Lightbox Modal Overlay */}
      {selectedIdx !== null && (
        <div
          className="fixed inset-0 bg-neutral-950/95 z-[999] flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedIdx(null)}
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedIdx(null)}
            aria-label="Đóng"
            className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-all duration-200 cursor-pointer z-[1000] border border-white/10"
            title="Đóng"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Nav arrows */}
          {count > 1 && (
            <>
              <button
                onClick={handlePrev}
                aria-label="Trước"
                className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-200 cursor-pointer z-[1000] border border-white/10"
                title="Trước"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Tiếp"
                className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-200 cursor-pointer z-[1000] border border-white/10"
                title="Tiếp"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Media Centerpiece */}
          <div
            className="relative max-w-full max-h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {isVideo(media[selectedIdx]) ? (
              <video
                src={media[selectedIdx]}
                controls
                autoPlay
                className="max-w-[95vw] max-h-[85vh] md:max-w-[85vw] rounded-xl object-contain shadow-2xl animate-in zoom-in-95 duration-300"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={media[selectedIdx]}
                alt={`Media Detail ${selectedIdx + 1}`}
                className="max-w-[95vw] max-h-[85vh] md:max-w-[85vw] rounded-xl object-contain shadow-2xl select-none animate-in zoom-in-95 duration-300"
              />
            )}

            {/* Indicator badge */}
            {count > 1 && (
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-white/60 text-xs font-semibold font-mono tracking-wider">
                {selectedIdx + 1} / {count}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default PostMedia;
