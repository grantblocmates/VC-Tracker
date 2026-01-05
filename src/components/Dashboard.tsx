'use client';

import { useState } from 'react';
import { tokens as staticTokens } from '@/data/tokens';
import TokenTable from '@/components/TokenTable';
import { useLivePrices, mergeTokensWithLivePrices } from '@/hooks/useLivePrices';
import { RefreshCw, Wifi, WifiOff, AlertCircle } from 'lucide-react';

export default function Dashboard() {
  const [useLiveData, setUseLiveData] = useState(true);

  const {
    prices,
    isLoading,
    error,
    lastUpdated,
    isConfigured,
    refresh
  } = useLivePrices(staticTokens, {
    refreshInterval: 60000, // 1 minute
    enabled: useLiveData
  });

  // Merge live prices with static data
  const tokens = useLiveData && prices.size > 0
    ? mergeTokensWithLivePrices(staticTokens, prices)
    : staticTokens;

  const liveCount = prices.size;
  const totalCount = staticTokens.length;

  return (
    <div>
      {/* Live Data Status Bar */}
      <div className="mb-4 flex items-center justify-between text-[11px]">
        <div className="flex items-center gap-4">
          {/* Live toggle */}
          <button
            onClick={() => setUseLiveData(!useLiveData)}
            className={`filter-btn flex items-center gap-1.5 ${useLiveData ? 'active' : ''}`}
          >
            {useLiveData ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
            {useLiveData ? 'Live' : 'Static'}
          </button>

          {/* Status */}
          {useLiveData && (
            <>
              {!isConfigured ? (
                <span className="text-[var(--color-delta-down)] flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  API key not configured
                </span>
              ) : isLoading ? (
                <span className="text-[var(--color-text-muted)]">
                  Fetching prices...
                </span>
              ) : error ? (
                <span className="text-[var(--color-delta-down)] flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {error}
                </span>
              ) : (
                <span className="text-[var(--color-text-muted)]">
                  {liveCount}/{totalCount} live prices
                </span>
              )}
            </>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* Last updated */}
          {useLiveData && lastUpdated && (
            <span className="text-[var(--color-text-muted)]">
              Updated {lastUpdated.toLocaleTimeString()}
            </span>
          )}

          {/* Refresh button */}
          {useLiveData && isConfigured && (
            <button
              onClick={refresh}
              disabled={isLoading}
              className="filter-btn flex items-center gap-1"
            >
              <RefreshCw className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          )}
        </div>
      </div>

      {/* API Configuration Notice */}
      {useLiveData && !isConfigured && (
        <div className="mb-4 p-3 border border-[var(--color-delta-down)] bg-[var(--color-delta-down)]/5 text-[12px]">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-[var(--color-delta-down)] flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-[var(--color-delta-down)]">CoinGecko API not configured</strong>
              <p className="text-[var(--color-text-secondary)] mt-1">
                Add your API key to <code className="bg-[var(--color-surface-secondary)] px-1">.env.local</code>:
              </p>
              <pre className="mt-2 p-2 bg-[var(--color-surface-secondary)] overflow-x-auto">
                COINGECKO_API_KEY=your_key_here{'\n'}
                COINGECKO_API_TIER=demo
              </pre>
              <p className="text-[var(--color-text-muted)] mt-2">
                Get a free API key at{' '}
                <a
                  href="https://www.coingecko.com/en/api/pricing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  coingecko.com/api
                </a>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Token Table */}
      <TokenTable tokens={tokens} isLoading={useLiveData && isLoading && prices.size === 0} />
    </div>
  );
}
