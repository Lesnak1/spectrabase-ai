import type { Metadata } from 'next';
import './globals.css';
import { WalletProvider } from '@/components/WalletProvider';
import { CyberBackground } from '@/components/CyberBackground';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://spectrabase-ai.vercel.app';

export const metadata: Metadata = {
  title: 'SpectraBase AI — Autonomous Onchain Intelligence & Rewards on Base',
  description: 'The autonomous multi-spectral AI intelligence, security sentinel, intent execution, and viral Sparks reward engine built for the Base ecosystem by Leknax.',
  metadataBase: new URL(APP_URL),
  icons: {
    icon: '/favicon.ico',
    apple: '/icon-192.png',
  },
  openGraph: {
    title: 'SpectraBase AI — Base Autonomous OS',
    description: 'Autonomous AI Co-Pilot, security sentinel, Basename hub, and Sparks reward economy on Base. Built by Leknax.',
    url: APP_URL,
    siteName: 'SpectraBase AI',
    images: [
      {
        url: `${APP_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'SpectraBase AI — Autonomous Onchain Intelligence on Base',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  other: {
    'darkreader-lock': 'true',
    'color-scheme': 'dark light',
    'fc:frame': JSON.stringify({
      version: 'next',
      imageUrl: `${APP_URL}/og-image.png`,
      button: {
        title: 'Launch SpectraBase AI',
        action: {
          type: 'launch_frame',
          name: 'SpectraBase AI',
          url: APP_URL,
          splashImageUrl: `${APP_URL}/splash.png`,
          splashBackgroundColor: '#04060A',
        },
      },
    }),
    'fc:frame:image': `${APP_URL}/og-image.png`,
    'fc:frame:button:1': 'Launch SpectraBase AI',
    'fc:frame:button:1:action': 'link',
    'fc:frame:button:1:target': APP_URL,
    'base:app_id': '6a8422f76ea1f57fed333713',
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
        <meta name="base:app_id" content="6a8422f76ea1f57fed333713" />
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
