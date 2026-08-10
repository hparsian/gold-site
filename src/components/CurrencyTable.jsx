import { useState } from 'react';
import { formatPrice, formatPercent, toPersian } from '../utils';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Banknote, 
  Star, 
  ArrowRightLeft,
  LayoutGrid,
  Table as TableIcon
} from 'lucide-react';
import DayRangeBar from './DayRangeBar';

export default function CurrencyTable({ 
  items = [], 
  onSelectCurrency,
  watchlist = [],
  onToggleWatchlist
}) {
  const [filterType, setFilterType] = useState('all'); // 'all' | 'major' | 'regional'
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'

  const filteredItems = items.filter(item => {
    if (filterType === 'major') {
      return ['USD_FREE', 'USDT_TOMAN', 'EUR', 'GBP', 'CAD', 'AUD', 'CHF'].includes(item.key);
    }
    if (filterType === 'regional') {
      return ['AED', 'TRY', 'IQD', 'CNY', 'SAR', 'KWD', 'QAR', 'OMR'].includes(item.key);
    }
    return true;
  });

  return (
    <div style={{ marginBottom: '2.5rem' }}>
      {/* هدر بخش ارزها */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
            <Banknote size={20} />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-black text-[var(--text-primary)]">
              بازار ارز و اسکناس (آزاد و رسمی)
            </h2>
            <p className="text-[11px] text-[var(--text-muted)]">
              قیمت لحظه‌ای دلار آزاد، درهم دبی، تتر، یورو و سایر ارزهای پرکاربرد به تومان
            </p>
          </div>
        </div>

        {/* فیلترها و دکمه تغییر نما */}
        <div className="flex items-center justify-between sm:justify-end gap-2 flex-wrap">
          {/* تب‌های فیلتر */}
          <div className="flex bg-[var(--bg-secondary)] p-1 rounded-xl border border-[var(--border-color)] overflow-x-auto no-scrollbar">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${
                filterType === 'all'
                  ? 'bg-amber-500 text-slate-950 font-black shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              همه ({toPersian(items.length)})
            </button>
            <button
              onClick={() => setFilterType('major')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${
                filterType === 'major'
                  ? 'bg-amber-500 text-slate-950 font-black shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              ارزهای اصلی
            </button>
            <button
              onClick={() => setFilterType('regional')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${
                filterType === 'regional'
                  ? 'bg-amber-500 text-slate-950 font-black shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              حواله و منطقه
            </button>
          </div>

          {/* سوئیچ نمای کارتی و جدولی */}
          <div className="flex bg-[var(--bg-secondary)] p-1 rounded-xl border border-[var(--border-color)]">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === 'grid'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
              title="نمای کارتی مدرن"
            >
              <LayoutGrid size={15} />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === 'table'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
              title="نمای جدول کامل"
            >
              <TableIcon size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* نمای کارتی ریسپانسیو مدرن برای موبایل و تبلت */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {filteredItems.map((item) => {
            const isPositive = (item.changePercent || 0) > 0;
            const isNegative = (item.changePercent || 0) < 0;
            const isWatched = watchlist.includes(item.key);
            const approxBuyPrice = Math.round(item.price * 0.992);

            return (
              <div
                key={item.key}
                className="group relative rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-emerald-500/50 p-4 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* ردیف بالا: نام، پرچم و ستاره دیده‌بان */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl select-none" role="img" aria-label={item.name}>
                        {item.flag || '🏳️'}
                      </span>
                      <div>
                        <h3 className="text-sm font-extrabold text-[var(--text-primary)] group-hover:text-emerald-500 transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-[10px] text-[var(--text-muted)] font-mono">
                          {item.enName || item.symbol}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleWatchlist && onToggleWatchlist(item.key)}
                      className="p-1 text-[var(--text-muted)] hover:text-amber-500 transition-colors"
                      title={isWatched ? 'حذف از دیده‌بان' : 'افزودن به دیده‌بان'}
                    >
                      <Star size={16} fill={isWatched ? '#f59e0b' : 'none'} className={isWatched ? 'text-amber-500' : ''} />
                    </button>
                  </div>

                  {/* قیمت فروش و درصد نوسان */}
                  <div className="my-2 flex items-baseline justify-between">
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl sm:text-2xl font-black text-[var(--text-primary)] font-mono tracking-tight">
                        {formatPrice(item.price)}
                      </span>
                      <span className="text-[11px] font-bold text-[var(--text-secondary)]">
                        تومان
                      </span>
                    </div>

                    <span className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-lg text-xs font-black font-mono ${
                      isPositive 
                        ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30' 
                        : isNegative 
                          ? 'bg-rose-500/15 text-rose-500 border border-rose-500/30' 
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                    }`}>
                      {isPositive ? <TrendingUp size={13} /> : isNegative ? <TrendingDown size={13} /> : <Minus size={13} />}
                      {formatPercent(item.changePercent)}
                    </span>
                  </div>

                  {/* نرخ خرید صرافی‌ها */}
                  <div className="text-[11px] text-[var(--text-muted)] flex items-center justify-between py-1 bg-[var(--bg-secondary)] px-2.5 rounded-lg my-2">
                    <span>خرید صرافی (تقریبی):</span>
                    <strong className="text-[var(--text-secondary)] font-mono font-bold">{formatPrice(approxBuyPrice)} تومان</strong>
                  </div>

                  {/* نوار بازه کمترین و بیشترین ۲۴ ساعت */}
                  <div className="my-2 pt-1 border-t border-[var(--border-subtle)]">
                    <DayRangeBar low={item.low} high={item.high} current={item.price} />
                  </div>
                </div>

                {/* فوتر کارت */}
                <div className="flex items-center justify-between pt-2 mt-2 border-t border-[var(--border-subtle)] text-[10px] text-[var(--text-muted)]">
                  <span>وضعیت: {item.time || 'معاملات زنده'}</span>
                  {item.change !== undefined && (
                    <span className={`font-mono font-bold ${isPositive ? 'text-emerald-500' : isNegative ? 'text-rose-500' : ''}`}>
                      {isPositive ? '+' : ''}{formatPrice(item.change)} ت
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* جدول قیمت ارزها */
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
      )}
    </div>
  );
}
