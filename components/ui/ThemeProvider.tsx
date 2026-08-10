'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type Theme = 'orange' | 'blue' | 'black';

interface ThemeContextType {
  theme: Theme;
  resolvedTheme: Theme | undefined;
  mounted: boolean;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const getInitialTheme = (): Theme => {
  if (typeof window !== 'undefined') {
    try {
      const savedTheme = localStorage.getItem('theme') as Theme | null;
      if (savedTheme === 'orange' || savedTheme === 'blue' || savedTheme === 'black') {
        return savedTheme;
      }
    } catch (e) {
      console.warn('Could not read theme from localStorage', e);
    }
  }
  return 'orange';
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    // Remove all theme classes first
    root.classList.remove('theme-orange', 'theme-blue', 'theme-black', 'dark');
    
    // Add current theme class
    root.classList.add(`theme-${theme}`);
    root.setAttribute('data-theme', theme);
    
    // Enable dark mode styles automatically when using the black theme
    if (theme === 'black') {
      root.classList.add('dark');
    }
  }, [theme, mounted]);

  const toggleTheme = () => {
    // Cycle through orange -> blue -> black -> orange
    const nextTheme = theme === 'orange' ? 'blue' : theme === 'blue' ? 'black' : 'orange';
    setTheme(nextTheme);
    try {
      localStorage.setItem('theme', nextTheme);
    } catch (e) {
      console.warn('Could not write theme to localStorage', e);
    }
  };

  const handleSetTheme = (newTheme: Theme) => {
    setTheme(newTheme);
    try {
      localStorage.setItem('theme', newTheme);
    } catch (e) {
      console.warn('Could not write theme to localStorage', e);
    }
  };

  const resolvedTheme = mounted ? theme : undefined;

  return (
    <ThemeContext.Provider
      value={{
        theme,
        resolvedTheme,
        mounted,
        setTheme: handleSetTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
