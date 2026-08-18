import { NextResponse } from 'next/server';
import { getTokenIntel } from '@/lib/onchain-tools';
import { TokenMarketData } from '@/types';

export const revalidate = 30; // 30 seconds ISR caching for live data

export async function GET() {
  try {
    const rawTokens = await getTokenIntel();
    const flattened = Array.isArray(rawTokens) ? rawTokens.flat() : [];

    // Deduplicate by token address
    const seen = new Set<string>();
    const uniqueTokens: TokenMarketData[] = [];

    for (const t of flattened) {
      if (t && t.address && !seen.has(t.address.toLowerCase())) {
        seen.add(t.address.toLowerCase());
        uniqueTokens.push(t);
      }
    }

    return NextResponse.json({
      success: true,
      timestamp: Date.now(),
      tokens: uniqueTokens,
    });
  } catch (error: any) {
    console.error('Radar route error:', error);
    return NextResponse.json({ error: 'Failed to fetch Base radar data' }, { status: 500 });
  }
}
