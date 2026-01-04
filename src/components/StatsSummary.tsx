'use client';

import { Token } from '@/types';
import { calculateTokenMetrics, formatCurrency, formatMultiple } from '@/utils/calculations';
import { TrendingUp, TrendingDown, DollarSign, AlertTriangle, BarChart3, Users } from 'lucide-react';

interface StatsSummaryProps {
  tokens: Token[];
}

export default function StatsSummary({ tokens }: StatsSummaryProps) {
  const metrics = tokens.map(calculateTokenMetrics);

  // Calculate aggregate stats
  const totalRaised = tokens.reduce((sum, t) => sum + t.totalRaised, 0);

  const avgSeedToListing = metrics.reduce((sum, m) => sum + m.seedToListingMultiple, 0) / metrics.length;
  const avgSeedToCurrent = metrics.reduce((sum, m) => sum + m.seedToCurrentMultiple, 0) / metrics.length;
  const avgListingToCurrent = metrics.reduce((sum, m) => sum + m.listingToCurrentMultiple, 0) / metrics.length;

  const tokensAboveListing = metrics.filter(m => m.listingToCurrentMultiple >= 1).length;
  const tokensBelowListing = metrics.filter(m => m.listingToCurrentMultiple < 1).length;
  const retailDumped = metrics.filter(m => m.listingToCurrentMultiple < 0.5).length;

  const bestPerformer = metrics.reduce((best, m) =>
    m.seedToCurrentMultiple > best.seedToCurrentMultiple ? m : best
  );

  const worstPerformer = metrics.reduce((worst, m) =>
    m.seedToCurrentMultiple < worst.seedToCurrentMultiple ? m : worst
  );

  // Count unique investors
  const uniqueInvestors = new Set<string>();
  tokens.forEach(t => {
    t.fundingRounds.forEach(r => {
      r.investors.forEach(i => uniqueInvestors.add(i));
    });
  });

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {/* Total Raised */}
      <div className="bg-dark-card border border-dark-border rounded-xl p-4 card-hover">
        <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
          <DollarSign className="w-4 h-4" />
          Total Raised
        </div>
        <div className="text-2xl font-bold gradient-text">
          {formatCurrency(totalRaised)}
        </div>
        <div className="text-gray-500 text-xs mt-1">
          Across {tokens.length} tokens
        </div>
      </div>

      {/* Avg Seed → Listing */}
      <div className="bg-dark-card border border-dark-border rounded-xl p-4 card-hover">
        <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
          <TrendingUp className="w-4 h-4" />
          Avg Seed→Listing
        </div>
        <div className={`text-2xl font-bold ${avgSeedToListing >= 1 ? 'text-crypto-green' : 'text-crypto-red'}`}>
          {formatMultiple(avgSeedToListing)}
        </div>
        <div className="text-gray-500 text-xs mt-1">
          VC unlock profit at listing
        </div>
      </div>

      {/* Avg Seed → Current */}
      <div className="bg-dark-card border border-dark-border rounded-xl p-4 card-hover">
        <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
          <BarChart3 className="w-4 h-4" />
          Avg Seed→Now
        </div>
        <div className={`text-2xl font-bold ${avgSeedToCurrent >= 1 ? 'text-crypto-green' : 'text-crypto-red'}`}>
          {formatMultiple(avgSeedToCurrent)}
        </div>
        <div className="text-gray-500 text-xs mt-1">
          Current VC position value
        </div>
      </div>

      {/* Avg Listing → Current */}
      <div className="bg-dark-card border border-dark-border rounded-xl p-4 card-hover">
        <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
          <TrendingDown className="w-4 h-4" />
          Avg Listing→Now
        </div>
        <div className={`text-2xl font-bold ${avgListingToCurrent >= 1 ? 'text-crypto-green' : 'text-crypto-red'}`}>
          {formatMultiple(avgListingToCurrent)}
        </div>
        <div className="text-gray-500 text-xs mt-1">
          Retail entry performance
        </div>
      </div>

      {/* Above vs Below Listing */}
      <div className="bg-dark-card border border-dark-border rounded-xl p-4 card-hover">
        <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
          <AlertTriangle className="w-4 h-4" />
          Retail Status
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-crypto-green">{tokensAboveListing}</span>
          <span className="text-gray-500">/</span>
          <span className="text-2xl font-bold text-crypto-red">{tokensBelowListing}</span>
        </div>
        <div className="text-gray-500 text-xs mt-1">
          Above / Below listing price
        </div>
      </div>

      {/* Unique Investors */}
      <div className="bg-dark-card border border-dark-border rounded-xl p-4 card-hover">
        <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
          <Users className="w-4 h-4" />
          Investors
        </div>
        <div className="text-2xl font-bold text-crypto-blue">
          {uniqueInvestors.size}
        </div>
        <div className="text-gray-500 text-xs mt-1">
          Unique VCs & Angels
        </div>
      </div>

      {/* Best Performer */}
      <div className="bg-dark-card border border-crypto-green/30 rounded-xl p-4 card-hover col-span-2 md:col-span-1 lg:col-span-3">
        <div className="flex items-center gap-2 text-crypto-green text-sm mb-2">
          <TrendingUp className="w-4 h-4" />
          Best Performer (Seed→Now)
        </div>
        <div className="flex items-baseline gap-3">
          <span className="text-2xl font-bold text-white">{bestPerformer.token.name}</span>
          <span className="text-crypto-green font-mono font-bold">
            {formatMultiple(bestPerformer.seedToCurrentMultiple)}
          </span>
        </div>
        <div className="text-gray-500 text-xs mt-1">
          {bestPerformer.token.ticker} • {bestPerformer.token.category}
        </div>
      </div>

      {/* Worst Performer */}
      <div className="bg-dark-card border border-crypto-red/30 rounded-xl p-4 card-hover col-span-2 md:col-span-1 lg:col-span-3">
        <div className="flex items-center gap-2 text-crypto-red text-sm mb-2">
          <TrendingDown className="w-4 h-4" />
          Retail Dump Alert ({retailDumped} tokens below 0.5x)
        </div>
        <div className="flex items-baseline gap-3">
          <span className="text-2xl font-bold text-white">{worstPerformer.token.name}</span>
          <span className="text-crypto-red font-mono font-bold">
            {formatMultiple(worstPerformer.seedToCurrentMultiple)}
          </span>
        </div>
        <div className="text-gray-500 text-xs mt-1">
          Worst: {worstPerformer.token.ticker} • {worstPerformer.token.category}
        </div>
      </div>
    </div>
  );
}
