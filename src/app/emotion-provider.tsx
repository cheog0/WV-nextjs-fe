'use client';

import { CacheProvider } from '@emotion/react';
import cache from './emotion-cache';

export default function EmotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <CacheProvider value={cache}>{children}</CacheProvider>;
}
