import type { Metadata } from 'next';
import './globals.css';
import { WalletProvider } from '@/components/WalletProvider';
import { CyberBackground } from '@/components/CyberBackground';

export const metadata: Metadata = {
  title: 'SpectraBase AI — Autonomous Onchain Intelligence & Rewards on Base',
  description: 'The autonomous multi-spectral AI intelligence, security sentinel, intent execution, and viral Sparks reward engine built for the Base ecosystem by Leknax.',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: 'SpectraBase AI — Base Autonomous OS',
    description: 'Autonomous AI Co-Pilot, security sentinel, Basename hub, and Sparks reward economy on Base. Built by Leknax.',
    url: 'https://spectrabase.app',
    siteName: 'SpectraBase AI',
    images: [
      {
        url: 'https://spectrabase.app/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  other: {
    'darkreader-lock': 'true',
    'color-scheme': 'dark light',
    'fc:frame': 'vNext',
    'fc:frame:image': 'https://spectrabase.app/og-image.png',
    'fc:frame:button:1': 'Launch SpectraBase AI',
    'fc:frame:button:1:action': 'link',
    'fc:frame:button:1:target': 'https://spectrabase.app',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta name="darkreader-lock" content="true" />
        <meta name="color-scheme" content="dark light" />
      </head>
      <body className="min-h-screen relative antialiased selection:bg-base-blue selection:text-white transition-colors duration-300">
        <WalletProvider>
          <CyberBackground />
          {children}
        </WalletProvider>
      </body>
    </html>
  );
}
