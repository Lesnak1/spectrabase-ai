'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { AgentTerminal } from '@/components/AgentTerminal';
import { LiveRadar } from '@/components/LiveRadar';
import { SecurityScanner } from '@/components/SecurityScanner';
import { BasenameCard } from '@/components/BasenameCard';
import { SparksHub } from '@/components/SparksHub';
import { DocsView } from '@/components/DocsView';
import { AboutView } from '@/components/AboutView';
import { IntentModal } from '@/components/IntentModal';
import { SettingsModal } from '@/components/SettingsModal';
import { useAppSettings } from '@/components/WalletProvider';
import { initFarcasterFrame } from '@/lib/farcaster';
import { 
  ExternalLink,
  Github
} from 'lucide-react';

export default function Home() {
  const { activeTab, setActiveTab } = useAppSettings();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    initFarcasterFrame();
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-between relative z-10">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-blue-500/10 dark:bg-blue-600/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-96 right-0 w-[400px] h-[400px] bg-cyan-400/10 dark:bg-cyan-500/5 blur-[120px] pointer-events-none rounded-full" />

      {/* Main Top Navigation */}
      <Navbar onOpenSettings={() => setIsSettingsOpen(true)} />

      {/* Main Content Area */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 z-10">
        {activeTab === 'terminal' && <AgentTerminal />}
        {activeTab === 'radar' && <LiveRadar />}
        {activeTab === 'security' && <SecurityScanner />}
        {activeTab === 'basename' && <BasenameCard />}
        {activeTab === 'sparks' && <SparksHub />}
        {activeTab === 'docs' && <DocsView />}
        {activeTab === 'about' && <AboutView />}
      </main>

      {/* Executable Modals */}
      <IntentModal />
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />

      {/* Footer */}
      <footer className="border-t border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-obsidian-950/90 py-8 px-4 sm:px-6 z-10 backdrop-blur-md text-xs text-slate-600 dark:text-gray-400">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-6">
          
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-base-blue dark:bg-base-cyan animate-pulse" />
              <span className="font-extrabold text-slate-900 dark:text-white tracking-wide">
                SPECTRA<span className="text-base-blue dark:text-base-cyan">BASE</span> AI
              </span>
            </div>
            <span className="hidden sm:inline text-slate-300 dark:text-gray-600">|</span>
            <div className="flex items-center gap-1.5 text-slate-700 dark:text-gray-300">
              <span>Built by</span>
              <a
                href="https://github.com/Lesnak1"
                target="_blank"
                rel="noreferrer"
                className="group relative inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-base-blue/15 via-base-cyan/20 to-purple-500/15 dark:from-base-blue/20 dark:via-base-cyan/20 dark:to-purple-500/20 border border-base-blue/30 dark:border-base-cyan/40 px-3 py-1 text-xs font-black tracking-wider shadow-sm transition-all hover:scale-110 hover:border-base-blue dark:hover:border-base-cyan"
              >
                <span className="text-gradient-base font-mono font-black uppercase text-[13px] group-hover:underline">
                  Leknax
                </span>
                <Github className="h-3.5 w-3.5 text-base-blue dark:text-base-cyan group-hover:rotate-12 transition-transform" />
              </a>
            </div>
          </div>

          <div className="flex items-center gap-6 font-medium">
            <button
              onClick={() => setActiveTab('docs')}
              className="hover:text-base-blue dark:hover:text-base-cyan transition-colors"
            >
              Documentation
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className="hover:text-base-blue dark:hover:text-base-cyan transition-colors"
            >
              About
            </button>
            <a
              href="https://base.org"
              target="_blank"
              rel="noreferrer"
              className="hover:text-base-blue dark:hover:text-base-cyan transition-colors"
            >
              Base Ecosystem 🔵
            </a>
            <a
              href="https://basescan.org"
              target="_blank"
              rel="noreferrer"
              className="hover:text-base-blue dark:hover:text-base-cyan transition-colors flex items-center gap-1"
            >
              <span>Basescan</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

        </div>
      </footer>

    </div>
  );
}
