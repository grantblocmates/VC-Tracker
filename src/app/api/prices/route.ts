import { NextResponse } from 'next/server';
import { fetchMultipleTokenPrices, isApiConfigured, TOKEN_TO_COINGECKO_ID } from '@/lib/coingecko';

export const dynamic = 'force-dynamic';
export const revalidate = 60; // Revalidate every 60 seconds

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ids = searchParams.get('ids');

  // Check if API is configured
  if (!isApiConfigured()) {
    return NextResponse.json(
      {
        error: 'CoinGecko API key not configured',
        configured: false,
        message: 'Add COINGECKO_API_KEY to .env.local'
      },
      { status: 503 }
    );
  }

  // Get token IDs to fetch
  const tokenIds = ids
    ? ids.split(',').filter(id => TOKEN_TO_COINGECKO_ID[id])
    : Object.keys(TOKEN_TO_COINGECKO_ID);

  if (tokenIds.length === 0) {
    return NextResponse.json(
      { error: 'No valid token IDs provided' },
      { status: 400 }
    );
  }

  try {
    const prices = await fetchMultipleTokenPrices(tokenIds);

    // Convert Map to object for JSON response
    const pricesObject: Record<string, any> = {};
    prices.forEach((value, key) => {
      pricesObject[key] = value;
    });

    return NextResponse.json({
      success: true,
      data: pricesObject,
      count: prices.size,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Price fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch prices', message: String(error) },
      { status: 500 }
    );
  }
}
