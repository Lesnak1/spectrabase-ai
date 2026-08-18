import { NextRequest, NextResponse } from 'next/server';
import { resolveBasename } from '@/lib/onchain-tools';

export async function POST(req: NextRequest) {
  try {
    const { nameOrAddress } = await req.json();
    if (!nameOrAddress) {
      return NextResponse.json({ error: 'Name or address is required' }, { status: 400 });
    }

    const profile = await resolveBasename(nameOrAddress);
    return NextResponse.json(profile);
  } catch (error: any) {
    console.error('Basename resolve route error:', error);
    return NextResponse.json({ error: error.message || 'Basename resolution failed' }, { status: 500 });
  }
}
