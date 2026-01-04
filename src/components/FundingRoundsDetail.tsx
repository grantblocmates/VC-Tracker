'use client';

import { useState } from 'react';
import { Token } from '@/types';
import { formatPrice, formatCurrency, formatMultiple, calculateMultiple } from '@/utils/calculations';
import { ChevronDown, ChevronUp, ExternalLink, Users, Calendar, DollarSign } from 'lucide-react';

interface FundingRoundsDetailProps {
  tokens: Token[];
}

export default function FundingRoundsDetail({ tokens }: FundingRoundsDetailProps) {
  const [expandedToken, setExpandedToken] = useState<string | null>(null);

  const toggleExpand = (tokenId: string) => {
    setExpandedToken(expandedToken === tokenId ? null : tokenId);
  };

  return (
    <div className="space-y-4">
      {tokens.map(token => (
        <div
          key={token.id}
          className="bg-dark-card border border-dark-border rounded-xl overflow-hidden card-hover"
        >
          {/* Header */}
          <button
            onClick={() => toggleExpand(token.id)}
            className="w-full flex items-center justify-between p-4 hover:bg-dark-border/30 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-lg">{token.name}</h3>
                  <span className="text-gray-500">{token.ticker}</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-400 mt-1">
                  <span>{token.fundingRounds.length} rounds</span>
                  <span>•</span>
                  <span>{formatCurrency(token.totalRaised)} raised</span>
                  <span>•</span>
                  <span>{token.listing.type} @ {formatPrice(token.listing.priceUSD)}</span>
                </div>
              </div>
            </div>
            {expandedToken === token.id ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>

          {/* Expanded Content */}
          {expandedToken === token.id && (
            <div className="border-t border-dark-border p-4">
              {/* Funding Timeline */}
              <div className="relative">
                {token.fundingRounds.map((round, index) => {
                  const multipleToListing = calculateMultiple(round.priceUSD, token.listing.priceUSD);
                  const multipleToCurrent = calculateMultiple(round.priceUSD, token.performance.currentPrice);

                  return (
                    <div key={index} className="relative pl-8 pb-6 last:pb-0">
                      {/* Timeline line */}
                      {index < token.fundingRounds.length - 1 && (
                        <div className="absolute left-3 top-6 bottom-0 w-0.5 bg-dark-border" />
                      )}
                      {/* Timeline dot */}
                      <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-crypto-blue flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-white" />
                      </div>

                      {/* Content */}
                      <div className="bg-dark-bg rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <span className="px-3 py-1 rounded-full text-sm font-medium bg-crypto-blue/20 text-crypto-blue">
                              {round.round}
                            </span>
                            <span className="text-gray-400 text-sm flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(round.date).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short'
                              })}
                            </span>
                          </div>
                          <a
                            href={round.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-crypto-blue hover:underline flex items-center gap-1 text-sm"
                          >
                            <ExternalLink className="w-4 h-4" />
                            {round.sourceName}
                          </a>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                          <div>
                            <div className="text-gray-400 text-xs mb-1">Price</div>
                            <div className="font-mono font-semibold">{formatPrice(round.priceUSD)}</div>
                          </div>
                          <div>
                            <div className="text-gray-400 text-xs mb-1">Valuation</div>
                            <div className="font-mono">{formatCurrency(round.valuation)}</div>
                          </div>
                          <div>
                            <div className="text-gray-400 text-xs mb-1">Raised</div>
                            <div className="font-mono">{formatCurrency(round.raised)}</div>
                          </div>
                          <div>
                            <div className="text-gray-400 text-xs mb-1">Multiple to Current</div>
                            <div className={`font-mono font-semibold ${
                              multipleToCurrent >= 1 ? 'text-crypto-green' : 'text-crypto-red'
                            }`}>
                              {formatMultiple(multipleToCurrent)}
                            </div>
                          </div>
                        </div>

                        <div>
                          <div className="text-gray-400 text-xs mb-2 flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            Investors ({round.investors.length})
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {round.investors.map((investor, i) => (
                              <span
                                key={i}
                                className="px-2 py-1 rounded-full text-xs bg-dark-border text-gray-300"
                              >
                                {investor}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Listing Event */}
                <div className="relative pl-8">
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-crypto-green flex items-center justify-center">
                    <DollarSign className="w-3 h-3 text-dark-bg" />
                  </div>

                  <div className="bg-crypto-green/10 border border-crypto-green/30 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-crypto-green/20 text-crypto-green">
                          {token.listing.type}
                        </span>
                        <span className="text-gray-400 text-sm flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(token.listing.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                      <a
                        href={token.listing.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-crypto-green hover:underline flex items-center gap-1 text-sm"
                      >
                        <ExternalLink className="w-4 h-4" />
                        {token.listing.sourceName}
                      </a>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-gray-400 text-xs mb-1">Listing Price</div>
                        <div className="font-mono font-semibold text-crypto-green">
                          {formatPrice(token.listing.priceUSD)}
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-400 text-xs mb-1">Current Price</div>
                        <div className="font-mono font-semibold">
                          {formatPrice(token.performance.currentPrice)}
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-400 text-xs mb-1">ATH</div>
                        <div className="font-mono font-semibold text-crypto-green">
                          {formatPrice(token.performance.athPrice)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
