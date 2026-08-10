'use client';

import React from 'react';
import { useTheme } from '@/components/ui/ThemeProvider';
import { useProcessedImage } from '@/hooks/useProcessedImage';
import blackCat3 from '@/assets/images/common/black-cat-3.png';
import blackCat4 from '@/assets/images/common/black-cat-4.png';
import orangeCat3 from '@/assets/images/common/orange-cat-3.png';
import orangeCat4 from '@/assets/images/common/orange-cat-4.png';
import blueCat3 from '@/assets/images/common/blue-cat-3.png';
import blueCat4 from '@/assets/images/common/blue-cat-4.png';

function getCatColors(theme: 'orange' | 'blue' | 'black') {
  switch (theme) {
    case 'blue':
      return {
        body: '#2065D1',
        accent: '#4F8EF7',
        eyes: '#1C2B44',
        belly: '#EBF3FE',
        stroke: '#1C2B44',
        blush: '#FFC0CB',
      };
    case 'black':
      return {
        body: '#212B36',
        accent: '#3B82F6',
        eyes: '#FBBF24',
        belly: '#454F5B',
        stroke: '#0B0F19',
        blush: '#FFB6C1',
      };
    case 'orange':
    default:
      return {
        body: '#FF8A00',
        accent: '#FFA726',
        eyes: '#4F3C28',
        belly: '#FFF9E6',
        stroke: '#3D2D1B',
        blush: '#FFA07A',
      };
  }
}

// 1. Reading Cat
export function ReadingCat({ className = 'w-32 h-32' }: { className?: string }) {
  const { resolvedTheme } = useTheme();

  if (!resolvedTheme) return <div className={`${className} rounded-2xl bg-gray-100/50 dark:bg-neutral-800/40 animate-pulse`} />;

  const c = getCatColors(resolvedTheme);

  return (
    <svg viewBox="0 0 120 120" className={`${className} transition-all duration-300`} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background soft glow shadow */}
      <circle cx="60" cy="95" rx="40" ry="8" fill="rgba(0,0,0,0.06)" />
      
      {/* Tail - Waving animate */}
      <path
        d="M20 90 C 10 90, 5 70, 8 60 C 10 55, 18 55, 16 65 C 14 75, 20 80, 28 82"
        stroke={c.body}
        strokeWidth="7"
        strokeLinecap="round"
        className="animate-tail-wag"
      />
      
      {/* Body */}
      <path
        d="M35 95 C 30 75, 40 50, 60 50 C 80 50, 90 75, 85 95 Z"
        fill={c.body}
        stroke={c.stroke}
        strokeWidth="3.5"
      />
      <path d="M48 95 C 45 80, 75 80, 72 95 Z" fill={c.belly} />

      {/* Head */}
      <g className="animate-cat-breathe">
        {/* Ears */}
        <path d="M42 52 L 32 30 L 52 42 Z" fill={c.body} stroke={c.stroke} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M37 45 L 34 34 L 44 41 Z" fill={c.accent} />
        
        <path d="M78 52 L 88 30 L 68 42 Z" fill={c.body} stroke={c.stroke} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M83 45 L 86 34 L 76 41 Z" fill={c.accent} />

        {/* Head main circle */}
        <circle cx="60" cy="54" r="22" fill={c.body} stroke={c.stroke} strokeWidth="3.5" />
        
        {/* Cheeks belly details */}
        <path d="M44 54 C 44 64, 76 64, 76 54 Z" fill={c.belly} opacity="0.15" />
        
        {/* Eyes (animate blink) */}
        <circle cx="50" cy="50" r="2.5" fill={c.eyes} className="animate-cat-blink" />
        <circle cx="70" cy="50" r="2.5" fill={c.eyes} className="animate-cat-blink" />
        
        {/* Nose & Mouth */}
        <path d="M58 54 L 62 54 L 60 56 Z" fill={c.eyes} />
        <path d="M56 59 C 58 59, 60 58, 60 56 C 60 58, 62 59, 64 59" stroke={c.stroke} strokeWidth="1.5" strokeLinecap="round" />
        
        {/* Whiskers */}
        <line x1="32" y1="53" x2="22" y2="51" stroke={c.stroke} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="32" y1="56" x2="20" y2="56" stroke={c.stroke} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="88" y1="53" x2="98" y2="51" stroke={c.stroke} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="88" y1="56" x2="100" y2="56" stroke={c.stroke} strokeWidth="1.5" strokeLinecap="round" />
        
        {/* Blush */}
        <circle cx="43" cy="56" r="3" fill={c.blush} opacity="0.6" />
        <circle cx="77" cy="56" r="3" fill={c.blush} opacity="0.6" />
      </g>

      {/* Book (Cat Reading) */}
      <g transform="translate(40, 80)">
        {/* Book pages */}
        <path d="M 5 15 Q 20 8, 20 20 Q 20 8, 35 15 L 35 27 Q 20 20, 20 32 Q 20 20, 5 27 Z" fill="#FFFFFF" stroke={c.stroke} strokeWidth="2.5" />
        {/* Book cover */}
        <path d="M 3 17 L 3 29 Q 20 22, 20 34 Q 20 22, 37 29 L 37 17" fill="none" stroke={c.accent} strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Paws holding book */}
      <circle cx="46" cy="90" r="4.5" fill={c.belly} stroke={c.stroke} strokeWidth="2" />
      <circle cx="74" cy="90" r="4.5" fill={c.belly} stroke={c.stroke} strokeWidth="2" />
    </svg>
  );
}

// 2. Coding Cat
export function CodingCat({ className = 'w-32 h-32' }: { className?: string }) {
  const { resolvedTheme } = useTheme();

  if (!resolvedTheme) return <div className={`${className} rounded-2xl bg-gray-100/50 dark:bg-neutral-800/40 animate-pulse`} />;

  const c = getCatColors(resolvedTheme);

  return (
    <svg viewBox="0 0 120 120" className={`${className} transition-all duration-300`} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="100" rx="42" ry="6" fill="rgba(0,0,0,0.06)" />
      
      {/* Body */}
      <path d="M35 100 C 30 75, 42 55, 60 55 C 78 55, 90 75, 85 100 Z" fill={c.body} stroke={c.stroke} strokeWidth="3.5" />
      <path d="M48 100 C 45 82, 75 82, 72 100 Z" fill={c.belly} />

      {/* Head */}
      <g className="animate-cat-breathe">
        {/* Ears */}
        <path d="M42 52 L 30 32 L 50 44 Z" fill={c.body} stroke={c.stroke} strokeWidth="3" strokeLinejoin="round" />
        <path d="M78 52 L 90 32 L 70 44 Z" fill={c.body} stroke={c.stroke} strokeWidth="3" strokeLinejoin="round" />

        {/* Head face */}
        <circle cx="60" cy="54" r="21" fill={c.body} stroke={c.stroke} strokeWidth="3.5" />
        
        {/* Cool dev glasses */}
        <rect x="42" y="46" width="14" height="10" rx="3" fill="none" stroke={c.accent} strokeWidth="2.5" />
        <rect x="64" y="46" width="14" height="10" rx="3" fill="none" stroke={c.accent} strokeWidth="2.5" />
        <line x1="56" y1="51" x2="64" y2="51" stroke={c.accent} strokeWidth="2.5" />

        {/* Nose & Mouth */}
        <path d="M58 60 L 62 60 L 60 62 Z" fill={c.eyes} />
        <path d="M57 64 C 59 64, 60 63, 60 62 C 60 63, 61 64, 63 64" stroke={c.stroke} strokeWidth="1.2" strokeLinecap="round" />
      </g>

      {/* Laptop */}
      <g transform="translate(32, 85)">
        {/* Laptop Screen */}
        <rect x="6" y="2" width="44" height="24" rx="4" fill="#1A1F2C" stroke={c.stroke} strokeWidth="2.5" />
        {/* Glowing code lines */}
        <line x1="12" y1="8" x2="26" y2="8" stroke={c.accent} strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="13" x2="34" y2="13" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="18" x2="20" y2="18" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        {/* Keyboard base */}
        <path d="M 2 26 L 54 26 L 50 32 L 6 32 Z" fill="#E2E8F0" stroke={c.stroke} strokeWidth="2.5" strokeLinejoin="round" />
      </g>

      {/* Paws Typing */}
      <circle cx="42" cy="94" r="4.5" fill={c.belly} stroke={c.stroke} strokeWidth="2" className="animate-bounce" style={{ animationDelay: '0.1s' }} />
      <circle cx="78" cy="94" r="4.5" fill={c.belly} stroke={c.stroke} strokeWidth="2" className="animate-bounce" style={{ animationDelay: '0.3s' }} />
    </svg>
  );
}

// 3. Sleeping Cat
export function SleepingCat({ className = 'w-32 h-32' }: { className?: string }) {
  const { resolvedTheme } = useTheme();

  if (!resolvedTheme) return <div className={`${className} rounded-2xl bg-gray-100/50 dark:bg-neutral-800/40 animate-pulse`} />;

  const c = getCatColors(resolvedTheme);

  return (
    <svg viewBox="0 0 120 120" className={`${className} transition-all duration-300`} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="85" r="30" fill="rgba(0,0,0,0.05)" />
      
      {/* Cushy Nest pillow */}
      <path d="M20 85 C 20 70, 100 70, 100 85 C 100 95, 20 95, 20 85 Z" fill={c.accent} opacity="0.3" stroke={c.stroke} strokeWidth="2.5" />
      
      {/* Tail curled */}
      <path d="M75 88 C 90 88, 95 72, 85 64" stroke={c.body} strokeWidth="7" strokeLinecap="round" />

      {/* Sleeping Cat body (curled up circle) */}
      <circle cx="58" cy="80" r="22" fill={c.body} stroke={c.stroke} strokeWidth="3" className="animate-cat-breathe" />
      
      {/* Head tucked in */}
      <g transform="translate(10, 5)">
        <circle cx="38" cy="72" r="14" fill={c.body} stroke={c.stroke} strokeWidth="3" />
        
        {/* Closed sleeping eyes */}
        <path d="M 28 72 Q 32 75, 34 72" stroke={c.eyes} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M 42 72 Q 46 75, 48 72" stroke={c.eyes} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        
        {/* Ears */}
        <path d="M28 62 L 20 50 L 32 58 Z" fill={c.body} stroke={c.stroke} strokeWidth="2" />
        <path d="M48 62 L 56 50 L 44 58 Z" fill={c.body} stroke={c.stroke} strokeWidth="2" />
      </g>

      {/* ZZZ animations */}
      <text x="80" y="40" fill={c.body} fontSize="10" fontWeight="bold" opacity="0.8" className="animate-pulse" style={{ animationDuration: '2s' }}>Z</text>
      <text x="88" y="32" fill={c.accent} fontSize="14" fontWeight="bold" opacity="0.6" className="animate-pulse" style={{ animationDuration: '3s' }}>Z</text>
    </svg>
  );
}

// 4. Waving Cat (Hello / Welcome)
export function WavingCat({ className = 'w-32 h-32' }: { className?: string }) {
  const { resolvedTheme } = useTheme();

  if (!resolvedTheme) return <div className={`${className} rounded-2xl bg-gray-100/50 dark:bg-neutral-800/40 animate-pulse`} />;

  const c = getCatColors(resolvedTheme);

  return (
    <svg viewBox="0 0 120 120" className={`${className} transition-all duration-300`} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="98" rx="40" ry="7" fill="rgba(0,0,0,0.06)" />
      
      {/* Body */}
      <path d="M35 98 C 30 75, 42 55, 60 55 C 78 55, 90 75, 85 98 Z" fill={c.body} stroke={c.stroke} strokeWidth="3.5" />
      <path d="M48 98 C 45 80, 75 80, 72 98 Z" fill={c.belly} />

      {/* Left arm waving */}
      <path
        d="M 28 75 C 16 65, 12 40, 24 35 C 32 32, 38 52, 34 65"
        fill={c.body}
        stroke={c.stroke}
        strokeWidth="3.5"
        strokeLinejoin="round"
        className="animate-bounce"
        style={{ transformOrigin: '32px 65px' }}
      />
      
      {/* Head */}
      <g className="animate-cat-breathe">
        {/* Ears */}
        <path d="M42 52 L 32 30 L 52 42 Z" fill={c.body} stroke={c.stroke} strokeWidth="3" strokeLinejoin="round" />
        <path d="M78 52 L 88 30 L 68 42 Z" fill={c.body} stroke={c.stroke} strokeWidth="3" strokeLinejoin="round" />

        {/* Head face */}
        <circle cx="60" cy="54" r="22" fill={c.body} stroke={c.stroke} strokeWidth="3.5" />
        
        {/* Eyes */}
        <circle cx="50" cy="50" r="2.5" fill={c.eyes} className="animate-cat-blink" />
        <circle cx="70" cy="50" r="2.5" fill={c.eyes} className="animate-cat-blink" />

        {/* Nose & Mouth */}
        <path d="M58 54 L 62 54 L 60 56 Z" fill={c.eyes} />
        <path d="M56 59 C 58 59, 60 58, 60 56 C 60 58, 62 59, 64 59" stroke={c.stroke} strokeWidth="1.5" strokeLinecap="round" />
        
        {/* Blush */}
        <circle cx="43" cy="56" r="3.5" fill={c.blush} opacity="0.6" />
        <circle cx="77" cy="56" r="3.5" fill={c.blush} opacity="0.6" />
      </g>
      
      {/* Right arm sitting */}
      <path d="M85 75 C 92 78, 94 92, 82 92" fill={c.body} stroke={c.stroke} strokeWidth="3.5" />
    </svg>
  );
}

// 5. Drinking Milk Cat
export function DrinkingMilkCat({ className = 'w-32 h-32' }: { className?: string }) {
  const { resolvedTheme } = useTheme();

  if (!resolvedTheme) return <div className={`${className} rounded-2xl bg-gray-100/50 dark:bg-neutral-800/40 animate-pulse`} />;

  const c = getCatColors(resolvedTheme);

  return (
    <svg viewBox="0 0 120 120" className={`${className} transition-all duration-300`} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="98" rx="40" ry="7" fill="rgba(0,0,0,0.06)" />
      
      {/* Body */}
      <path d="M35 98 C 30 75, 42 55, 60 55 C 78 55, 90 75, 85 98 Z" fill={c.body} stroke={c.stroke} strokeWidth="3.5" />
      <path d="M48 98 C 45 80, 75 80, 72 98 Z" fill={c.belly} />

      {/* Head */}
      <g className="animate-cat-breathe">
        {/* Ears */}
        <path d="M42 52 L 32 30 L 52 42 Z" fill={c.body} stroke={c.stroke} strokeWidth="3.5" />
        <path d="M78 52 L 88 30 L 68 42 Z" fill={c.body} stroke={c.stroke} strokeWidth="3.5" />

        {/* Head face */}
        <circle cx="60" cy="54" r="22" fill={c.body} stroke={c.stroke} strokeWidth="3.5" />
        
        {/* Happy closed eyes */}
        <path d="M 46 50 Q 50 46, 54 50" stroke={c.eyes} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M 66 50 Q 70 46, 74 50" stroke={c.eyes} strokeWidth="2.5" strokeLinecap="round" fill="none" />

        {/* Blush */}
        <circle cx="43" cy="56" r="3" fill={c.blush} opacity="0.6" />
        <circle cx="77" cy="56" r="3" fill={c.blush} opacity="0.6" />
      </g>

      {/* Milk Bowl */}
      <g transform="translate(42, 85)">
        <path d="M 2 6 L 34 6 C 34 18, 2 18, 2 6 Z" fill="#FFFFFF" stroke={c.stroke} strokeWidth="2.5" />
        <path d="M 4 8 L 32 8 C 32 14, 4 14, 4 8 Z" fill="#F3F4F6" />
        <path d="M 8 10 L 28 10 C 28 12, 8 12, 8 10 Z" fill={c.accent} opacity="0.4" />
      </g>
    </svg>
  );
}

// 6. Cat holding fish
export function LoveCat({ className = 'w-32 h-32' }: { className?: string }) {
  const { resolvedTheme } = useTheme();

  if (!resolvedTheme) return <div className={`${className} rounded-2xl bg-gray-100/50 dark:bg-neutral-800/40 animate-pulse`} />;

  const c = getCatColors(resolvedTheme);

  return (
    <svg viewBox="0 0 120 120" className={`${className} transition-all duration-300`} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="98" rx="40" ry="7" fill="rgba(0,0,0,0.06)" />
      
      {/* Body */}
      <path d="M35 98 C 30 75, 42 55, 60 55 C 78 55, 90 75, 85 98 Z" fill={c.body} stroke={c.stroke} strokeWidth="3.5" />
      <path d="M48 98 C 45 80, 75 80, 72 98 Z" fill={c.belly} />

      {/* Head */}
      <g className="animate-cat-breathe">
        <path d="M42 52 L 32 30 L 52 42 Z" fill={c.body} stroke={c.stroke} strokeWidth="3" />
        <path d="M78 52 L 88 30 L 68 42 Z" fill={c.body} stroke={c.stroke} strokeWidth="3" />
        <circle cx="60" cy="54" r="22" fill={c.body} stroke={c.stroke} strokeWidth="3.5" />
        <circle cx="50" cy="50" r="2.5" fill={c.eyes} className="animate-cat-blink" />
        <circle cx="70" cy="50" r="2.5" fill={c.eyes} className="animate-cat-blink" />
        <circle cx="43" cy="56" r="3" fill={c.blush} opacity="0.6" />
        <circle cx="77" cy="56" r="3" fill={c.blush} opacity="0.6" />
      </g>

      {/* Big Red Heart (Cat holding heart) */}
      <path
        d="M60 92 C 60 92, 40 76, 40 68 C 40 62, 48 58, 60 68 C 72 58, 80 62, 80 68 C 80 76, 60 92, 60 92 Z"
        fill="#EF4444"
        stroke={c.stroke}
        strokeWidth="2.5"
        className="animate-pulse"
      />

      {/* Paws holding heart */}
      <circle cx="44" cy="74" r="4.5" fill={c.belly} stroke={c.stroke} strokeWidth="2" />
      <circle cx="76" cy="74" r="4.5" fill={c.belly} stroke={c.stroke} strokeWidth="2" />
    </svg>
  );
}

// 7. Paw Icon Component
export function PawIcon({ className = 'w-5 h-5 text-primary' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <circle cx="6.5" cy="9.5" r="2.5" />
      <circle cx="12" cy="6.5" r="3" />
      <circle cx="17.5" cy="9.5" r="2.5" />
      <path d="M12 11.5 C9 11.5, 6.5 13.5, 6.5 16.5 C 6.5 19.5, 9 21.5, 12 21.5 C 15 21.5, 17.5 19.5, 17.5 16.5 C 17.5 13.5, 15 11.5, 12 11.5 Z" />
    </svg>
  );
}

// 8. Fish Bone Icon Component
export function FishBoneIcon({ className = 'w-5 h-5 text-primary' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" xmlns="http://www.w3.org/2000/svg">
      {/* Main spine */}
      <line x1="3" y1="12" x2="20" y2="12" />
      {/* Ribs */}
      <line x1="7" y1="7" x2="7" y2="17" />
      <line x1="11" y1="8" x2="11" y2="16" />
      <line x1="15" y1="9" x2="15" y2="15" />
      {/* Tail */}
      <path d="M3 8 L8 12 L3 16 Z" fill="currentColor" />
      {/* Head */}
      <path d="M20 12 C 20 10, 23 10, 23 12 C 23 14, 20 14, 20 12 Z" fill="currentColor" />
    </svg>
  );
}

// 9. Floating Paw prints animation helper
export function FloatingPawsDecoration() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none opacity-30">
      <div className="absolute top-[20%] left-[8%] animate-float-paw" style={{ animationDelay: '0s' }}>
        <PawIcon className="w-6 h-6 text-primary" />
      </div>
      <div className="absolute top-[60%] left-[5%] animate-float-paw" style={{ animationDelay: '1.5s' }}>
        <PawIcon className="w-5 h-5 text-accent" />
      </div>
      <div className="absolute top-[40%] right-[8%] animate-float-paw" style={{ animationDelay: '0.8s' }}>
        <PawIcon className="w-6 h-6 text-primary" />
      </div>
      <div className="absolute top-[75%] right-[5%] animate-float-paw" style={{ animationDelay: '2.3s' }}>
        <PawIcon className="w-5 h-5 text-accent" />
      </div>
    </div>
  );
}

// 10. Brand Paw Icon Component matching PawIcon.svg paths
export function BrandPawIcon({ className = 'w-6 h-6', fill }: { className?: string; fill?: string }) {
  return (
    <svg
      viewBox="0 0 595.276 841.89"
      fillRule="evenodd"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g transform="translate(269.81467,-650.62904)">
        <path
          fill={fill || 'currentColor'}
          stroke="none"
          d="m -126.267,1038.85 c 22.737,50.44 15.792,102.75 -15.51,116.87 -31.303,14.12 -75.11,-15.31 -97.845,-65.74 -22.737,-50.43 -15.793,-102.745 15.51,-116.863 31.303,-14.114 75.108,15.317 97.845,65.733 z"
        />
        <path
          fill={fill || 'currentColor'}
          stroke="none"
          d="m 183.155,1038.85 c -22.738,50.44 -15.793,102.75 15.512,116.87 31.303,14.12 75.106,-15.31 97.846,-65.74 22.734,-50.43 15.789,-102.745 -15.513,-116.863 -31.301,-14.114 -75.108,15.317 -97.845,65.733 z"
        />
        <path
          fill={fill || 'currentColor'}
          stroke="none"
          d="m 6.7856,937.757 c 11.6548,54.069 -6.1108,103.763 -39.6787,111.003 -33.5654,7.23 -70.2249,-30.74 -81.8779,-84.804 -11.653,-54.068 6.112,-103.764 39.6792,-110.997 33.5669,-7.236 70.2246,30.729 81.8774,84.798 z"
        />
        <path
          fill={fill || 'currentColor'}
          stroke="none"
          d="m 49.2676,937.803 c -11.6446,54.068 6.1084,103.767 39.6738,110.997 33.5676,7.24 70.2256,-30.73 81.8776,-84.797 11.654,-54.069 -6.109,-103.765 -39.678,-110.998 -33.5678,-7.234 -70.225,30.729 -81.8734,84.798 z"
        />
        <path
          fill={fill || 'currentColor'}
          stroke="none"
          d="m -35.2275,1118.5 c -8.1924,14.15 -46.1563,60.99 -72.4145,76.97 -26.256,15.98 -58.792,39.38 -53.332,93.11 5.457,53.74 60.575,76.74 96.8597,74.7 36.2867,-2.03 104.6993,-8.71 153.543,-1.94 48.8413,6.77 110.4863,1.64 124.9223,-49.81 14.436,-51.45 -17.85,-84.23 -43.044,-102.83 -25.193,-18.59 -67.265,-74.2 -80.2269,-99.73 -12.96,-25.52 -78.9268,-72.26 -126.3076,9.53 z"
        />
      </g>
    </svg>
  );
}

// 11. Left Footer Stretching Cat next to a flowerpot
export function FooterCatLeft({ className = 'w-32 h-20' }: { className?: string }) {
  const { resolvedTheme } = useTheme();
  const rawImage = resolvedTheme === 'black' ? blackCat3 : resolvedTheme === 'blue' ? blueCat3 : orangeCat3;
  const processedSrc = useProcessedImage(rawImage.src);

  if (!resolvedTheme) return <div className={`${className} rounded-2xl bg-gray-100/50 dark:bg-neutral-800/40 animate-pulse`} />;

  return (
    <img
      src={processedSrc}
      alt="Footer Cat Left"
      className={`${className} object-contain`}
    />
  );
}

// 12. Right Footer Cat playing with yarn ball
export function FooterCatRight({ className = 'w-32 h-20' }: { className?: string }) {
  const { resolvedTheme } = useTheme();
  const rawImage = resolvedTheme === 'black' ? blackCat4 : resolvedTheme === 'blue' ? blueCat4 : orangeCat4;
  const processedSrc = useProcessedImage(rawImage.src);

  if (!resolvedTheme) return <div className={`${className} rounded-2xl bg-gray-100/50 dark:bg-neutral-800/40 animate-pulse`} />;

  return (
    <img
      src={processedSrc}
      alt="Footer Cat Right"
      className={`${className} object-contain`}
    />
  );
}
