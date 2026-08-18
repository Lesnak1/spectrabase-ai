'use client';

import React, { useState } from 'react';
import { useAccount, useSendTransaction } from 'wagmi';
import { useAppSettings } from './WalletProvider';
import { recordQuestCompletion } from '@/lib/sparks-store';
import { BASE_BUILDER_ENCODED_SUFFIX } from '@/lib/constants';
import confetti from 'canvas-confetti';
import { 
  Zap, 
  X, 
  ExternalLink, 
  CheckCircle2, 
  AlertCircle
} from 'lucide-react';

export function IntentModal() {
  const { address } = useAccount();
  const { intentToExecute, setIntentToExecute } = useAppSettings();
  const { sendTransactionAsync } = useSendTransaction();

  const [isExecuting, setIsExecuting] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [txError, setTxError] = useState<string | null>(null);

  if (!intentToExecute) return null;

  const handleExecute = async () => {
    if (!address) {
      setTxError('Please connect your Web3 wallet first.');
      return;
    }

    setIsExecuting(true);
    setTxError(null);

    try {
      const valWei = intentToExecute.valueWei ? BigInt(intentToExecute.valueWei) : BigInt(0);
      const rawData = intentToExecute.calldata || '0x';
      // Append Base Builder Attribution Suffix
      const suffix = BASE_BUILDER_ENCODED_SUFFIX.slice(2);
      const dataPayload = (rawData === '0x' ? `0x${suffix}` : `${rawData}${suffix}`) as `0x${string}`;

      const hash = await sendTransactionAsync({
        to: intentToExecute.targetContract as `0x${string}`,
        value: valWei,
        data: dataPayload,
      });

      setTxHash(hash);
      const questRes = recordQuestCompletion('first_intent_swap', address);
      if (questRes.success) {
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.7 } });
      }
    } catch (err: any) {
      setTxError(err?.shortMessage || err?.message || 'Transaction rejected by user.');
    } finally {
      setIsExecuting(false);
    }
  };

  const handleClose = () => {
    setIntentToExecute(null);
    setTxHash(null);
    setTxError(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg rounded-3xl border border-blue-400/30 dark:border-blue-500/30 bg-white dark:bg-obsidian-950 p-6 sm:p-8 shadow-2xl text-slate-900 dark:text-white">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-base-blue/15 text-base-blue dark:text-base-cyan">
              <Zap className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Execute Onchain Intent</h3>
              <p className="text-[11px] text-slate-500 dark:text-gray-400">Base Mainnet (8453)</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="rounded-xl p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Intent Summary */}
        <div className="mt-6 space-y-4">
          <div className="rounded-2xl bg-slate-50 dark:bg-obsidian-900 p-4 border border-slate-200/80 dark:border-white/5">
            <span className="text-[10px] uppercase font-black text-slate-400 dark:text-gray-500">Action Plan</span>
            <p className="font-extrabold text-slate-900 dark:text-white text-sm mt-0.5">{intentToExecute.summary}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-2xl bg-slate-50 dark:bg-obsidian-900 p-3.5 border border-slate-200/80 dark:border-white/5">
              <span className="text-slate-500 dark:text-gray-400 block text-[10px]">Target Protocol</span>
              <p className="font-bold text-slate-900 dark:text-white truncate mt-0.5">{intentToExecute.route}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 dark:bg-obsidian-900 p-3.5 border border-slate-200/80 dark:border-white/5">
              <span className="text-slate-500 dark:text-gray-400 block text-[10px]">Est. Network Gas</span>
              <p className="font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">{intentToExecute.estimatedGasCostUsd}</p>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900 text-white p-3.5 text-xs font-mono">
            <span className="text-[10px] text-gray-400 uppercase block font-sans">Target Router:</span>
            <span className="text-base-cyan text-[11px] break-all">{intentToExecute.targetContract}</span>
          </div>

          {/* Success / Error Messages */}
          {txHash && (
            <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-4 text-xs text-emerald-700 dark:text-emerald-300 space-y-2">
              <div className="flex items-center gap-2 font-bold">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span>Transaction Broadcast to Base Mainnet!</span>
              </div>
              <a
                href={`https://basescan.org/tx/${txHash}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-base-blue dark:text-base-cyan hover:underline"
              >
                <span>View on Basescan: {txHash.slice(0, 10)}...{txHash.slice(-8)}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          )}

          {txError && (
            <div className="rounded-2xl bg-red-500/10 border border-red-500/30 p-3 text-xs text-red-600 dark:text-red-300 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{txError}</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-4 flex items-center justify-end gap-3">
            <button
              onClick={handleClose}
              className="rounded-xl px-4 py-2 text-xs font-bold text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
            >
              Close
            </button>
            {!txHash && (
              <button
                onClick={handleExecute}
                disabled={isExecuting}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-base-blue to-base-lightBlue px-6 py-2.5 text-xs font-extrabold text-white shadow-md transition-all hover:scale-105 disabled:opacity-50"
              >
                {isExecuting ? (
                  <span className="flex items-center gap-1.5">
                    <span className="h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Sign on Wallet...
                  </span>
                ) : (
                  <>
                    <Zap className="h-3.5 w-3.5" />
                    <span>Sign & Broadcast Transaction</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
