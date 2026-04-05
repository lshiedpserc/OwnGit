'use client';

import React from 'react';
import { useApp } from '@/contexts/AppContext';

export default function LanguageToggle() {
  const { language, setLanguage } = useApp();

  return (
    <button
      onClick={() => setLanguage(language === 'en' ? 'ja' : 'en')}
      className="px-2 py-1 text-xs font-bold text-on-surface-variant bg-surface-container-high rounded border border-outline-variant/20 hover:text-on-surface hover:bg-surface-container-highest transition-colors uppercase"
      title={`Switch to ${language === 'en' ? 'Japanese' : 'English'}`}
    >
      {language}
    </button>
  );
}