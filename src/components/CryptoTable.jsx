import { useState } from 'react';
import { formatPrice, formatPercent, toPersian } from '../utils';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Coins, 
  Star, 
  LayoutGrid, 
  Table as TableIcon,
  Activity
} from 'lucide-react';
import DayRangeBar from './DayRangeBar';

export default function CryptoTable({ 
  items = [], 
  freeUsdRate = 93500,
  watchlist = [],
  onToggleWatchlist
}) {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'

  return (
    <div style={{ marginBottom: '2.5rem' }}>
      {/* هدر ارزهای دیجیتال */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-600 dark:text-purple-400 flex items-center justify-center flex-shrink-0 font-bold text-lg">
            ₿
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-black text-[var(--text-primary)]">
              ارزهای دیجیتال برتر (کریپتوکارنسی)
            </h2>
            <p className="text-[11px] text-[var(--text-muted)]">
              نرخ لحظه‌ای به دلار و معادل‌سازی شده به تومان بر اساس نرخ تتر بازار
            </p>
          </div>
        </div>

        {/* سوئیچ نمای کارتی و جدولی */}
        <div className="flex items-center justify-end gap-2">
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

      {/* نمای کارتی مدرن برای موبایل و تبلت */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {items.map((item) => {
            const isPositive = (item.changePercent || 0) > 0;
            const isNegative = (item.changePercent || 0) < 0;
            const isWatched = watchlist.includes(item.key);
            const tomanPrice = item.priceToman || Math.round(item.priceUsd * freeUsdRate);

            return (
              <div
                key={item.key}
                className="group relative rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-purple-500/50 p-4 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* هدر کارت: آیکون، نام و ستاره */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold text-xs">
                        {item.icon || item.symbol.slice(0, 3)}
                      </div>
                      <div>
                        <h3 className="text-sm font-extrabold text-[var(--text-primary)] group-hover:text-purple-500 transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-[10px] text-[var(--text-muted)] font-mono">
                          {item.symbol}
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

                  {/* قیمت دلاری و درصد نوسان */}
                  <div className="my-2 flex items-baseline justify-between">
                    <div className="flex items-baseline gap-1 font-mono">
                      <span className="text-xl sm:text-2xl font-black text-[var(--text-primary)] tracking-tight">
                        ${formatPrice(item.priceUsd, item.priceUsd < 1 ? 4 : 2)}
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

                  {/* معادل تومانی */}
                  <div className="text-[11px] text-[var(--text-muted)] flex items-center justify-between py-1 bg-[var(--bg-secondary)] px-2.5 rounded-lg my-2">
                    <span>معادل تقریبی ریالی:</span>
                    <strong className="text-amber-600 dark:text-amber-400 font-mono font-bold">{formatPrice(tomanPrice)} تومان</strong>
                  </div>

                  {/* بازه ۲۴ ساعته */}
                  <div className="my-2 pt-1 border-t border-[var(--border-subtle)]">
                    <DayRangeBar low={item.lowUsd} high={item.highUsd} current={item.priceUsd} unit="$" />
                  </div>
                </div>

                {/* فوتر کارت */}
                <div className="flex items-center justify-between pt-2 mt-2 border-t border-[var(--border-subtle)] text-[10px] text-[var(--text-muted)]">
                  <span>مارکت جهانی ۲۴/۷</span>
                  <span className="inline-flex items-center gap-1 text-emerald-500 font-medium">
                    <Activity size={11} />
                    <span>لیکوئیدیتی بالا</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* جدول کریپتو */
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
      )}
    </div>
  );
}
