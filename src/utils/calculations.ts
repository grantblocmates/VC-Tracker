import { Token, TokenMetrics, FundingRound, PrivateVsPublicLabel, SortConfig, FilterConfig } from '@/types';

export function calculateMultiple(entryPrice: number, currentPrice: number): number {
  if (entryPrice <= 0) return 0;
  return currentPrice / entryPrice;
}

export function formatMultiple(multiple: number): string {
  if (multiple >= 100) {
    return `${multiple.toFixed(0)}x`;
  }
  if (multiple >= 10) {
    return `${multiple.toFixed(1)}x`;
  }
  return `${multiple.toFixed(2)}x`;
}

export function formatPercent(value: number): string {
  const percent = (value - 1) * 100;
  const sign = percent >= 0 ? '+' : '';
  if (Math.abs(percent) >= 100) {
    return `${sign}${percent.toFixed(0)}%`;
  }
  return `${sign}${percent.toFixed(1)}%`;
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
    return `$${price.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
  }
  if (price >= 1) {
    return `$${price.toFixed(2)}`;
  }
  if (price >= 0.01) {
    return `$${price.toFixed(4)}`;
  }
  if (price >= 0.0001) {
    return `$${price.toFixed(6)}`;
  }
  return `$${price.toExponential(2)}`;
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function formatRelativeDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)}mo ago`;
  return `${Math.floor(diffDays / 365)}y ago`;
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

function getPrivateVsPublicLabel(
  seedToCurrentMultiple: number,
  listingToCurrentMultiple: number
): PrivateVsPublicLabel {
  const privateUp = seedToCurrentMultiple >= 1;
  const publicUp = listingToCurrentMultiple >= 1;

  if (privateUp && publicUp) return 'up-private-up-public';
  if (privateUp && !publicUp) return 'up-private-down-public';
  if (!privateUp && publicUp) return 'down-private-up-public';
  if (!privateUp && !publicUp) return 'down-private-down-public';
  return 'unknown';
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

  const privateVsPublicLabel = getPrivateVsPublicLabel(seedToCurrentMultiple, listingToCurrentMultiple);

  return {
    token,
    seedToListingMultiple,
    seedToCurrentMultiple,
    seedToATHMultiple,
    privateToListingMultiple,
    listingToCurrentMultiple,
    listingToATHMultiple,
    performanceRating,
    privateVsPublicLabel
  };
}

export function getPrivateVsPublicDisplay(label: PrivateVsPublicLabel): { text: string; badgeClass: string } {
  switch (label) {
    case 'up-private-up-public':
      return { text: 'Both Up', badgeClass: 'badge-success' };
    case 'up-private-down-public':
      return { text: 'VC Up / Retail Down', badgeClass: 'badge-danger' };
    case 'down-private-up-public':
      return { text: 'VC Down / Retail Up', badgeClass: 'badge-success' };
    case 'down-private-down-public':
      return { text: 'Both Down', badgeClass: 'badge-danger' };
    default:
      return { text: 'Unknown', badgeClass: 'badge-neutral' };
  }
}

// Sorting utilities
export function sortMetrics(
  metrics: TokenMetrics[],
  sortConfig: SortConfig
): TokenMetrics[] {
  if (!sortConfig.direction) return metrics;

  const sorted = [...metrics].sort((a, b) => {
    let aVal: number | string = 0;
    let bVal: number | string = 0;

    switch (sortConfig.key) {
      case 'name':
        aVal = a.token.name.toLowerCase();
        bVal = b.token.name.toLowerCase();
        break;
      case 'ticker':
        aVal = a.token.ticker.toLowerCase();
        bVal = b.token.ticker.toLowerCase();
        break;
      case 'category':
        aVal = a.token.category.toLowerCase();
        bVal = b.token.category.toLowerCase();
        break;
      case 'chain':
        aVal = (a.token.chain || '').toLowerCase();
        bVal = (b.token.chain || '').toLowerCase();
        break;
      case 'seedPrice':
        const aRound = getEarliestRound(a.token);
        const bRound = getEarliestRound(b.token);
        aVal = aRound?.priceUSD || 0;
        bVal = bRound?.priceUSD || 0;
        break;
      case 'listingPrice':
        aVal = a.token.listing.priceUSD;
        bVal = b.token.listing.priceUSD;
        break;
      case 'currentPrice':
        aVal = a.token.performance.currentPrice;
        bVal = b.token.performance.currentPrice;
        break;
      case 'athPrice':
        aVal = a.token.performance.athPrice;
        bVal = b.token.performance.athPrice;
        break;
      case 'seedToListing':
        aVal = a.seedToListingMultiple;
        bVal = b.seedToListingMultiple;
        break;
      case 'seedToCurrent':
        aVal = a.seedToCurrentMultiple;
        bVal = b.seedToCurrentMultiple;
        break;
      case 'seedToATH':
        aVal = a.seedToATHMultiple;
        bVal = b.seedToATHMultiple;
        break;
      case 'listingToCurrent':
        aVal = a.listingToCurrentMultiple;
        bVal = b.listingToCurrentMultiple;
        break;
      case 'totalRaised':
        aVal = a.token.totalRaised;
        bVal = b.token.totalRaised;
        break;
      case 'listingDate':
        aVal = new Date(a.token.listing.date).getTime();
        bVal = new Date(b.token.listing.date).getTime();
        break;
      default:
        return 0;
    }

    if (typeof aVal === 'string' && typeof bVal === 'string') {
      return sortConfig.direction === 'asc'
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal);
    }

    const numA = aVal as number;
    const numB = bVal as number;
    return sortConfig.direction === 'asc' ? numA - numB : numB - numA;
  });

  return sorted;
}

// Filtering utilities
export function filterMetrics(
  metrics: TokenMetrics[],
  filters: FilterConfig
): TokenMetrics[] {
  return metrics.filter(m => {
    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch =
        m.token.name.toLowerCase().includes(searchLower) ||
        m.token.ticker.toLowerCase().includes(searchLower);
      if (!matchesSearch) return false;
    }

    // Chain filter
    if (filters.chains.length > 0) {
      if (!m.token.chain || !filters.chains.includes(m.token.chain)) {
        return false;
      }
    }

    // Launch window filter
    if (filters.launchWindow !== 'all') {
      const listingDate = new Date(m.token.listing.date);
      const now = new Date();
      const diffDays = Math.floor((now.getTime() - listingDate.getTime()) / (1000 * 60 * 60 * 24));

      const maxDays = filters.launchWindow === '7d' ? 7
        : filters.launchWindow === '30d' ? 30
        : filters.launchWindow === '90d' ? 90
        : Infinity;

      if (diffDays > maxDays) return false;
    }

    // Seller risk filter
    if (filters.hasSellerRisk !== null) {
      const hasRisk = (m.token.sellerRisks?.length || 0) > 0;
      if (filters.hasSellerRisk !== hasRisk) return false;
    }

    return true;
  });
}

// Get unique chains from tokens
export function getUniqueChains(tokens: Token[]): string[] {
  const chains = new Set<string>();
  tokens.forEach(t => {
    if (t.chain) chains.add(t.chain);
  });
  return Array.from(chains).sort();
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

export function getRiskColor(risk: string): string {
  switch (risk) {
    case 'Low':
      return 'badge-success';
    case 'Medium':
      return 'badge-warning';
    case 'High':
      return 'badge-warning';
    case 'Very High':
      return 'badge-danger';
    default:
      return 'badge-neutral';
  }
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
