'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Spinner } from '@/components/ui/spinner';
import SpamDetector from '@/components/spam-detector';
import Header from '@/components/header';
import Footer from '@/components/footer';

export default function Home() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Initialize dark mode based on system preference
    const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setIsDark(isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Header isDark={isDark} onToggleDarkMode={toggleDarkMode} />
      <main className="flex-1">
        <SpamDetector />
      </main>
      <Footer />
    </div>
  );
}
