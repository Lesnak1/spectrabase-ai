import { NextRequest, NextResponse } from 'next/server';
import { auditContract } from '@/lib/onchain-tools';

export async function POST(req: NextRequest) {
  try {
    const { address } = await req.json();
    if (!address) {
      return NextResponse.json({ error: 'Address is required' }, { status: 400 });
    }

    const audit = await auditContract(address);
    return NextResponse.json(audit);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Security scan failed' }, { status: 500 });
  }
}
