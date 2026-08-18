'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { useAppSettings } from './WalletProvider';
import { recordQuestCompletion } from '@/lib/sparks-store';
import { AgentMessage } from '@/types';
import confetti from 'canvas-confetti';
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Zap, 
  RefreshCw, 
  ArrowRight,
} from 'lucide-react';

export function AgentTerminal() {
  const { address } = useAccount();
  const { apiKey, setIntentToExecute } = useAppSettings();

  const [messages, setMessages] = useState<AgentMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Welcome to **SpectraBase AI** — the autonomous multi-spectral onchain intelligence agent for the **Base L2** ecosystem powered by **DeepSeek V4 Pro**.\n\nI am connected to Base Mainnet RPC and live DexScreener liquidity pools. What onchain action would you like me to synthesize?`,
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (customPrompt?: string) => {
    const text = (customPrompt || input).trim();
    if (!text || isLoading) return;

    const userMsg: AgentMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content })),
          apiKey,
          userAddress: address || '0x0000000000000000000000000000000000000000',
        }),
      });

      const data = await res.json();

      const aiMsg: AgentMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: data.content || 'Onchain analysis completed.',
        timestamp: Date.now(),
        intent: data.intent,
      };

      setMessages(prev => [...prev, aiMsg]);

      if (data.intent) {
        const questResult = recordQuestCompletion('ai_intent_simulation', address);
        if (questResult.success) {
          confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.8 },
          });
        }
      }
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: 'assistant',
          content: '⚠️ Failed to connect to AI Agent. Please verify your network or check custom API key in Settings.',
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    { label: '⚡ Swap 0.05 ETH to AERO', query: 'Swap 0.05 ETH for AERO on Aerodrome DEX' },
    { label: '🛡️ Audit AERO Contract', query: 'Audit security and honeypot risk of 0x940181a94A35A4569E4529A3CDfB74e48FD98762' },
    { label: '🪪 Resolve jesse.base.eth', query: 'Resolve jesse.base.eth Basename' },
    { label: '📊 Scan My Portfolio', query: 'Scan my Base wallet token balance and portfolio' },
    { label: '⛽ Base Gas Sentinel', query: 'What is the current Base L2 gas fee and network state?' },
  ];

  return (
    <div className="flex h-[calc(100vh-140px)] min-h-[580px] flex-col rounded-3xl border border-blue-500/20 dark:border-blue-500/20 bg-white/80 dark:bg-obsidian-950/80 shadow-2xl backdrop-blur-xl transition-colors duration-300">
      
      {/* Terminal Header */}
      <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-blue-500/15 bg-slate-50/90 dark:bg-obsidian-900/70 px-4 py-3 sm:px-6 rounded-t-3xl">
        <div className="flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-base-blue/15 dark:bg-base-blue/20 border border-base-blue/30 text-base-blue dark:text-base-cyan">
            <Bot className="h-4.5 w-4.5" />
            <div className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 border-2 border-white dark:border-obsidian-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Nexus Agent Co-Pilot</h2>
              <span className="rounded-md bg-gradient-to-r from-base-blue/20 to-purple-500/20 px-2 py-0.5 text-[10px] font-mono font-black text-base-blue dark:text-base-cyan border border-base-blue/30">
                DeepSeek V4 Pro
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-gray-400">Base Mainnet Real-Time Onchain Tool Grounding</p>
          </div>
        </div>

        <button
          onClick={() => {
            setMessages([
              {
                id: 'welcome',
                role: 'assistant',
                content: `Terminal reset. Ready for new onchain instructions on Base powered by DeepSeek V4 Pro.`,
                timestamp: Date.now(),
              },
            ]);
          }}
          className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 shadow-sm"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Clear Chat</span>
        </button>
      </div>

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
                msg.role === 'user'
                  ? 'border-base-blue/40 bg-base-blue text-white shadow-md'
                  : 'border-base-blue/30 bg-base-blue/10 dark:bg-base-blue/20 text-base-blue dark:text-base-cyan'
              }`}
            >
              {msg.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
            </div>

            <div
              className={`max-w-[88%] sm:max-w-[78%] rounded-2xl p-4 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'chat-bubble-user rounded-tr-none'
                  : 'chat-bubble-assistant rounded-tl-none'
              }`}
            >
              <div className="prose prose-slate dark:prose-invert max-w-none text-xs sm:text-sm space-y-2 whitespace-pre-line font-normal text-slate-900 dark:text-slate-100">
                {msg.content}
              </div>

              {/* Onchain Intent Card if Synthesized */}
              {msg.intent && (
                <div className="mt-4 rounded-2xl border border-blue-400/40 dark:border-base-cyan/40 bg-blue-50/90 dark:bg-obsidian-900/95 p-4 shadow-lg">
                  <div className="flex items-center justify-between border-b border-blue-200 dark:border-white/10 pb-2 mb-2">
                    <div className="flex items-center gap-1.5">
                      <Zap className="h-4 w-4 text-base-blue dark:text-base-cyan animate-pulse" />
                      <span className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                        Synthesized Onchain Intent
                      </span>
                    </div>
                    <span className="rounded-md bg-emerald-500/15 dark:bg-emerald-500/20 border border-emerald-500/40 px-2 py-0.5 text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400">
                      {msg.intent.safetyRating}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-700 dark:text-gray-300">
                    <p className="font-bold text-slate-900 dark:text-white">{msg.intent.summary}</p>
                    <p className="text-[11px] text-slate-500 dark:text-gray-400 font-mono">Route: {msg.intent.route}</p>
                    <p className="text-[11px] text-slate-500 dark:text-gray-400 font-mono">Est. Gas: {msg.intent.estimatedGasCostUsd}</p>
                  </div>

                  <button
                    onClick={() => setIntentToExecute(msg.intent)}
                    className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-base-blue to-base-lightBlue py-2.5 text-xs font-extrabold text-white shadow-[0_0_20px_rgba(0,82,255,0.4)] transition-all hover:scale-[1.02]"
                  >
                    <span>Execute Intent on Base</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              <div className="mt-2 text-right text-[10px] text-slate-400 dark:text-gray-500">
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-base-blue/30 bg-base-blue/10 dark:bg-base-blue/20 text-base-blue dark:text-base-cyan">
              <Bot className="h-4 w-4 animate-spin" />
            </div>
            <div className="chat-bubble-assistant rounded-2xl rounded-tl-none p-4 text-xs text-slate-600 dark:text-gray-400 flex items-center gap-2.5">
              <div className="h-2 w-2 rounded-full bg-base-blue dark:bg-base-cyan animate-ping" />
              <span>DeepSeek V4 Pro analyzing Base onchain state & bytecode...</span>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Quick Prompts Carousel */}
      <div className="border-t border-slate-200/80 dark:border-white/5 bg-slate-50/70 dark:bg-obsidian-900/40 px-4 py-2.5">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs no-scrollbar">
          <span className="flex items-center gap-1 text-[11px] font-bold text-slate-600 dark:text-gray-400 whitespace-nowrap">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            Quick Prompts:
          </span>
          {quickPrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(p.query)}
              className="rounded-xl border border-slate-200 dark:border-blue-500/20 bg-white dark:bg-obsidian-900/80 px-3 py-1 text-[11px] font-medium text-slate-700 dark:text-gray-300 transition-all hover:border-base-blue hover:text-base-blue dark:hover:text-white shadow-sm whitespace-nowrap"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Bar */}
      <div className="border-t border-slate-200/80 dark:border-blue-500/15 bg-slate-50/90 dark:bg-obsidian-900/80 p-3 sm:p-4 rounded-b-3xl">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything or request onchain action (e.g. 'Swap 0.05 ETH to AERO', 'Audit 0x9401...')"
            className="flex-1 glass-input rounded-xl px-4 py-2.5 text-xs sm:text-sm placeholder-slate-400 dark:placeholder-gray-500"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-base-blue to-base-lightBlue text-white transition-all hover:scale-105 shadow-md disabled:opacity-40 disabled:hover:scale-100"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>

    </div>
  );
}
