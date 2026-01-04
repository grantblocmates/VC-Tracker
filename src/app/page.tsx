import { tokens } from '@/data/tokens';
import TokenTable from '@/components/TokenTable';
import InvestorLeaderboard from '@/components/InvestorLeaderboard';
import FundingRoundsDetail from '@/components/FundingRoundsDetail';
import StatsSummary from '@/components/StatsSummary';
import PerformanceChart from '@/components/PerformanceChart';
import WarningIndicators from '@/components/WarningIndicators';
import { ExternalLink, Info, TrendingUp, Users, AlertTriangle, Layers } from 'lucide-react';

export default function Home() {
  return (
    <div className="max-w-[1600px] mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="mb-12">
        <div className="bg-gradient-to-br from-dark-card to-dark-bg border border-dark-border rounded-2xl p-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">Private Round vs Public Listing</span>
              <br />Analysis Dashboard
            </h2>
            <p className="text-gray-400 text-lg mb-6">
              Track how crypto tokens perform from seed/private rounds to public listing and beyond.
              Identify which VCs deliver returns and which tokens dump on retail investors.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <TrendingUp className="w-4 h-4 text-crypto-green" />
                <span>{tokens.length} Tokens Tracked</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Users className="w-4 h-4 text-crypto-blue" />
                <span>120+ Investors Analyzed</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Layers className="w-4 h-4 text-purple-400" />
                <span>Multi-round Funding Data</span>
              </div>
            </div>
          </div>

          {/* Info Box */}
          <div className="mt-6 p-4 bg-crypto-blue/10 border border-crypto-blue/30 rounded-lg">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-crypto-blue flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <h4 className="font-semibold text-crypto-blue">How to Use This Dashboard</h4>
                <p className="text-gray-400 mt-1">
                  Compare <strong>Seed→Listing</strong> multiples (VC profit at TGE) with
                  <strong> Listing→Current</strong> (retail performance). High seed markup combined with
                  negative listing→current often indicates tokens that dumped on retail.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Summary */}
      <section className="mb-12">
        <StatsSummary tokens={tokens} />
      </section>

      {/* Token Performance Table */}
      <section id="tokens" className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Token Performance</h2>
            <p className="text-gray-400 mt-1">
              Compare private round prices to public listing and current performance
            </p>
          </div>
        </div>
        <div className="bg-dark-card border border-dark-border rounded-xl p-6 overflow-hidden">
          <TokenTable tokens={tokens} />
        </div>
      </section>

      {/* Performance Chart */}
      <section className="mb-12">
        <PerformanceChart tokens={tokens} />
      </section>

      {/* Investor Analysis */}
      <section id="investors" className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Investor Analysis</h2>
            <p className="text-gray-400 mt-1">
              Track VC and Angel performance across portfolio investments
            </p>
          </div>
        </div>
        <InvestorLeaderboard tokens={tokens} />
      </section>

      {/* Warning Indicators */}
      <section id="warnings" className="mb-12">
        <WarningIndicators tokens={tokens} />
      </section>

      {/* Funding Rounds Detail */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Funding Round Details</h2>
            <p className="text-gray-400 mt-1">
              Explore individual token funding history with investor breakdowns
            </p>
          </div>
        </div>
        <FundingRoundsDetail tokens={tokens} />
      </section>

      {/* Data Sources */}
      <section className="mb-12">
        <div className="bg-dark-card border border-dark-border rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4">Data Sources</h3>
          <p className="text-gray-400 text-sm mb-4">
            All data is sourced from publicly available information. Click on source links throughout
            the dashboard to verify data points.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <a
              href="https://www.coingecko.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 bg-dark-bg rounded-lg hover:bg-dark-border transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-gray-400" />
              <span className="text-sm">CoinGecko</span>
            </a>
            <a
              href="https://www.crunchbase.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 bg-dark-bg rounded-lg hover:bg-dark-border transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-gray-400" />
              <span className="text-sm">Crunchbase</span>
            </a>
            <a
              href="https://messari.io"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 bg-dark-bg rounded-lg hover:bg-dark-border transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-gray-400" />
              <span className="text-sm">Messari</span>
            </a>
            <a
              href="https://www.theblock.co"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 bg-dark-bg rounded-lg hover:bg-dark-border transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-gray-400" />
              <span className="text-sm">The Block</span>
            </a>
            <a
              href="https://www.coindesk.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 bg-dark-bg rounded-lg hover:bg-dark-border transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-gray-400" />
              <span className="text-sm">CoinDesk</span>
            </a>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section>
        <div className="bg-dark-card border border-dark-border rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4">Methodology</h3>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-400">
            <div>
              <h4 className="text-white font-medium mb-2">Multiple Calculations</h4>
              <ul className="space-y-1 list-disc list-inside">
                <li><strong>Seed→Listing:</strong> Listing price / Earliest round price</li>
                <li><strong>Seed→Current:</strong> Current price / Earliest round price</li>
                <li><strong>Seed→ATH:</strong> All-time high price / Earliest round price</li>
                <li><strong>Listing→Current:</strong> Current price / Listing price (retail performance)</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium mb-2">Performance Ratings</h4>
              <ul className="space-y-1 list-disc list-inside">
                <li><strong className="text-crypto-green">Excellent:</strong> 2x+ from listing</li>
                <li><strong className="text-green-400">Good:</strong> 1x-2x from listing</li>
                <li><strong className="text-yellow-400">Average:</strong> 0.5x-1x from listing</li>
                <li><strong className="text-orange-500">Poor:</strong> 0.2x-0.5x from listing</li>
                <li><strong className="text-crypto-red">Terrible:</strong> Below 0.2x from listing</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium mb-2">Investor Risk Scoring</h4>
              <ul className="space-y-1 list-disc list-inside">
                <li><strong className="text-crypto-green">Low Risk:</strong> 3x+ avg multiple, 70%+ win rate</li>
                <li><strong className="text-yellow-400">Medium Risk:</strong> 1.5x+ avg, 50%+ win rate</li>
                <li><strong className="text-orange-500">High Risk:</strong> 0.5x+ avg, 30%+ win rate</li>
                <li><strong className="text-crypto-red">Very High Risk:</strong> Below 0.5x avg, &lt;30% win rate</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium mb-2">Warning Triggers</h4>
              <ul className="space-y-1 list-disc list-inside">
                <li><strong>Defunct Investor:</strong> FTX, Alameda, 3AC involvement</li>
                <li><strong>Retail Dump:</strong> Token trading 50%+ below listing</li>
                <li><strong>High Markup:</strong> 50x+ seed to listing multiple</li>
                <li><strong>Risky Backer:</strong> Historically underperforming investors</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
