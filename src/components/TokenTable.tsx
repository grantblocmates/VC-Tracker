'use client';

import { Token, TokenMetrics } from '@/types';
import {
  calculateTokenMetrics,
  formatMultiple,
  formatPrice,
  formatCurrency,
  getMultipleColor,
  getPerformanceColor,
  getEarliestRound
} from '@/utils/calculations';
import { ExternalLink, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';

interface TokenTableProps {
  tokens: Token[];
}

export default function TokenTable({ tokens }: TokenTableProps) {
  const metrics: TokenMetrics[] = tokens.map(calculateTokenMetrics)
    .sort((a, b) => b.seedToCurrentMultiple - a.seedToCurrentMultiple);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-dark-border text-left">
            <th className="pb-4 px-4 font-medium text-gray-400">Token</th>
            <th className="pb-4 px-4 font-medium text-gray-400">Category</th>
            <th className="pb-4 px-4 font-medium text-gray-400 text-right">Seed/Private Price</th>
            <th className="pb-4 px-4 font-medium text-gray-400 text-right">Listing Price</th>
            <th className="pb-4 px-4 font-medium text-gray-400 text-right">Current Price</th>
            <th className="pb-4 px-4 font-medium text-gray-400 text-right">ATH</th>
            <th className="pb-4 px-4 font-medium text-gray-400 text-right">Seed→Listing</th>
            <th className="pb-4 px-4 font-medium text-gray-400 text-right">Seed→Current</th>
            <th className="pb-4 px-4 font-medium text-gray-400 text-right">Seed→ATH</th>
            <th className="pb-4 px-4 font-medium text-gray-400 text-right">Total Raised</th>
            <th className="pb-4 px-4 font-medium text-gray-400">Status</th>
            <th className="pb-4 px-4 font-medium text-gray-400">Sources</th>
          </tr>
        </thead>
        <tbody>
          {metrics.map((m) => {
            const earliestRound = getEarliestRound(m.token);
            const isAboveListing = m.token.performance.currentPrice >= m.token.listing.priceUSD;
            const isRetailDump = m.listingToCurrentMultiple < 0.5;

            return (
              <tr key={m.token.id} className="border-b border-dark-border/50 table-row-hover">
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div>
                      <div className="font-semibold text-white">{m.token.name}</div>
                      <div className="text-gray-500">{m.token.ticker}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="px-2 py-1 rounded-full text-xs bg-dark-border text-gray-300">
                    {m.token.category}
                  </span>
                </td>
                <td className="py-4 px-4 text-right font-mono text-gray-300">
                  {earliestRound ? formatPrice(earliestRound.priceUSD) : '-'}
                </td>
                <td className="py-4 px-4 text-right font-mono text-gray-300">
                  <div>{formatPrice(m.token.listing.priceUSD)}</div>
                  <div className="text-xs text-gray-500">{m.token.listing.type}</div>
                </td>
                <td className="py-4 px-4 text-right font-mono">
                  <span className={isAboveListing ? 'text-crypto-green' : 'text-crypto-red'}>
                    {formatPrice(m.token.performance.currentPrice)}
                  </span>
                </td>
                <td className="py-4 px-4 text-right font-mono text-crypto-green">
                  {formatPrice(m.token.performance.athPrice)}
                </td>
                <td className={`py-4 px-4 text-right font-mono font-semibold ${getMultipleColor(m.seedToListingMultiple)}`}>
                  {formatMultiple(m.seedToListingMultiple)}
                </td>
                <td className={`py-4 px-4 text-right font-mono font-semibold ${getMultipleColor(m.seedToCurrentMultiple)}`}>
                  <div className="flex items-center justify-end gap-1">
                    {m.seedToCurrentMultiple >= 1 ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    {formatMultiple(m.seedToCurrentMultiple)}
                  </div>
                </td>
                <td className={`py-4 px-4 text-right font-mono font-semibold ${getMultipleColor(m.seedToATHMultiple)}`}>
                  {formatMultiple(m.seedToATHMultiple)}
                </td>
                <td className="py-4 px-4 text-right font-mono text-gray-300">
                  {m.token.totalRaised > 0 ? formatCurrency(m.token.totalRaised) : '-'}
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    {isRetailDump && (
                      <div className="flex items-center gap-1 text-crypto-red text-xs pulse-warning">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Retail Dumped</span>
                      </div>
                    )}
                    <span className={`px-2 py-1 rounded-full text-xs ${getPerformanceColor(m.performanceRating)} bg-dark-border`}>
                      {m.performanceRating}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <a
                      href={m.token.performance.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-crypto-blue hover:underline flex items-center gap-1 text-xs"
                    >
                      <ExternalLink className="w-3 h-3" />
                      CoinGecko
                    </a>
                    {earliestRound && (
                      <a
                        href={earliestRound.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-gray-300 flex items-center gap-1 text-xs"
                      >
                        <ExternalLink className="w-3 h-3" />
                        {earliestRound.sourceName}
                      </a>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
