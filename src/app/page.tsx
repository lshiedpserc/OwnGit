'use client';

import React, { useEffect, useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import Sidebar from '@/components/Sidebar';
import TopNav from '@/components/TopNav';
import Link from 'next/link';

export default function Home() {
  const { t } = useApp();
  const [files, setFiles] = useState<Record<string, unknown>[]>([]);
  const [historyInfo, setHistoryInfo] = useState<Record<string, unknown> | null>(null);
  const [readmeContent, setReadmeContent] = useState<string>('');

  useEffect(() => {
    // Fetch files
    fetch('/api/files')
      .then(res => res.json())
      .then(data => {
        if (data.files) setFiles(data.files);
      })
      .catch(console.error);

    // Fetch history
    fetch('/api/history')
      .then(res => res.json())
      .then(data => {
        setHistoryInfo(data);
      })
      .catch(console.error);

    // Fetch README if exists
    fetch('/api/files/README.md')
      .then(res => {
        if (res.ok) return res.json();
        throw new Error('No README');
      })
      .then(data => {
        if (data.content) setReadmeContent(data.content);
      })
      .catch(() => {
        setReadmeContent('No README.md found in the root directory.');
      });
  }, []);

  const totalSize = files.reduce((acc, f) => acc + ((f as any).isDirectory ? 0 : (f as any).size), 0);
  const sizeMB = (totalSize / (1024 * 1024)).toFixed(2);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <TopNav />

        <div className="p-8 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 overflow-y-auto">
          {/* Left Content */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 text-primary font-medium text-sm mb-2">
                  <span className="material-symbols-outlined text-sm">lock</span>
                  <span>{t.dashboard.privateRepo}</span>
                </div>
                <h1 className="text-4xl font-headline font-extrabold tracking-tighter text-on-surface">Project-Phoenix</h1>
              </div>
              <div className="flex gap-2">
                <button className="bg-surface-container px-4 py-2 rounded-lg border border-outline-variant/15 flex items-center gap-2 text-sm hover:bg-surface-container-highest transition-colors">
                  <span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span>{t.dashboard.stars}</span>
                  <span className="bg-surface-container-high px-1.5 rounded text-xs text-on-surface-variant">124</span>
                </button>
                <button className="bg-surface-container px-4 py-2 rounded-lg border border-outline-variant/15 flex items-center gap-2 text-sm hover:bg-surface-container-highest transition-colors">
                  <span className="material-symbols-outlined text-sm">call_split</span>
                  <span>{t.dashboard.forks}</span>
                  <span className="bg-surface-container-high px-1.5 rounded text-xs text-on-surface-variant">12</span>
                </button>
              </div>
            </div>

            {/* File Explorer */}
            <div className="bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/10">
              <div className="px-6 py-4 bg-surface-container flex items-center justify-between border-b border-outline-variant/10">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-[10px] text-on-primary">
                    {(historyInfo?.latest as any)?.author_name?.charAt(0) || 'U'}
                  </div>
                  <span className="text-sm font-medium">{(historyInfo?.latest as any)?.message || 'initial architecture stable release'}</span>
                </div>
                <span className="text-xs text-on-surface-variant font-mono">{(historyInfo?.latest as any)?.hash?.substring(0, 7) || 'b7a8f1c'}</span>
              </div>
              <div className="divide-y divide-outline-variant/5">
                {(historyInfo as any)?.history?.slice(0, 5).map((commit: any, idx: number) => (
                  <div
                    key={idx}
                    className="px-6 py-4 grid grid-cols-12 gap-4 items-center hover:bg-surface-container-highest transition-colors group cursor-pointer"
                  >
                    <div className="col-span-6 flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-surface-container-high flex items-center justify-center text-[10px] text-on-surface-variant">
                        {commit.author_name?.charAt(0) || 'U'}
                      </div>
                      <span className="text-sm font-medium truncate">{commit.message}</span>
                    </div>
                    <div className="col-span-4 text-xs text-on-surface-variant truncate">
                       {commit.author_name}
                    </div>
                    <div className="col-span-2 text-xs text-on-surface-variant text-right">
                      {new Date(commit.date).toLocaleDateString()}
                    </div>
                  </div>
                ))}
                {files.map((file, idx) => (
                  <Link
                    key={`file-${idx}`}
                    href={(file as any).isDirectory ? `#` : `/file/${(file as any).path}`}
                    className="px-6 py-4 grid grid-cols-12 gap-4 items-center hover:bg-surface-container-highest transition-colors group cursor-pointer"
                  >
                    <div className="col-span-6 flex items-center gap-3">
                      <span
                        className={`material-symbols-outlined ${(file as any).isDirectory ? 'text-primary' : 'text-on-surface-variant'}`}
                        style={(file as any).isDirectory ? {fontVariationSettings: "'FILL' 1"} : {}}
                      >
                        {(file as any).isDirectory ? 'folder' : 'description'}
                      </span>
                      <span className="text-sm font-medium">{(file as any).name}</span>
                    </div>
                    <div className="col-span-4 text-xs text-on-surface-variant truncate">
                       -
                    </div>
                    <div className="col-span-2 text-xs text-on-surface-variant text-right">
                      {new Date((file as any).modifiedAt).toLocaleDateString()}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* README */}
            <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10">
              <div className="flex items-center gap-2 mb-6 text-on-surface-variant">
                <span className="material-symbols-outlined text-sm">menu_book</span>
                <span className="text-xs font-bold uppercase tracking-widest">README.md</span>
              </div>
              <div className="prose prose-invert max-w-none text-sm text-on-surface-variant">
                <pre className="whitespace-pre-wrap font-body text-sm bg-surface-container p-4 rounded-lg">{readmeContent}</pre>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <aside className="lg:col-span-4 space-y-8">
            <section className="space-y-4">
              <h3 className="text-sm font-bold font-headline flex items-center gap-2">
                {t.dashboard.about}
                <div className="h-[2px] flex-1 bg-surface-container-highest"></div>
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Developer console code management platform. Advanced synchronization and security integrations.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-surface-container-high text-primary px-3 py-1 rounded-full text-xs font-medium">infrastructure</span>
                <span className="bg-surface-container-high text-primary px-3 py-1 rounded-full text-xs font-medium">security</span>
              </div>
            </section>

            <section className="bg-surface-container-low p-6 rounded-xl space-y-6">
              <h3 className="text-sm font-bold font-headline">{t.dashboard.statistics}</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary-fixed-dim">commit</span>
                    <span className="text-xs text-on-surface-variant">{t.dashboard.commits}</span>
                  </div>
                  <span className="text-sm font-bold">{(historyInfo as any)?.total || 0}</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary-fixed-dim">group</span>
                    <span className="text-xs text-on-surface-variant">{t.dashboard.contributors}</span>
                  </div>
                  <span className="text-sm font-bold">1</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary-fixed-dim">storage</span>
                    <span className="text-xs text-on-surface-variant">{t.dashboard.size}</span>
                  </div>
                  <span className="text-sm font-bold">{sizeMB} MB</span>
                </div>
              </div>
            </section>

            {(historyInfo as any)?.uncommittedChanges > 0 && (
              <section className="glass-effect p-6 rounded-xl border border-error/10 relative overflow-hidden bg-surface-container-highest">
                <h3 className="text-sm font-bold font-headline text-error flex items-center gap-2 mb-3">
                  <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>warning</span>
                  {t.dashboard.warning}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
                  {t.dashboard.warningDesc} ({(historyInfo as any)?.uncommittedChanges} files)
                </p>
                <Link href="/upload" className="w-full block text-center py-2 bg-surface-container-highest rounded-lg text-xs font-bold hover:bg-surface-bright transition-colors border border-outline-variant/30">
                  {t.sidebar.upload}
                </Link>
              </section>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}