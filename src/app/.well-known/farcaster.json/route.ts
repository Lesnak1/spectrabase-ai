import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://spectrabase-ai.vercel.app';

  const manifest = {
    accountAssociation: {
      header: 'eyJmaWQiOjMwNTM2OSwidHlwZSI6ImN1c3RvZHkiLCJrZXkiOiIweDQ0MDE2RDFDZDkyODgzRTNkMTJGYTA4MmUzYTY1MTc3M0Q1REQxRjAifQ',
      payload: 'eyJkb21haW4iOiJzcGVjdHJhYmFzZS1haS52ZXJjZWwuYXBwIn0',
      signature: '7jiFBG0/SdfmECBM1OJkWdSYtU5nkv4GSKFChSl/QWdfWzv7Ed0PYL2njXV7wlqtA4Kvuj3FGroqBnMGUkgBpRw='
    },
    frame: {
      version: '1',
      name: 'SpectraBase AI',
      iconUrl: `${appUrl}/icon-192.png`,
      homeUrl: `${appUrl}`,
      imageUrl: `${appUrl}/og-image.png`,
      buttonTitle: 'Launch SpectraBase AI',
      splashImageUrl: `${appUrl}/splash.png`,
      splashBackgroundColor: '#04060A',
      webhookUrl: `${appUrl}/api/webhook`,
      subtitle: 'Autonomous Onchain Intelligence & Security OS on Base',
      description: 'The autonomous AI Co-Pilot, real-time bytecode honeypot auditor, DEX liquidity radar, 3D Basename cards, and dual-sided Sparks reward engine built exclusively for Base L2 by Leknax.',
      primaryCategory: 'tools',
      tags: ['base', 'ai', 'security', 'defi', 'rewards', 'deepseek'],
      heroImageUrl: `${appUrl}/og-image.png`,
      tagline: 'Autonomous Onchain Intelligence Powered by DeepSeek V4 Pro',
      ogTitle: 'SpectraBase AI — Base Autonomous Intelligence OS',
      ogDescription: 'Live EVM bytecode security sentinel, DexScreener liquidity radar, 3D Basename cards, and viral Sparks referral protocol on Base.',
      ogImageUrl: `${appUrl}/og-image.png`,
      castShareUrl: `${appUrl}`
    }
  };

  return NextResponse.json(manifest, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
      'CDN-Cache-Control': 'no-store',
      'Vercel-CDN-Cache-Control': 'no-store',
    },
  });
}
