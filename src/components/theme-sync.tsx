'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

export function ThemeSync() {
  const searchParams = useSearchParams();

  useEffect(() => {
    const theme = searchParams.get('theme');
    const mode = searchParams.get('mode');

    // Handle Theme
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (theme === 'light') {
      document.documentElement.classList.remove('dark');
    }

    // Handle App Mode (e.g., hiding navbar/footer via CSS)
    if (mode === 'app') {
      document.documentElement.classList.add('mode-app');
    } else {
      document.documentElement.classList.remove('mode-app');
    }
  }, [searchParams]);

  return null;
}
