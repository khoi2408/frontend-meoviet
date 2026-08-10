'use client';

import React from 'react';
import { 
  Home, 
  Heart, 
  Bookmark, 
  FileText, 
  Sparkles, 
  Scroll, 
  Utensils, 
  HeartPulse, 
  Leaf, 
  Droplet, 
  Cpu, 
  Car, 
  Tv, 
  Coins, 
  GraduationCap, 
  Briefcase, 
  FolderTree, 
  X 
} from 'lucide-react';
import { Category } from '@/types';
import { useTheme } from '@/components/ui/ThemeProvider';
import { useProcessedImage } from '@/hooks/useProcessedImage';
import blackCat1 from '@/assets/images/common/black-cat-1.png';
import blackCat5 from '@/assets/images/common/black-cat-5.png';
import orangeCat1 from '@/assets/images/common/orange-cat-1.png';
import blueCat1 from '@/assets/images/common/blue-cat-1.png';

interface LeftSidebarProps {
  activeTab: 'home' | 'saved' | 'my-posts' | 'liked';
  setActiveTab: (tab: 'home' | 'saved' | 'my-posts' | 'liked') => void;
  isAuthenticated: boolean;
  categories: Category[];
  selectedCategories: string[];
  setSelectedCategories: (categories: string[]) => void;
  // Mobile drawer props
  isOpen?: boolean;
  onClose?: () => void;
}

export function LeftSidebar({ 
  activeTab, 
  setActiveTab, 
  isAuthenticated, 
  categories, 
  selectedCategories, 
  setSelectedCategories,
  isOpen = false,
  onClose
}: LeftSidebarProps) {
  const { resolvedTheme, mounted } = useTheme();
  const [isNight, setIsNight] = React.useState(false);

  React.useEffect(() => {
    const checkNighttime = () => {
      const hour = new Date().getHours();
      setIsNight(hour >= 18 || hour < 5);
    };
    checkNighttime();
    const interval = setInterval(checkNighttime, 60000);
    return () => clearInterval(interval);
  }, []);

  const rawImage = resolvedTheme === 'blue'
    ? blueCat1
    : resolvedTheme === 'black'
      ? (isNight ? blackCat5 : blackCat1)
      : orangeCat1;
      
  const sidebarProcessedSrc = useProcessedImage(rawImage.src);

  // Dynamic Lucide icon lookup for categories
  const renderCategoryIcon = (iconName: string | undefined, isActive: boolean) => {
    const iconClass = `w-4.5 h-4.5 transition-transform duration-300 ${
      isActive ? 'scale-110 text-white' : 'text-neutral-500 dark:text-neutral-400 group-hover:scale-110'
    }`;

    switch (iconName) {
      case 'Sparkles': return <Sparkles className={iconClass} />;
      case 'Scroll': return <Scroll className={iconClass} />;
      case 'Utensils': return <Utensils className={iconClass} />;
      case 'HeartPulse': return <HeartPulse className={iconClass} />;
      case 'Home': return <Home className={iconClass} />;
      case 'Leaf': return <Leaf className={iconClass} />;
      case 'Droplet': return <Droplet className={iconClass} />;
      case 'Cpu': return <Cpu className={iconClass} />;
      case 'Car': return <Car className={iconClass} />;
      case 'Tv': return <Tv className={iconClass} />;
      case 'Coins': return <Coins className={iconClass} />;
      case 'GraduationCap': return <GraduationCap className={iconClass} />;
      case 'Briefcase': return <Briefcase className={iconClass} />;
      default: return <FolderTree className={iconClass} />;
    }
  };

  const handleCategorySelect = (catName: string) => {
    if (catName === 'Tất cả') {
      setSelectedCategories([]);
    } else {
      const isSelected = selectedCategories.includes(catName);
      if (isSelected) {
        setSelectedCategories(selectedCategories.filter((c) => c !== catName));
      } else {
        setSelectedCategories([...selectedCategories.filter((c) => c !== 'Tất cả'), catName]);
      }
    }
    if (activeTab !== 'home') {
      setActiveTab('home');
    }
  };

  const sidebarContent = (
    <div className="flex flex-col gap-4">
      {/* Navigation Card */}
      <div className="p-4 bg-white dark:bg-[#212B36] rounded-2xl shadow-xs border border-gray-100 dark:border-gray-800/80 transition-colors duration-200">
        <nav className="flex flex-col gap-1">
          <button
            onClick={() => {
              setActiveTab('home');
              if (onClose) onClose();
            }}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-sans text-xs font-bold transition-all duration-300 cursor-pointer ${
              activeTab === 'home'
                ? 'bg-primary/10 text-primary'
                : 'text-gray-600 dark:text-gray-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 hover:text-primary dark:hover:text-primary'
            }`}
          >
            <Home className="w-4.5 h-4.5" />
            <span>Trang chủ</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('liked');
              if (onClose) onClose();
            }}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-sans text-xs font-bold transition-all duration-300 cursor-pointer ${
              activeTab === 'liked'
                ? 'bg-primary/10 text-primary'
                : 'text-gray-600 dark:text-gray-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 hover:text-primary dark:hover:text-primary'
            }`}
          >
            <Heart className="w-4.5 h-4.5 text-red-500 fill-red-500" />
            <span>Đã thích</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('saved');
              if (onClose) onClose();
            }}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-sans text-xs font-bold transition-all duration-300 cursor-pointer ${
              activeTab === 'saved'
                ? 'bg-primary/10 text-primary'
                : 'text-gray-600 dark:text-gray-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 hover:text-primary dark:hover:text-primary'
            }`}
          >
            <Bookmark className="w-4.5 h-4.5 text-amber-500 fill-amber-500" />
            <span>Đã lưu</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('my-posts');
              if (onClose) onClose();
            }}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-sans text-xs font-bold transition-all duration-300 cursor-pointer ${
              activeTab === 'my-posts'
                ? 'bg-primary/10 text-primary'
                : 'text-gray-600 dark:text-gray-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 hover:text-primary dark:hover:text-primary'
            }`}
          >
            <FileText className="w-4.5 h-4.5 text-emerald-500" />
            <span>Bài viết của tôi</span>
          </button>
        </nav>
      </div>

      {/* Categories Card (Danh mục mẹo) */}
      <div className="p-4 bg-white dark:bg-[#212B36] rounded-2xl shadow-xs border border-gray-100 dark:border-gray-800/80 flex-1 flex flex-col gap-3 transition-colors duration-200">
        <div className="flex items-center gap-2 px-1 text-gray-400 dark:text-gray-500 mb-1">
          <FolderTree className="w-4 h-4 text-primary" />
          <span className="text-[10px] font-sans font-bold uppercase tracking-wider">Danh mục</span>
        </div>

        <div className="flex flex-wrap gap-2 overflow-y-auto max-h-[calc(100vh-25rem)] pr-0.5 no-scrollbar">
          {categories.map((cat) => {
            const isAll = cat.name === 'Tất cả';
            const isActive = isAll
              ? selectedCategories.length === 0 || selectedCategories.includes('Tất cả')
              : selectedCategories.includes(cat.name);
            return (
              <button
                key={cat.id}
                onClick={() => handleCategorySelect(cat.name)}
                className={`px-3 py-1.5 rounded-xl border font-sans text-xs font-bold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-primary border-primary text-white shadow-sm shadow-primary/10'
                    : 'bg-gray-50/50 dark:bg-neutral-800/40 border-gray-100 dark:border-neutral-700/30 text-gray-600 dark:text-gray-300 hover:border-gray-200 dark:hover:border-neutral-600'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Decorative Cat Card Replaced */}
      <div className="shrink-0 flex justify-center w-full min-h-[140px]">
        {resolvedTheme ? (
          <img
            src={sidebarProcessedSrc}
            alt="Decorative Cat"
            className="w-full h-auto max-w-[200px] rounded-2xl object-contain transition-all duration-300"
          />
        ) : (
          <div className="w-full max-w-[200px] h-32 rounded-2xl bg-gray-100/50 dark:bg-neutral-800/40 animate-pulse" />
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="w-60 shrink-0 hidden lg:flex flex-col gap-4 sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto no-scrollbar">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div 
            onClick={onClose} 
            className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-xs transition-opacity duration-300"
          />

          {/* Drawer Panel */}
          <div className="fixed top-0 left-0 bottom-0 w-72 bg-gray-50 dark:bg-[#161C24] p-5 shadow-2xl flex flex-col gap-4 animate-in slide-in-from-left duration-300 overflow-y-auto">
            {/* Header / Close button */}
            <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-gray-800">
              <span className="font-sans font-extrabold text-sm text-[#212B36] dark:text-white flex items-center gap-2">
                <FolderTree className="w-4.5 h-4.5 text-primary" />
                Mẹo Việt
              </span>
              <button 
                onClick={onClose} 
                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-neutral-800 text-gray-500 dark:text-gray-400"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Sidebar content */}
            <div className="flex-1 overflow-y-auto no-scrollbar">
              {sidebarContent}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default LeftSidebar;
