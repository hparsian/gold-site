import { formatPrice, formatPercent } from '../utils';
import { TrendingUp, TrendingDown, Minus, Coins, Star, ExternalLink } from 'lucide-react';
import DayRangeBar from './DayRangeBar';

export default function CryptoTable({ 
  items = [], 
  freeUsdRate = 61850,
  watchlist = [],
  onToggleWatchlist
}) {
  return (
    <div style={{ marginBottom: '2.5rem' }}>
      {/* هدر ارزهای دیجیتال */}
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
            background: 'rgba(139, 92, 246, 0.15)', 
            color: '#8b5cf6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>₿</span>
          </div>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
              ارزهای دیجیتال برتر (کریپتوکارنسی)
            </h2>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              نرخ لحظه‌ای به دلار و معادل‌سازی شده به تومان بر اساس نرخ تتر
            </p>
          </div>
        </div>
      </div>

      {/* جدول کریپتو */}
      <div className="market-table-container">
        <table className="market-table">
          <thead>
            <tr>
              <th style={{ width: '40px', textAlign: 'center' }}>★</th>
              <th>نام رمزارز / نماد</th>
              <th>قیمت دلاری ($)</th>
              <th>معادل ریالی / تومانی</th>
              <th>تغییرات ۲۴ ساعته</th>
              <th>پایین‌ترین / بالاترین (۲۴h)</th>
              <th>شاخص بازار</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const isPositive = (item.changePercent || 0) > 0;
              const isNegative = (item.changePercent || 0) < 0;
              const isWatched = watchlist.includes(item.key);

              // محاسبه قیمت دقیق تومانی در صورت نیاز
              const tomanPrice = item.priceToman || Math.round(item.priceUsd * freeUsdRate);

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

                  {/* نام و نماد */}
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ 
                        width: '28px', 
                        height: '28px', 
                        borderRadius: '50%', 
                        background: 'var(--bg-secondary)', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        fontSize: '0.85rem',
                        fontWeight: 'bold',
                        color: '#8b5cf6'
                      }}>
                        {item.icon || item.symbol.slice(0, 1)}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                          {item.name}
                        </div>
                        <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', direction: 'ltr', textAlign: 'right' }}>
                          {item.symbol}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* قیمت دلاری */}
                  <td>
                    <span style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)', direction: 'ltr', display: 'inline-block' }}>
                      ${formatPrice(item.priceUsd, item.priceUsd < 1 ? 4 : 2)}
                    </span>
                  </td>

                  {/* معادل تومانی */}
                  <td>
                    <span style={{ fontWeight: 700, color: 'var(--gold-dark)', fontSize: '0.95rem' }}>
                      {formatPrice(tomanPrice)}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginRight: '0.25rem' }}>
                      تومان
                    </span>
                  </td>

                  {/* درصد تغییر */}
                  <td>
                    <span className={isPositive ? 'badge-up' : isNegative ? 'badge-down' : 'badge-neutral'}>
                      {isPositive ? <TrendingUp size={12} /> : isNegative ? <TrendingDown size={12} /> : <Minus size={12} />}
                      {formatPercent(item.changePercent)}
                    </span>
                  </td>

                  {/* کف و سقف ۲۴ ساعت */}
                  <td>
                    <DayRangeBar low={item.lowUsd} high={item.highUsd} current={item.priceUsd} unit="$" />
                  </td>

                  {/* وضعیت */}
                  <td>
                    <span style={{ 
                      fontSize: '0.75rem', 
                      padding: '0.15rem 0.45rem', 
                      borderRadius: '0.3rem', 
                      background: 'var(--bg-secondary)', 
                      color: 'var(--text-muted)' 
                    }}>
                      مارکت جهانی ۲۴/۷
                    </span>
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
