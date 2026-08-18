import { NextRequest, NextResponse } from 'next/server';
import { runDeepSeekAgent } from '@/lib/deepseek';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages, apiKey, userAddress } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Messages array is required' }, { status: 400 });
    }

    const response = await runDeepSeekAgent({
      messages,
      apiKey,
      userAddress,
    });

    return NextResponse.json(response);
  } catch (error: any) {
    console.error('Agent route error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
