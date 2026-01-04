import { Token, TokenMetrics, FundingRound } from '@/types';

export function calculateMultiple(entryPrice: number, currentPrice: number): number {
  if (entryPrice <= 0) return 0;
  return currentPrice / entryPrice;
}

export function formatMultiple(multiple: number): string {
  if (multiple >= 1) {
    return `${multiple.toFixed(2)}x`;
  }
  return `${multiple.toFixed(2)}x`;
}

export function formatCurrency(value: number): string {
  if (value >= 1e9) {
    return `$${(value / 1e9).toFixed(2)}B`;
  }
  if (value >= 1e6) {
    return `$${(value / 1e6).toFixed(2)}M`;
  }
  if (value >= 1e3) {
    return `$${(value / 1e3).toFixed(2)}K`;
  }
  return `$${value.toFixed(2)}`;
}

export function formatPrice(price: number): string {
  if (price >= 1000) {
    return `$${price.toFixed(0)}`;
  }
  if (price >= 1) {
    return `$${price.toFixed(2)}`;
  }
  if (price >= 0.01) {
    return `$${price.toFixed(4)}`;
  }
  return `$${price.toFixed(6)}`;
}

export function getEarliestRound(token: Token): FundingRound | null {
  if (token.fundingRounds.length === 0) return null;
  return token.fundingRounds.reduce((earliest, round) => {
    return new Date(round.date) < new Date(earliest.date) ? round : earliest;
  });
}

export function getLatestPrivateRound(token: Token): FundingRound | null {
  if (token.fundingRounds.length === 0) return null;
  return token.fundingRounds.reduce((latest, round) => {
    return new Date(round.date) > new Date(latest.date) ? round : latest;
  });
}

export function calculateTokenMetrics(token: Token): TokenMetrics {
  const earliestRound = getEarliestRound(token);
  const latestPrivateRound = getLatestPrivateRound(token);

  const seedPrice = earliestRound?.priceUSD || token.listing.priceUSD;
  const privatePrice = latestPrivateRound?.priceUSD || seedPrice;
  const listingPrice = token.listing.priceUSD;
  const currentPrice = token.performance.currentPrice;
  const athPrice = token.performance.athPrice;

  const seedToListingMultiple = calculateMultiple(seedPrice, listingPrice);
  const seedToCurrentMultiple = calculateMultiple(seedPrice, currentPrice);
  const seedToATHMultiple = calculateMultiple(seedPrice, athPrice);
  const privateToListingMultiple = calculateMultiple(privatePrice, listingPrice);
  const listingToCurrentMultiple = calculateMultiple(listingPrice, currentPrice);
  const listingToATHMultiple = calculateMultiple(listingPrice, athPrice);

  let performanceRating: TokenMetrics['performanceRating'];

  if (listingToCurrentMultiple >= 2) {
    performanceRating = 'Excellent';
  } else if (listingToCurrentMultiple >= 1) {
    performanceRating = 'Good';
  } else if (listingToCurrentMultiple >= 0.5) {
    performanceRating = 'Average';
  } else if (listingToCurrentMultiple >= 0.2) {
    performanceRating = 'Poor';
  } else {
    performanceRating = 'Terrible';
  }

  return {
    token,
    seedToListingMultiple,
    seedToCurrentMultiple,
    seedToATHMultiple,
    privateToListingMultiple,
    listingToCurrentMultiple,
    listingToATHMultiple,
    performanceRating
  };
}

export function getPerformanceColor(rating: TokenMetrics['performanceRating']): string {
  switch (rating) {
    case 'Excellent':
      return 'text-crypto-green';
    case 'Good':
      return 'text-green-400';
    case 'Average':
      return 'text-yellow-400';
    case 'Poor':
      return 'text-orange-500';
    case 'Terrible':
      return 'text-crypto-red';
    default:
      return 'text-gray-400';
  }
}

export function getMultipleColor(multiple: number): string {
  if (multiple >= 10) return 'text-crypto-green';
  if (multiple >= 5) return 'text-green-400';
  if (multiple >= 2) return 'text-green-500';
  if (multiple >= 1) return 'text-yellow-400';
  if (multiple >= 0.5) return 'text-orange-400';
  return 'text-crypto-red';
}

export function getRiskColor(risk: string): string {
  switch (risk) {
    case 'Low':
      return 'text-crypto-green bg-crypto-green/10';
    case 'Medium':
      return 'text-yellow-400 bg-yellow-400/10';
    case 'High':
      return 'text-orange-500 bg-orange-500/10';
    case 'Very High':
      return 'text-crypto-red bg-crypto-red/10';
    default:
      return 'text-gray-400 bg-gray-400/10';
  }
}

export function sortTokensByPerformance(tokens: Token[]): TokenMetrics[] {
  return tokens
    .map(calculateTokenMetrics)
    .sort((a, b) => b.seedToCurrentMultiple - a.seedToCurrentMultiple);
}

export function getTopPerformers(tokens: Token[], count: number = 5): TokenMetrics[] {
  return sortTokensByPerformance(tokens).slice(0, count);
}

export function getWorstPerformers(tokens: Token[], count: number = 5): TokenMetrics[] {
  return sortTokensByPerformance(tokens).reverse().slice(0, count);
}

export function getAllInvestors(tokens: Token[]): Map<string, { name: string; tokens: string[]; totalInvestments: number }> {
  const investorMap = new Map<string, { name: string; tokens: string[]; totalInvestments: number }>();

  tokens.forEach(token => {
    token.fundingRounds.forEach(round => {
      round.investors.forEach(investor => {
        if (investorMap.has(investor)) {
          const existing = investorMap.get(investor)!;
          if (!existing.tokens.includes(token.name)) {
            existing.tokens.push(token.name);
            existing.totalInvestments++;
          }
        } else {
          investorMap.set(investor, {
            name: investor,
            tokens: [token.name],
            totalInvestments: 1
          });
        }
      });
    });
  });

  return investorMap;
}
