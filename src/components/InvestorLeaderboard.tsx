'use client';

import { Token } from '@/types';
import { investors } from '@/data/investors';
import { getRiskColor, calculateTokenMetrics, formatMultiple } from '@/utils/calculations';
import { AlertTriangle, TrendingUp, TrendingDown, ExternalLink, Shield, ShieldAlert, ShieldX } from 'lucide-react';

interface InvestorLeaderboardProps {
  tokens: Token[];
}

interface InvestorStats {
  name: string;
  type: string;
  website?: string;
  twitter?: string;
  investments: {
    tokenName: string;
    tokenId: string;
    round: string;
    entryPrice: number;
    listingPrice: number;
    currentPrice: number;
    seedToCurrentMultiple: number;
  }[];
  averageMultiple: number;
  totalInvestments: number;
  winRate: number;
  riskScore: 'Low' | 'Medium' | 'High' | 'Very High';
}

function calculateInvestorStats(tokens: Token[]): InvestorStats[] {
  const investorMap = new Map<string, InvestorStats>();

  // Initialize with known investors
  investors.forEach(investor => {
    investorMap.set(investor.name, {
      name: investor.name,
      type: investor.type,
      website: investor.website,
      twitter: investor.twitter,
      investments: [],
      averageMultiple: 0,
      totalInvestments: 0,
      winRate: 0,
      riskScore: investor.riskScore
    });
  });

  // Build investor portfolios from token data
  tokens.forEach(token => {
    const metrics = calculateTokenMetrics(token);

    token.fundingRounds.forEach(round => {
      round.investors.forEach(investorName => {
        if (!investorMap.has(investorName)) {
          investorMap.set(investorName, {
            name: investorName,
            type: 'Unknown',
            investments: [],
            averageMultiple: 0,
            totalInvestments: 0,
            winRate: 0,
            riskScore: 'Medium'
          });
        }

        const investor = investorMap.get(investorName)!;
        investor.investments.push({
          tokenName: token.name,
          tokenId: token.id,
          round: round.round,
          entryPrice: round.priceUSD,
          listingPrice: token.listing.priceUSD,
          currentPrice: token.performance.currentPrice,
          seedToCurrentMultiple: metrics.seedToCurrentMultiple
        });
      });
    });
  });

  // Calculate statistics
  investorMap.forEach(investor => {
    if (investor.investments.length > 0) {
      investor.totalInvestments = investor.investments.length;

      // Calculate average multiple (based on their entry vs current)
      const multiples = investor.investments.map(inv =>
        inv.currentPrice / inv.entryPrice
      );
      investor.averageMultiple = multiples.reduce((a, b) => a + b, 0) / multiples.length;

      // Calculate win rate (investments above entry price)
      const wins = multiples.filter(m => m > 1).length;
      investor.winRate = (wins / multiples.length) * 100;

      // Update risk score based on actual performance
      if (investor.averageMultiple >= 3 && investor.winRate >= 70) {
        investor.riskScore = 'Low';
      } else if (investor.averageMultiple >= 1.5 && investor.winRate >= 50) {
        investor.riskScore = 'Medium';
      } else if (investor.averageMultiple >= 0.5 && investor.winRate >= 30) {
        investor.riskScore = 'High';
      } else {
        investor.riskScore = 'Very High';
      }
    }
  });

  // Sort by average multiple
  return Array.from(investorMap.values())
    .filter(i => i.totalInvestments > 0)
    .sort((a, b) => b.averageMultiple - a.averageMultiple);
}

function getRiskIcon(risk: string) {
  switch (risk) {
    case 'Low':
      return <Shield className="w-4 h-4 text-crypto-green" />;
    case 'Medium':
      return <Shield className="w-4 h-4 text-yellow-400" />;
    case 'High':
      return <ShieldAlert className="w-4 h-4 text-orange-500" />;
    case 'Very High':
      return <ShieldX className="w-4 h-4 text-crypto-red" />;
    default:
      return <Shield className="w-4 h-4 text-gray-400" />;
  }
}

export default function InvestorLeaderboard({ tokens }: InvestorLeaderboardProps) {
  const investorStats = calculateInvestorStats(tokens);

  const topPerformers = investorStats.slice(0, 15);
  const riskyInvestors = investorStats
    .filter(i => i.riskScore === 'High' || i.riskScore === 'Very High')
    .slice(0, 10);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Top Performers */}
      <div className="bg-dark-card border border-dark-border rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-crypto-green" />
          <h3 className="text-lg font-semibold">Top Performing Investors</h3>
        </div>
        <p className="text-gray-400 text-sm mb-4">
          Investors with the highest average returns from seed/private to current prices
        </p>
        <div className="space-y-3">
          {topPerformers.map((investor, index) => (
            <div
              key={investor.name}
              className="flex items-center justify-between p-3 bg-dark-bg rounded-lg hover:bg-dark-border/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-gray-500 font-mono w-6">{index + 1}.</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{investor.name}</span>
                    {getRiskIcon(investor.riskScore)}
                  </div>
                  <div className="text-xs text-gray-500">
                    {investor.totalInvestments} investments in dataset • {investor.winRate.toFixed(0)}% win rate
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className={`font-mono font-semibold ${
                  investor.averageMultiple >= 1 ? 'text-crypto-green' : 'text-crypto-red'
                }`}>
                  {formatMultiple(investor.averageMultiple)} avg
                </div>
                <div className="text-xs text-gray-500">
                  {investor.type}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Risky Investors */}
      <div className="bg-dark-card border border-dark-border rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-crypto-red" />
          <h3 className="text-lg font-semibold">High Risk Investors</h3>
        </div>
        <p className="text-gray-400 text-sm mb-4">
          ⚠️ Exercise caution when these investors are on the cap table
        </p>
        <div className="space-y-3">
          {riskyInvestors.length > 0 ? (
            riskyInvestors.map((investor, index) => (
              <div
                key={investor.name}
                className="flex items-center justify-between p-3 bg-dark-bg rounded-lg border border-crypto-red/20 pulse-warning"
              >
                <div className="flex items-center gap-3">
                  <ShieldX className="w-5 h-5 text-crypto-red" />
                  <div>
                    <div className="font-medium">{investor.name}</div>
                    <div className="text-xs text-gray-500">
                      {investor.totalInvestments} investments • {investor.winRate.toFixed(0)}% win rate
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-crypto-red font-mono font-semibold">
                    {formatMultiple(investor.averageMultiple)} avg
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${getRiskColor(investor.riskScore)}`}>
                    {investor.riskScore} Risk
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              No high-risk investors found in current dataset
            </div>
          )}
        </div>

        {/* Warning Box */}
        <div className="mt-6 p-4 bg-crypto-red/10 border border-crypto-red/30 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-crypto-red flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-crypto-red">Known Defunct Funds</h4>
              <p className="text-sm text-gray-400 mt-1">
                <strong>FTX Ventures</strong>, <strong>Alameda Research</strong>, and <strong>Three Arrows Capital</strong>
                are defunct. Tokens backed by these entities may have experienced significant selling pressure and
                governance issues. Always check cap tables for these investors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
