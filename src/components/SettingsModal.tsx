'use client';

import React, { useState } from 'react';
import { useAppSettings } from './WalletProvider';
import { Settings, Key, Server, X, Check } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const { apiKey, setApiKey, customRpc, setCustomRpc } = useAppSettings();
  const [tempKey, setTempKey] = useState(apiKey);
  const [tempRpc, setTempRpc] = useState(customRpc);
  const [isSaved, setIsSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setApiKey(tempKey);
    setCustomRpc(tempRpc);
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-blue-500/30 bg-white dark:bg-obsidian-950 p-6 sm:p-8 shadow-2xl text-slate-900 dark:text-white">
        
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <Settings className="h-5 w-5 text-base-blue dark:text-base-cyan" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Settings & Custom Keys</h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-4">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-gray-300">
              <Key className="h-3.5 w-3.5 text-base-blue dark:text-base-cyan" />
              <span>DeepSeek API Key</span>
            </label>
            <input
              type="password"
              value={tempKey}
              onChange={(e) => setTempKey(e.target.value)}
              placeholder="sk-..."
              className="mt-1.5 w-full glass-input rounded-xl px-3.5 py-2.5 text-xs font-mono"
            />
            <p className="mt-1 text-[11px] text-slate-500 dark:text-gray-400">
              Active model: <strong className="text-base-blue dark:text-base-cyan">DeepSeek V4 Flash</strong>. Defaults to server key if empty.
            </p>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-gray-300">
              <Server className="h-3.5 w-3.5 text-base-blue dark:text-base-cyan" />
              <span>Custom Base RPC (Optional)</span>
            </label>
            <input
              type="text"
              value={tempRpc}
              onChange={(e) => setTempRpc(e.target.value)}
              placeholder="https://mainnet.base.org"
              className="mt-1.5 w-full glass-input rounded-xl px-3.5 py-2.5 text-xs font-mono"
            />
          </div>

          <div className="pt-4 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2 text-xs font-bold text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-xl bg-base-blue hover:bg-base-lightBlue px-5 py-2 text-xs font-bold text-white shadow-md transition-all"
            >
              {isSaved ? <Check className="h-4 w-4" /> : null}
              <span>{isSaved ? 'Saved!' : 'Save Changes'}</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
