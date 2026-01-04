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
  sourceUrl: string;
  sourceName: string;
}

export interface TokenPerformance {
  currentPrice: number;
  athPrice: number;
  athDate: string;
  atlPrice: number;
  atlDate: string;
  priceDate: string;
  sourceUrl: string;
}

export interface Token {
  id: string;
  name: string;
  ticker: string;
  category: string;
  logo?: string;
  website: string;
  fundingRounds: FundingRound[];
  listing: TokenListing;
  performance: TokenPerformance;
  totalRaised: number;
  description: string;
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
}
