import { useState } from 'react';
import { formatPrice, formatPercent, calculateCoinBubble, toPersian } from '../utils';
import { TrendingUp, TrendingDown, Minus, Coins, PieChart, Star, Flame, Sparkles } from 'lucide-react';
import DayRangeBar from './DayRangeBar';

export default function GoldCoinTable({ 
  items = [], 
  goldOunceUsd = 2452.4, 
  freeUsdRate = 61850,
  onOpenBubbleCalc,
  watchlist = [],
  onToggleWatchlist
}) {
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'cards'
  const [filterCategory, setFilterCategory] = useState('all'); // 'all' | 'coins' | 'gold'

  const filteredItems = items.filter(item => {
    if (filterCategory === 'coins') return item.category === 'coins';
    if (filterCategory === 'gold') return item.category === 'gold';
    return true;
  });

  return (
    <div style={{ marginBottom: '2.5rem' }}>
      {/* هدر بخش طلا و سکه */}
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
            background: 'var(--gold-light)', 
            color: 'var(--gold-dark)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Coins size={18} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
              بازار طلا و مسکوکات ایران
            </h2>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              قیمت لحظه‌ای انواع سکه، طلای ۱۸ و ۲۴ عیار و مثقال طلا به همراه محاسبه حباب
            </p>
          </div>
        </div>

        {/* فیلترها و تغییر نحوه نمایش */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ 
            display: 'flex', 
            background: 'var(--bg-secondary)', 
            padding: '0.2rem', 
            borderRadius: '0.5rem',
            border: '1px solid var(--border-color)'
          }}>
            <button
              onClick={() => setFilterCategory('all')}
              style={{
                padding: '0.35rem 0.75rem',
                fontSize: '0.78rem',
                fontWeight: 600,
                border: 'none',
                borderRadius: '0.375rem',
                background: filterCategory === 'all' ? 'var(--gold-primary)' : 'transparent',
                color: filterCategory === 'all' ? '#0f172a' : 'var(--text-secondary)'
              }}
            >
              همه
            </button>
            <button
              onClick={() => setFilterCategory('coins')}
              style={{
                padding: '0.35rem 0.75rem',
                fontSize: '0.78rem',
                fontWeight: 600,
                border: 'none',
                borderRadius: '0.375rem',
                background: filterCategory === 'coins' ? 'var(--gold-primary)' : 'transparent',
                color: filterCategory === 'coins' ? '#0f172a' : 'var(--text-secondary)'
              }}
            >
              فقط انواع سکه
            </button>
            <button
              onClick={() => setFilterCategory('gold')}
              style={{
                padding: '0.35rem 0.75rem',
                fontSize: '0.78rem',
                fontWeight: 600,
                border: 'none',
                borderRadius: '0.375rem',
                background: filterCategory === 'gold' ? 'var(--gold-primary)' : 'transparent',
                color: filterCategory === 'gold' ? '#0f172a' : 'var(--text-secondary)'
              }}
            >
              طلای خام و مظنه
            </button>
          </div>
        </div>
      </div>

      {/* نمایش به صورت جدول حرفه‌ای */}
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

              // محاسبه حباب سکه در صورتی که این آیتم جزو مسکوکات استاندارد باشد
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
    </div>
  );
}
