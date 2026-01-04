import { tokens } from '@/data/tokens';
import TokenTable from '@/components/TokenTable';
import { ExternalLink } from 'lucide-react';

export default function Home() {
  return (
    <div className="max-w-[1800px] mx-auto px-4 py-6">
      {/* Token Performance Table */}
      <section id="tokens" className="mb-8">
        <div className="panel">
          <div className="panel-header flex items-center justify-between">
            <span>Token Performance // Private vs Public</span>
            <span className="text-[10px] font-normal normal-case tracking-normal text-[var(--color-text-muted)]">
              {tokens.length} tokens tracked
            </span>
          </div>
          <div className="p-4">
            <TokenTable tokens={tokens} />
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="mb-8">
        <div className="panel">
          <div className="panel-header">Methodology</div>
          <div className="p-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-[12px]">
              <div>
                <h4 className="font-semibold mb-2 text-[11px] uppercase tracking-wider">Multiple Calculations</h4>
                <ul className="space-y-1 text-[var(--color-text-secondary)]">
                  <li><strong>Seed→List:</strong> Listing price / Earliest round price</li>
                  <li><strong>Seed→Now:</strong> Current price / Earliest round price</li>
                  <li><strong>List→Now:</strong> Current price / Listing price</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-[11px] uppercase tracking-wider">Private/Public Labels</h4>
                <ul className="space-y-1 text-[var(--color-text-secondary)]">
                  <li><span className="delta-positive">Both Up:</span> VCs and retail profitable</li>
                  <li><span className="delta-negative">VC Up / Retail Down:</span> Dumped on retail</li>
                  <li><span className="delta-negative">Both Down:</span> Everyone underwater</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-[11px] uppercase tracking-wider">Seller Risk Flags</h4>
                <ul className="space-y-1 text-[var(--color-text-secondary)]">
                  <li><strong>FTX Estate:</strong> Bankruptcy liquidation</li>
                  <li><strong>Alameda:</strong> Defunct fund assets</li>
                  <li><strong>3AC:</strong> Liquidator-controlled</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-[11px] uppercase tracking-wider">Data Sources</h4>
                <ul className="space-y-1 text-[var(--color-text-secondary)]">
                  <li>Price data: CoinGecko</li>
                  <li>Funding data: Crunchbase, Messari</li>
                  <li>News: The Block, CoinDesk</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Data Sources */}
      <section>
        <div className="flex flex-wrap gap-2 justify-center">
          {[
            { name: 'CoinGecko', url: 'https://www.coingecko.com' },
            { name: 'Crunchbase', url: 'https://www.crunchbase.com' },
            { name: 'Messari', url: 'https://messari.io' },
            { name: 'The Block', url: 'https://www.theblock.co' },
            { name: 'CoinDesk', url: 'https://www.coindesk.com' },
          ].map(source => (
            <a
              key={source.name}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-source px-3 py-1.5 border border-[var(--color-border-secondary)]"
            >
              <ExternalLink className="w-3 h-3" />
              {source.name}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
