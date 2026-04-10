'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/contexts/AppContext';
import LanguageToggle from './LanguageToggle';

export default function TopNav() {
  const { t } = useApp();

  return (
    <header className="bg-[#10141a] sticky top-0 z-40 w-full px-6 py-3 flex justify-between items-center border-b border-[#424753]/15">
      <div className="flex items-center gap-8">
        <Link href="/" className="md:hidden text-2xl font-black tracking-tighter text-[#acc7ff] font-headline">owngit</Link>
        <div className="hidden md:flex text-2xl font-black tracking-tighter text-[#acc7ff] font-headline opacity-0">owngit</div>
        <nav className="hidden lg:flex items-center gap-6 text-sm font-['Manrope'] font-bold tracking-tight">
          <Link href="/" className="text-[#acc7ff] border-b-2 border-[#acc7ff] pb-1">{t.topNav.projects}</Link>
          <a href="#" className="text-[#c2c6d6] hover:text-[#dfe2eb] transition-colors">{t.topNav.activity}</a>
          <a href="#" className="text-[#c2c6d6] hover:text-[#dfe2eb] transition-colors">{t.topNav.settings}</a>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">search</span>
          <input
            type="text"
            placeholder={t.topNav.searchPlaceholder}
            className="bg-surface-container-high border-none rounded-lg pl-10 pr-4 py-2 text-xs w-64 focus:ring-1 focus:ring-primary/40 text-on-surface"
          />
        </div>

        <LanguageToggle />

        <Link href="/upload" className="px-4 py-2 text-xs font-bold text-on-primary signature-gradient rounded-lg transition-transform scale-95 active:scale-90 flex items-center gap-2">
          <span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>publish</span>
          {t.topNav.upload}
        </Link>
        <button
          onClick={async () => {
            try {
              const res = await fetch('/api/download', { method: 'POST' });
              if (res.ok) alert('Downloaded successfully');
              else alert('Failed to download');
            } catch (e) {
              alert('Error downloading');
            }
          }}
          className="hidden sm:flex px-4 py-2 text-xs font-bold text-on-surface bg-surface-container-highest rounded-lg hover:bg-[#31353c] transition-colors items-center gap-2"
        >
          <span className="material-symbols-outlined text-sm">download</span>
          {t.topNav.download}
        </button>
      </div>
    </header>
  );
}