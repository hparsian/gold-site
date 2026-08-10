import { formatPrice, formatPercent } from '../utils';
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
    <div style={{ 
      marginBottom: '2rem',
      background: 'var(--bg-card)',
      padding: '1rem 1.25rem',
      borderRadius: '0.75rem',
      border: '1px solid var(--gold-primary)',
      boxShadow: 'var(--shadow-sm)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#f59e0b', fontWeight: 700, fontSize: '0.92rem' }}>
          <Star size={16} fill="#f59e0b" />
          <span>دیده‌بان برگزیده شما (Watchlist)</span>
        </div>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          {watchedItems.length} نماد پین شده
        </span>
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', paddingBottom: '0.35rem' }}>
        {watchedItems.map(item => {
          const isPositive = (item.changePercent || 0) > 0;
          const isNegative = (item.changePercent || 0) < 0;
          const isCrypto = !!item.priceUsd;
          const displayPrice = isCrypto ? item.priceUsd : item.price;
          const displayUnit = isCrypto ? '$' : (item.unit || 'تومان');

          return (
            <div
              key={item.key}
              style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: '0.5rem',
                padding: '0.65rem 0.85rem',
                minWidth: '180px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
              }}
            >
              <button
                onClick={() => onRemoveFromWatchlist(item.key)}
                style={{
                  position: 'absolute',
                  left: '0.4rem',
                  top: '0.4rem',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: '0.1rem'
                }}
                title="حذف از دیده‌بان"
              >
                <X size={13} />
              </button>

              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem', paddingLeft: '1rem' }}>
                {item.name}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--gold-dark)' }}>
                  {formatPrice(displayPrice)} <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{displayUnit}</span>
                </span>
                <span className={isPositive ? 'badge-up' : isNegative ? 'badge-down' : 'badge-neutral'} style={{ fontSize: '0.7rem', padding: '0.1rem 0.35rem' }}>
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
