import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Crypto VC Tracker | Private vs Public Round Analysis',
  description: 'Track crypto token private rounds vs public listings. Analyze VC investments, compare seed prices to TGE/ICO prices, and identify high-performing investors.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans bg-dark-bg text-white antialiased">
        <div className="min-h-screen">
          <header className="border-b border-dark-border bg-dark-card/50 backdrop-blur-sm sticky top-0 z-50">
            <div className="max-w-[1600px] mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold gradient-text">Crypto VC Tracker</h1>
                  <p className="text-gray-400 text-sm">Private Round vs Public Listing Analysis</p>
                </div>
                <nav className="flex items-center gap-6">
                  <a href="#tokens" className="text-gray-300 hover:text-white transition-colors">Tokens</a>
                  <a href="#investors" className="text-gray-300 hover:text-white transition-colors">Investors</a>
                  <a href="#warnings" className="text-gray-300 hover:text-white transition-colors">Risk Alerts</a>
                </nav>
              </div>
            </div>
          </header>
          <main>{children}</main>
          <footer className="border-t border-dark-border py-6 mt-12">
            <div className="max-w-[1600px] mx-auto px-4 text-center text-gray-500 text-sm">
              <p>Data sourced from CoinGecko, Crunchbase, Messari, The Block, and CoinDesk</p>
              <p className="mt-1">Always DYOR. This is not financial advice.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
