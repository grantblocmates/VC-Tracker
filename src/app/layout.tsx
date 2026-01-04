import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'VC Tracker | Private Round vs Public Listing',
  description: 'Track crypto token private rounds vs public listings. Analyze VC investments, compare seed prices to TGE/ICO prices, and identify high-performing investors.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex flex-col">
          <header className="border-b border-[var(--color-border-primary)] bg-[var(--color-surface-elevated)]">
            <div className="max-w-[1800px] mx-auto px-4 py-3">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-lg font-semibold tracking-tight">VC TRACKER</h1>
                  <p className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)]">
                    Private Round vs Public Listing Analysis
                  </p>
                </div>
                <nav className="flex items-center gap-6 text-[12px] uppercase tracking-wider">
                  <a href="#tokens" className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
                    Tokens
                  </a>
                  <a href="#investors" className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
                    Investors
                  </a>
                  <a href="#warnings" className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
                    Risk Alerts
                  </a>
                </nav>
              </div>
            </div>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t border-[var(--color-border-primary)] py-4 mt-8">
            <div className="max-w-[1800px] mx-auto px-4 text-center text-[11px] text-[var(--color-text-muted)]">
              <p>Data sourced from CoinGecko, Crunchbase, Messari, The Block, and CoinDesk</p>
              <p className="mt-1">Always DYOR. This is not financial advice.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
