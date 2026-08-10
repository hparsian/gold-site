import { formatPrice, formatPercent } from '../utils';
import { TrendingUp, TrendingDown, Minus, Globe, Star } from 'lucide-react';
import DayRangeBar from './DayRangeBar';

export default function GlobalMetalsTable({ 
  items = [], 
  watchlist = [],
  onToggleWatchlist
}) {
  return (
    <div style={{ marginBottom: '2.5rem' }}>
      {/* هدر بخش فلزات جهانی */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '1rem',
        flexWrap: 'wrap',
        gap: '0.75rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{ 
            width: '32px', 
            height: '32px', 
            borderRadius: '0.5rem', 
            background: 'var(--info-bg)', 
            color: 'var(--info)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Globe size={18} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
              فلزات گرانبها و کامودیتی‌های جهانی
            </h2>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              انس جهانی طلا، نقره، پلاتین و نفت خام در بازارهای مالی بین‌المللی
            </p>
          </div>
        </div>
      </div>

      {/* جدول فلزات جهانی */}
      <div className="market-table-container">
        <table className="market-table">
          <thead>
            <tr>
              <th style={{ width: '40px', textAlign: 'center' }}>★</th>
              <th>نام کالا / شاخص جهانی</th>
              <th>نماد استاندارد</th>
              <th>آخرین قیمت</th>
              <th>واحد قیمت</th>
              <th>میزان نوسان</th>
              <th>درصد تغییر</th>
              <th>کمترین / بیشترین روز</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const isPositive = (item.changePercent || 0) > 0;
              const isNegative = (item.changePercent || 0) < 0;
              const isWatched = watchlist.includes(item.key);

              return (
                <tr key={item.key}>
                  {/* ستاره دیده‌بان */}
                  <td style={{ textAlign: 'center' }}>
                    <button
                      onClick={() => onToggleWatchlist && onToggleWatchlist(item.key)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: isWatched ? '#f59e0b' : 'var(--text-muted)',
                        padding: '0.2rem',
                        cursor: 'pointer'
                      }}
                      title={isWatched ? 'حذف از دیده‌بان' : 'افزودن به دیده‌بان'}
                    >
                      <Star size={15} fill={isWatched ? '#f59e0b' : 'none'} />
                    </button>
                  </td>

                  {/* نام */}
                  <td>
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                        {item.enName}
                      </div>
                    </div>
                  </td>

                  {/* نماد */}
                  <td>
                    <span style={{ 
                      fontWeight: 700, 
                      padding: '0.15rem 0.45rem', 
                      borderRadius: '0.3rem', 
                      background: 'var(--bg-secondary)', 
                      color: 'var(--text-primary)',
                      fontSize: '0.8rem',
                      fontFamily: 'monospace'
                    }}>
                      {item.symbol}
                    </span>
                  </td>

                  {/* قیمت */}
                  <td>
                    <span style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)', direction: 'ltr', display: 'inline-block' }}>
                      {formatPrice(item.price, 2)}
                    </span>
                  </td>

                  {/* واحد */}
                  <td>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      {item.unit}
                    </span>
                  </td>

                  {/* نوسان */}
                  <td>
                    <span style={{ 
                      fontWeight: 600, 
                      fontSize: '0.85rem',
                      color: isPositive ? 'var(--success)' : isNegative ? 'var(--danger)' : 'var(--text-muted)'
                    }}>
                      {item.change ? `${isPositive ? '+' : ''}${formatPrice(item.change, 2)}` : '-'}
                    </span>
                  </td>

                  {/* درصد تغییر */}
                  <td>
                    <span className={isPositive ? 'badge-up' : isNegative ? 'badge-down' : 'badge-neutral'}>
                      {isPositive ? <TrendingUp size={12} /> : isNegative ? <TrendingDown size={12} /> : <Minus size={12} />}
                      {formatPercent(item.changePercent)}
                    </span>
                  </td>

                  {/* کف و سقف */}
                  <td>
                    <DayRangeBar low={item.low} high={item.high} current={item.price} unit={item.unit} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
