'use client';

import { Token } from '@/types';
import { calculateTokenMetrics, formatMultiple } from '@/utils/calculations';

interface PerformanceChartProps {
  tokens: Token[];
}

export default function PerformanceChart({ tokens }: PerformanceChartProps) {
  const metrics = tokens
    .map(calculateTokenMetrics)
    .sort((a, b) => b.seedToCurrentMultiple - a.seedToCurrentMultiple);

  // Calculate max for scale
  const maxMultiple = Math.max(...metrics.map(m => m.seedToCurrentMultiple), 10);

  return (
    <div className="bg-dark-card border border-dark-border rounded-xl p-6">
      <h3 className="text-lg font-semibold mb-4">Seed Price to Current Price Performance</h3>
      <p className="text-gray-400 text-sm mb-6">
        Visual comparison of how far each token has moved from seed/private round prices
      </p>

      <div className="space-y-3">
        {metrics.map((m) => {
          const barWidth = Math.min((m.seedToCurrentMultiple / maxMultiple) * 100, 100);
          const isPositive = m.seedToCurrentMultiple >= 1;
          const isExcellent = m.seedToCurrentMultiple >= 10;

          return (
            <div key={m.token.id} className="group">
              <div className="flex items-center gap-4 mb-1">
                <div className="w-24 text-sm font-medium truncate">{m.token.ticker}</div>
                <div className="flex-1 h-8 bg-dark-bg rounded-lg overflow-hidden relative">
                  <div
                    className={`h-full rounded-lg transition-all duration-500 ${
                      isExcellent
                        ? 'bg-gradient-to-r from-crypto-green to-emerald-400'
                        : isPositive
                        ? 'bg-crypto-green/60'
                        : 'bg-crypto-red/60'
                    }`}
                    style={{ width: `${barWidth}%` }}
                  />
                  {/* Reference line at 1x */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-yellow-400/50"
                    style={{ left: `${(1 / maxMultiple) * 100}%` }}
                  />
                </div>
                <div
                  className={`w-20 text-right font-mono font-semibold ${
                    isPositive ? 'text-crypto-green' : 'text-crypto-red'
                  }`}
                >
                  {formatMultiple(m.seedToCurrentMultiple)}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 mt-6 pt-4 border-t border-dark-border text-sm text-gray-400">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-gradient-to-r from-crypto-green to-emerald-400" />
          <span>10x+</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-crypto-green/60" />
          <span>1x-10x</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-crypto-red/60" />
          <span>Below entry</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-0.5 h-3 bg-yellow-400/50" />
          <span>Break-even (1x)</span>
        </div>
      </div>
    </div>
  );
}
