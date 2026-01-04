'use client';

import { useState, useMemo } from 'react';
import { Token, TokenMetrics, SortConfig, SortDirection, FilterConfig } from '@/types';
import {
  calculateTokenMetrics,
  formatMultiple,
  formatPrice,
  formatCurrency,
  formatRelativeDate,
  getEarliestRound,
  sortMetrics,
  filterMetrics,
  getUniqueChains,
  getPrivateVsPublicDisplay
} from '@/utils/calculations';
import { ChevronUp, ChevronDown, ExternalLink, AlertTriangle, Search, X } from 'lucide-react';

interface TokenTableProps {
  tokens: Token[];
  isLoading?: boolean;
  error?: string | null;
}

interface ColumnDef {
  key: string;
  label: string;
  sortable: boolean;
  align?: 'left' | 'right' | 'center';
  width?: string;
}

const columns: ColumnDef[] = [
  { key: 'name', label: 'Token', sortable: true, align: 'left' },
  { key: 'chain', label: 'Chain', sortable: true, align: 'left' },
  { key: 'seedPrice', label: 'Seed Price', sortable: true, align: 'right' },
  { key: 'listingPrice', label: 'List Price', sortable: true, align: 'right' },
  { key: 'currentPrice', label: 'Current', sortable: true, align: 'right' },
  { key: 'seedToListing', label: 'Seed→List', sortable: true, align: 'right' },
  { key: 'seedToCurrent', label: 'Seed→Now', sortable: true, align: 'right' },
  { key: 'listingToCurrent', label: 'List→Now', sortable: true, align: 'right' },
  { key: 'privateVsPublic', label: 'Private/Public', sortable: false, align: 'center' },
  { key: 'sellerRisk', label: 'Seller Risk', sortable: false, align: 'left' },
  { key: 'totalRaised', label: 'Raised', sortable: true, align: 'right' },
  { key: 'source', label: 'Source', sortable: false, align: 'left' },
];

function SortIcon({ direction }: { direction: SortDirection }) {
  if (!direction) {
    return (
      <span className="ml-1 opacity-30">
        <ChevronUp className="w-3 h-3 -mb-1" />
        <ChevronDown className="w-3 h-3 -mt-1" />
      </span>
    );
  }
  return direction === 'asc' ? (
    <ChevronUp className="w-3 h-3 ml-1" />
  ) : (
    <ChevronDown className="w-3 h-3 ml-1" />
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-2 p-4">
      {[...Array(10)].map((_, i) => (
        <div key={i} className="h-10 skeleton rounded" />
      ))}
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="empty-state">
      <p>{message}</p>
    </div>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="error-state">
      <div className="flex items-center gap-2">
        <AlertTriangle className="w-5 h-5" />
        <span>{message}</span>
      </div>
    </div>
  );
}

export default function TokenTable({ tokens, isLoading, error }: TokenTableProps) {
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'seedToCurrent', direction: 'desc' });
  const [filters, setFilters] = useState<FilterConfig>({
    search: '',
    chains: [],
    launchWindow: 'all',
    hasSellerRisk: null,
  });

  const availableChains = useMemo(() => getUniqueChains(tokens), [tokens]);

  const metrics = useMemo(() => {
    let result = tokens.map(calculateTokenMetrics);
    result = filterMetrics(result, filters);
    result = sortMetrics(result, sortConfig);
    return result;
  }, [tokens, sortConfig, filters]);

  const handleSort = (key: string) => {
    setSortConfig(prev => {
      if (prev.key === key) {
        const nextDirection: SortDirection = prev.direction === 'asc' ? 'desc' : prev.direction === 'desc' ? null : 'asc';
        return { key, direction: nextDirection };
      }
      return { key, direction: 'desc' };
    });
  };

  const handleSearchChange = (value: string) => {
    setFilters(prev => ({ ...prev, search: value }));
  };

  const handleChainToggle = (chain: string) => {
    setFilters(prev => ({
      ...prev,
      chains: prev.chains.includes(chain)
        ? prev.chains.filter(c => c !== chain)
        : [...prev.chains, chain]
    }));
  };

  const handleLaunchWindowChange = (window: FilterConfig['launchWindow']) => {
    setFilters(prev => ({ ...prev, launchWindow: window }));
  };

  const handleSellerRiskToggle = () => {
    setFilters(prev => ({
      ...prev,
      hasSellerRisk: prev.hasSellerRisk === null ? true : prev.hasSellerRisk === true ? false : null
    }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      chains: [],
      launchWindow: 'all',
      hasSellerRisk: null,
    });
  };

  const hasActiveFilters = filters.search || filters.chains.length > 0 || filters.launchWindow !== 'all' || filters.hasSellerRisk !== null;

  if (error) return <ErrorState message={error} />;
  if (isLoading) return <LoadingSkeleton />;

  return (
    <div>
      {/* Filters */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" />
          <input
            type="text"
            placeholder="Search name or ticker..."
            value={filters.search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="input-search pl-8 w-48"
          />
        </div>

        {/* Chain filters */}
        <div className="flex items-center gap-1">
          <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mr-1">Chain:</span>
          {availableChains.slice(0, 5).map(chain => (
            <button
              key={chain}
              onClick={() => handleChainToggle(chain)}
              className={`filter-btn ${filters.chains.includes(chain) ? 'active' : ''}`}
            >
              {chain}
            </button>
          ))}
        </div>

        {/* Launch window */}
        <div className="flex items-center gap-1">
          <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mr-1">Listed:</span>
          {(['all', '90d', '30d', '7d'] as const).map(window => (
            <button
              key={window}
              onClick={() => handleLaunchWindowChange(window)}
              className={`filter-btn ${filters.launchWindow === window ? 'active' : ''}`}
            >
              {window === 'all' ? 'All' : window}
            </button>
          ))}
        </div>

        {/* Seller risk filter */}
        <button
          onClick={handleSellerRiskToggle}
          className={`filter-btn ${filters.hasSellerRisk !== null ? 'active' : ''}`}
        >
          {filters.hasSellerRisk === true ? 'Has Risk' : filters.hasSellerRisk === false ? 'No Risk' : 'Risk Filter'}
        </button>

        {/* Clear filters */}
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="filter-btn flex items-center gap-1"
          >
            <X className="w-3 h-3" />
            Clear
          </button>
        )}

        <span className="text-[11px] text-[var(--color-text-muted)] ml-auto">
          {metrics.length} of {tokens.length} tokens
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        {metrics.length === 0 ? (
          <EmptyState message="No tokens match your filters" />
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                {columns.map(col => (
                  <th
                    key={col.key}
                    className={`${col.sortable ? 'sortable' : ''} ${col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : ''}`}
                    onClick={() => col.sortable && handleSort(col.key)}
                    style={col.width ? { width: col.width } : undefined}
                  >
                    <span className="inline-flex items-center">
                      {col.label}
                      {col.sortable && <SortIcon direction={sortConfig.key === col.key ? sortConfig.direction : null} />}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {metrics.map((m) => (
                <TokenRow key={m.token.id} metrics={m} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function TokenRow({ metrics: m }: { metrics: TokenMetrics }) {
  const earliestRound = getEarliestRound(m.token);
  const privateVsPublic = getPrivateVsPublicDisplay(m.privateVsPublicLabel);
  const hasSellRisk = (m.token.sellerRisks?.length || 0) > 0;

  return (
    <tr>
      {/* Token */}
      <td>
        <div>
          <div className="font-medium">{m.token.name}</div>
          <div className="text-[11px] text-[var(--color-text-muted)]">{m.token.ticker}</div>
        </div>
      </td>

      {/* Chain */}
      <td>
        <span className="badge badge-neutral">
          {m.token.chain || '—'}
        </span>
      </td>

      {/* Seed Price */}
      <td className="cell-numeric">
        {earliestRound ? formatPrice(earliestRound.priceUSD) : '—'}
      </td>

      {/* Listing Price */}
      <td className="cell-numeric">
        <div>{formatPrice(m.token.listing.priceUSD)}</div>
        <div className="text-[10px] text-[var(--color-text-muted)]">{m.token.listing.type}</div>
      </td>

      {/* Current Price */}
      <td className="cell-numeric">
        <span className={m.listingToCurrentMultiple >= 1 ? 'delta-positive' : 'delta-negative'}>
          {formatPrice(m.token.performance.currentPrice)}
        </span>
      </td>

      {/* Seed→Listing */}
      <td className="cell-numeric">
        <span className={m.seedToListingMultiple >= 1 ? 'delta-positive' : 'delta-negative'}>
          {formatMultiple(m.seedToListingMultiple)}
        </span>
      </td>

      {/* Seed→Current */}
      <td className="cell-numeric font-semibold">
        <span className={m.seedToCurrentMultiple >= 1 ? 'delta-positive' : 'delta-negative'}>
          {formatMultiple(m.seedToCurrentMultiple)}
        </span>
      </td>

      {/* Listing→Current */}
      <td className="cell-numeric">
        <span className={m.listingToCurrentMultiple >= 1 ? 'delta-positive' : 'delta-negative'}>
          {formatMultiple(m.listingToCurrentMultiple)}
        </span>
      </td>

      {/* Private vs Public */}
      <td className="text-center">
        <span className={`badge ${privateVsPublic.badgeClass}`}>
          {privateVsPublic.text}
        </span>
      </td>

      {/* Seller Risk */}
      <td>
        {hasSellRisk ? (
          <div className="space-y-1">
            {m.token.sellerRisks!.slice(0, 2).map((risk, i) => (
              <a
                key={i}
                href={risk.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`badge ${risk.severity === 'critical' ? 'badge-danger' : 'badge-warning'} cursor-pointer`}
                title={risk.description}
              >
                <AlertTriangle className="w-3 h-3" />
                {risk.label}
              </a>
            ))}
          </div>
        ) : (
          <span className="text-[10px] text-[var(--color-text-muted)]">No public labels</span>
        )}
      </td>

      {/* Total Raised */}
      <td className="cell-numeric">
        {m.token.totalRaised > 0 ? formatCurrency(m.token.totalRaised) : '—'}
      </td>

      {/* Source */}
      <td>
        <div className="flex flex-col gap-1">
          <a
            href={m.token.performance.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-source"
          >
            <ExternalLink className="w-3 h-3" />
            CoinGecko
          </a>
          {earliestRound && (
            <a
              href={earliestRound.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-source"
            >
              <ExternalLink className="w-3 h-3" />
              {earliestRound.sourceName}
            </a>
          )}
          {m.token.dataUpdatedAt && (
            <span className="text-[9px] text-[var(--color-text-muted)]">
              {formatRelativeDate(m.token.dataUpdatedAt)}
            </span>
          )}
        </div>
      </td>
    </tr>
  );
}
