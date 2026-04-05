'use client';

import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import Sidebar from '@/components/Sidebar';
import TopNav from '@/components/TopNav';
import { useRouter } from 'next/navigation';

export default function UploadPage() {
  const { t } = useApp();
  const router = useRouter();
  const [message, setMessage] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  const handleUpload = async () => {
    if (!message.trim()) {
      setError('Description is required');
      return;
    }

    setIsUploading(true);
    setError('');

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Upload failed');
      }

      router.push('/');
    } catch (err: unknown) {
      setError((err as Error).message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <TopNav />

        <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <nav className="flex items-center gap-2 text-xs text-on-surface-variant mb-4">
                  <span>main-branch</span>
                  <span className="material-symbols-outlined text-[10px]">chevron_right</span>
                  <span className="text-primary">upload-v2.0</span>
                </nav>
                <h2 className="text-4xl font-headline font-extrabold tracking-tighter text-on-surface">{t.upload.title}</h2>
                <p className="text-on-surface-variant mt-2 max-w-xl">{t.upload.subtitle}</p>
              </div>

              <div className="glass-effect p-4 rounded-xl border border-outline-variant/15 flex items-start gap-4 max-w-xs">
                <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>verified_user</span>
                <div>
                  <p className="text-xs font-bold text-on-surface">{t.upload.safeSecure}</p>
                  <p className="text-[10px] text-on-surface-variant mt-1 leading-relaxed">{t.upload.safeSecureDesc}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-surface-container-low rounded-xl p-1 overflow-hidden">
                <div className="bg-surface-container-lowest rounded-lg p-6">
                  <label htmlFor="commit-msg" className="block text-xs font-bold text-primary mb-4 uppercase tracking-widest">{t.upload.descLabel}</label>
                  <textarea
                    id="commit-msg"
                    rows={12}
                    className="w-full bg-transparent border-none outline-none focus:ring-0 text-on-surface font-mono text-sm leading-relaxed placeholder:text-on-surface-variant/30 resize-none"
                    placeholder={t.upload.descPlaceholder}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  ></textarea>

                  {error && <p className="text-error text-xs mt-2">{error}</p>}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-surface-container-low rounded-xl flex flex-col h-full border border-outline-variant/10 overflow-hidden">
                <div className="p-5 border-b border-outline-variant/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-headline font-bold text-on-surface">{t.upload.modifiedFiles}</span>
                    <span className="bg-primary/20 text-primary text-[10px] px-2 py-0.5 rounded-full font-bold">1</span>
                  </div>
                  <button className="text-xs text-primary font-bold hover:underline">{t.upload.previewDiff}</button>
                </div>

                <div className="p-5 bg-surface-container-high mt-auto">
                  <button
                    onClick={handleUpload}
                    disabled={isUploading}
                    className="w-full signature-gradient text-on-primary py-4 rounded-xl font-headline font-extrabold flex items-center justify-center gap-3 shadow-2xl hover:shadow-primary/20 transition-all active:scale-[0.98] disabled:opacity-50"
                  >
                    <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>cloud_upload</span>
                    {isUploading ? 'Uploading...' : t.upload.uploadNow}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}