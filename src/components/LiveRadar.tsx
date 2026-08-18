'use client';

import React, { useState, useEffect } from 'react';
import { useAppSettings } from './WalletProvider';
import { TokenMarketData } from '@/types';
import { 
  TrendingUp, 
  TrendingDown, 
  ExternalLink, 
  RefreshCw, 
  Zap, 
  Search, 
  ArrowUpRight
} from 'lucide-react';

export function LiveRadar() {
  const { setActiveTab } = useAppSettings();
  const [tokens, setTokens] = useState<TokenMarketData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchFilter, setSearchFilter] = useState('');

  const fetchRadarData = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/radar');
      const data = await res.json();
      if (data.tokens) {
        setTokens(data.tokens);
      }
    } catch (err) {
      console.error('Failed to fetch live radar:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRadarData();
    const interval = setInterval(fetchRadarData, 30000);
    return () => clearInterval(interval);
  }, []);

  const filteredTokens = tokens.filter(
    t => t.symbol.toLowerCase().includes(searchFilter.toLowerCase()) || 
         t.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
         t.address.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-50 via-white to-cyan-50 dark:from-base-blue/15 dark:via-obsidian-950 dark:to-base-cyan/10 p-6 sm:p-8 glass-panel">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">Base Live Ecosystem Radar</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-400 mt-1">
            Real-time DEX pool liquidity, 24h volume, and price trends verified from Base Mainnet pairs (100% Live Data).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchRadarData}
            disabled={isLoading}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-blue-500/30 bg-white dark:bg-obsidian-900/80 px-4 py-2 text-xs font-bold text-slate-700 dark:text-gray-300 hover:border-base-blue hover:text-base-blue dark:hover:text-white shadow-sm disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Filter and Stats Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-gray-500" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Filter by token or address..."
            className="w-full glass-input rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500"
          />
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-gray-400 font-medium">
          <span>Tracked Pairs: <strong className="text-slate-900 dark:text-white font-bold">{tokens.length}</strong></span>
          <span>Auto-sync: <strong className="text-emerald-600 dark:text-emerald-400 font-bold">30s Live</strong></span>
        </div>
      </div>

      {/* Token Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {isLoading && tokens.length === 0 ? (
          Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="glass-panel rounded-3xl p-5 animate-pulse space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-slate-200 dark:bg-white/5" />
                <div className="space-y-1.5 flex-1">
                  <div className="h-4 w-20 rounded bg-slate-200 dark:bg-white/5" />
                  <div className="h-3 w-14 rounded bg-slate-200 dark:bg-white/5" />
                </div>
              </div>
              <div className="h-6 w-28 rounded bg-slate-200 dark:bg-white/5" />
              <div className="h-12 rounded-xl bg-slate-200 dark:bg-white/5" />
            </div>
          ))
        ) : filteredTokens.length > 0 ? (
          filteredTokens.map((token) => (
            <div
              key={token.address}
              className="glass-panel glass-panel-hover rounded-3xl p-5 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-base-blue/15 to-base-cyan/20 dark:from-base-blue/30 dark:to-base-cyan/30 border border-base-blue/30 dark:border-base-cyan/30 font-black text-base-blue dark:text-white text-sm shadow-sm">
                      {token.symbol.slice(0, 3)}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">{token.symbol}</h3>
                        <span className="rounded-md bg-slate-100 dark:bg-white/5 px-1.5 py-0.5 text-[9px] font-mono font-bold text-slate-600 dark:text-gray-400 uppercase">
                          {token.dexId || 'Base'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-gray-400 truncate max-w-[130px]">{token.name}</p>
                    </div>
                  </div>

                  <a
                    href={`https://basescan.org/token/${token.address}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-400 hover:text-base-blue dark:hover:text-base-cyan transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>

                {/* Price & 24h Change */}
                <div className="mt-4 flex items-baseline justify-between">
                  <div>
                    <span className="text-lg font-black text-slate-900 dark:text-white">
                      ${parseFloat(token.priceUsd) < 0.01 
                        ? parseFloat(token.priceUsd).toFixed(6) 
                        : parseFloat(token.priceUsd).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                    </span>
                  </div>
                  <div className={`flex items-center gap-0.5 text-xs font-black ${
                    token.priceChange24h >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
                  }`}>
                    {token.priceChange24h >= 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                    <span>{token.priceChange24h > 0 ? `+${token.priceChange24h.toFixed(2)}` : token.priceChange24h.toFixed(2)}%</span>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="mt-3.5 grid grid-cols-2 gap-2 rounded-2xl bg-slate-50 dark:bg-obsidian-900/60 p-3 text-[11px] border border-slate-200/80 dark:border-white/5">
                  <div>
                    <span className="text-slate-500 dark:text-gray-400">Liquidity</span>
                    <p className="font-bold text-slate-900 dark:text-gray-200">${(token.liquidityUsd / 1000).toFixed(1)}k</p>
                  </div>
                  <div>
                    <span className="text-slate-500 dark:text-gray-400">24h Volume</span>
                    <p className="font-bold text-slate-900 dark:text-gray-200">${(token.volume24h / 1000).toFixed(1)}k</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 dark:border-white/5">
                <a
                  href={`https://dexscreener.com/base/${token.pairAddress}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 py-2 text-[11px] font-bold text-slate-700 dark:text-gray-300 transition-colors shadow-sm"
                >
                  <span>DexScreener</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>

                <button
                  onClick={() => setActiveTab('terminal')}
                  className="flex items-center justify-center gap-1 rounded-xl bg-base-blue/15 hover:bg-base-blue/25 dark:bg-base-blue/20 dark:hover:bg-base-blue/40 border border-base-blue/30 dark:border-base-blue/40 py-2 text-[11px] font-extrabold text-base-blue dark:text-base-cyan transition-colors"
                >
                  <Zap className="h-3 w-3" />
                  <span>AI Co-Pilot</span>
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-slate-500 dark:text-gray-400 glass-panel rounded-3xl">
            No tokens matching "{searchFilter}" found on Base radar.
          </div>
        )}
      </div>

    </div>
  );
}
