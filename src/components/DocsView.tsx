'use client';

import React from 'react';
import { 
  BookOpen, 
  Cpu, 
  ShieldCheck, 
  Flame, 
  Layers, 
} from 'lucide-react';

export function DocsView() {
  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto pb-12">
      
      {/* Hero Header */}
      <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-blue-500/25 bg-gradient-to-r from-blue-50 via-white to-cyan-50 dark:from-base-blue/15 dark:via-obsidian-950 dark:to-base-cyan/10">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-base-blue/15 dark:bg-base-blue/20 border border-base-blue/30 text-base-blue dark:text-base-cyan shadow-sm">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              SpectraBase Technical Documentation
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-400 mt-1">
              Architecture, Autonomous DeepSeek Agent, Onchain Tool Registry & Sparks Reward Economics.
            </p>
          </div>
        </div>
      </div>

      {/* Table of Contents / Quick Jump */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <a href="#architecture" className="glass-panel rounded-2xl p-3.5 text-slate-700 dark:text-gray-300 hover:text-base-blue dark:hover:text-base-cyan transition-colors flex items-center gap-2 font-bold shadow-sm">
          <Layers className="h-4 w-4 text-base-blue" />
          <span>1. Architecture</span>
        </a>
        <a href="#agent-tools" className="glass-panel rounded-2xl p-3.5 text-slate-700 dark:text-gray-300 hover:text-base-blue dark:hover:text-base-cyan transition-colors flex items-center gap-2 font-bold shadow-sm">
          <Cpu className="h-4 w-4 text-base-blue dark:text-base-cyan" />
          <span>2. DeepSeek AI Agent</span>
        </a>
        <a href="#security-sentinel" className="glass-panel rounded-2xl p-3.5 text-slate-700 dark:text-gray-300 hover:text-base-blue dark:hover:text-base-cyan transition-colors flex items-center gap-2 font-bold shadow-sm">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          <span>3. Security Sentinel</span>
        </a>
        <a href="#sparks-economy" className="glass-panel rounded-2xl p-3.5 text-slate-700 dark:text-gray-300 hover:text-base-blue dark:hover:text-base-cyan transition-colors flex items-center gap-2 font-bold shadow-sm">
          <Flame className="h-4 w-4 text-amber-500" />
          <span>4. Sparks Economy</span>
        </a>
      </div>

      {/* Section 1: System Architecture */}
      <section id="architecture" className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4 border border-blue-500/20">
        <div className="flex items-center gap-2 border-b border-slate-200 dark:border-white/10 pb-4">
          <Layers className="h-5 w-5 text-base-blue dark:text-base-cyan" />
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">1. System Architecture & Base L2 Integration</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 leading-relaxed">
          SpectraBase AI operates on top of the <strong>Base (Coinbase L2)</strong> blockchain. The system interfaces with Base Mainnet (Chain ID <code>8453</code>) and Base Sepolia (Chain ID <code>84532</code>) via high-throughput RPC clusters with automated multicall batching.
        </p>

        <div className="rounded-2xl bg-slate-900 text-white p-4 font-mono text-xs space-y-2 shadow-md">
          <div className="text-base-cyan font-bold">// Canonical Base Smart Contracts</div>
          <div>Base L2 ENS Resolver: <span className="text-slate-200">0xC6d566A56A1aFf63d31b98dc5B95c029315D3903</span></div>
          <div>Aerodrome DEX Router: <span className="text-slate-200">0xcF77a3Ba9A5CA399B7c97c749566343833341fd7</span></div>
          <div>Uniswap V3 SwapRouter02: <span className="text-slate-200">0x2626664c2603336E57B271c5C0b26F421741e481</span></div>
          <div>USDC on Base: <span className="text-slate-200">0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913</span></div>
        </div>
      </section>

      {/* Section 2: DeepSeek AI Agent & Tool Calling */}
      <section id="agent-tools" className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4 border border-blue-500/20">
        <div className="flex items-center gap-2 border-b border-slate-200 dark:border-white/10 pb-4">
          <Cpu className="h-5 w-5 text-base-blue dark:text-base-cyan" />
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">2. DeepSeek AI Agent & Tool Calling Engine</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 leading-relaxed">
          The autonomous AI Co-Pilot uses <strong>DeepSeek V4 Pro</strong> models via an edge serverless proxy (<code>/api/agent</code>). The agent is equipped with a real-time onchain tool execution registry:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-xs">
          <div className="rounded-2xl bg-slate-50 dark:bg-obsidian-900 p-4 border border-slate-200/80 dark:border-white/5 space-y-1 shadow-sm">
            <strong className="text-base-blue dark:text-base-cyan font-mono text-sm">getPortfolio(address)</strong>
            <p className="text-slate-600 dark:text-gray-400">Scans native ETH and major Base ecosystem token balances (USDC, AERO, VIRTUAL, DEGEN, BRETT, HIGHER, CLANKER).</p>
          </div>
          <div className="rounded-2xl bg-slate-50 dark:bg-obsidian-900 p-4 border border-slate-200/80 dark:border-white/5 space-y-1 shadow-sm">
            <strong className="text-base-blue dark:text-base-cyan font-mono text-sm">getTokenIntel(query)</strong>
            <p className="text-slate-600 dark:text-gray-400">Fetches real-time DEX liquidity, 24h volume, FDV, and price changes from DexScreener Base pairs.</p>
          </div>
          <div className="rounded-2xl bg-slate-50 dark:bg-obsidian-900 p-4 border border-slate-200/80 dark:border-white/5 space-y-1 shadow-sm">
            <strong className="text-base-blue dark:text-base-cyan font-mono text-sm">resolveBasename(nameOrAddress)</strong>
            <p className="text-slate-600 dark:text-gray-400">Resolves forward and reverse <code>.base.eth</code> domains directly via Base L2 ENS contract.</p>
          </div>
          <div className="rounded-2xl bg-slate-50 dark:bg-obsidian-900 p-4 border border-slate-200/80 dark:border-white/5 space-y-1 shadow-sm">
            <strong className="text-base-blue dark:text-base-cyan font-mono text-sm">auditContract(address)</strong>
            <p className="text-slate-600 dark:text-gray-400">Decompiles and inspects raw EVM bytecode for honeypots, mint functions, and selfdestruct opcodes.</p>
          </div>
        </div>
      </section>

      {/* Section 3: Security Sentinel Methodology */}
      <section id="security-sentinel" className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4 border border-blue-500/20">
        <div className="flex items-center gap-2 border-b border-slate-200 dark:border-white/10 pb-4">
          <ShieldCheck className="h-5 w-5 text-emerald-500" />
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">3. Security Sentinel & Bytecode Scanner</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 leading-relaxed">
          The Security Sentinel computes an algorithmic <strong>Risk Score (0 - 100)</strong> based on direct onchain bytecode analysis:
        </p>

        <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-gray-300 list-disc pl-5">
          <li><strong>Honeypot Trap Detection:</strong> Analyzes buy/sell execution conditions and transfer restrictions.</li>
          <li><strong>Selfdestruct Inspection:</strong> Identifies opcode <code>0xFF</code> or arbitrary delegatecall destruction vectors.</li>
          <li><strong>Privileged Minting:</strong> Detects unrestricted mint function signatures (<code>0x40c10f19</code>).</li>
          <li><strong>Owner Renouncement:</strong> Checks ownership status (<code>0x715018a6</code> vs <code>0x8da5cb5b</code>).</li>
        </ul>
      </section>

      {/* Section 4: Sparks Economy */}
      <section id="sparks-economy" className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4 border border-blue-500/20">
        <div className="flex items-center gap-2 border-b border-slate-200 dark:border-white/10 pb-4">
          <Flame className="h-5 w-5 text-amber-500" />
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">4. Sparks Reward & Dual-Sided Referral Protocol</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 leading-relaxed">
          SpectraBase implements a gamified viral reward loop designed to incentivize daily onchain participation on Base:
        </p>

        <div className="rounded-2xl bg-slate-50 dark:bg-obsidian-900 p-4 text-xs space-y-2.5 border border-slate-200/80 dark:border-white/10 shadow-sm">
          <div className="flex justify-between border-b border-slate-200/60 dark:border-white/5 pb-2">
            <span className="text-slate-600 dark:text-gray-400 font-medium">Welcome Bonus (Referee):</span>
            <strong className="text-amber-600 dark:text-amber-400 font-extrabold">+250 Sparks</strong>
          </div>
          <div className="flex justify-between border-b border-slate-200/60 dark:border-white/5 pb-2">
            <span className="text-slate-600 dark:text-gray-400 font-medium">Referrer Yield:</span>
            <strong className="text-emerald-600 dark:text-emerald-400 font-extrabold">15% Lifetime Tier-1 + 5% Tier-2</strong>
          </div>
          <div className="flex justify-between border-b border-slate-200/60 dark:border-white/5 pb-2">
            <span className="text-slate-600 dark:text-gray-400 font-medium">Streak Multiplier:</span>
            <strong className="text-base-blue dark:text-base-cyan font-extrabold">Up to 5.0x (7+ Active Days)</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600 dark:text-gray-400 font-medium">Archon Tier Perk:</span>
            <strong className="text-purple-600 dark:text-purple-400 font-extrabold">Verifiable Onchain Airdrop Whitelist Certificate</strong>
          </div>
        </div>
      </section>

    </div>
  );
}
