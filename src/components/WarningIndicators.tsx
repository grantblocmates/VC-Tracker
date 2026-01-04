'use client';

import { Token } from '@/types';
import { calculateTokenMetrics, formatMultiple, formatPrice } from '@/utils/calculations';
import { AlertTriangle, ShieldX, TrendingDown, Clock, Users, AlertOctagon } from 'lucide-react';

interface WarningIndicatorsProps {
  tokens: Token[];
}

const DEFUNCT_INVESTORS = [
  'FTX Ventures',
  'FTX',
  'Alameda Research',
  'Three Arrows Capital',
  '3AC'
];

const RISKY_INVESTORS = [
  'Jump Crypto',
  'Defiance Capital',
  'Sino Global Capital',
  'Tiger Global'
];

interface TokenWarning {
  token: Token;
  warnings: {
    type: 'defunct' | 'risky' | 'dumped' | 'unlock' | 'poor-performance';
    severity: 'critical' | 'high' | 'medium';
    message: string;
    details: string;
  }[];
}

function analyzeTokenRisks(tokens: Token[]): TokenWarning[] {
  const warnings: TokenWarning[] = [];

  tokens.forEach(token => {
    const tokenWarnings: TokenWarning['warnings'] = [];
    const metrics = calculateTokenMetrics(token);

    // Check for defunct investors
    token.fundingRounds.forEach(round => {
      round.investors.forEach(investor => {
        if (DEFUNCT_INVESTORS.some(d => investor.toLowerCase().includes(d.toLowerCase()))) {
          tokenWarnings.push({
            type: 'defunct',
            severity: 'critical',
            message: `Backed by ${investor}`,
            details: 'This investor is now defunct. May face selling pressure from liquidators.'
          });
        }
      });
    });

    // Check for risky investors
    token.fundingRounds.forEach(round => {
      round.investors.forEach(investor => {
        if (RISKY_INVESTORS.some(r => investor.toLowerCase().includes(r.toLowerCase()))) {
          if (!tokenWarnings.find(w => w.message.includes(investor))) {
            tokenWarnings.push({
              type: 'risky',
              severity: 'high',
              message: `Backed by ${investor}`,
              details: 'This investor has underperformed historically.'
            });
          }
        }
      });
    });

    // Check for retail dump
    if (metrics.listingToCurrentMultiple < 0.5) {
      tokenWarnings.push({
        type: 'dumped',
        severity: 'high',
        message: `Down ${((1 - metrics.listingToCurrentMultiple) * 100).toFixed(0)}% from listing`,
        details: `Listed at ${formatPrice(token.listing.priceUSD)}, now ${formatPrice(token.performance.currentPrice)}`
      });
    }

    // Check for high VC markup at listing
    if (metrics.seedToListingMultiple > 50) {
      tokenWarnings.push({
        type: 'unlock',
        severity: 'medium',
        message: `${formatMultiple(metrics.seedToListingMultiple)} markup at listing`,
        details: 'Extreme markup means heavy potential selling pressure from unlocks.'
      });
    }

    // Poor overall performance
    if (metrics.performanceRating === 'Poor' || metrics.performanceRating === 'Terrible') {
      tokenWarnings.push({
        type: 'poor-performance',
        severity: metrics.performanceRating === 'Terrible' ? 'critical' : 'high',
        message: `${metrics.performanceRating} performance rating`,
        details: 'Token has significantly underperformed since listing.'
      });
    }

    if (tokenWarnings.length > 0) {
      warnings.push({
        token,
        warnings: tokenWarnings
      });
    }
  });

  // Sort by number of critical warnings
  return warnings.sort((a, b) => {
    const aCritical = a.warnings.filter(w => w.severity === 'critical').length;
    const bCritical = b.warnings.filter(w => w.severity === 'critical').length;
    return bCritical - aCritical;
  });
}

function getSeverityColor(severity: string) {
  switch (severity) {
    case 'critical':
      return 'bg-crypto-red/20 border-crypto-red/50 text-crypto-red';
    case 'high':
      return 'bg-orange-500/20 border-orange-500/50 text-orange-400';
    case 'medium':
      return 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400';
    default:
      return 'bg-gray-500/20 border-gray-500/50 text-gray-400';
  }
}

function getWarningIcon(type: string) {
  switch (type) {
    case 'defunct':
      return <ShieldX className="w-4 h-4" />;
    case 'risky':
      return <AlertOctagon className="w-4 h-4" />;
    case 'dumped':
      return <TrendingDown className="w-4 h-4" />;
    case 'unlock':
      return <Clock className="w-4 h-4" />;
    case 'poor-performance':
      return <AlertTriangle className="w-4 h-4" />;
    default:
      return <AlertTriangle className="w-4 h-4" />;
  }
}

export default function WarningIndicators({ tokens }: WarningIndicatorsProps) {
  const tokenWarnings = analyzeTokenRisks(tokens);

  const criticalCount = tokenWarnings.filter(tw =>
    tw.warnings.some(w => w.severity === 'critical')
  ).length;

  return (
    <div className="bg-dark-card border border-dark-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-crypto-red" />
            <h3 className="text-lg font-semibold">Risk Alerts</h3>
          </div>
          <p className="text-gray-400 text-sm mt-1">
            Tokens with concerning characteristics for retail investors
          </p>
        </div>
        {criticalCount > 0 && (
          <div className="px-3 py-1 bg-crypto-red/20 border border-crypto-red/50 rounded-full">
            <span className="text-crypto-red font-semibold">{criticalCount} Critical</span>
          </div>
        )}
      </div>

      {tokenWarnings.length > 0 ? (
        <div className="space-y-4">
          {tokenWarnings.map(({ token, warnings }) => (
            <div
              key={token.id}
              className="bg-dark-bg rounded-lg p-4 border border-dark-border"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div>
                    <span className="font-semibold">{token.name}</span>
                    <span className="text-gray-500 ml-2">{token.ticker}</span>
                  </div>
                </div>
                <span className="text-xs text-gray-500 px-2 py-1 bg-dark-border rounded">
                  {token.category}
                </span>
              </div>

              <div className="space-y-2">
                {warnings.map((warning, index) => (
                  <div
                    key={index}
                    className={`flex items-start gap-3 p-2 rounded border ${getSeverityColor(warning.severity)}`}
                  >
                    <div className="mt-0.5">
                      {getWarningIcon(warning.type)}
                    </div>
                    <div>
                      <div className="font-medium text-sm">{warning.message}</div>
                      <div className="text-xs opacity-70">{warning.details}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          No significant risks detected in current dataset
        </div>
      )}

      {/* General Warning */}
      <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <h4 className="font-semibold text-yellow-400">Important Disclaimer</h4>
            <p className="text-gray-400 mt-1">
              These warnings are based on public data and historical patterns. They do not constitute
              financial advice. Always do your own research (DYOR) before investing. Past performance
              does not guarantee future results.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
