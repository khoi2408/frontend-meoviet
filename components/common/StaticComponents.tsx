import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

// Reusable Breadcrumb Component
interface BreadcrumbProps {
  currentTitle: string;
}

export function StaticPageBreadcrumb({ currentTitle }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-2 text-xs font-sans text-gray-500 dark:text-gray-400 mb-6">
      <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Trang chủ</Link>
      <ChevronRight className="w-3.5 h-3.5" />
      <span className="text-gray-700 dark:text-gray-300 font-bold">{currentTitle}</span>
    </nav>
  );
}

// Reusable Hero Section Component
interface HeroProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  gradientClass: string;
}

export function StaticPageHero({ title, description, icon, gradientClass }: HeroProps) {
  return (
    <div className={`relative overflow-hidden rounded-3xl ${gradientClass} text-white p-8 md:p-12 shadow-xl mb-8`}>
      <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className='flex gap-4'>
          <div className="inline-flex p-3 backdrop-blur-md rounded-2xl mb-4 text-white">
            {icon}
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight mb-2">{title}</h1>
            <p className="text-sm md:text-base text-white/90 max-w-xl font-sans leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Reusable Button Component
interface ButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function StaticPageButton({ href, onClick, children, variant = 'primary', className = '' }: ButtonProps) {
  const baseStyle = "px-5 py-2.5 rounded-xl text-xs font-sans font-bold shadow-md transition-all duration-200 shrink-0 cursor-pointer text-center inline-block";
  const variantStyles = variant === 'primary' 
    ? "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/10 hover:shadow-lg"
    : "bg-gray-100 hover:bg-gray-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 shadow-none";
  
  const classes = `${baseStyle} ${variantStyles} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
