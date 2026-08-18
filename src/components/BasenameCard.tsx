'use client';

import React, { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { recordQuestCompletion } from '@/lib/sparks-store';
import { BasenameProfile } from '@/types';
import confetti from 'canvas-confetti';
import { 
  UserCheck, 
  Search, 
  ExternalLink, 
  Copy, 
  Check, 
  AlertCircle
} from 'lucide-react';

export function BasenameCard() {
  const { address: userAddress } = useAccount();
  const [inputName, setInputName] = useState('jesse.base.eth');
  const [profile, setProfile] = useState<BasenameProfile | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const resolve = async (nameToResolve?: string) => {
    const target = (nameToResolve || inputName || userAddress || 'jesse.base.eth').trim();
    if (!target) return;

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/basename', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nameOrAddress: target }),
      });

      const data = await res.json();
      if (res.ok) {
        setProfile(data);
        setInputName(target);

        const questRes = recordQuestCompletion('resolve_basename', userAddress);
        if (questRes.success) {
          confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
        }
      } else {
        setError(data.error || 'Failed to resolve Basename.');
      }
    } catch (err: any) {
      console.error('Failed to resolve basename:', err);
      setError('Network error resolving Basename.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    resolve('jesse.base.eth');
  }, []);

  const sampleNames = ['jesse.base.eth', 'brian.base.eth', 'vitalik.base.eth', 'aerodrome.base.eth'];

  const copyAddress = () => {
    if (!profile?.address) return;
    navigator.clipboard.writeText(profile.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Search Header */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-blue-500/20 bg-gradient-to-r from-blue-50 via-white to-cyan-50 dark:from-blue-950/30 dark:via-obsidian-950 dark:to-cyan-950/20">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-base-blue/15 dark:bg-base-blue/20 border border-base-blue/30 text-base-blue dark:text-base-cyan shadow-sm">
            <UserCheck className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">Basename Identity Hub (.base.eth)</h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-400 mt-1">
              Verify forward & reverse Basename records on Base L2 ENS Resolver (`0xC6d566...`) with visual identity cards.
            </p>
          </div>
        </div>

        {/* Input Bar */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-gray-500" />
            <input
              type="text"
              value={inputName}
              onChange={(e) => setInputName(e.target.value)}
              placeholder="Enter any .base.eth name or 0x address..."
              className="w-full glass-input rounded-xl pl-11 pr-4 py-3 text-xs sm:text-sm placeholder-slate-400 dark:placeholder-gray-500 font-mono shadow-sm"
              onKeyDown={(e) => {
                if (e.key === 'Enter') resolve();
              }}
            />
          </div>

          <button
            onClick={() => resolve()}
            disabled={isLoading}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-base-blue to-base-lightBlue px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-md transition-all hover:scale-105"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Resolving...
              </span>
            ) : (
              <>
                <UserCheck className="h-4 w-4" />
                <span>Resolve Basename</span>
              </>
            )}
          </button>
        </div>

        {/* Quick Samples */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[11px] text-slate-500 dark:text-gray-400 font-medium">Sample Basenames:</span>
          {sampleNames.map((s) => (
            <button
              key={s}
              onClick={() => resolve(s)}
              className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-700 dark:text-gray-300 hover:border-base-blue hover:text-base-blue dark:hover:text-white shadow-sm"
            >
              {s}
            </button>
          ))}
          {userAddress && (
            <button
              onClick={() => resolve(userAddress)}
              className="rounded-xl border border-base-blue/40 bg-base-blue/10 dark:bg-base-blue/20 px-3 py-1 text-[11px] text-base-blue dark:text-base-cyan hover:bg-base-blue/20 font-bold"
            >
              My Connected Wallet
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-xs text-red-600 dark:text-red-300 flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Visual 3D Cyber Onchain Identity Card */}
      {profile && (
        <div className="flex justify-center animate-fadeIn">
          <div className="w-full max-w-md glass-panel rounded-3xl p-6 sm:p-8 border border-blue-400/40 dark:border-base-cyan/40 bg-gradient-to-b from-white via-slate-50 to-blue-50/40 dark:from-obsidian-900 dark:via-obsidian-950 dark:to-blue-950/40 shadow-xl relative overflow-hidden space-y-6">
            <div className="absolute top-0 right-0 h-40 w-40 bg-base-blue/10 dark:bg-base-cyan/15 rounded-full blur-3xl pointer-events-none" />
            
            {/* Card Top */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3.5">
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-base-blue to-base-lightBlue font-black text-white text-xl shadow-md">
                  {profile.name.slice(0, 2).toUpperCase()}
                  <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white text-[10px] font-bold">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">{profile.name}</h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="font-mono text-xs text-slate-500 dark:text-gray-400 truncate max-w-[150px]">
                      {profile.address.slice(0, 6)}...{profile.address.slice(-4)}
                    </span>
                    <button onClick={copyAddress} className="text-slate-400 hover:text-slate-900 dark:hover:text-white">
                      {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-base-blue/30 bg-base-blue/10 dark:bg-base-blue/20 px-3 py-1.5 text-center">
                <span className="text-[9px] uppercase font-black text-base-blue dark:text-base-cyan block">Score</span>
                <span className="text-sm font-black text-slate-900 dark:text-white">{profile.activityScore}/100</span>
              </div>
            </div>

            {/* Balances & Stats Grid */}
            <div className="grid grid-cols-2 gap-3 rounded-2xl bg-white dark:bg-obsidian-950/80 border border-slate-200/80 dark:border-white/10 p-4 text-xs shadow-sm">
              <div>
                <span className="text-slate-500 dark:text-gray-400 block text-[11px]">Native ETH Balance</span>
                <p className="text-sm font-black text-slate-900 dark:text-white font-mono">{profile.balanceEth} ETH</p>
              </div>
              <div>
                <span className="text-slate-500 dark:text-gray-400 block text-[11px]">Resolver Contract</span>
                <p className="text-xs font-mono font-bold text-base-blue dark:text-base-cyan">Base L2 ENS</p>
              </div>
            </div>

            {/* Socials / Description */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-white/5 text-slate-600 dark:text-gray-300">
                <span className="text-slate-500 dark:text-gray-400 font-medium">Farcaster:</span>
                <span className="font-bold text-slate-900 dark:text-white">{profile.textRecords.farcaster || `@${profile.name.replace('.base.eth','')}`}</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-white/5 text-slate-600 dark:text-gray-300">
                <span className="text-slate-500 dark:text-gray-400 font-medium">X (Twitter):</span>
                <span className="font-bold text-slate-900 dark:text-white">{profile.textRecords.twitter || `@${profile.name.replace('.base.eth','')}`}</span>
              </div>
              <div className="flex items-center justify-between py-1.5 text-slate-600 dark:text-gray-300">
                <span className="text-slate-500 dark:text-gray-400 font-medium">Status:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">Verified Base Citizen 🔵</span>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={`https://basescan.org/address/${profile.address}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 py-2 text-xs font-bold text-slate-700 dark:text-gray-300 hover:bg-slate-200 dark:hover:bg-white/10"
              >
                <span>Basescan</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <a
                href={`https://base.org/names?search=${profile.name}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl bg-base-blue py-2 text-xs font-bold text-white hover:bg-base-lightBlue shadow-md"
              >
                <span>Manage Name</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
