'use client';

import React from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  Cpu, 
  ExternalLink, 
  Github, 
  Zap
} from 'lucide-react';

export function AboutView() {
  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto pb-12">
      
      {/* Hero */}
      <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-blue-500/25 bg-gradient-to-r from-blue-50 via-white to-purple-50 dark:from-base-blue/20 dark:via-obsidian-950 dark:to-purple-950/20 text-center space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-base-blue/30 bg-base-blue/10 px-4 py-1 text-xs font-bold text-base-blue dark:text-base-cyan">
          <Sparkles className="h-3.5 w-3.5" />
          <span>The Next-Generation Base OS</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          About SpectraBase AI
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
          SpectraBase AI is an autonomous, multi-spectral onchain operating system and reward protocol created to empower builders, traders, and degens across the <strong>Base (Coinbase L2)</strong> ecosystem.
        </p>
      </div>

      {/* Creator Spotlight: Leknax */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-blue-400/40 dark:border-base-cyan/40 bg-gradient-to-br from-white via-slate-50 to-blue-50/40 dark:from-obsidian-900 dark:via-obsidian-950 dark:to-blue-950/40 relative overflow-hidden space-y-6 shadow-md">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-tr from-base-blue via-base-cyan to-amber-400 p-1 shadow-md">
            <div className="flex h-full w-full items-center justify-center rounded-[22px] bg-white dark:bg-obsidian-950">
              <span className="text-2xl font-black text-gradient-base">LX</span>
            </div>
          </div>

          <div className="text-center sm:text-left space-y-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-wide">
                Built by <span className="text-gradient-base font-black font-mono">Leknax</span>
              </h2>
              <span className="rounded-md bg-base-blue/15 border border-base-blue/40 px-2 py-0.5 text-[10px] font-extrabold text-base-blue dark:text-base-cyan uppercase">
                Lead Architect
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 leading-relaxed">
              Blockchain builder, smart contract researcher, and autonomous AI systems engineer passionate about expanding Base L2 adoption.
            </p>
            <div className="pt-2 flex items-center justify-center sm:justify-start gap-3">
              <a
                href="https://github.com/Lesnak1"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-white/10 dark:hover:bg-white/20 px-4 py-2 text-xs font-extrabold transition-all shadow-md"
              >
                <Github className="h-4 w-4" />
                <span>GitHub @Lesnak1</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Core Principles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="glass-panel rounded-3xl p-5 border border-slate-200/80 dark:border-white/10 space-y-2">
          <ShieldCheck className="h-6 w-6 text-emerald-500" />
          <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">Zero Mock Data Guarantee</h3>
          <p className="text-slate-600 dark:text-gray-400 leading-relaxed">
            Every balance, token pair, gas fee, and contract audit is fetched live directly from Base Mainnet RPC and public DEX APIs.
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-5 border border-slate-200/80 dark:border-white/10 space-y-2">
          <Cpu className="h-6 w-6 text-base-blue dark:text-base-cyan" />
          <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">DeepSeek Intelligence</h3>
          <p className="text-slate-600 dark:text-gray-400 leading-relaxed">
            Powered by DeepSeek V4 Pro with real-time onchain tool-calling capabilities to synthesize complex blockchain actions.
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-5 border border-slate-200/80 dark:border-white/10 space-y-2">
          <Zap className="h-6 w-6 text-amber-500" />
          <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">Community Rewards</h3>
          <p className="text-slate-600 dark:text-gray-400 leading-relaxed">
            Dual-sided referral trees, daily streaks, and Sparks quest incentives designed to share value with active users.
          </p>
        </div>
      </div>

    </div>
  );
}
