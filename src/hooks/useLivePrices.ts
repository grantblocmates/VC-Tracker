'use client';

import { useState, useEffect, useCallback } from 'react';
import { Token } from '@/types';
import { PriceData } from '@/lib/coingecko';

interface UseLivePricesOptions {
  refreshInterval?: number; // ms, default 60000 (1 min)
  enabled?: boolean;
}

interface UseLivePricesResult {
  prices: Map<string, PriceData>;
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  isConfigured: boolean;
  refresh: () => Promise<void>;
}

export function useLivePrices(
  tokens: Token[],
  options: UseLivePricesOptions = {}
): UseLivePricesResult {
  const { refreshInterval = 60000, enabled = true } = options;

  const [prices, setPrices] = useState<Map<string, PriceData>>(new Map());
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isConfigured, setIsConfigured] = useState(true);

  const fetchPrices = useCallback(async () => {
    if (!enabled || tokens.length === 0) return;

    setIsLoading(true);
    setError(null);

    try {
      const ids = tokens.map(t => t.id).join(',');
      const response = await fetch(`/api/prices?ids=${ids}`);
      const data = await response.json();

      if (!response.ok) {
        if (response.status === 503 && data.configured === false) {
          setIsConfigured(false);
          setError('API key not configured');
        } else {
          setError(data.error || 'Failed to fetch prices');
        }
        return;
      }

      setIsConfigured(true);
      const newPrices = new Map<string, PriceData>();
      Object.entries(data.data).forEach(([key, value]) => {
        newPrices.set(key, value as PriceData);
      });
      setPrices(newPrices);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Network error');
    } finally {
      setIsLoading(false);
    }
  }, [tokens, enabled]);

  // Initial fetch
  useEffect(() => {
    fetchPrices();
  }, [fetchPrices]);

  // Refresh interval
  useEffect(() => {
    if (!enabled || refreshInterval <= 0) return;

    const interval = setInterval(fetchPrices, refreshInterval);
    return () => clearInterval(interval);
  }, [fetchPrices, refreshInterval, enabled]);

  return {
    prices,
    isLoading,
    error,
    lastUpdated,
    isConfigured,
    refresh: fetchPrices
  };
}

/**
 * Merge live prices into tokens
 */
export function mergeTokensWithLivePrices(
  tokens: Token[],
  livePrices: Map<string, PriceData>
): Token[] {
  return tokens.map(token => {
    const livePrice = livePrices.get(token.id);
    if (!livePrice) return token;

    return {
      ...token,
      performance: {
        ...token.performance,
        currentPrice: livePrice.price,
        athPrice: livePrice.ath,
        athDate: livePrice.athDate,
        atlPrice: livePrice.atl,
        atlDate: livePrice.atlDate,
        priceDate: livePrice.lastUpdated,
        marketCap: {
          circulatingSupply: livePrice.circulatingSupply,
          totalSupply: livePrice.totalSupply || undefined,
          marketCap: livePrice.marketCap,
          fdv: livePrice.fdv || undefined,
          marketCapType: livePrice.circulatingSupply ? 'circulating' : 'fdv'
        }
      },
      dataUpdatedAt: livePrice.lastUpdated
    };
  });
}
