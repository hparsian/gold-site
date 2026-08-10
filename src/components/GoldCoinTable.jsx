import { useState } from 'react';
import { formatPrice, formatPercent, calculateCoinBubble, toPersian } from '../utils';
import { TrendingUp, TrendingDown, Minus, Coins, PieChart, Star, Flame, Sparkles, LayoutGrid, Table as TableIcon } from 'lucide-react';
import DayRangeBar from './DayRangeBar';

export default function GoldCoinTable({ 
  items = [], 
  goldOunceUsd = 2452.4, 
  freeUsdRate = 61850,
  onOpenBubbleCalc,
  watchlist = [],
  onToggleWatchlist
}) {
  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'table'
  const [filterCategory, setFilterCategory] = useState('all'); // 'all' | 'coins' | 'gold'

  const filteredItems = items.filter(item => {
    if (filterCategory === 'coins') return item.category === 'coins';
    if (filterCategory === 'gold') return item.category === 'gold';
    return true;
  });

  return (
    <div className="mb-8">
      {/* هدر بخش طلا و سکه */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 px-1">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500">
            <Coins size={19} />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-black text-[var(--text-primary)]">
              بازار طلا و مسکوکات ایران
            </h2>
            <p className="text-[11px] text-[var(--text-muted)]">
              قیمت لحظه‌ای انواع سکه، طلای ۱۸ و ۲۴ عیار، مثقال و حباب سنجی دقیق
            </p>
          </div>
        </div>

        {/* فیلترها و تغییر نحوه نمایش */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* فیلتر دسته‌بندی */}
          <div className="flex bg-[var(--bg-secondary)] p-1 rounded-xl border border-[var(--border-color)] text-xs">
            <button
              onClick={() => setFilterCategory('all')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                filterCategory === 'all'
                  ? 'bg-amber-500 text-slate-950 font-black shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              همه
            </button>
            <button
              onClick={() => setFilterCategory('coins')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                filterCategory === 'coins'
                  ? 'bg-amber-500 text-slate-950 font-black shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              سکه
            </button>
            <button
              onClick={() => setFilterCategory('gold')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                filterCategory === 'gold'
                  ? 'bg-amber-500 text-slate-950 font-black shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              طلای خام
            </button>
          </div>

          {/* سوئیچ نمایش کارت / جدول */}
          <div className="flex bg-[var(--bg-secondary)] p-1 rounded-xl border border-[var(--border-color)]">
            <button
              onClick={() => setViewMode('cards')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'cards'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
              title="نمای کارتی فشرده (مخصوص موبایل و تبلت)"
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'table'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
              title="نمای جدولی استاندارد"
            >
              <TableIcon size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* ۱. نمای کارتی (Grid/Cards View) - فوق‌العاده برای موبایل */}
      {viewMode === 'cards' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {filteredItems.map((item) => {
            const isPositive = (item.changePercent || 0) > 0;
            const isNegative = (item.changePercent || 0) < 0;
            const isWatched = watchlist.includes(item.key);
            const isCoin = ['emami', 'azadi', 'half', 'quarter', 'gerami'].includes(item.key);
            const bubbleInfo = isCoin 
              ? calculateCoinBubble(item.key, item.price, goldOunceUsd, freeUsdRate)
              : null;

            return (
              <div 
                key={item.key}
                className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] p-4 shadow-xs hover:shadow-md hover:border-amber-400/50 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* ردیف بالا: نام و ستاره */}
                  <div className="flex items-start justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold flex-shrink-0">
                        <Coins size={16} />
                      </div>
                      <div>
                        <div className="text-sm font-extrabold text-[var(--text-primary)] flex items-center gap-1">
                          {item.name}
                          {item.isHot && <Flame size={13} className="text-rose-500 fill-rose-500 inline-block" />}
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)]">
                          {item.enName}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => onToggleWatchlist && onToggleWatchlist(item.key)}
                      className={`p-1.5 rounded-lg border transition-colors ${
                        isWatched 
                          ? 'text-amber-500 border-amber-500/30 bg-amber-500/10' 
                          : 'text-[var(--text-muted)] border-transparent hover:bg-[var(--bg-secondary)]'
                      }`}
                      title={isWatched ? 'حذف از دیده‌بان' : 'افزودن به دیده‌بان'}
                    >
                      <Star size={15} fill={isWatched ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  {/* قیمت زنده و درصد نوسان */}
                  <div className="my-3 flex items-baseline justify-between">
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl sm:text-2xl font-black text-[var(--text-primary)] font-mono tracking-tight">
                        {formatPrice(item.price)}
                      </span>
                      <span className="text-[11px] font-bold text-[var(--text-secondary)]">تومان</span>
                    </div>

                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-black font-mono ${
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

                  {/* نوسان ریالی */}
                  <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)] mb-2.5">
                    <span>نوسان امروز:</span>
                    <span className={`font-mono font-bold ${isPositive ? 'text-emerald-500' : isNegative ? 'text-rose-500' : 'text-[var(--text-muted)]'}`}>
                      {item.change ? `${isPositive ? '+' : ''}${formatPrice(item.change)} تومان` : 'بدون تغییر'}
                    </span>
                  </div>

                  {/* دامنه نوسان روز */}
                  {(item.low || item.high) && (
                    <div className="mb-3">
                      <DayRangeBar low={item.low} high={item.high} current={item.price} />
                    </div>
                  )}

                  {/* حباب سکه در صورت وجود */}
                  {bubbleInfo && (
                    <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] flex items-center justify-between mb-3 text-xs">
                      <div>
                        <div className="text-[10px] text-[var(--text-muted)] font-medium">حباب بازاری:</div>
                        <div className="font-bold text-[var(--text-primary)] font-mono">
                          {formatPrice(bubbleInfo.bubbleAmount)} تومان
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded-md text-[11px] font-black font-mono border ${
                        bubbleInfo.riskLevel === 'extreme'
                          ? 'bg-rose-500/15 text-rose-500 border-rose-500/30'
                          : bubbleInfo.riskLevel === 'high'
                            ? 'bg-amber-500/15 text-amber-500 border-amber-500/30'
                            : 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30'
                      }`}>
                        {formatPercent(bubbleInfo.bubblePercent)} حباب
                      </span>
                    </div>
                  )}
                </div>

                {/* دکمه عملیات پایین کارت */}
                {isCoin ? (
                  <button
                    onClick={() => onOpenBubbleCalc && onOpenBubbleCalc(item.key)}
                    className="w-full py-2 px-3 rounded-xl bg-[var(--bg-secondary)] hover:bg-amber-500 hover:text-slate-950 text-[var(--text-primary)] font-bold text-xs border border-[var(--border-color)] transition-all flex items-center justify-center gap-1.5 group"
                  >
                    <PieChart size={14} className="text-amber-500 group-hover:text-slate-950 transition-colors" />
                    <span>تحلیل حباب و ارزش ذاتی</span>
                  </button>
                ) : (
                  <div className="text-center py-1.5 text-[11px] text-[var(--text-muted)] font-medium">
                    مظنه مبنای معاملات طلا
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* ۲. نمایش به صورت جدول استاندارد با اسکرول افقی روان */
        <div className="market-table-container">
          <table className="market-table">
            <thead>
              <tr>
                <th style={{ width: '40px', textAlign: 'center' }}>★</th>
                <th>عنوان نماد / کالا</th>
                <th>قیمت زنده (تومان)</th>
                <th>میزان نوسان</th>
                <th>درصد تغییر</th>
                <th>کمترین / بیشترین</th>
                <th>وضعیت حباب سکه</th>
                <th style={{ textAlign: 'center' }}>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item) => {
                const isPositive = (item.changePercent || 0) > 0;
                const isNegative = (item.changePercent || 0) < 0;
                const isWatched = watchlist.includes(item.key);
                const isCoin = ['emami', 'azadi', 'half', 'quarter', 'gerami'].includes(item.key);
                const bubbleInfo = isCoin 
                  ? calculateCoinBubble(item.key, item.price, goldOunceUsd, freeUsdRate)
                  : null;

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

                    {/* عنوان و توضیحات */}
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                        <div>
                          <div style={{ fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                            {item.name}
                            {item.isHot && (
                              <span style={{ color: '#ef4444', fontSize: '0.7rem' }} title="پربازدید و پرمعامله">
                                <Flame size={13} fill="#ef4444" />
                              </span>
                            )}
                          </div>
                          <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                            {item.enName}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* قیمت زنده */}
                    <td>
                      <span style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                        {formatPrice(item.price)}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginRight: '0.3rem' }}>
                        تومان
                      </span>
                    </td>

                    {/* میزان نوسان به تومان */}
                    <td>
                      <span style={{ 
                        fontWeight: 600, 
                        fontSize: '0.88rem',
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

                    {/* کمترین و بیشترین روز */}
                    <td>
                      <DayRangeBar low={item.low} high={item.high} current={item.price} />
                    </td>

                    {/* حباب سکه */}
                    <td>
                      {bubbleInfo ? (
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                            <span style={{ 
                              fontSize: '0.75rem', 
                              fontWeight: 700,
                              padding: '0.15rem 0.45rem', 
                              borderRadius: '0.3rem',
                              background: bubbleInfo.riskLevel === 'extreme' ? 'var(--danger-bg)' : bubbleInfo.riskLevel === 'high' ? 'var(--warning-bg)' : 'var(--success-bg)',
                              color: bubbleInfo.riskLevel === 'extreme' ? 'var(--danger-text)' : bubbleInfo.riskLevel === 'high' ? '#b45309' : 'var(--success-text)',
                              border: `1px solid ${bubbleInfo.riskLevel === 'extreme' ? 'var(--danger-border)' : 'var(--border-color)'}`
                            }}>
                              {formatPercent(bubbleInfo.bubblePercent)} حباب
                            </span>
                          </div>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                            {formatPrice(bubbleInfo.bubbleAmount)} تومان
                          </span>
                        </div>
                      ) : (
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>-</span>
                      )}
                    </td>

                    {/* دکمه‌های عملیات */}
                    <td style={{ textAlign: 'center' }}>
                      {isCoin ? (
                        <button
                          onClick={() => onOpenBubbleCalc && onOpenBubbleCalc(item.key)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            background: 'var(--bg-secondary)',
                            color: 'var(--text-primary)',
                            border: '1px solid var(--border-color)',
                            padding: '0.35rem 0.65rem',
                            borderRadius: '0.4rem',
                            fontSize: '0.75rem',
                            fontWeight: 600
                          }}
                          title="مشاهده جزئیات کامل حباب و ارزش ذاتی"
                        >
                          <PieChart size={13} style={{ color: 'var(--gold-primary)' }} />
                          <span>تحلیل حباب</span>
                        </button>
                      ) : (
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>معاملاتی</span>
                      )}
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
