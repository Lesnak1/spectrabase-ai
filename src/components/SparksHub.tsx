'use client';

import React, { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { useAppSettings } from './WalletProvider';
import { 
  loadProfile, 
  claimDailyStreak, 
  applyReferral, 
  getStreakMultiplier, 
  generateExportProof,
  recordQuestCompletion 
} from '@/lib/sparks-store';
import { DEFAULT_QUESTS } from '@/lib/constants';
import { UserSparksProfile } from '@/types';
import confetti from 'canvas-confetti';
import { 
  Flame, 
  Zap, 
  Users, 
  Share2, 
  Copy, 
  Check, 
  Trophy, 
  Sparkles,
  ArrowRight,
  Download
} from 'lucide-react';

export function SparksHub() {
  const { address } = useAccount();
  const { setActiveTab } = useAppSettings();

  const [profile, setProfile] = useState<UserSparksProfile>(loadProfile(address));
  const [refInput, setRefInput] = useState('');
  const [copied, setCopied] = useState(false);
  const [claimStatus, setClaimStatus] = useState<string | null>(null);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [proofJson, setProofJson] = useState<string | null>(null);

  useEffect(() => {
    setProfile(loadProfile(address));

    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const refParam = params.get('ref');
      if (refParam && !profile.referredBy) {
        const res = applyReferral(refParam, address);
        if (res.success) {
          setProfile(loadProfile(address));
          confetti({ particleCount: 60, spread: 70, origin: { y: 0.7 } });
        }
      }
    }

    fetch('/api/sparks')
      .then(res => res.json())
      .then(data => {
        if (data.leaderboard) setLeaderboard(data.leaderboard);
      })
      .catch(() => {});
  }, [address]);

  const handleClaimStreak = () => {
    const res = claimDailyStreak(address);
    setClaimStatus(res.message);
    if (res.success) {
      setProfile(loadProfile(address));
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#0052FF', '#00F5FF', '#F59E0B', '#10B981'],
      });
    }
  };

  const handleApplyRef = (e: React.FormEvent) => {
    e.preventDefault();
    if (!refInput.trim()) return;
    const res = applyReferral(refInput.trim(), address);
    setClaimStatus(res.message);
    if (res.success) {
      setProfile(loadProfile(address));
      setRefInput('');
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.7 } });
    }
  };

  const appUrl = typeof window !== 'undefined' ? window.location.origin : 'https://spectrabase.app';
  const refLink = `${appUrl}/?ref=${profile.referralCode}`;

  const copyRefLink = () => {
    navigator.clipboard.writeText(refLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const shareWarpcast = () => {
    const text = encodeURIComponent(`Joined @spectrabase AI — the autonomous onchain intelligence & reward OS on Base! 🔵⚡\n\nUse my invite link to claim +250 Sparks bonus:\n${refLink}`);
    window.open(`https://warpcast.com/~/compose?text=${text}`, '_blank');
    recordQuestCompletion('farcaster_viral_share', address);
    setProfile(loadProfile(address));
  };

  const shareTwitter = () => {
    const text = encodeURIComponent(`Exploring @SpectraBaseAI — autonomous onchain AI agent & security sentinel for @base 🔵⚡\n\nClaim +250 Sparks bonus:\n${refLink}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
    recordQuestCompletion('farcaster_viral_share', address);
    setProfile(loadProfile(address));
  };

  const handleExportProof = () => {
    const proof = generateExportProof(profile);
    setProofJson(proof);
  };

  const tierThresholds = { Scout: 1000, Operative: 5000, Vanguard: 20000, Archon: 50000 };
  const currentThreshold = tierThresholds[profile.tier] || 1000;
  const progressPercent = Math.min(100, Math.round((profile.sparks / currentThreshold) * 100));

  const handleQuestAction = (questId: string, routeTarget?: string) => {
    if (questId === 'daily_checkin') {
      handleClaimStreak();
      return;
    }
    if (questId === 'farcaster_viral_share') {
      shareWarpcast();
      return;
    }
    if (routeTarget) {
      setActiveTab(routeTarget as any);
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Top Banner & Tier Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Profile & Tier */}
        <div className="lg:col-span-2 glass-panel rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-white via-blue-50/40 to-slate-50 dark:from-obsidian-900 dark:via-obsidian-950 dark:to-blue-950/30 border border-blue-200 dark:border-blue-500/25 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 h-64 w-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-6">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-base-blue dark:text-base-cyan">
                  Sparks Reward Economy
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
                  {profile.sparks.toLocaleString()} <span className="text-gradient-gold">SPARKS</span>
                </h2>
                <p className="text-xs text-slate-600 dark:text-gray-400 mt-0.5">
                  Verifiable onchain quest points & future ecosystem yield allocation.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-2xl border border-amber-500/40 bg-amber-50 dark:bg-amber-500/10 px-4 py-2 text-center shadow-sm">
                  <span className="text-[10px] uppercase font-black text-amber-600 dark:text-amber-400">Current Tier</span>
                  <p className="text-sm font-black text-slate-900 dark:text-white tracking-wide">{profile.tier.toUpperCase()}</p>
                </div>
              </div>
            </div>

            {/* Tier Progress Bar */}
            <div className="mt-6">
              <div className="flex justify-between text-xs font-bold mb-2 text-slate-700 dark:text-gray-300">
                <span>Tier Progress: {profile.tier}</span>
                <span className="text-base-blue dark:text-base-cyan">{profile.sparks} / {currentThreshold} Sparks ({progressPercent}%)</span>
              </div>
              <div className="h-3 w-full rounded-full bg-slate-200 dark:bg-obsidian-900 border border-slate-300/60 dark:border-white/10 overflow-hidden p-0.5">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-base-blue via-base-cyan to-amber-500 transition-all duration-700 shadow-md"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Quick Perks Overview */}
          <div className="mt-6 pt-4 border-t border-slate-200 dark:border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
            <div className="rounded-2xl bg-white dark:bg-white/5 border border-slate-200/80 dark:border-transparent p-3 shadow-sm">
              <span className="text-slate-500 dark:text-gray-400 block text-[10px] font-medium">AI Model</span>
              <strong className="text-slate-900 dark:text-white font-extrabold">{profile.tier === 'Archon' || profile.tier === 'Vanguard' ? 'DeepSeek R1' : 'DeepSeek V4'}</strong>
            </div>
            <div className="rounded-2xl bg-white dark:bg-white/5 border border-slate-200/80 dark:border-transparent p-3 shadow-sm">
              <span className="text-slate-500 dark:text-gray-400 block text-[10px] font-medium">Streak Multiplier</span>
              <strong className="text-amber-600 dark:text-amber-400 font-extrabold">{getStreakMultiplier(profile.streak)}x Boost</strong>
            </div>
            <div className="rounded-2xl bg-white dark:bg-white/5 border border-slate-200/80 dark:border-transparent p-3 shadow-sm">
              <span className="text-slate-500 dark:text-gray-400 block text-[10px] font-medium">Referral Share</span>
              <strong className="text-emerald-600 dark:text-emerald-400 font-extrabold">15% Tier-1</strong>
            </div>
            <div className="rounded-2xl bg-white dark:bg-white/5 border border-slate-200/80 dark:border-transparent p-3 shadow-sm">
              <span className="text-slate-500 dark:text-gray-400 block text-[10px] font-medium">Airdrop Whitelist</span>
              <strong className={profile.tier === 'Archon' ? 'text-amber-600 dark:text-amber-300 font-extrabold' : 'text-slate-500 dark:text-gray-400 font-bold'}>
                {profile.tier === 'Archon' ? '💎 Verified' : 'In Progress'}
              </strong>
            </div>
          </div>
        </div>

        {/* Daily Streak Card */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between border border-amber-500/40 bg-gradient-to-b from-amber-500/15 via-white to-amber-50/30 dark:from-amber-500/10 dark:via-obsidian-950 dark:to-obsidian-900 shadow-md">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flame className="h-6 w-6 text-red-500 animate-bounce" />
                <h3 className="text-lg font-black text-slate-900 dark:text-white">Daily Streak</h3>
              </div>
              <span className="rounded-full bg-red-500/15 border border-red-500/40 px-3 py-1 text-xs font-black text-red-600 dark:text-red-400">
                {profile.streak} Days
              </span>
            </div>

            <p className="text-xs text-slate-600 dark:text-gray-300 mt-3 leading-relaxed">
              Check in once every 24 hours to maintain your streak. 7+ active days unlocks the <strong>5.0x Sparks Multiplier</strong> on all onchain actions!
            </p>

            {claimStatus && (
              <div className="mt-4 rounded-xl bg-amber-500/20 border border-amber-500/40 p-3 text-xs text-amber-900 dark:text-amber-200 font-bold">
                {claimStatus}
              </div>
            )}
          </div>

          <button
            onClick={handleClaimStreak}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 py-3 text-xs font-black text-obsidian-950 shadow-lg transition-all hover:scale-[1.03]"
          >
            <Flame className="h-4 w-4 fill-current" />
            <span>Claim Day {profile.streak} (+{Math.round(100 * getStreakMultiplier(profile.streak))} Sparks)</span>
          </button>
        </div>

      </div>

      {/* Dual-Sided Referral Protocol */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-blue-500/20">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-white/10">
          <div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-base-blue dark:text-base-cyan" />
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Dual-Sided Referral Protocol</h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-gray-400 mt-1 max-w-2xl">
              Invite friends to SpectraBase. When they connect, they get <strong>+250 Sparks Welcome Bonus</strong>, and you earn <strong>15% Lifetime Sparks</strong> on all their AI queries, security audits, and intent swaps!
            </p>
          </div>

          {/* Referral Stats */}
          <div className="flex items-center gap-4 text-center">
            <div className="rounded-2xl bg-slate-100 dark:bg-obsidian-900 border border-slate-200 dark:border-white/10 px-4 py-2.5">
              <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-gray-400">Direct Frens</span>
              <p className="text-lg font-black text-slate-900 dark:text-white">{profile.directReferralsCount}</p>
            </div>
            <div className="rounded-2xl bg-slate-100 dark:bg-obsidian-900 border border-slate-200 dark:border-white/10 px-4 py-2.5">
              <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-gray-400">Ref Yield</span>
              <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">+{profile.referralEarnings} Sparks</p>
            </div>
          </div>
        </div>

        {/* Copy Link & Social Share */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 flex items-center gap-2">
            <div className="flex-1 glass-input rounded-xl px-3.5 py-2.5 text-xs font-mono truncate">
              {refLink}
            </div>
            <button
              onClick={copyRefLink}
              className="flex items-center gap-1.5 rounded-xl bg-base-blue px-4 py-2.5 text-xs font-bold text-white hover:bg-base-lightBlue transition-all shadow-md"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Copied!' : 'Copy Link'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={shareWarpcast}
              className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-[#855DCD] hover:bg-[#9B72E5] py-2.5 text-xs font-bold text-white transition-all shadow-md"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>Share on Warpcast</span>
            </button>

            <button
              onClick={shareTwitter}
              className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-black hover:bg-neutral-800 border border-white/20 py-2.5 text-xs font-bold text-white transition-all shadow-md"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>Share on X</span>
            </button>
          </div>
        </div>

        {/* Apply Friend's Code if not yet referred */}
        {!profile.referredBy && (
          <form onSubmit={handleApplyRef} className="mt-6 pt-4 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-center gap-3">
            <span className="text-xs text-slate-600 dark:text-gray-400 font-medium whitespace-nowrap">Have an invite code?</span>
            <input
              type="text"
              value={refInput}
              onChange={(e) => setRefInput(e.target.value)}
              placeholder="Enter referral code (e.g. BASE8842)"
              className="glass-input rounded-xl px-3.5 py-1.5 text-xs w-full sm:w-60"
            />
            <button
              type="submit"
              className="w-full sm:w-auto rounded-xl bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/20 px-4 py-1.5 text-xs font-bold text-slate-800 dark:text-white transition-all"
            >
              Apply (+250 Sparks)
            </button>
          </form>
        )}
      </div>

      {/* Quests & Tasks List */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-blue-500/20">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Onchain Missions & Quests</h3>
            <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">Complete missions on Base to level up your tier.</p>
          </div>
          <button
            onClick={handleExportProof}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 px-3.5 py-1.5 text-xs font-bold text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white shadow-sm"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Verifiable Proof</span>
          </button>
        </div>

        <div className="space-y-3">
          {DEFAULT_QUESTS.map((quest) => {
            const isCompleted = profile.completedQuests.includes(quest.id);
            return (
              <div
                key={quest.id}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl p-4 transition-all border ${
                  isCompleted
                    ? 'bg-emerald-500/10 border-emerald-500/30'
                    : 'bg-white/70 dark:bg-obsidian-900/60 border-slate-200/80 dark:border-white/5 hover:border-blue-500/40 shadow-sm'
                }`}
              >
                <div className="flex items-start sm:items-center gap-3.5">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                    isCompleted
                      ? 'border-emerald-500/40 bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                      : 'border-blue-500/30 bg-base-blue/10 text-base-blue dark:text-base-cyan'
                  }`}>
                    {isCompleted ? <Check className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">{quest.title}</h4>
                      <span className="rounded-md bg-amber-500/15 px-2 py-0.5 text-[10px] font-black text-amber-700 dark:text-amber-300 border border-amber-500/30">
                        +{quest.sparksReward} Sparks
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-gray-400 mt-0.5">{quest.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  {isCompleted ? (
                    <span className="rounded-xl bg-emerald-500/15 px-3.5 py-1 text-xs font-extrabold text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                      Completed ✅
                    </span>
                  ) : (
                    <button
                      onClick={() => handleQuestAction(quest.id, quest.routeTarget)}
                      className="flex items-center gap-1 rounded-xl bg-base-blue hover:bg-base-lightBlue px-4 py-1.5 text-xs font-bold text-white transition-all shadow-md"
                    >
                      <span>{quest.actionText}</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {proofJson && (
          <div className="mt-6 rounded-2xl bg-slate-900 text-white p-4 border border-base-cyan/30 text-xs shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-base-cyan">Verifiable Onchain Certificate (JSON)</span>
              <button onClick={() => setProofJson(null)} className="text-gray-400 hover:text-white">Close</button>
            </div>
            <pre className="overflow-x-auto text-[11px] font-mono text-gray-300 p-2 bg-black/60 rounded-xl">
              {proofJson}
            </pre>
          </div>
        )}
      </div>

      {/* Top Base Builders Leaderboard */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-blue-500/20">
        <div className="flex items-center gap-2 mb-6">
          <Trophy className="h-5 w-5 text-amber-500" />
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Top Base Builders Leaderboard</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 text-slate-500 dark:text-gray-400 font-bold">
                <th className="pb-3 pl-2">Rank</th>
                <th className="pb-3">Builder / Basename</th>
                <th className="pb-3">Tier</th>
                <th className="pb-3">Streak</th>
                <th className="pb-3">Squad</th>
                <th className="pb-3 text-right pr-2">Total Sparks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {leaderboard.map((user) => (
                <tr key={user.rank} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                  <td className="py-3.5 pl-2 font-bold text-slate-900 dark:text-white">
                    {user.rank === 1 ? '🥇 #1' : user.rank === 2 ? '🥈 #2' : user.rank === 3 ? '🥉 #3' : `#${user.rank}`}
                  </td>
                  <td className="py-3.5">
                    <div className="font-bold text-slate-900 dark:text-white">{user.basename}</div>
                    <div className="text-[10px] text-slate-400 dark:text-gray-500 font-mono">{user.address}</div>
                  </td>
                  <td className="py-3.5">
                    <span className="rounded-md bg-purple-500/15 px-2 py-0.5 text-[10px] font-black text-purple-700 dark:text-purple-300 border border-purple-500/30">
                      {user.tier}
                    </span>
                  </td>
                  <td className="py-3.5 font-bold text-amber-600 dark:text-amber-400">🔥 {user.streak}d</td>
                  <td className="py-3.5 text-slate-600 dark:text-gray-300">{user.referrals} frens</td>
                  <td className="py-3.5 text-right pr-2 font-black text-base-blue dark:text-base-cyan">
                    {user.sparks.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
