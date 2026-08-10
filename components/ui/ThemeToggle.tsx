'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useTheme, Theme } from '@/components/ui/ThemeProvider';
import { BrandPawIcon } from '@/components/ui/CatIllustrations';

export function ThemeToggle() {
  const { theme, resolvedTheme, mounted, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Determine current paw color based on theme
  const getPawColor = (t: Theme, isDark: boolean) => {
    if (t === 'orange') return '#FF8A00';
    if (t === 'blue') return '#2065D1';
    return isDark ? '#FFFFFF' : '#111827';
  };

  const getToggleThemeClasses = (t: Theme | undefined) => {
    if (t === 'blue') return 'bg-[#EFF6FF] hover:bg-[#DBEAFE] border-[#BFDBFE] dark:bg-neutral-800/80 dark:border-neutral-700/60';
    if (t === 'black') return 'bg-neutral-100 dark:bg-neutral-800/80 hover:bg-neutral-200 dark:hover:bg-neutral-700/80 border-neutral-200 dark:border-neutral-700/60';
    return 'bg-[#FFF4E5] hover:bg-[#FFE5CB] border-[#FFE2C2] dark:bg-neutral-800/80 dark:border-neutral-700/60';
  };

  const isCurrentDark = resolvedTheme === 'black';

  return (
    <div className="relative shrink-0" ref={containerRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-10 h-10 md:w-11 md:h-11 rounded-full border transition-all duration-300 cursor-pointer flex items-center justify-center shadow-xs shrink-0 ${getToggleThemeClasses(resolvedTheme)}`}
        title="Chọn chủ đề"
      >
        {resolvedTheme ? (
          <BrandPawIcon className="w-5 h-5 transition-transform duration-300 hover:scale-110" fill={getPawColor(resolvedTheme, isCurrentDark)} />
        ) : (
          <div className="w-5 h-5 rounded-full bg-primary/20 animate-pulse" />
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-32 rounded-xl bg-white dark:bg-[#161F30] border border-gray-200/50 dark:border-neutral-700/30 shadow-lg p-1 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          {(['orange', 'blue', 'black'] as Theme[]).map((t) => {
            const label = t === 'orange' ? 'Cam' : t === 'blue' ? 'Xanh' : 'Đen';
            const optionColor = getPawColor(t, isCurrentDark);
            return (
              <button
                key={t}
                onClick={() => {
                  setTheme(t);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer text-left ${
                  theme === t
                    ? 'bg-gray-100 dark:bg-neutral-800 text-text-main'
                    : 'text-text-sub hover:bg-gray-50 dark:hover:bg-neutral-800/50'
                }`}
              >
                <BrandPawIcon 
                  className="w-4 h-4 shrink-0 transition-transform" 
                  fill={optionColor} 
                />
                <span style={{ color: optionColor }}>{label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ThemeToggle;
