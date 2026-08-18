'use client';

import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import { recordQuestCompletion } from '@/lib/sparks-store';
import { SecurityAuditReport } from '@/types';
import confetti from 'canvas-confetti';
import { 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  Search, 
  ExternalLink,
} from 'lucide-react';

export function SecurityScanner() {
  const { address: userAddress } = useAccount();
  const [targetAddress, setTargetAddress] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<SecurityAuditReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  const runAudit = async (addrToScan?: string) => {
    const addr = (addrToScan || targetAddress).trim();
    if (!addr) return;

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/security', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address: addr }),
      });

      const data = await res.json();
      if (res.ok) {
        setReport(data);
        setTargetAddress(addr);

        const questRes = recordQuestCompletion('ai_security_scan', userAddress);
        if (questRes.success) {
          confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
        }
      } else {
        setError(data.error || 'Security scan failed.');
      }
    } catch (err: any) {
      setError('Failed to connect to Security Sentinel.');
    } finally {
      setIsLoading(false);
    }
  };

  const quickSamples = [
    { label: 'AERO Token', address: '0x940181a94A35A4569E4529A3CDfB74e48FD98762' },
    { label: 'VIRTUAL Token', address: '0x0b3e328455c4059EEb9e3f84b5543F74E24e7E1b' },
    { label: 'DEGEN Token', address: '0x4ed4E862860beD51a9570b96d89aF5E1B0Efefed' },
    { label: 'BRETT Token', address: '0x532f27101965dd16442e59d40670faf5ebb142e4' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-50 via-white to-purple-50 dark:from-blue-950/40 dark:via-obsidian-950 dark:to-purple-950/30 p-6 sm:p-8 glass-panel">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-base-blue/15 dark:bg-base-blue/20 border border-base-blue/30 text-base-blue dark:text-base-cyan shadow-sm">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">Security Sentinel & Honeypot Radar</h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-400 mt-1">
              Direct EVM bytecode inspection on Base Mainnet to detect honeypots, drainers, fee traps, and hidden mints.
            </p>
          </div>
        </div>

        {/* Input Bar */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-gray-500" />
            <input
              type="text"
              value={targetAddress}
              onChange={(e) => setTargetAddress(e.target.value)}
              placeholder="Paste any Base contract address (0x...)"
              className="w-full glass-input rounded-xl pl-11 pr-4 py-3 text-xs sm:text-sm placeholder-slate-400 dark:placeholder-gray-500 font-mono shadow-sm"
            />
          </div>

          <button
            onClick={() => runAudit()}
            disabled={!targetAddress.trim() || isLoading}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-base-blue to-base-lightBlue px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-md transition-all hover:scale-105 disabled:opacity-50"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Scanning Bytecode...
              </span>
            ) : (
              <>
                <ShieldCheck className="h-4 w-4" />
                <span>Audit Contract</span>
              </>
            )}
          </button>
        </div>

        {/* Sample Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[11px] text-slate-500 dark:text-gray-400 font-medium">Quick Test:</span>
          {quickSamples.map((s) => (
            <button
              key={s.label}
              onClick={() => runAudit(s.address)}
              className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-700 dark:text-gray-300 hover:border-base-blue hover:text-base-blue dark:hover:text-white shadow-sm"
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-xs text-red-600 dark:text-red-300 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Report Section */}
      {report && (
        <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6 border border-blue-500/25 animate-fadeIn">
          
          {/* Top Score Overview */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-white/10">
            <div>
              <span className="text-xs font-mono text-slate-500 dark:text-gray-400">Contract Address</span>
              <div className="flex items-center gap-2 mt-0.5">
                <h3 className="text-sm sm:text-base font-bold font-mono text-slate-900 dark:text-white break-all">
                  {report.contractAddress}
                </h3>
                <a
                  href={`https://basescan.org/address/${report.contractAddress}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-400 hover:text-base-blue dark:hover:text-base-cyan"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Risk Gauge Card */}
            <div className={`rounded-2xl border px-6 py-3 text-center ${
              report.riskLevel === 'LOW'
                ? 'border-emerald-500/40 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 shadow-sm'
                : report.riskLevel === 'MEDIUM'
                ? 'border-amber-500/40 bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 shadow-sm'
                : 'border-red-500/40 bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-400 shadow-sm'
            }`}>
              <span className="text-[10px] uppercase font-black tracking-wider">Risk Level</span>
              <div className="text-2xl font-black">{report.riskScore} / 100</div>
              <span className="text-xs font-black uppercase tracking-wider">{report.riskLevel} RISK</span>
            </div>
          </div>

          {/* Key Checks Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-slate-50 dark:bg-obsidian-900/80 border border-slate-200/80 dark:border-white/10 p-4 space-y-1">
              <span className="text-[11px] text-slate-500 dark:text-gray-400">Honeypot Trap</span>
              <div className="flex items-center gap-1.5 font-bold">
                {report.hasHoneypotRisk ? (
                  <span className="text-red-600 dark:text-red-400 flex items-center gap-1"><XCircle className="h-4 w-4" /> High Risk</span>
                ) : (
                  <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1"><CheckCircle2 className="h-4 w-4" /> Passed</span>
                )}
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 dark:bg-obsidian-900/80 border border-slate-200/80 dark:border-white/10 p-4 space-y-1">
              <span className="text-[11px] text-slate-500 dark:text-gray-400">Selfdestruct Opcode</span>
              <div className="flex items-center gap-1.5 font-bold">
                {report.hasSelfDestruct ? (
                  <span className="text-red-600 dark:text-red-400 flex items-center gap-1"><AlertTriangle className="h-4 w-4" /> Detected</span>
                ) : (
                  <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1"><CheckCircle2 className="h-4 w-4" /> Clean</span>
                )}
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 dark:bg-obsidian-900/80 border border-slate-200/80 dark:border-white/10 p-4 space-y-1">
              <span className="text-[11px] text-slate-500 dark:text-gray-400">Buy / Sell Tax</span>
              <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                {report.buyTaxPercent}% / {report.sellTaxPercent}%
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 dark:bg-obsidian-900/80 border border-slate-200/80 dark:border-white/10 p-4 space-y-1">
              <span className="text-[11px] text-slate-500 dark:text-gray-400">Bytecode Size</span>
              <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white font-mono">
                {report.bytecodeSize} bytes
              </div>
            </div>
          </div>

          {/* Positives & Warnings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            
            <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/25 p-5 space-y-3">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
                <CheckCircle2 className="h-4 w-4" />
                <span>Security Strengths ({report.positives.length})</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-700 dark:text-gray-300">
                {report.positives.map((pos, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold">•</span>
                    <span>{pos}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/25 p-5 space-y-3">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-sm">
                <AlertTriangle className="h-4 w-4" />
                <span>Security Warnings ({report.warnings.length})</span>
              </div>
              {report.warnings.length > 0 ? (
                <ul className="space-y-2 text-xs text-slate-700 dark:text-gray-300">
                  {report.warnings.map((warn, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-500 font-bold">•</span>
                      <span>{warn}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-500 dark:text-gray-400">No critical bytecode warnings detected.</p>
              )}
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
