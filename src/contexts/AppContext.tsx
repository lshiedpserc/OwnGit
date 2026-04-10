'use client';

import React, { createContext, useContext, useState } from 'react';
import { Language, translations } from '../lib/i18n';

type I18nContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations.en;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('ja');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  const value = {
    language,
    setLanguage,
    t: translations[language],
    theme,
    setTheme
  };

  return (
    <I18nContext.Provider value={value}>
      {children}
    </I18nContext.Provider>
  );
}

export function useApp() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useApp must be used within a AppProvider');
  }
  return context;
}
