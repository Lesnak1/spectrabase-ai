'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { createConfig, http, WagmiProvider } from 'wagmi';
import { base, baseSepolia } from 'wagmi/chains';
import { injected } from 'wagmi/connectors';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BASE_MAINNET_RPC, BASE_SEPOLIA_RPC } from '@/lib/constants';

const queryClient = new QueryClient();

export const wagmiConfig = createConfig({
  chains: [base, baseSepolia],
  connectors: [
    injected({
      target: 'metaMask',
    }),
    injected({
      target() {
        return {
          id: 'coinbaseWallet',
          name: 'Coinbase Smart Wallet',
          provider: typeof window !== 'undefined' ? (window as any).coinbaseWalletExtension || (window as any).ethereum : undefined,
        };
      },
    }),
    injected(),
  ],
  transports: {
    [base.id]: http(process.env.NEXT_PUBLIC_BASE_RPC_URL || BASE_MAINNET_RPC),
    [baseSepolia.id]: http(process.env.NEXT_PUBLIC_BASE_SEPOLIA_RPC_URL || BASE_SEPOLIA_RPC),
  },
  ssr: true,
});

export type TabType = 'terminal' | 'radar' | 'security' | 'basename' | 'sparks' | 'docs' | 'about';
export type ThemeMode = 'dark' | 'light';

interface AppSettingsContextType {
  apiKey: string;
  setApiKey: (key: string) => void;
  customRpc: string;
  setCustomRpc: (rpc: string) => void;
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  intentToExecute: any | null;
  setIntentToExecute: (intent: any | null) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
}

const AppSettingsContext = createContext<AppSettingsContextType>({
  apiKey: '',
  setApiKey: () => {},
  customRpc: '',
  setCustomRpc: () => {},
  activeTab: 'terminal',
  setActiveTab: () => {},
  intentToExecute: null,
  setIntentToExecute: () => {},
  theme: 'dark',
  toggleTheme: () => {},
});

export const useAppSettings = () => useContext(AppSettingsContext);

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [apiKey, setApiKeyState] = useState('');
  const [customRpc, setCustomRpcState] = useState('');
  const [activeTab, setActiveTab] = useState<TabType>('terminal');
  const [intentToExecute, setIntentToExecute] = useState<any | null>(null);
  const [theme, setThemeState] = useState<ThemeMode>('dark');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedKey = localStorage.getItem('spectrabase_deepseek_key');
      if (savedKey) {
        setApiKeyState(savedKey);
      }

      const savedRpc = localStorage.getItem('spectrabase_custom_rpc');
      if (savedRpc) setCustomRpcState(savedRpc);

      const savedTheme = localStorage.getItem('spectrabase_theme') as ThemeMode;
      if (savedTheme === 'light' || savedTheme === 'dark') {
        setThemeState(savedTheme);
        document.documentElement.classList.toggle('dark', savedTheme === 'dark');
        document.documentElement.classList.toggle('light', savedTheme === 'light');
      } else {
        document.documentElement.classList.add('dark');
      }
    }
  }, []);

  const setApiKey = (key: string) => {
    setApiKeyState(key);
    if (typeof window !== 'undefined') {
      localStorage.setItem('spectrabase_deepseek_key', key);
    }
  };

  const setCustomRpc = (rpc: string) => {
    setCustomRpcState(rpc);
    if (typeof window !== 'undefined') {
      localStorage.setItem('spectrabase_custom_rpc', rpc);
    }
  };

  const toggleTheme = () => {
    const nextTheme: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    setThemeState(nextTheme);
    if (typeof window !== 'undefined') {
      localStorage.setItem('spectrabase_theme', nextTheme);
      document.documentElement.classList.remove('dark', 'light');
      document.documentElement.classList.add(nextTheme);
    }
  };

  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <AppSettingsContext.Provider
          value={{
            apiKey,
            setApiKey,
            customRpc,
            setCustomRpc,
            activeTab,
            setActiveTab,
            intentToExecute,
            setIntentToExecute,
            theme,
            toggleTheme,
          }}
        >
          {children}
        </AppSettingsContext.Provider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
