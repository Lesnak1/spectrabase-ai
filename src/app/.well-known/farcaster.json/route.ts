import { NextResponse } from 'next/server';

export async function GET() {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://spectrabase.app';

  const manifest = {
    accountAssociation: {
      header: 'eyJmaWQiOjg4MjQ1MywidHlwZSI6ImN1c3RvZHkiLCJrZXkiOiIweDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifQ',
      payload: 'eyJkb21haW4iOiJzcGVjdHJhYmFzZS5hcHAifQ',
      signature: 'MHgwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAw'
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
      webhookUrl: `${appUrl}/api/webhook`
    }
  };

  return NextResponse.json(manifest, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
