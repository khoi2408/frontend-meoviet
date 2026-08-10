'use client';

import React from 'react';
import { useCurrentUserQuery } from '@/hooks/queries/useCurrentUserQuery';
import { Sparkles } from 'lucide-react';

export function AppInitializer({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
export default AppInitializer;
