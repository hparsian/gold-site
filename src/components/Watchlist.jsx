import { formatPrice, formatPercent, toPersian } from '../utils';
import { Star, TrendingUp, TrendingDown, Minus, X } from 'lucide-react';

export default function Watchlist({ 
  watchlistKeys = [], 
  allItems = [], 
  onRemoveFromWatchlist,
  onSelectAsset
}) {
  if (!watchlistKeys || watchlistKeys.length === 0) return null;

  const watchedItems = allItems.filter(item => watchlistKeys.includes(item.key));
  if (watchedItems.length === 0) return null;

  return (
    <div className="mb-6 rounded-2xl bg-[var(--bg-card)] border border-amber-500/30 p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1.5 text-amber-500 font-bold text-xs">
          <Star size={15} fill="#f59e0b" />
          <span>دیده‌بان برگزیده شما (Watchlist)</span>
        </div>
        <span className="text-[11px] text-[var(--text-muted)]">
          {toPersian(watchedItems.length)} نماد پین شده
        </span>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
        {watchedItems.map(item => {
          const isPositive = (item.changePercent || 0) > 0;
          const isNegative = (item.changePercent || 0) < 0;
          const isCrypto = !!item.priceUsd;
          const displayPrice = isCrypto ? item.priceUsd : item.price;
          const displayUnit = isCrypto ? '$' : (item.unit || 'تومان');

          return (
            <div
              key={item.key}
              className="relative min-w-[190px] rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] p-3 flex flex-col justify-between hover:border-amber-400/50 transition-all flex-shrink-0"
            >
              <button
                onClick={() => onRemoveFromWatchlist(item.key)}
                className="absolute left-2 top-2 text-slate-400 hover:text-rose-500 p-0.5"
                title="حذف از دیده‌بان"
              >
                <X size={13} />
              </button>

              <div className="text-xs font-bold text-[var(--text-primary)] mb-2 pl-4">
                {item.name}
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-sm font-black text-amber-600 dark:text-amber-400 font-mono">
                  {formatPrice(displayPrice)} <span className="text-[10px] text-[var(--text-muted)] font-normal">{displayUnit}</span>
                </span>
                <span className={`text-[10px] font-bold font-mono px-1.5 py-0.5 rounded ${
                  isPositive ? 'text-emerald-500 bg-emerald-500/10' : isNegative ? 'text-rose-500 bg-rose-500/10' : 'text-slate-400'
                }`}>
                  {formatPercent(item.changePercent)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
