'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/contexts/AppContext';

export default function Sidebar() {
  const { t } = useApp();
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col h-screen w-64 bg-[#181c22] py-6 sticky top-0 transition-all duration-300 ease-in-out border-r border-outline-variant/15 z-30">
      <div className="px-6 mb-8">
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-on-primary" style={{fontVariationSettings: "'FILL' 1"}}>terminal</span>
          </div>
          <div>
            <div className="text-on-surface font-headline font-bold leading-none">owngit</div>
            <div className="text-on-surface-variant text-[10px] uppercase tracking-widest mt-1">Developer Console</div>
          </div>
        </Link>
      </div>

      <nav className="flex-1 space-y-1">
        <Link
          href="/"
          className={`flex items-center px-6 py-3 transition-all ${
            pathname === '/'
              ? 'bg-[#31353c] text-[#acc7ff] font-bold rounded-r-lg group'
              : 'text-[#c2c6d6] opacity-80 hover:bg-[#1c2026] hover:opacity-100'
          }`}
        >
          <span className="material-symbols-outlined mr-3" style={pathname === '/' ? {fontVariationSettings: "'FILL' 1"} : {}}>folder</span>
          <span className="text-sm font-label">{t.sidebar.files}</span>
        </Link>
        <Link
          href="#"
          className="flex items-center px-6 py-3 text-[#c2c6d6] opacity-80 hover:bg-[#1c2026] hover:opacity-100 transition-all"
        >
          <span className="material-symbols-outlined mr-3">history</span>
          <span className="text-sm font-label">{t.sidebar.history}</span>
        </Link>
        <Link
          href="/upload"
          className={`flex items-center px-6 py-3 transition-all ${
            pathname === '/upload'
              ? 'bg-[#31353c] text-[#acc7ff] font-bold rounded-r-lg group'
              : 'text-[#c2c6d6] opacity-80 hover:bg-[#1c2026] hover:opacity-100'
          }`}
        >
          <span className="material-symbols-outlined mr-3" style={pathname === '/upload' ? {fontVariationSettings: "'FILL' 1"} : {}}>cloud_upload</span>
          <span className="text-sm font-label">{t.sidebar.upload}</span>
        </Link>
        <Link
          href="#"
          className="flex items-center px-6 py-3 text-[#c2c6d6] opacity-80 hover:bg-[#1c2026] hover:opacity-100 transition-all"
        >
          <span className="material-symbols-outlined mr-3">settings</span>
          <span className="text-sm font-label">{t.sidebar.settings}</span>
        </Link>
      </nav>

      <div className="px-6 pt-6 mt-6 border-t border-outline-variant/15">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface">
            <span className="material-symbols-outlined text-sm">person</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold truncate">@architect_dev</p>
            <p className="text-[10px] text-on-surface-variant">Pro Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}