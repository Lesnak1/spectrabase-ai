import { NextResponse } from 'next/server';
import { BASE_BUILDER_CODE, BASE_BUILDER_ENCODED_SUFFIX } from '@/lib/constants';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  return NextResponse.json({
    app_id: '6a8422f76ea1f57fed333713',
    name: 'SpectraBase AI',
    domain: 'spectrabase-ai.vercel.app',
    url: 'https://spectrabase-ai.vercel.app',
    builder_code: BASE_BUILDER_CODE,
    encoded_string: BASE_BUILDER_ENCODED_SUFFIX
  }, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}
