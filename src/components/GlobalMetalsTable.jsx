import { useState } from 'react';
import { formatPrice, formatPercent, toPersian } from '../utils';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Globe, 
  Star,
  LayoutGrid,
  Table as TableIcon,
  ShieldCheck
} from 'lucide-react';
import DayRangeBar from './DayRangeBar';

export default function GlobalMetalsTable({ 
  items = [], 
  watchlist = [],
  onToggleWatchlist
}) {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'

  return (
    <div style={{ marginBottom: '2.5rem' }}>
      {/* هدر بخش فلزات جهانی */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-600 dark:text-sky-400 flex items-center justify-center flex-shrink-0">
            <Globe size={20} />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-black text-[var(--text-primary)]">
              فلزات گرانبها و کامودیتی‌های جهانی
            </h2>
            <p className="text-[11px] text-[var(--text-muted)]">
              انس جهانی طلا، نقره، پلاتین و نفت خام در بازارهای مالی بین‌المللی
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

            return (
              <div
                key={item.key}
                className="group relative rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-sky-500/50 p-4 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* هدر کارت: نام، نماد و ستاره */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-sm font-extrabold text-[var(--text-primary)] group-hover:text-sky-500 transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-[10px] text-[var(--text-muted)] font-mono">
                        {item.enName || item.symbol}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-color)]">
                        {item.symbol}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleWatchlist && onToggleWatchlist(item.key)}
                        className="p-1 text-[var(--text-muted)] hover:text-amber-500 transition-colors"
                        title={isWatched ? 'حذف از دیده‌بان' : 'افزودن به دیده‌بان'}
                      >
                        <Star size={16} fill={isWatched ? '#f59e0b' : 'none'} className={isWatched ? 'text-amber-500' : ''} />
                      </button>
                    </div>
                  </div>

                  {/* قیمت و درصد نوسان */}
                  <div className="my-2 flex items-baseline justify-between">
                    <div className="flex items-baseline gap-1 font-mono">
                      <span className="text-xl sm:text-2xl font-black text-[var(--text-primary)] tracking-tight">
                        {formatPrice(item.price, 2)}
                      </span>
                      <span className="text-[11px] font-bold text-[var(--text-secondary)]">
                        {item.unit}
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

                  {/* بازه کمترین و بیشترین */}
                  <div className="my-2 pt-1 border-t border-[var(--border-subtle)]">
                    <DayRangeBar low={item.low} high={item.high} current={item.price} unit={item.unit} />
                  </div>
                </div>

                {/* فوتر کارت */}
                <div className="flex items-center justify-between pt-2 mt-2 border-t border-[var(--border-subtle)] text-[10px] text-[var(--text-muted)]">
                  <span>بازار بین‌المللی کامودیتی</span>
                  {item.change !== undefined && (
                    <span className={`font-mono font-bold ${isPositive ? 'text-emerald-500' : isNegative ? 'text-rose-500' : ''}`}>
                      {isPositive ? '+' : ''}{formatPrice(item.change, 2)} {item.unit}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* جدول فلزات جهانی */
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
      )}
    </div>
  );
}
