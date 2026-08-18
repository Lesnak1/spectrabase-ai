'use client';

import React, { useState, useEffect } from 'react';
import { useAccount, useConnect, useDisconnect, useBalance } from 'wagmi';
import { base } from 'wagmi/chains';
import { useAppSettings } from './WalletProvider';
import { loadProfile } from '@/lib/sparks-store';
import { UserSparksProfile } from '@/types';
import { 
  Zap, 
  ShieldCheck, 
  UserCheck, 
  Flame, 
  Activity, 
  Settings, 
  Wallet, 
  ExternalLink, 
  TrendingUp,
  Cpu,
  Sun,
  Moon,
  BookOpen,
  Info
} from 'lucide-react';

interface NavbarProps {
  onOpenSettings: () => void;
}

export function Navbar({ onOpenSettings }: NavbarProps) {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance({ address, chainId: base.id });
  const { activeTab, setActiveTab, theme, toggleTheme } = useAppSettings();

  const [profile, setProfile] = useState<UserSparksProfile | null>(null);
  const [gasGwei, setGasGwei] = useState<number>(0.006);
  const [isWalletMenuOpen, setIsWalletMenuOpen] = useState(false);

  useEffect(() => {
    setProfile(loadProfile(address));

    fetch('/api/gas')
      .then(res => res.json())
      .then(data => {
        if (data.l2BaseFeeGwei) setGasGwei(data.l2BaseFeeGwei);
      })
      .catch(() => {});

    const handleStorage = () => setProfile(loadProfile(address));
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [address]);

  const tierColors: Record<string, string> = {
    Scout: 'border-blue-500/40 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10',
    Operative: 'border-cyan-500/40 text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-500/10',
    Vanguard: 'border-purple-500/40 text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-500/10',
    Archon: 'border-amber-400/60 text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-400/10 shadow-[0_0_12px_rgba(251,191,36,0.3)]',
  };

  const formattedBalance = balance
    ? parseFloat(balance.formatted) === 0
      ? '0.000 ETH'
      : parseFloat(balance.formatted) < 0.001
      ? `${parseFloat(balance.formatted).toFixed(4)} ${balance.symbol}`
      : `${parseFloat(balance.formatted).toFixed(3)} ${balance.symbol}`
    : '0.000 ETH';

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-blue-500/15 bg-white/85 dark:bg-obsidian-950/85 backdrop-blur-xl transition-colors duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-3 sm:px-6 py-2.5 sm:py-3">
        
        {/* Brand Identity */}
        <div className="flex items-center gap-3">
          <div 
            onClick={() => setActiveTab('terminal')}
            className="group flex cursor-pointer items-center gap-2.5"
          >
            <div className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-base-blue to-base-cyan p-0.5 shadow-[0_0_20px_rgba(0,82,255,0.4)] transition-transform duration-300 group-hover:scale-105">
              <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-white dark:bg-obsidian-950">
                <Cpu className="h-4.5 w-4.5 sm:h-5 sm:w-5 text-base-blue dark:text-base-cyan transition-transform duration-300 group-hover:rotate-12" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base sm:text-xl font-black tracking-tight text-slate-900 dark:text-white">
                  SPECTRA<span className="text-base-blue dark:text-base-cyan">BASE</span>
                </span>
                <span className="rounded-md bg-base-blue/10 dark:bg-base-blue/20 px-1.5 py-0.5 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider text-base-blue dark:text-base-cyan border border-base-blue/30">
                  AI OS
                </span>
              </div>
              <p className="hidden text-[11px] text-slate-500 dark:text-gray-400 sm:block">Base Autonomous Intelligence & Rewards</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 rounded-2xl bg-slate-100/90 dark:bg-obsidian-900/90 p-1.5 border border-slate-200 dark:border-blue-500/20 shadow-sm">
          <button
            onClick={() => setActiveTab('terminal')}
            className={`flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeTab === 'terminal'
                ? 'bg-base-blue text-white shadow-[0_0_15px_rgba(0,82,255,0.4)]'
                : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-white/5'
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            AI Co-Pilot
          </button>
          <button
            onClick={() => setActiveTab('radar')}
            className={`flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeTab === 'radar'
                ? 'bg-base-blue text-white shadow-[0_0_15px_rgba(0,82,255,0.4)]'
                : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-white/5'
            }`}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            Radar
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeTab === 'security'
                ? 'bg-base-blue text-white shadow-[0_0_15px_rgba(0,82,255,0.4)]'
                : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-white/5'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Security
          </button>
          <button
            onClick={() => setActiveTab('basename')}
            className={`flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeTab === 'basename'
                ? 'bg-base-blue text-white shadow-[0_0_15px_rgba(0,82,255,0.4)]'
                : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-white/5'
            }`}
          >
            <UserCheck className="h-3.5 w-3.5" />
            Basename
          </button>
          <button
            onClick={() => setActiveTab('sparks')}
            className={`relative flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeTab === 'sparks'
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-obsidian-950 shadow-[0_0_15px_rgba(245,158,11,0.4)]'
                : 'text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-500/10'
            }`}
          >
            <Flame className="h-3.5 w-3.5 animate-pulse" />
            Sparks
            {profile && profile.streak > 1 && (
              <span className="flex h-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">
                {profile.streak}d
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('docs')}
            className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-bold transition-all ${
              activeTab === 'docs'
                ? 'bg-base-blue text-white shadow-[0_0_15px_rgba(0,82,255,0.4)]'
                : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-white/5'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Docs
          </button>
          <button
            onClick={() => setActiveTab('about')}
            className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-bold transition-all ${
              activeTab === 'about'
                ? 'bg-base-blue text-white shadow-[0_0_15px_rgba(0,82,255,0.4)]'
                : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-white/5'
            }`}
          >
            <Info className="h-3.5 w-3.5" />
            About
          </button>
        </nav>

        {/* User Status & Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          
          {/* Gas Sentinel Mini */}
          <div className="hidden sm:flex items-center gap-1.5 rounded-xl bg-slate-100/90 dark:bg-obsidian-900/80 px-2.5 py-1 text-xs border border-slate-200 dark:border-blue-500/20 text-slate-700 dark:text-gray-300">
            <Activity className="h-3 w-3 text-emerald-500 animate-pulse" />
            <span className="text-[11px] text-slate-500 dark:text-gray-400">Gas:</span>
            <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{gasGwei} Gwei</span>
          </div>

          {/* Sparks Badge */}
          {profile && (
            <button
              onClick={() => setActiveTab('sparks')}
              className={`flex items-center gap-1.5 rounded-xl border px-2.5 sm:px-3 py-1 text-xs font-extrabold transition-all hover:scale-105 shadow-sm ${
                tierColors[profile.tier] || tierColors.Scout
              }`}
            >
              <Zap className="h-3 w-3 fill-current" />
              <span>{profile.sparks.toLocaleString()}</span>
              <span className="text-[10px] uppercase opacity-80 hidden sm:inline">[{profile.tier}]</span>
            </button>
          )}

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-blue-500/20 bg-slate-100/90 dark:bg-obsidian-900/80 text-slate-700 dark:text-gray-300 transition-colors hover:border-base-blue dark:hover:border-base-cyan/50 hover:text-base-blue dark:hover:text-white shadow-sm"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-400 hover:rotate-45 transition-transform" />
            ) : (
              <Moon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-base-blue hover:-rotate-12 transition-transform" />
            )}
          </button>

          {/* Settings Trigger */}
          <button
            onClick={onOpenSettings}
            className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-blue-500/20 bg-slate-100/90 dark:bg-obsidian-900/80 text-slate-700 dark:text-gray-400 transition-colors hover:border-base-blue dark:hover:border-base-cyan/50 hover:text-slate-900 dark:hover:text-white shadow-sm"
            title="Settings & DeepSeek API Key"
          >
            <Settings className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>

          {/* Web3 Wallet Button */}
          {isConnected ? (
            <div className="relative">
              <button
                onClick={() => setIsWalletMenuOpen(!isWalletMenuOpen)}
                className="flex items-center gap-1.5 sm:gap-2 rounded-xl bg-gradient-to-r from-base-blue/10 to-base-cyan/10 dark:from-base-blue/20 dark:to-base-cyan/20 border border-base-blue/30 dark:border-base-cyan/40 px-2.5 sm:px-3 py-1.5 text-xs font-bold text-slate-900 dark:text-white shadow-sm transition-all hover:border-base-blue"
              >
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="font-mono">
                  {address?.slice(0, 6)}...{address?.slice(-4)}
                </span>
                <span className="rounded bg-slate-200/80 dark:bg-black/40 px-1.5 py-0.5 text-[10px] text-base-blue dark:text-base-cyan font-mono font-bold">
                  {formattedBalance}
                </span>
              </button>

              {isWalletMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 dark:border-blue-500/30 bg-white dark:bg-obsidian-900/95 p-3.5 shadow-2xl backdrop-blur-xl z-50 text-slate-900 dark:text-white">
                  <div className="mb-2 border-b border-slate-100 dark:border-white/10 pb-2">
                    <p className="text-[10px] text-slate-500 dark:text-gray-400">Connected Wallet (Base L2)</p>
                    <p className="font-mono text-xs font-bold truncate">{address}</p>
                    <p className="text-[11px] text-base-blue dark:text-base-cyan font-mono font-bold mt-1">
                      Balance: {formattedBalance}
                    </p>
                  </div>
                  <a
                    href={`https://basescan.org/address/${address}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl px-2.5 py-2 text-xs text-slate-700 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-white/5 font-medium"
                  >
                    <span>View on Basescan</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    onClick={() => {
                      disconnect();
                      setIsWalletMenuOpen(false);
                    }}
                    className="mt-2 w-full rounded-xl bg-red-500/10 border border-red-500/30 py-2 text-center text-xs font-bold text-red-600 dark:text-red-400 hover:bg-red-500/20"
                  >
                    Disconnect Wallet
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => {
                const connector = connectors[0] || connectors.find(c => c.name.includes('Coinbase'));
                if (connector) connect({ connector });
              }}
              className="flex items-center gap-1.5 sm:gap-2 rounded-xl bg-gradient-to-r from-base-blue to-base-lightBlue px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-extrabold text-white shadow-[0_0_20px_rgba(0,82,255,0.35)] transition-all hover:scale-105"
            >
              <Wallet className="h-3.5 w-3.5" />
              <span>Connect</span>
            </button>
          )}

        </div>
      </div>

      {/* Mobile Tab Bar */}
      <div className="flex lg:hidden overflow-x-auto border-t border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-obsidian-950 px-2 py-1.5 gap-1 no-scrollbar">
        <button
          onClick={() => setActiveTab('terminal')}
          className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl py-1.5 text-xs font-bold whitespace-nowrap px-2.5 ${
            activeTab === 'terminal' ? 'bg-base-blue text-white' : 'text-slate-600 dark:text-gray-400'
          }`}
        >
          <Zap className="h-3 w-3" />
          AI Co-Pilot
        </button>
        <button
          onClick={() => setActiveTab('radar')}
          className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl py-1.5 text-xs font-bold whitespace-nowrap px-2.5 ${
            activeTab === 'radar' ? 'bg-base-blue text-white' : 'text-slate-600 dark:text-gray-400'
          }`}
        >
          <TrendingUp className="h-3 w-3" />
          Radar
        </button>
        <button
          onClick={() => setActiveTab('security')}
          className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl py-1.5 text-xs font-bold whitespace-nowrap px-2.5 ${
            activeTab === 'security' ? 'bg-base-blue text-white' : 'text-slate-600 dark:text-gray-400'
          }`}
        >
          <ShieldCheck className="h-3 w-3" />
          Security
        </button>
        <button
          onClick={() => setActiveTab('basename')}
          className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl py-1.5 text-xs font-bold whitespace-nowrap px-2.5 ${
            activeTab === 'basename' ? 'bg-base-blue text-white' : 'text-slate-600 dark:text-gray-400'
          }`}
        >
          <UserCheck className="h-3 w-3" />
          Basename
        </button>
        <button
          onClick={() => setActiveTab('sparks')}
          className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl py-1.5 text-xs font-bold whitespace-nowrap px-2.5 ${
            activeTab === 'sparks' ? 'bg-amber-500 text-obsidian-950' : 'text-amber-600 dark:text-amber-400'
          }`}
        >
          <Flame className="h-3 w-3" />
          Sparks
        </button>
        <button
          onClick={() => setActiveTab('docs')}
          className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl py-1.5 text-xs font-bold whitespace-nowrap px-2.5 ${
            activeTab === 'docs' ? 'bg-base-blue text-white' : 'text-slate-600 dark:text-gray-400'
          }`}
        >
          <BookOpen className="h-3 w-3" />
          Docs
        </button>
        <button
          onClick={() => setActiveTab('about')}
          className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl py-1.5 text-xs font-bold whitespace-nowrap px-2.5 ${
            activeTab === 'about' ? 'bg-base-blue text-white' : 'text-slate-600 dark:text-gray-400'
          }`}
        >
          <Info className="h-3 w-3" />
          About
        </button>
      </div>
    </header>
  );
}
