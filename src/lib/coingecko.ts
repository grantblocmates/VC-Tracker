/**
 * CoinGecko API Service
 * Handles price fetching with caching and rate limiting
 */

export interface CoinGeckoPrice {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  fully_diluted_valuation: number | null;
  total_volume: number;
  high_24h: number;
  low_24h: number;
  price_change_24h: number;
  price_change_percentage_24h: number;
  circulating_supply: number;
  total_supply: number | null;
  max_supply: number | null;
  ath: number;
  ath_date: string;
  atl: number;
  atl_date: string;
  last_updated: string;
}

export interface PriceData {
  price: number;
  marketCap: number;
  fdv: number | null;
  volume24h: number;
  priceChange24h: number;
  priceChangePercent24h: number;
  circulatingSupply: number;
  totalSupply: number | null;
  ath: number;
  athDate: string;
  atl: number;
  atlDate: string;
  lastUpdated: string;
  source: 'coingecko';
}

// In-memory cache
const priceCache = new Map<string, { data: PriceData; timestamp: number }>();
const CACHE_TTL = 60 * 1000; // 1 minute cache

// Rate limiting
let lastRequestTime = 0;
const MIN_REQUEST_INTERVAL = 1500; // 1.5 seconds between requests (safe for free tier)

// CoinGecko ID mapping for our tokens
export const TOKEN_TO_COINGECKO_ID: Record<string, string> = {
  'solana': 'solana',
  'aptos': 'aptos',
  'sui': 'sui',
  'arbitrum': 'arbitrum',
  'optimism': 'optimism',
  'worldcoin': 'worldcoin-wld',
  'blur': 'blur',
  'celestia': 'celestia',
  'dymension': 'dymension',
  'starknet': 'starknet',
  'sei': 'sei-network',
  'layerzero': 'layerzero',
  'eigenlayer': 'eigenlayer',
  'wormhole': 'wormhole',
  'ethena': 'ethena',
  'jupiter': 'jupiter-exchange-solana',
  'axie': 'axie-infinity',
  'immutablex': 'immutable-x',
  'zksync': 'zksync',
  'scroll': 'scroll',
  'manta': 'manta-network',
  'pyth': 'pyth-network',
  'saga': 'saga-2',
  'berachain': 'berachain-bera',
  'monad': 'monad', // May not be listed yet
};

function getApiConfig() {
  const apiKey = process.env.COINGECKO_API_KEY;
  const tier = process.env.COINGECKO_API_TIER || 'demo';

  if (!apiKey) {
    return {
      baseUrl: 'https://api.coingecko.com/api/v3',
      headers: {} as Record<string, string>,
      hasKey: false
    };
  }

  // Pro API uses different base URL
  const baseUrl = tier === 'pro'
    ? 'https://pro-api.coingecko.com/api/v3'
    : 'https://api.coingecko.com/api/v3';

  return {
    baseUrl,
    headers: {
      'x-cg-demo-api-key': tier === 'demo' ? apiKey : '',
      'x-cg-pro-api-key': tier === 'pro' ? apiKey : '',
    },
    hasKey: true
  };
}

async function rateLimitedFetch(url: string, headers: Record<string, string>): Promise<Response> {
  const now = Date.now();
  const timeSinceLastRequest = now - lastRequestTime;

  if (timeSinceLastRequest < MIN_REQUEST_INTERVAL) {
    await new Promise(resolve => setTimeout(resolve, MIN_REQUEST_INTERVAL - timeSinceLastRequest));
  }

  lastRequestTime = Date.now();

  const response = await fetch(url, {
    headers: {
      'Accept': 'application/json',
      ...headers
    },
    next: { revalidate: 60 } // Next.js cache for 60 seconds
  });

  if (response.status === 429) {
    // Rate limited - wait and retry once
    console.warn('CoinGecko rate limited, waiting 60s...');
    await new Promise(resolve => setTimeout(resolve, 60000));
    return fetch(url, { headers: { 'Accept': 'application/json', ...headers } });
  }

  return response;
}

/**
 * Fetch price for a single token
 */
export async function fetchTokenPrice(tokenId: string): Promise<PriceData | null> {
  const coingeckoId = TOKEN_TO_COINGECKO_ID[tokenId];
  if (!coingeckoId) {
    console.warn(`No CoinGecko ID mapping for token: ${tokenId}`);
    return null;
  }

  // Check cache
  const cached = priceCache.get(tokenId);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }

  const config = getApiConfig();
  const url = `${config.baseUrl}/coins/markets?vs_currency=usd&ids=${coingeckoId}&order=market_cap_desc&sparkline=false`;

  try {
    const response = await rateLimitedFetch(url, config.headers);

    if (!response.ok) {
      console.error(`CoinGecko API error: ${response.status} ${response.statusText}`);
      return null;
    }

    const data: CoinGeckoPrice[] = await response.json();

    if (!data || data.length === 0) {
      console.warn(`No data returned for token: ${tokenId}`);
      return null;
    }

    const coin = data[0];
    const priceData: PriceData = {
      price: coin.current_price,
      marketCap: coin.market_cap,
      fdv: coin.fully_diluted_valuation,
      volume24h: coin.total_volume,
      priceChange24h: coin.price_change_24h,
      priceChangePercent24h: coin.price_change_percentage_24h,
      circulatingSupply: coin.circulating_supply,
      totalSupply: coin.total_supply,
      ath: coin.ath,
      athDate: coin.ath_date,
      atl: coin.atl,
      atlDate: coin.atl_date,
      lastUpdated: coin.last_updated,
      source: 'coingecko'
    };

    // Update cache
    priceCache.set(tokenId, { data: priceData, timestamp: Date.now() });

    return priceData;
  } catch (error) {
    console.error(`Error fetching price for ${tokenId}:`, error);
    return null;
  }
}

/**
 * Fetch prices for multiple tokens (batched)
 */
export async function fetchMultipleTokenPrices(tokenIds: string[]): Promise<Map<string, PriceData>> {
  const results = new Map<string, PriceData>();

  // Get CoinGecko IDs
  const coingeckoIds = tokenIds
    .map(id => TOKEN_TO_COINGECKO_ID[id])
    .filter(Boolean);

  if (coingeckoIds.length === 0) {
    return results;
  }

  // Check what we have cached
  const uncachedIds: string[] = [];
  tokenIds.forEach(tokenId => {
    const cached = priceCache.get(tokenId);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      results.set(tokenId, cached.data);
    } else if (TOKEN_TO_COINGECKO_ID[tokenId]) {
      uncachedIds.push(tokenId);
    }
  });

  if (uncachedIds.length === 0) {
    return results;
  }

  // Batch fetch uncached tokens
  const config = getApiConfig();
  const cgIds = uncachedIds.map(id => TOKEN_TO_COINGECKO_ID[id]).join(',');
  const url = `${config.baseUrl}/coins/markets?vs_currency=usd&ids=${cgIds}&order=market_cap_desc&sparkline=false`;

  try {
    const response = await rateLimitedFetch(url, config.headers);

    if (!response.ok) {
      console.error(`CoinGecko API error: ${response.status}`);
      return results;
    }

    const data: CoinGeckoPrice[] = await response.json();

    // Map results back to our token IDs
    const cgIdToTokenId = new Map<string, string>();
    uncachedIds.forEach(tokenId => {
      cgIdToTokenId.set(TOKEN_TO_COINGECKO_ID[tokenId], tokenId);
    });

    data.forEach(coin => {
      const tokenId = cgIdToTokenId.get(coin.id);
      if (!tokenId) return;

      const priceData: PriceData = {
        price: coin.current_price,
        marketCap: coin.market_cap,
        fdv: coin.fully_diluted_valuation,
        volume24h: coin.total_volume,
        priceChange24h: coin.price_change_24h,
        priceChangePercent24h: coin.price_change_percentage_24h,
        circulatingSupply: coin.circulating_supply,
        totalSupply: coin.total_supply,
        ath: coin.ath,
        athDate: coin.ath_date,
        atl: coin.atl,
        atlDate: coin.atl_date,
        lastUpdated: coin.last_updated,
        source: 'coingecko'
      };

      results.set(tokenId, priceData);
      priceCache.set(tokenId, { data: priceData, timestamp: Date.now() });
    });

    return results;
  } catch (error) {
    console.error('Error fetching multiple prices:', error);
    return results;
  }
}

/**
 * Clear the price cache
 */
export function clearPriceCache() {
  priceCache.clear();
}

/**
 * Check if API key is configured
 */
export function isApiConfigured(): boolean {
  return !!process.env.COINGECKO_API_KEY;
}
