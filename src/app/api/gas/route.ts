import { NextResponse } from 'next/server';
import { getBaseGas } from '@/lib/onchain-tools';

export const revalidate = 10;

export async function GET() {
  try {
    const gas = await getBaseGas();
    return NextResponse.json(gas);
  } catch (error: any) {
    return NextResponse.json({ error: 'Gas fetch failed' }, { status: 500 });
  }
}
