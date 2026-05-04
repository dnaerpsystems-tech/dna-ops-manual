// ============================================
// Module Library Page
// Browse DNA ERP modules from live Supabase data
// Fetches live data from Supabase via dataService
// ============================================

import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, RefreshCw, AlertCircle, Package } from 'lucide-react';
import { getModules } from '@/services/dataService';
import type { Module } from '@/types/database';

// ─── Category Badge Color Map ───
const categoryStyles: Record<string, string> = {
  Financial: 'bg-blue-50 text-blue-700 border-blue-200',
  'Supply Chain': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  HR: 'bg-amber-50 text-amber-700 border-amber-200',
  Sales: 'bg-purple-50 text-purple-700 border-purple-200',
  System: 'bg-gray-100 text-gray-600 border-gray-200',
};

const defaultCategoryStyle = 'bg-gray-100 text-gray-600 border-gray-200';

// ─── Skeleton Card ───
function SkeletonCard() {
  return (
    <div className="rounded-lg border bg-white p-5 shadow-sm animate-pulse">
      <div className="flex items-start gap-3">
        <div className="h-10 w-1 shrink-0 rounded-full bg-gray-200" />
        <div className="flex-1 space-y-3">
          <div className="flex items-center justify-between">
            <div className="h-5 w-32 rounded bg-gray-200" />
            <div className="h-5 w-16 rounded-full bg-gray-200" />
          </div>
          <div className="h-4 w-full rounded bg-gray-200" />
          <div className="h-4 w-3/4 rounded bg-gray-200" />
          <div className="flex items-center justify-between pt-2">
            <div className="h-4 w-20 rounded bg-gray-200" />
            <div className="h-4 w-24 rounded bg-gray-200" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Module Card ───
function ModuleCard({ module, onClick }: { module: Module; onClick: () => void }) {
  const badgeClass = categoryStyles[module.category] ?? defaultCategoryStyle;
  const transactionCount = (module as Module & { transaction_count?: number }).transaction_count ?? 0;

  return (
    <button
      onClick={onClick}
      className="group w-full text-left rounded-lg border bg-white p-0 shadow-sm transition-all duration-200 hover:shadow-md hover:border-dna-silver focus:outline-none focus:ring-2 focus:ring-dna-pomegranate focus:ring-offset-1"
    >
      <div className="flex items-start gap-0">
        {/* Color-coded left border */}
        <div
          className="w-1.5 shrink-0 self-stretch rounded-l-lg"
          style={{ backgroundColor: module.color ?? '#C7C7C7' }}
        />

        <div className="flex-1 p-5">
          {/* Top row: Name + Category badge */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-semibold text-gray-900 group-hover:text-dna-pomegranate transition-colors">
              {module.name}
            </h3>
            <span
              className={`shrink-0 inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeClass}`}
            >
              {module.category}
            </span>
          </div>

          {/* Code badge */}
          <span className="mt-1.5 inline-flex items-center rounded bg-gray-100 px-1.5 py-0.5 text-xs font-mono text-dna-tundora">
            {module.code}
          </span>

          {/* Description - 2 lines max */}
          {module.description && (
            <p className="mt-3 text-sm text-dna-tundora line-clamp-2 leading-relaxed">
              {module.description}
            </p>
          )}

          {/* Bottom: Transaction count */}
          <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
            <span className="text-xs text-dna-tundora">
              {transactionCount} transaction{transactionCount !== 1 ? 's' : ''}
            </span>
            <span className="text-xs font-medium text-dna-pomegranate opacity-0 group-hover:opacity-100 transition-opacity">
              View details &rarr;
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

// ─── Main Page Component ───
export default function ModuleLibrary() {
  const navigate = useNavigate();

  const [modules, setModules] = useState<Module[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadModules() {
    setLoading(true);
    setError(null);
    try {
      const data = await getModules();
      setModules(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load modules');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadModules();
  }, []);

  // Filter modules by search
  const filtered = useMemo(() => {
    if (!search.trim()) return modules;
    const q = search.toLowerCase();
    return modules.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.code.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        (m.description ?? '').toLowerCase().includes(q)
    );
  }, [modules, search]);

  return (
    <div className="p-6">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Module Library</h1>
        <p className="mt-2 text-base text-dna-tundora">
          Browse DNA ERP modules once real library data has been added.
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-dna-silver" />
          <input
            type="text"
            placeholder="Search modules by name, code, or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-10 w-full rounded-lg border border-dna-silver bg-white pl-10 pr-4 text-sm text-gray-900 placeholder:text-dna-silver focus:outline-none focus:ring-2 focus:ring-dna-pomegranate focus:border-transparent transition-shadow"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-dna-tundora hover:text-dna-pomegranate"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Error State */}
      {error && !loading && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
            <div className="flex-1">
              <p className="text-sm font-medium text-red-800">Failed to load modules</p>
              <p className="text-xs text-red-600 mt-0.5">{error}</p>
            </div>
            <button
              onClick={loadModules}
              className="inline-flex items-center gap-1.5 rounded-md bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700 transition-colors"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Retry
            </button>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {/* Module Grid */}
      {!loading && !error && (
        <>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm text-dna-tundora">
              {filtered.length} module{filtered.length !== 1 ? 's' : ''}
              {search ? ` matching "${search}"` : ''}
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-dna-silver bg-white py-16">
              <Package className="h-10 w-10 text-dna-silver" />
              <p className="mt-3 text-sm font-medium text-dna-tundora">No modules found</p>
              <p className="text-xs text-dna-silver mt-1">
                {search ? 'Try a different search term' : 'Modules will appear here once real library data is added'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((module) => (
                <ModuleCard
                  key={module.id}
                  module={module}
                  onClick={() => navigate(`/transactions/${module.id}`)}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
