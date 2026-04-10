'use client';

import React, { useEffect, useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import Sidebar from '@/components/Sidebar';
import TopNav from '@/components/TopNav';
import { useParams } from 'next/navigation';

export default function FileViewer() {
  const { t } = useApp();
  const params = useParams();
  const pathArray = params.path as string[];
  const filePath = pathArray?.join('/') || '';

  const [fileData, setFileData] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (filePath) {
      fetch(`/api/files/${filePath}`)
        .then(res => res.json())
        .then(data => {
          if (data.error) setError(data.error);
          else setFileData(data);
        })
        .catch(err => setError(err.message));
    }
  }, [filePath]);

  const kbSize = fileData ? ((fileData.metadata as any).size / 1024).toFixed(2) : '0';

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopNav />

        <div className="flex-1 flex overflow-hidden">
          {/* File Canvas */}
          <div className="flex-1 flex flex-col p-6 space-y-6 overflow-y-auto">

            {/* File Metadata Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-surface-container-low p-4 rounded-xl flex items-center gap-4">
                <div className="p-2 rounded bg-primary-container/10">
                  <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>format_list_numbered</span>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-on-surface-variant font-bold">{t.file.lines}</p>
                  <p className="text-xl font-headline font-bold text-on-surface">{(fileData?.metadata as any)?.lines || 0} Lines</p>
                </div>
              </div>

              <div className="bg-surface-container-low p-4 rounded-xl flex items-center gap-4">
                <div className="p-2 rounded bg-primary-container/10">
                  <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>data_usage</span>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-on-surface-variant font-bold">{t.file.size}</p>
                  <p className="text-xl font-headline font-bold text-on-surface">{kbSize} KB</p>
                </div>
              </div>

              <div className="bg-surface-container-low p-4 rounded-xl flex items-center gap-4">
                <div className="p-2 rounded bg-primary-container/10">
                  <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>code</span>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-on-surface-variant font-bold">{t.file.type}</p>
                  <p className="text-xl font-headline font-bold text-on-surface capitalize">{(fileData?.metadata as any)?.type || 'Unknown'}</p>
                </div>
              </div>
            </div>

            {/* Code Viewer */}
            <div className="flex-1 min-h-[500px] bg-surface-container-lowest rounded-xl border border-outline-variant/15 overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-4 py-2 bg-surface-container border-b border-outline-variant/10">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-error/40"></span>
                  <span className="w-3 h-3 rounded-full bg-tertiary/40"></span>
                  <span className="w-3 h-3 rounded-full bg-primary/40"></span>
                  <span className="ml-4 text-xs text-on-surface-variant font-mono">{filePath}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-2 px-3 py-1.5 text-[#acc7ff] hover:bg-surface-container-highest rounded-lg transition-all text-xs font-headline font-bold">
                    <span className="material-symbols-outlined text-sm">edit</span>
                    {t.file.edit}
                  </button>
                  <button className="flex items-center gap-2 px-3 py-1.5 text-on-surface-variant hover:bg-surface-container-highest rounded-lg transition-all text-xs font-headline font-bold">
                    <span className="material-symbols-outlined text-sm">file_download</span>
                    {t.file.downloadCode}
                  </button>
                </div>
              </div>
              <div className="flex-1 font-mono text-sm p-4 overflow-auto code-well bg-[#0a0e14]">
                {error ? (
                  <div className="text-error">{error}</div>
                ) : (
                  <pre className="text-on-surface-variant whitespace-pre-wrap">{(fileData as any)?.content || 'Loading...'}</pre>
                )}
              </div>
            </div>

          </div>

          {/* Right Insight Panel */}
          <aside className="w-80 border-l border-outline-variant/15 p-6 space-y-8 hidden xl:block overflow-y-auto">
            <section>
              <h4 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">insights</span>
                {t.file.workspaceInsight}
              </h4>

              <div className="mt-8 pt-6 border-t border-outline-variant/15">
                <p className="text-sm font-bold mb-4">{t.file.healthScore}</p>
                <div className="relative pt-1">
                  <div className="flex mb-2 items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-primary bg-primary/10">
                        Excellent
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-semibold inline-block text-primary">
                        98%
                      </span>
                    </div>
                  </div>
                  <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-surface-container-highest">
                    <div className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-primary" style={{width: "98%"}}></div>
                  </div>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}