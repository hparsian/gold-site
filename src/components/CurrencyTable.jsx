import { useState } from 'react';
import { formatPrice, formatPercent } from '../utils';
import { TrendingUp, TrendingDown, Minus, Banknote, Star, ArrowRightLeft } from 'lucide-react';
import DayRangeBar from './DayRangeBar';

export default function CurrencyTable({ 
  items = [], 
  onSelectCurrency,
  watchlist = [],
  onToggleWatchlist
}) {
  const [filterType, setFilterType] = useState('all'); // 'all' | 'major' | 'regional'

  const filteredItems = items.filter(item => {
    if (filterType === 'major') {
      return ['USD_FREE', 'USDT_TOMAN', 'EUR', 'GBP', 'CAD', 'AUD'].includes(item.key);
    }
    if (filterType === 'regional') {
      return ['AED', 'TRY', 'IQD', 'CNY'].includes(item.key);
    }
    return true;
  });

  return (
    <div style={{ marginBottom: '2.5rem' }}>
      {/* هدر بخش ارزها */}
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
            background: 'var(--success-bg)', 
            color: 'var(--success)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Banknote size={18} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
              بازار ارز و اسکناس (آزاد و رسمی)
            </h2>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              قیمت لحظه‌ای دلار آزاد، درهم دبی، تتر، یورو و سایر ارزهای پرکاربرد به تومان
            </p>
          </div>
        </div>

        {/* فیلترها */}
        <div style={{ 
          display: 'flex', 
          background: 'var(--bg-secondary)', 
          padding: '0.2rem', 
          borderRadius: '0.5rem',
          border: '1px solid var(--border-color)'
        }}>
          <button
            onClick={() => setFilterType('all')}
            style={{
              padding: '0.35rem 0.75rem',
              fontSize: '0.78rem',
              fontWeight: 600,
              border: 'none',
              borderRadius: '0.375rem',
              background: filterType === 'all' ? 'var(--gold-primary)' : 'transparent',
              color: filterType === 'all' ? '#0f172a' : 'var(--text-secondary)'
            }}
          >
            تمام ارزها
          </button>
          <button
            onClick={() => setFilterType('major')}
            style={{
              padding: '0.35rem 0.75rem',
              fontSize: '0.78rem',
              fontWeight: 600,
              border: 'none',
              borderRadius: '0.375rem',
              background: filterType === 'major' ? 'var(--gold-primary)' : 'transparent',
              color: filterType === 'major' ? '#0f172a' : 'var(--text-secondary)'
            }}
          >
            ارزهای اصلی بین‌المللی
          </button>
          <button
            onClick={() => setFilterType('regional')}
            style={{
              padding: '0.35rem 0.75rem',
              fontSize: '0.78rem',
              fontWeight: 600,
              border: 'none',
              borderRadius: '0.375rem',
              background: filterType === 'regional' ? 'var(--gold-primary)' : 'transparent',
              color: filterType === 'regional' ? '#0f172a' : 'var(--text-secondary)'
            }}
          >
            منطقه و حواله (درهم، لیر، دینار)
          </button>
        </div>
      </div>

      {/* جدول قیمت ارزها */}
      <div className="market-table-container">
        <table className="market-table">
          <thead>
            <tr>
              <th style={{ width: '40px', textAlign: 'center' }}>★</th>
              <th>نام ارز و کشور</th>
              <th>نرخ فروش آزاد (تومان)</th>
              <th>نرخ خرید تقریبی</th>
              <th>میزان نوسان</th>
              <th>درصد تغییر</th>
              <th>پایین‌ترین / بالاترین</th>
              <th>وضعیت بازار</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item) => {
              const isPositive = (item.changePercent || 0) > 0;
              const isNegative = (item.changePercent || 0) < 0;
              const isWatched = watchlist.includes(item.key);

              // نرخ خرید تقریبی صرافی‌ها (حدود ۰.۵ الی ۱ درصد پایین‌تر)
              const approxBuyPrice = Math.round(item.price * 0.992);

              return (
                <tr key={item.key}>
                  {/* ستاره علاقه‌مندی */}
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

                  {/* نام ارز و پرچم */}
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '1.25rem' }}>{item.flag || '🏳️'}</span>
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                          {item.name}
                        </div>
                        <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                          {item.enName}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* نرخ فروش */}
                  <td>
                    <span style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                      {formatPrice(item.price)}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginRight: '0.3rem' }}>
                      تومان
                    </span>
                  </td>

                  {/* نرخ خرید */}
                  <td>
                    <span style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                      {formatPrice(approxBuyPrice)}
                    </span>
                  </td>

                  {/* میزان نوسان */}
                  <td>
                    <span style={{ 
                      fontWeight: 600, 
                      fontSize: '0.85rem',
                      color: isPositive ? 'var(--success)' : isNegative ? 'var(--danger)' : 'var(--text-muted)'
                    }}>
                      {item.change ? `${isPositive ? '+' : ''}${formatPrice(item.change)} تومان` : '-'}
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
                    <DayRangeBar low={item.low} high={item.high} current={item.price} />
                  </td>

                  {/* وضعیت */}
                  <td>
                    <span style={{ 
                      fontSize: '0.75rem', 
                      padding: '0.15rem 0.5rem', 
                      borderRadius: '0.375rem',
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-secondary)',
                      fontWeight: 500
                    }}>
                      {item.time || 'معاملات زنده'}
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
