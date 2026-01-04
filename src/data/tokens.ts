import { Token } from '@/types';

export const tokens: Token[] = [
  {
    id: 'solana',
    name: 'Solana',
    ticker: 'SOL',
    category: 'Layer 1',
    chain: 'Solana',
    website: 'https://solana.com',
    dataUpdatedAt: '2024-01-04T12:00:00Z',
    description: 'High-performance blockchain supporting builders around the world.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2018-04-01',
        priceUSD: 0.04,
        valuation: 20000000,
        raised: 3170000,
        investors: ['Multicoin Capital', 'Foundation Capital', 'CMCC Global', 'Slow Ventures'],
        sourceUrl: 'https://www.crunchbase.com/organization/solana-io/company_financials',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series A',
        date: '2019-07-01',
        priceUSD: 0.22,
        valuation: 100000000,
        raised: 20000000,
        investors: ['Multicoin Capital', 'Distributed Global', 'Blockchange Ventures', 'Slow Ventures', 'NEO Global Capital', 'Passport Capital'],
        sourceUrl: 'https://www.crunchbase.com/organization/solana-io/company_financials',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Private',
        date: '2020-02-01',
        priceUSD: 0.25,
        valuation: 125000000,
        raised: 4000000,
        investors: ['Multicoin Capital', 'Foundation Capital'],
        sourceUrl: 'https://messari.io/project/solana/profile',
        sourceName: 'Messari'
      }
    ],
    listing: {
      type: 'Direct Listing',
      date: '2020-04-10',
      priceUSD: 0.77,
      sourceUrl: 'https://www.coingecko.com/en/coins/solana',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 95.50,
      athPrice: 260.06,
      athDate: '2021-11-06',
      atlPrice: 0.50,
      atlDate: '2020-05-11',
      priceDate: '2024-01-04',
      sourceUrl: 'https://www.coingecko.com/en/coins/solana'
    },
    totalRaised: 27170000
  },
  {
    id: 'aptos',
    name: 'Aptos',
    ticker: 'APT',
    category: 'Layer 1',
    chain: 'Aptos',
    website: 'https://aptoslabs.com',
    dataUpdatedAt: '2024-01-04T12:00:00Z',
    sellerRisks: [
      {
        label: 'FTX Bankruptcy Estate',
        severity: 'high',
        sourceUrl: 'https://www.theblock.co/post/189462/ftx-estate-sells-aptos-tokens',
        sourceName: 'The Block',
        description: 'FTX Ventures was early investor. Estate liquidating holdings.'
      }
    ],
    description: 'Layer 1 blockchain built by former Meta employees.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2022-03-15',
        priceUSD: 0.075,
        valuation: 375000000,
        raised: 200000000,
        investors: ['a16z', 'Tiger Global', 'Katie Haun', 'Multicoin Capital', 'FTX Ventures', 'Coinbase Ventures', 'Binance Labs'],
        sourceUrl: 'https://www.crunchbase.com/organization/aptos-labs',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series A',
        date: '2022-07-25',
        priceUSD: 1.50,
        valuation: 2100000000,
        raised: 150000000,
        investors: ['FTX Ventures', 'Jump Crypto', 'a16z', 'Apollo Global', 'Griffin Gaming Partners'],
        sourceUrl: 'https://www.theblock.co/post/159544/aptos-raises-150-million-series-a',
        sourceName: 'The Block'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2022-10-18',
      priceUSD: 8.50,
      sourceUrl: 'https://www.coingecko.com/en/coins/aptos',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 9.20,
      athPrice: 19.90,
      athDate: '2023-01-26',
      atlPrice: 3.08,
      atlDate: '2022-12-29',
      priceDate: '2024-01-04',
      sourceUrl: 'https://www.coingecko.com/en/coins/aptos'
    },
    totalRaised: 350000000
  },
  {
    id: 'sui',
    name: 'Sui',
    ticker: 'SUI',
    category: 'Layer 1',
    chain: 'Sui',
    website: 'https://sui.io',
    dataUpdatedAt: '2024-01-04T12:00:00Z',
    sellerRisks: [
      {
        label: 'FTX Bankruptcy Estate',
        severity: 'high',
        sourceUrl: 'https://www.coindesk.com/policy/2023/09/13/ftx-wins-approval-to-sell-crypto-holdings/',
        sourceName: 'CoinDesk',
        description: 'FTX Ventures held significant position. Estate approved for liquidation.'
      }
    ],
    description: 'Layer 1 blockchain from Mysten Labs, built by former Meta employees.',
    fundingRounds: [
      {
        round: 'Series A',
        date: '2021-12-06',
        priceUSD: 0.03,
        valuation: 300000000,
        raised: 36000000,
        investors: ['a16z', 'Lightspeed Venture Partners', 'Redpoint', 'Coinbase Ventures', 'Electric Capital', 'Samsung NEXT', 'Slow Ventures'],
        sourceUrl: 'https://www.crunchbase.com/organization/mysten-labs',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series B',
        date: '2022-09-08',
        priceUSD: 0.10,
        valuation: 2000000000,
        raised: 300000000,
        investors: ['FTX Ventures', 'a16z', 'Jump Crypto', 'Apollo Global', 'Binance Labs', 'Franklin Templeton', 'Coinbase Ventures', 'Circle Ventures'],
        sourceUrl: 'https://techcrunch.com/2022/09/08/crypto-startup-mysten-labs-raises-300m-at-over-2b-valuation/',
        sourceName: 'TechCrunch'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2023-05-03',
      priceUSD: 1.27,
      sourceUrl: 'https://www.coingecko.com/en/coins/sui',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 0.85,
      athPrice: 2.16,
      athDate: '2024-03-27',
      atlPrice: 0.36,
      atlDate: '2023-10-19',
      priceDate: '2024-01-04',
      sourceUrl: 'https://www.coingecko.com/en/coins/sui'
    },
    totalRaised: 336000000
  },
  {
    id: 'arbitrum',
    name: 'Arbitrum',
    ticker: 'ARB',
    category: 'Layer 2',
    chain: 'Ethereum',
    website: 'https://arbitrum.io',
    dataUpdatedAt: '2024-01-04T12:00:00Z',
    sellerRisks: [
      {
        label: 'Alameda Research (Defunct)',
        severity: 'critical',
        sourceUrl: 'https://www.theblock.co/post/186543/alameda-research-portfolio-analysis',
        sourceName: 'The Block',
        description: 'Alameda Research invested in Series B. Estate assets being liquidated.'
      }
    ],
    description: 'Leading Ethereum Layer 2 scaling solution using optimistic rollups.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2019-04-01',
        priceUSD: 0.005,
        valuation: 50000000,
        raised: 3700000,
        investors: ['Pantera Capital', 'Compound VC'],
        sourceUrl: 'https://www.crunchbase.com/organization/offchain-labs',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series A',
        date: '2021-04-01',
        priceUSD: 0.12,
        valuation: 1200000000,
        raised: 20000000,
        investors: ['Lightspeed Venture Partners', 'Polychain Capital', 'Pantera Capital', 'Compound VC', 'Blocknation Capital', 'Mark Cuban'],
        sourceUrl: 'https://www.crunchbase.com/organization/offchain-labs',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series B',
        date: '2021-08-31',
        priceUSD: 0.50,
        valuation: 5000000000,
        raised: 120000000,
        investors: ['Lightspeed Venture Partners', 'Polychain Capital', 'Ribbit Capital', 'Redpoint', 'Pantera Capital', 'Alameda Research', 'Mark Cuban'],
        sourceUrl: 'https://www.theblock.co/post/115653/ethereum-scaling-solution-offchain-labs-1-2-billion-valuation-series-b',
        sourceName: 'The Block'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2023-03-23',
      priceUSD: 1.17,
      sourceUrl: 'https://www.coingecko.com/en/coins/arbitrum',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 1.05,
      athPrice: 2.39,
      athDate: '2024-01-12',
      atlPrice: 0.74,
      atlDate: '2023-09-11',
      priceDate: '2024-01-04',
      sourceUrl: 'https://www.coingecko.com/en/coins/arbitrum'
    },
    totalRaised: 143700000
  },
  {
    id: 'optimism',
    name: 'Optimism',
    ticker: 'OP',
    category: 'Layer 2',
    chain: 'Ethereum',
    website: 'https://optimism.io',
    dataUpdatedAt: '2024-01-04T12:00:00Z',
    description: 'Ethereum Layer 2 scaling solution using optimistic rollups.',
    fundingRounds: [
      {
        round: 'Series A',
        date: '2021-02-24',
        priceUSD: 0.014,
        valuation: 140000000,
        raised: 25000000,
        investors: ['a16z', 'Paradigm', 'IDEO CoLab'],
        sourceUrl: 'https://www.crunchbase.com/organization/optimism-pbc',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series B',
        date: '2022-03-17',
        priceUSD: 0.15,
        valuation: 1650000000,
        raised: 150000000,
        investors: ['a16z', 'Paradigm'],
        sourceUrl: 'https://www.theblock.co/post/138044/optimism-raises-150-million-series-b-1-65-billion-valuation',
        sourceName: 'The Block'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2022-05-31',
      priceUSD: 1.43,
      sourceUrl: 'https://www.coingecko.com/en/coins/optimism',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 3.25,
      athPrice: 4.84,
      athDate: '2024-03-06',
      atlPrice: 0.40,
      atlDate: '2022-06-18',
      priceDate: '2024-01-04',
      sourceUrl: 'https://www.coingecko.com/en/coins/optimism'
    },
    totalRaised: 175000000
  },
  {
    id: 'worldcoin',
    name: 'Worldcoin',
    ticker: 'WLD',
    category: 'Identity',
    website: 'https://worldcoin.org',
    description: 'Digital identity and cryptocurrency project by Sam Altman.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2021-06-01',
        priceUSD: 0.10,
        valuation: 1000000000,
        raised: 25000000,
        investors: ['a16z', 'Khosla Ventures', 'Coinbase Ventures', 'LinkedIn founder Reid Hoffman', 'Day One Ventures'],
        sourceUrl: 'https://www.crunchbase.com/organization/worldcoin',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series A',
        date: '2022-03-01',
        priceUSD: 0.15,
        valuation: 1500000000,
        raised: 100000000,
        investors: ['a16z', 'Khosla Ventures', 'Bain Capital Crypto', 'Blockchain Capital', 'Tiger Global'],
        sourceUrl: 'https://techcrunch.com/2022/03/17/worldcoin-raises-100m-and-is-eyeing-a-valuation-of-up-to-3-billion/',
        sourceName: 'TechCrunch'
      },
      {
        round: 'Series B',
        date: '2023-05-25',
        priceUSD: 0.50,
        valuation: 5000000000,
        raised: 115000000,
        investors: ['Blockchain Capital', 'a16z', 'Bain Capital Crypto', 'Distributed Global'],
        sourceUrl: 'https://www.coindesk.com/business/2023/05/25/sam-altmans-worldcoin-raises-115m-at-1b-plus-valuation/',
        sourceName: 'CoinDesk'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2023-07-24',
      priceUSD: 2.05,
      sourceUrl: 'https://www.coingecko.com/en/coins/worldcoin',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 2.95,
      athPrice: 11.74,
      athDate: '2024-03-10',
      atlPrice: 1.02,
      atlDate: '2023-09-12',
      priceDate: '2024-01-04',
      sourceUrl: 'https://www.coingecko.com/en/coins/worldcoin'
    },
    totalRaised: 240000000
  },
  {
    id: 'blur',
    name: 'Blur',
    ticker: 'BLUR',
    category: 'NFT Marketplace',
    website: 'https://blur.io',
    description: 'NFT marketplace designed for professional traders.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2022-03-28',
        priceUSD: 0.02,
        valuation: 140000000,
        raised: 11000000,
        investors: ['Paradigm', 'eGirl Capital', '6529', 'Cozomo de Medici', 'Zeneca', 'Keyboard Monkey'],
        sourceUrl: 'https://www.theblock.co/post/139034/paradigm-leads-11-million-seed-round-for-nft-marketplace-blur',
        sourceName: 'The Block'
      },
      {
        round: 'Private',
        date: '2022-10-01',
        priceUSD: 0.08,
        valuation: 560000000,
        raised: 14000000,
        investors: ['Paradigm', 'Serum Foundation'],
        sourceUrl: 'https://messari.io/project/blur/profile',
        sourceName: 'Messari'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2023-02-14',
      priceUSD: 0.65,
      sourceUrl: 'https://www.coingecko.com/en/coins/blur',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 0.42,
      athPrice: 1.40,
      athDate: '2023-02-14',
      atlPrice: 0.15,
      atlDate: '2023-10-19',
      priceDate: '2024-01-04',
      sourceUrl: 'https://www.coingecko.com/en/coins/blur'
    },
    totalRaised: 25000000
  },
  {
    id: 'celestia',
    name: 'Celestia',
    ticker: 'TIA',
    category: 'Modular Blockchain',
    website: 'https://celestia.org',
    description: 'Modular data availability network for scalable blockchain applications.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2021-03-04',
        priceUSD: 0.01,
        valuation: 100000000,
        raised: 1500000,
        investors: ['Binance Labs', 'Interchain Foundation', 'Maven 11', 'KR1', 'Signature Ventures'],
        sourceUrl: 'https://www.crunchbase.com/organization/celestia-labs',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series A',
        date: '2022-10-19',
        priceUSD: 0.35,
        valuation: 1000000000,
        raised: 55000000,
        investors: ['Bain Capital Crypto', 'Polychain Capital', 'Placeholder VC', 'Galaxy Digital', 'Delphi Digital', 'Blockchain Capital', 'NFX', 'Protocol Labs', 'Figment Capital', 'Jump Crypto', 'W3 Hitchhiker'],
        sourceUrl: 'https://www.theblock.co/post/177399/modular-blockchain-celestia-raises-55-million-series-a-b-funding',
        sourceName: 'The Block'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2023-10-31',
      priceUSD: 2.90,
      sourceUrl: 'https://www.coingecko.com/en/coins/celestia',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 15.80,
      athPrice: 20.85,
      athDate: '2024-02-10',
      atlPrice: 2.08,
      atlDate: '2023-10-31',
      priceDate: '2024-01-04',
      sourceUrl: 'https://www.coingecko.com/en/coins/celestia'
    },
    totalRaised: 56500000
  },
  {
    id: 'dymension',
    name: 'Dymension',
    ticker: 'DYM',
    category: 'Modular Blockchain',
    website: 'https://dymension.xyz',
    description: 'Modular blockchain network of easily deployable RollApps.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2023-02-01',
        priceUSD: 0.10,
        valuation: 100000000,
        raised: 6700000,
        investors: ['Big Brain Holdings', 'Stratos', 'Matchbox DAO', 'Shalom Meckenzie', 'DraftKings'],
        sourceUrl: 'https://www.crunchbase.com/organization/dymension',
        sourceName: 'Crunchbase'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2024-02-06',
      priceUSD: 6.36,
      sourceUrl: 'https://www.coingecko.com/en/coins/dymension',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 3.20,
      athPrice: 8.42,
      athDate: '2024-02-27',
      atlPrice: 1.80,
      atlDate: '2024-04-13',
      priceDate: '2024-05-01',
      sourceUrl: 'https://www.coingecko.com/en/coins/dymension'
    },
    totalRaised: 6700000
  },
  {
    id: 'starknet',
    name: 'Starknet',
    ticker: 'STRK',
    category: 'Layer 2',
    chain: 'Ethereum',
    website: 'https://starknet.io',
    dataUpdatedAt: '2024-01-04T12:00:00Z',
    sellerRisks: [
      {
        label: 'Three Arrows Capital (Defunct)',
        severity: 'critical',
        sourceUrl: 'https://www.theblock.co/post/154873/three-arrows-capital-portfolio',
        sourceName: 'The Block',
        description: '3AC invested in Series B and C. Liquidators managing estate.'
      }
    ],
    description: 'ZK-rollup Layer 2 solution for Ethereum using STARK proofs.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2018-05-01',
        priceUSD: 0.01,
        valuation: 100000000,
        raised: 6000000,
        investors: ['Paradigm', 'Intel Capital', 'Sequoia Capital', 'Atomico', 'DCVC', 'Wing VC', 'Consensys'],
        sourceUrl: 'https://www.crunchbase.com/organization/starkware-industries',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series A',
        date: '2018-10-01',
        priceUSD: 0.05,
        valuation: 500000000,
        raised: 30000000,
        investors: ['Paradigm', 'Intel Capital', 'Sequoia Capital', 'Pantera Capital', 'Polychain Capital'],
        sourceUrl: 'https://www.crunchbase.com/organization/starkware-industries',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series B',
        date: '2021-03-24',
        priceUSD: 0.50,
        valuation: 5000000000,
        raised: 75000000,
        investors: ['Paradigm', 'Three Arrows Capital', 'Alameda Research', 'Sequoia Capital'],
        sourceUrl: 'https://www.theblock.co/linked/99329/starkware-series-b-75-million',
        sourceName: 'The Block'
      },
      {
        round: 'Series C',
        date: '2021-11-16',
        priceUSD: 1.00,
        valuation: 10000000000,
        raised: 50000000,
        investors: ['Paradigm', 'Three Arrows Capital', 'Sequoia Capital', 'Founders Fund', 'Pantera Capital'],
        sourceUrl: 'https://www.theblock.co/post/124279/starkware-2-billion-valuation-series-c-funding',
        sourceName: 'The Block'
      },
      {
        round: 'Series D',
        date: '2022-05-25',
        priceUSD: 2.50,
        valuation: 25000000000,
        raised: 100000000,
        investors: ['Greenoaks Capital', 'Coatue', 'Tiger Global', 'Sequoia Capital', 'Paradigm'],
        sourceUrl: 'https://www.theblock.co/post/148623/starkware-8-billion-valuation-series-d',
        sourceName: 'The Block'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2024-02-20',
      priceUSD: 1.10,
      sourceUrl: 'https://www.coingecko.com/en/coins/starknet',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 1.15,
      athPrice: 3.93,
      athDate: '2024-02-21',
      atlPrice: 0.89,
      atlDate: '2024-04-13',
      priceDate: '2024-05-01',
      sourceUrl: 'https://www.coingecko.com/en/coins/starknet'
    },
    totalRaised: 261000000
  },
  {
    id: 'sei',
    name: 'Sei',
    ticker: 'SEI',
    category: 'Layer 1',
    website: 'https://sei.io',
    description: 'High-performance blockchain optimized for trading.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2022-08-30',
        priceUSD: 0.01,
        valuation: 80000000,
        raised: 5000000,
        investors: ['Multicoin Capital', 'Coinbase Ventures', 'GSR', 'Flow Traders', 'Hudson River Trading', 'Delphi Digital', 'Hypersphere'],
        sourceUrl: 'https://www.crunchbase.com/organization/sei-labs',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series A',
        date: '2023-04-11',
        priceUSD: 0.08,
        valuation: 800000000,
        raised: 30000000,
        investors: ['Jump Crypto', 'Distributed Global', 'Multicoin Capital', 'Asymmetric', 'Flow Traders', 'Hypersphere'],
        sourceUrl: 'https://www.theblock.co/post/224871/sei-labs-series-a-funding',
        sourceName: 'The Block'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2023-08-15',
      priceUSD: 0.15,
      sourceUrl: 'https://www.coingecko.com/en/coins/sei',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 0.58,
      athPrice: 1.05,
      athDate: '2024-03-16',
      atlPrice: 0.09,
      atlDate: '2023-10-19',
      priceDate: '2024-05-01',
      sourceUrl: 'https://www.coingecko.com/en/coins/sei'
    },
    totalRaised: 35000000
  },
  {
    id: 'layerzero',
    name: 'LayerZero',
    ticker: 'ZRO',
    category: 'Interoperability',
    website: 'https://layerzero.network',
    description: 'Omnichain interoperability protocol enabling cross-chain messaging.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2021-09-16',
        priceUSD: 0.01,
        valuation: 100000000,
        raised: 6000000,
        investors: ['Multicoin Capital', 'Binance Labs', 'Sino Global Capital', 'Defiance Capital', 'Delphi Digital', 'Spartan Group'],
        sourceUrl: 'https://www.crunchbase.com/organization/layerzero-labs',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series A',
        date: '2022-03-30',
        priceUSD: 0.15,
        valuation: 1000000000,
        raised: 135000000,
        investors: ['a16z', 'FTX Ventures', 'Sequoia Capital', 'Coinbase Ventures', 'Uniswap Labs', 'PayPal Ventures', 'Tiger Global', 'Polygon'],
        sourceUrl: 'https://www.theblock.co/post/140175/cross-chain-protocol-layerzero-labs-raises-135-million-series-a-at-1-billion-valuation',
        sourceName: 'The Block'
      },
      {
        round: 'Series B',
        date: '2023-04-04',
        priceUSD: 1.50,
        valuation: 3000000000,
        raised: 120000000,
        investors: ['a16z', 'Sequoia Capital', 'Samsung NEXT', 'BOND', 'Christie\'s', 'OpenSea', 'Circle', 'Sotheby\'s'],
        sourceUrl: 'https://www.theblock.co/post/225101/layerzero-labs-series-b-funding',
        sourceName: 'The Block'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2024-06-20',
      priceUSD: 4.50,
      sourceUrl: 'https://www.coingecko.com/en/coins/layerzero',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 3.85,
      athPrice: 5.27,
      athDate: '2024-06-21',
      atlPrice: 2.93,
      atlDate: '2024-08-05',
      priceDate: '2024-09-01',
      sourceUrl: 'https://www.coingecko.com/en/coins/layerzero'
    },
    totalRaised: 261000000
  },
  {
    id: 'eigenlayer',
    name: 'EigenLayer',
    ticker: 'EIGEN',
    category: 'Restaking',
    website: 'https://eigenlayer.xyz',
    description: 'Restaking protocol that enables staked ETH to secure other services.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2022-08-01',
        priceUSD: 0.03,
        valuation: 300000000,
        raised: 14500000,
        investors: ['Polychain Capital', 'Ethereal Ventures', 'Figment Capital', 'dao5'],
        sourceUrl: 'https://www.crunchbase.com/organization/eigenlabs',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series A',
        date: '2023-03-28',
        priceUSD: 0.25,
        valuation: 2500000000,
        raised: 50000000,
        investors: ['Blockchain Capital', 'Coinbase Ventures', 'Polychain Capital', 'Bixin Ventures', 'Hack VC', 'Electric Capital', 'IOSG Ventures'],
        sourceUrl: 'https://www.coindesk.com/business/2023/03/28/eigenlayer-raises-50m-series-a-led-by-blockchain-capital/',
        sourceName: 'CoinDesk'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2024-10-01',
      priceUSD: 3.90,
      sourceUrl: 'https://www.coingecko.com/en/coins/eigenlayer',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 3.45,
      athPrice: 4.52,
      athDate: '2024-10-02',
      atlPrice: 2.80,
      atlDate: '2024-11-15',
      priceDate: '2024-12-01',
      sourceUrl: 'https://www.coingecko.com/en/coins/eigenlayer'
    },
    totalRaised: 64500000
  },
  {
    id: 'wormhole',
    name: 'Wormhole',
    ticker: 'W',
    category: 'Interoperability',
    website: 'https://wormhole.com',
    description: 'Cross-chain messaging protocol enabling blockchain interoperability.',
    fundingRounds: [
      {
        round: 'Private',
        date: '2023-11-17',
        priceUSD: 0.25,
        valuation: 2500000000,
        raised: 225000000,
        investors: ['Brevan Howard', 'Coinbase Ventures', 'Multicoin Capital', 'Jump Crypto', 'ParaFi Capital', 'Dialectic', 'Borderless Capital', 'Arrington Capital'],
        sourceUrl: 'https://www.theblock.co/post/263217/wormhole-225-million-funding',
        sourceName: 'The Block'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2024-04-03',
      priceUSD: 0.99,
      sourceUrl: 'https://www.coingecko.com/en/coins/wormhole',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 0.28,
      athPrice: 1.66,
      athDate: '2024-04-03',
      atlPrice: 0.21,
      atlDate: '2024-09-06',
      priceDate: '2024-12-01',
      sourceUrl: 'https://www.coingecko.com/en/coins/wormhole'
    },
    totalRaised: 225000000
  },
  {
    id: 'ethena',
    name: 'Ethena',
    ticker: 'ENA',
    category: 'Stablecoin',
    website: 'https://ethena.fi',
    description: 'Synthetic dollar protocol built on Ethereum.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2023-07-17',
        priceUSD: 0.01,
        valuation: 60000000,
        raised: 6000000,
        investors: ['Dragonfly Capital', 'Arthur Hayes', 'Deribit', 'Bybit', 'OKX Ventures', 'Gemini'],
        sourceUrl: 'https://www.theblock.co/post/239962/dragonfly-leads-6-million-seed-round-for-stablecoin-startup-ethena',
        sourceName: 'The Block'
      },
      {
        round: 'Strategic',
        date: '2024-02-16',
        priceUSD: 0.10,
        valuation: 300000000,
        raised: 14000000,
        investors: ['Dragonfly Capital', 'Maelstrom', 'PayPal Ventures', 'Binance Labs', 'OKX Ventures', 'Deribit', 'Gemini', 'Franklin Templeton'],
        sourceUrl: 'https://www.theblock.co/post/277827/ethena-labs-14-million-funding-round-dragonfly-maelstrom-arthur-hayes',
        sourceName: 'The Block'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2024-04-02',
      priceUSD: 0.67,
      sourceUrl: 'https://www.coingecko.com/en/coins/ethena',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 1.05,
      athPrice: 1.52,
      athDate: '2024-04-11',
      atlPrice: 0.26,
      atlDate: '2024-09-06',
      priceDate: '2024-12-01',
      sourceUrl: 'https://www.coingecko.com/en/coins/ethena'
    },
    totalRaised: 20000000
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    ticker: 'JUP',
    category: 'DEX Aggregator',
    website: 'https://jup.ag',
    description: 'Leading DEX aggregator on Solana.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2022-01-01',
        priceUSD: 0.005,
        valuation: 50000000,
        raised: 0,
        investors: ['Solana Ventures', 'Jump Crypto', 'Alameda Research'],
        sourceUrl: 'https://messari.io/project/jupiter/profile',
        sourceName: 'Messari'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2024-01-31',
      priceUSD: 0.66,
      sourceUrl: 'https://www.coingecko.com/en/coins/jupiter',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 0.95,
      athPrice: 1.85,
      athDate: '2024-04-01',
      atlPrice: 0.46,
      atlDate: '2024-02-21',
      priceDate: '2024-12-01',
      sourceUrl: 'https://www.coingecko.com/en/coins/jupiter'
    },
    totalRaised: 0
  },
  {
    id: 'axie',
    name: 'Axie Infinity',
    ticker: 'AXS',
    category: 'Gaming',
    website: 'https://axieinfinity.com',
    description: 'Play-to-earn blockchain game featuring collectible NFT creatures.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2019-11-05',
        priceUSD: 0.008,
        valuation: 8000000,
        raised: 860000,
        investors: ['Animoca Brands', 'Hashed', 'Pangea Blockchain Fund', 'ConsenSys'],
        sourceUrl: 'https://www.crunchbase.com/organization/sky-mavis',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series A',
        date: '2021-05-11',
        priceUSD: 0.50,
        valuation: 50000000,
        raised: 7500000,
        investors: ['Libertus Capital', 'Hashed', 'Mark Cuban', 'Delphi Digital', 'Derek Schloss'],
        sourceUrl: 'https://www.crunchbase.com/organization/sky-mavis',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series B',
        date: '2021-10-05',
        priceUSD: 25.00,
        valuation: 3000000000,
        raised: 152000000,
        investors: ['a16z', 'Paradigm', 'Accel', 'FTX', 'Samsung NEXT', 'Dialectic'],
        sourceUrl: 'https://www.theblock.co/linked/119746/axie-infinity-maker-sky-mavis-3-billion-valuation',
        sourceName: 'The Block'
      }
    ],
    listing: {
      type: 'Public Sale',
      date: '2020-11-04',
      priceUSD: 0.11,
      sourceUrl: 'https://www.coingecko.com/en/coins/axie-infinity',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 7.50,
      athPrice: 164.90,
      athDate: '2021-11-06',
      atlPrice: 0.12,
      atlDate: '2020-11-05',
      priceDate: '2024-01-04',
      sourceUrl: 'https://www.coingecko.com/en/coins/axie-infinity'
    },
    totalRaised: 160360000
  },
  {
    id: 'immutablex',
    name: 'Immutable X',
    ticker: 'IMX',
    category: 'Layer 2 / Gaming',
    website: 'https://immutable.com',
    description: 'Layer 2 scaling solution for NFTs on Ethereum.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2019-09-18',
        priceUSD: 0.01,
        valuation: 50000000,
        raised: 2400000,
        investors: ['Naspers', 'Galaxy Interactive', 'Apex Capital Partners', 'Nirvana Capital'],
        sourceUrl: 'https://www.crunchbase.com/organization/immutable',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series A',
        date: '2021-09-15',
        priceUSD: 0.10,
        valuation: 500000000,
        raised: 60000000,
        investors: ['BITKRAFT Ventures', 'King River Capital', 'Galaxy Interactive', 'Reinventure', 'Prosus Ventures'],
        sourceUrl: 'https://www.crunchbase.com/organization/immutable',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series B',
        date: '2022-03-07',
        priceUSD: 0.40,
        valuation: 2500000000,
        raised: 200000000,
        investors: ['Temasek', 'Animoca Brands', 'Tencent', 'GameStop', 'ParaFi Capital', 'Arrington Capital'],
        sourceUrl: 'https://www.theblock.co/post/136620/immutable-raises-200-million-for-web3-gaming',
        sourceName: 'The Block'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2021-11-12',
      priceUSD: 4.50,
      sourceUrl: 'https://www.coingecko.com/en/coins/immutable',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 2.10,
      athPrice: 9.52,
      athDate: '2021-11-26',
      atlPrice: 0.38,
      atlDate: '2022-12-30',
      priceDate: '2024-01-04',
      sourceUrl: 'https://www.coingecko.com/en/coins/immutable'
    },
    totalRaised: 262400000
  },
  {
    id: 'zksync',
    name: 'zkSync',
    ticker: 'ZK',
    category: 'Layer 2',
    website: 'https://zksync.io',
    description: 'ZK-rollup Layer 2 scaling solution for Ethereum.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2019-09-01',
        priceUSD: 0.01,
        valuation: 100000000,
        raised: 2000000,
        investors: ['Placeholder VC', 'Dragonfly Capital', '1kx'],
        sourceUrl: 'https://www.crunchbase.com/organization/matter-labs',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series A',
        date: '2021-02-02',
        priceUSD: 0.03,
        valuation: 300000000,
        raised: 6000000,
        investors: ['Union Square Ventures', 'Placeholder VC', 'Dragonfly Capital', 'Blockchain Capital', '1kx'],
        sourceUrl: 'https://www.crunchbase.com/organization/matter-labs',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series B',
        date: '2021-11-08',
        priceUSD: 0.10,
        valuation: 1000000000,
        raised: 50000000,
        investors: ['a16z', 'Dragonfly Capital', 'Placeholder VC', 'Blockchain Capital', 'Crypto.com Capital'],
        sourceUrl: 'https://www.theblock.co/linked/122897/matter-labs-raises-50-million-series-b-a16z',
        sourceName: 'The Block'
      },
      {
        round: 'Series C',
        date: '2022-11-16',
        priceUSD: 0.20,
        valuation: 2000000000,
        raised: 200000000,
        investors: ['Blockchain Capital', 'Dragonfly Capital', 'a16z', 'Lightspeed Venture Partners', 'Variant'],
        sourceUrl: 'https://www.theblock.co/post/186882/zksync-developer-matter-labs-raises-200-million-series-c',
        sourceName: 'The Block'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2024-06-17',
      priceUSD: 0.22,
      sourceUrl: 'https://www.coingecko.com/en/coins/zksync',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 0.14,
      athPrice: 0.30,
      athDate: '2024-06-17',
      atlPrice: 0.08,
      atlDate: '2024-08-05',
      priceDate: '2024-12-01',
      sourceUrl: 'https://www.coingecko.com/en/coins/zksync'
    },
    totalRaised: 258000000
  },
  {
    id: 'scroll',
    name: 'Scroll',
    ticker: 'SCR',
    category: 'Layer 2',
    website: 'https://scroll.io',
    description: 'ZK-rollup Layer 2 for Ethereum with EVM equivalence.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2022-04-21',
        priceUSD: 0.05,
        valuation: 180000000,
        raised: 30000000,
        investors: ['Polychain Capital', 'Bain Capital Crypto', 'Robot Ventures', 'Geometry DAO'],
        sourceUrl: 'https://www.theblock.co/post/143152/scroll-raises-30-million-series-a-round',
        sourceName: 'The Block'
      },
      {
        round: 'Series A',
        date: '2023-03-06',
        priceUSD: 0.30,
        valuation: 1800000000,
        raised: 50000000,
        investors: ['Polychain Capital', 'Bain Capital Crypto', 'Sequoia China', 'Moore Capital', 'Variant', 'Newman Capital', 'IOSG Ventures'],
        sourceUrl: 'https://www.theblock.co/post/215826/scroll-series-a-50-million-1-8-billion-valuation',
        sourceName: 'The Block'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2024-10-22',
      priceUSD: 1.10,
      sourceUrl: 'https://www.coingecko.com/en/coins/scroll',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 0.72,
      athPrice: 1.40,
      athDate: '2024-10-22',
      atlPrice: 0.58,
      atlDate: '2024-11-04',
      priceDate: '2024-12-01',
      sourceUrl: 'https://www.coingecko.com/en/coins/scroll'
    },
    totalRaised: 80000000
  },
  {
    id: 'manta',
    name: 'Manta Network',
    ticker: 'MANTA',
    category: 'Layer 2',
    website: 'https://manta.network',
    description: 'Modular blockchain ecosystem for ZK applications.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2021-09-14',
        priceUSD: 0.04,
        valuation: 40000000,
        raised: 5500000,
        investors: ['Polychain Capital', 'ParaFi Capital', 'CoinFund', 'Hypersphere', 'Spartan Group', 'Defiance Capital'],
        sourceUrl: 'https://www.crunchbase.com/organization/manta-network',
        sourceName: 'Crunchbase'
      },
      {
        round: 'Series A',
        date: '2024-01-08',
        priceUSD: 0.30,
        valuation: 600000000,
        raised: 25000000,
        investors: ['Polychain Capital', 'Binance Labs', 'Alliance DAO', 'SevenX Ventures', 'CMS Holdings', 'Qiming Ventures'],
        sourceUrl: 'https://www.theblock.co/post/270921/manta-network-series-a-funding-binance-polychain',
        sourceName: 'The Block'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2024-01-18',
      priceUSD: 1.40,
      sourceUrl: 'https://www.coingecko.com/en/coins/manta-network',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 0.85,
      athPrice: 4.05,
      athDate: '2024-02-20',
      atlPrice: 0.65,
      atlDate: '2024-09-06',
      priceDate: '2024-12-01',
      sourceUrl: 'https://www.coingecko.com/en/coins/manta-network'
    },
    totalRaised: 30500000
  },
  {
    id: 'pyth',
    name: 'Pyth Network',
    ticker: 'PYTH',
    category: 'Oracle',
    website: 'https://pyth.network',
    description: 'First-party oracle network providing financial market data.',
    fundingRounds: [
      {
        round: 'Strategic',
        date: '2023-01-01',
        priceUSD: 0.05,
        valuation: 500000000,
        raised: 0,
        investors: ['Jump Crypto', 'Wintermute', 'Two Sigma Securities', 'Susquehanna International Group', 'Hudson River Trading', 'GTS', 'Virtu Financial'],
        sourceUrl: 'https://messari.io/project/pyth-network/profile',
        sourceName: 'Messari'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2023-11-20',
      priceUSD: 0.32,
      sourceUrl: 'https://www.coingecko.com/en/coins/pyth-network',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 0.40,
      athPrice: 0.94,
      athDate: '2024-03-18',
      atlPrice: 0.24,
      atlDate: '2023-12-11',
      priceDate: '2024-12-01',
      sourceUrl: 'https://www.coingecko.com/en/coins/pyth-network'
    },
    totalRaised: 0
  },
  {
    id: 'saga',
    name: 'Saga',
    ticker: 'SAGA',
    category: 'Layer 1',
    website: 'https://saga.xyz',
    description: 'Modular blockchain protocol for automatically provisioning dedicated blockchains.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2022-08-01',
        priceUSD: 0.025,
        valuation: 25000000,
        raised: 6500000,
        investors: ['Placeholder VC', 'Maven 11', 'LongHash Ventures', 'Hypersphere', 'Figment Capital', 'Polygon Studios'],
        sourceUrl: 'https://www.crunchbase.com/organization/saga-protocol',
        sourceName: 'Crunchbase'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2024-04-09',
      priceUSD: 3.02,
      sourceUrl: 'https://www.coingecko.com/en/coins/saga',
      sourceName: 'CoinGecko'
    },
    performance: {
      currentPrice: 1.75,
      athPrice: 4.14,
      athDate: '2024-04-09',
      atlPrice: 0.95,
      atlDate: '2024-08-05',
      priceDate: '2024-12-01',
      sourceUrl: 'https://www.coingecko.com/en/coins/saga'
    },
    totalRaised: 6500000
  },
  {
    id: 'berachain',
    name: 'Berachain',
    ticker: 'BERA',
    category: 'Layer 1',
    website: 'https://berachain.com',
    description: 'EVM-compatible L1 with proof-of-liquidity consensus.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2023-04-20',
        priceUSD: 0.50,
        valuation: 210000000,
        raised: 42000000,
        investors: ['Polychain Capital', 'Hack VC', 'dao5', 'Tribe Capital', 'Shima Capital', 'Robot Ventures', 'Goldentree Asset Management', 'OKX Ventures'],
        sourceUrl: 'https://www.theblock.co/post/227044/berachain-raises-42-million-in-polychain-led-round',
        sourceName: 'The Block'
      },
      {
        round: 'Series B',
        date: '2024-04-12',
        priceUSD: 1.50,
        valuation: 1500000000,
        raised: 100000000,
        investors: ['Framework Ventures', 'Brevan Howard Digital', 'Polychain Capital', 'Hack VC', 'Samsung NEXT', 'Hashkey Capital'],
        sourceUrl: 'https://www.theblock.co/post/288501/berachain-100-million-series-b-framework-ventures',
        sourceName: 'The Block'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2025-02-01',
      priceUSD: 8.00,
      sourceUrl: 'https://www.coingecko.com/en/coins/berachain',
      sourceName: 'CoinGecko (Projected)'
    },
    performance: {
      currentPrice: 8.00,
      athPrice: 8.00,
      athDate: '2025-02-01',
      atlPrice: 8.00,
      atlDate: '2025-02-01',
      priceDate: '2025-02-01',
      sourceUrl: 'https://www.coingecko.com/en/coins/berachain'
    },
    totalRaised: 142000000
  },
  {
    id: 'monad',
    name: 'Monad',
    ticker: 'MON',
    category: 'Layer 1',
    website: 'https://monad.xyz',
    description: 'High-performance EVM-compatible L1 with parallel execution.',
    fundingRounds: [
      {
        round: 'Seed',
        date: '2023-02-14',
        priceUSD: 0.25,
        valuation: 250000000,
        raised: 19000000,
        investors: ['Dragonfly Capital', 'Placeholder VC', 'Lemniscap', 'Shima Capital', 'Finality Capital', 'Naval Ravikant'],
        sourceUrl: 'https://www.theblock.co/post/211161/monad-seed-funding-dragonfly',
        sourceName: 'The Block'
      },
      {
        round: 'Series A',
        date: '2024-04-09',
        priceUSD: 1.50,
        valuation: 3000000000,
        raised: 225000000,
        investors: ['Paradigm', 'Electric Capital', 'Greenoaks Capital', 'Dragonfly Capital', 'Castle Island Ventures', 'Coinbase Ventures'],
        sourceUrl: 'https://www.theblock.co/post/287621/monad-225-million-series-a-paradigm',
        sourceName: 'The Block'
      }
    ],
    listing: {
      type: 'TGE',
      date: '2025-06-01',
      priceUSD: 5.00,
      sourceUrl: 'https://messari.io/project/monad/profile',
      sourceName: 'Messari (Projected)'
    },
    performance: {
      currentPrice: 5.00,
      athPrice: 5.00,
      athDate: '2025-06-01',
      atlPrice: 5.00,
      atlDate: '2025-06-01',
      priceDate: '2025-06-01',
      sourceUrl: 'https://messari.io/project/monad/profile'
    },
    totalRaised: 244000000
  }
];

export default tokens;
