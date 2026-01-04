export interface FundingRound {
  round: 'Pre-Seed' | 'Seed' | 'Private' | 'Series A' | 'Series B' | 'Series C' | 'Series D' | 'Strategic' | 'Public Sale' | 'IDO' | 'IEO';
  date: string;
  priceUSD: number;
  valuation: number;
  raised: number;
  investors: string[];
  sourceUrl: string;
  sourceName: string;
}

export interface TokenListing {
  type: 'ICO' | 'TGE' | 'IDO' | 'IEO' | 'Direct Listing' | 'Public Sale';
  date: string;
  priceUSD: number;
  fdv?: number;
  sourceUrl: string;
  sourceName: string;
}

export interface MarketCapData {
  circulatingSupply?: number;
  totalSupply?: number;
  maxSupply?: number;
  marketCap?: number; // price * circulating supply
  fdv?: number; // price * total/max supply
  marketCapType: 'circulating' | 'fdv' | 'unknown';
}

export interface TokenPerformance {
  currentPrice: number;
  athPrice: number;
  athDate: string;
  atlPrice: number;
  atlDate: string;
  priceDate: string;
  sourceUrl: string;
  marketCap?: MarketCapData;
}

export interface SellerRisk {
  label: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  walletAddress?: string;
  explorerUrl?: string;
  sourceUrl: string;
  sourceName: string; // e.g., 'Arkham', 'Nansen', 'Public Report'
  description?: string;
}

export interface Token {
  id: string;
  name: string;
  ticker: string;
  category: string;
  chain?: string; // e.g., 'Ethereum', 'Solana', 'Cosmos'
  logo?: string;
  website: string;
  fundingRounds: FundingRound[];
  listing: TokenListing;
  performance: TokenPerformance;
  totalRaised: number;
  description: string;
  sellerRisks?: SellerRisk[];
  dataUpdatedAt?: string; // ISO timestamp
}

export interface Investor {
  id: string;
  name: string;
  type: 'VC' | 'Angel' | 'Fund' | 'Exchange' | 'Accelerator';
  website?: string;
  twitter?: string;
  investments: InvestorInvestment[];
  averageMultiple: number;
  totalInvestments: number;
  successRate: number;
  riskScore: 'Low' | 'Medium' | 'High' | 'Very High';
}

export interface InvestorInvestment {
  tokenId: string;
  tokenName: string;
  round: string;
  entryPrice: number;
  listingPrice: number;
  currentPrice: number;
  multiple: number;
  status: 'Profit' | 'Loss' | 'Break-even';
}

export interface TokenMetrics {
  token: Token;
  seedToListingMultiple: number;
  seedToCurrentMultiple: number;
  seedToATHMultiple: number;
  privateToListingMultiple: number;
  listingToCurrentMultiple: number;
  listingToATHMultiple: number;
  performanceRating: 'Excellent' | 'Good' | 'Average' | 'Poor' | 'Terrible';
  privateVsPublicLabel: PrivateVsPublicLabel;
}

export type PrivateVsPublicLabel =
  | 'up-private-up-public'    // VCs up, retail up
  | 'up-private-down-public'  // VCs up, retail down (dumped on retail)
  | 'down-private-up-public'  // Rare: VCs down, retail up
  | 'down-private-down-public' // Everyone down
  | 'unknown';

export type SortDirection = 'asc' | 'desc' | null;

export interface SortConfig {
  key: string;
  direction: SortDirection;
}

export interface FilterConfig {
  search: string;
  chains: string[];
  launchWindow: '7d' | '30d' | '90d' | 'all';
  hasSellerRisk: boolean | null;
  minVolume?: number;
}
