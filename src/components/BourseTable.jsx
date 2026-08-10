import { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Search, 
  Activity, 
  BarChart3, 
  PieChart, 
  Layers, 
  ArrowUpRight, 
  ArrowDownRight, 
  ShieldCheck, 
  Clock, 
  Info,
  Building2,
  Coins
} from 'lucide-react';
import { formatPrice, toPersian, formatNumber } from '../utils';

export default function BourseTable({ stockMarket = {} }) {
  const [filterType, setFilterType] = useState('all'); // all, index_heavy, leveraged
  const [search, setSearch] = useState('');

  const symbols = stockMarket.symbols || [];
  const indexTotal = stockMarket.totalIndex || 2185420;
  const indexTotalChange = stockMarket.totalIndexChange || 14850;
  const indexTotalPercent = stockMarket.totalIndexPercent || 0.68;

  const equalIndex = stockMarket.equalWeightedIndex || 712340;
  const equalIndexChange = stockMarket.equalWeightedChange || 3240;
  const equalIndexPercent = stockMarket.equalWeightedPercent || 0.46;

  const faraIndex = stockMarket.faraBourseIndex || 22150;
  const faraIndexChange = stockMarket.faraBourseChange || 110;
  const faraIndexPercent = stockMarket.faraBoursePercent || 0.50;

  const tradeValue = stockMarket.tradeValueToman || 4850000000000;
  const realMoney = stockMarket.realMoneyFlowToman || 185000000000;

  const filteredSymbols = symbols.filter(item => {
    const matchSearch = item.symbol.toLowerCase().includes(search.toLowerCase()) ||
                        item.name.toLowerCase().includes(search.toLowerCase());
    if (!matchSearch) return false;

    if (filterType === 'positive') return item.changePercent > 0;
    if (filterType === 'negative') return item.changePercent < 0;
    if (filterType === 'leveraged') return item.key === 'ahrom' || item.key === 'palayesh';
    return true;
  });

  return (
    <div id="bourse-market-section" className="market-card" style={{ marginBottom: '2.5rem' }}>
      {/* سربرگ بورس */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '0.65rem',
            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
          }}>
            <BarChart3 size={22} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800 }}>
                بازار بورس اوراق بهادار تهران (TSETMC)
              </h2>
              <span style={{ 
                fontSize: '0.72rem', 
                fontWeight: 700, 
                padding: '0.15rem 0.5rem', 
                borderRadius: '1rem', 
                background: 'rgba(16, 185, 129, 0.12)', 
                color: '#10b981',
                border: '1px solid rgba(16, 185, 129, 0.25)'
              }}>
                ساعت معاملات رسمی
              </span>
            </div>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              شاخص‌های اصلی، تراز پول حقیقی و نمادهای پربیننده بازار اول و دوم بورس و فرابورس
            </p>
          </div>
        </div>

        {/* برچسب بروزرسانی */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
          <Clock size={14} />
          <span>آخرین آمار تابلوی معاملات: {toPersian(stockMarket.time || '۱۳:۳۰')}</span>
        </div>
      </div>

      {/* کارت‌های شاخص‌های کلیدی بورس */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        
        {/* شاخص کل */}
        <div style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: '0.85rem',
          padding: '1rem',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)' }}>شاخص کل بورس (TEDPIX)</span>
            <span style={{ 
              fontSize: '0.72rem', 
              fontWeight: 800, 
              color: indexTotalPercent >= 0 ? '#10b981' : '#ef4444',
              display: 'flex',
              alignItems: 'center',
              direction: 'ltr'
            }}>
              {indexTotalPercent >= 0 ? '+' : ''}{toPersian(indexTotalPercent)}%
            </span>
          </div>
          <div style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
            {toPersian(formatNumber(indexTotal))} <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>واحد</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.35rem', fontSize: '0.75rem', color: indexTotalChange >= 0 ? '#10b981' : '#ef4444' }}>
            {indexTotalChange >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            <span>{indexTotalChange >= 0 ? 'رشد' : 'افت'} {toPersian(formatNumber(Math.abs(indexTotalChange)))} واحد</span>
          </div>
        </div>

        {/* شاخص هم‌وزن */}
        <div style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: '0.85rem',
          padding: '1rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)' }}>شاخص کل هم‌وزن</span>
            <span style={{ 
              fontSize: '0.72rem', 
              fontWeight: 800, 
              color: equalIndexPercent >= 0 ? '#10b981' : '#ef4444',
              display: 'flex',
              alignItems: 'center',
              direction: 'ltr'
            }}>
              {equalIndexPercent >= 0 ? '+' : ''}{toPersian(equalIndexPercent)}%
            </span>
          </div>
          <div style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
            {toPersian(formatNumber(equalIndex))} <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>واحد</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.35rem', fontSize: '0.75rem', color: equalIndexChange >= 0 ? '#10b981' : '#ef4444' }}>
            {equalIndexChange >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            <span>{equalIndexChange >= 0 ? 'رشد' : 'افت'} {toPersian(formatNumber(Math.abs(equalIndexChange)))} واحد</span>
          </div>
        </div>

        {/* ارزش معاملات خرد */}
        <div style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: '0.85rem',
          padding: '1rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)' }}>ارزش معاملات خرد</span>
            <Activity size={15} color="#3b82f6" />
          </div>
          <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#3b82f6', letterSpacing: '-0.02em' }}>
            {toPersian((tradeValue / 1000000000000).toFixed(2))} <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>همت</span>
          </div>
          <div style={{ marginTop: '0.35rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            حجم معاملات: {toPersian((stockMarket.tradeVolumeShares / 1000000000).toFixed(1))} میلیارد سهم
          </div>
        </div>

        {/* تراز پول حقیقی */}
        <div style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: '0.85rem',
          padding: '1rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)' }}>ورود / خروج پول حقیقی</span>
            <Coins size={15} color={realMoney >= 0 ? '#10b981' : '#ef4444'} />
          </div>
          <div style={{ fontSize: '1.35rem', fontWeight: 900, color: realMoney >= 0 ? '#10b981' : '#ef4444', letterSpacing: '-0.02em' }}>
            {realMoney >= 0 ? '+' : ''}{toPersian((realMoney / 1000000000).toFixed(0))} <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>میلیارد ت</span>
          </div>
          <div style={{ marginTop: '0.35rem', fontSize: '0.75rem', color: realMoney >= 0 ? '#10b981' : '#ef4444' }}>
            {realMoney >= 0 ? '🟢 جریان ورود نقدینگی مثبت' : '🔴 خروج نقدینگی حقیقی'}
          </div>
        </div>

      </div>

      {/* فیلترها و جستجوی نمادها */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          {[
            { id: 'all', label: 'همه نمادها' },
            { id: 'positive', label: 'نمادهای مثبت 🟢' },
            { id: 'negative', label: 'نمادهای منفی 🔴' },
            { id: 'leveraged', label: 'صندوق‌های اهرمی و ETF' }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilterType(f.id)}
              style={{
                background: filterType === f.id ? '#3b82f6' : 'var(--bg-secondary)',
                color: filterType === f.id ? '#ffffff' : 'var(--text-secondary)',
                border: '1px solid var(--border-color)',
                padding: '0.35rem 0.75rem',
                borderRadius: '0.5rem',
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.15s'
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative', width: '220px' }}>
          <Search size={14} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input
            type="text"
            placeholder="جستجوی نماد (فولاد، فملی...)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '0.4rem 2rem 0.4rem 0.75rem',
              fontSize: '0.78rem',
              borderRadius: '0.5rem',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              marginBottom: 0
            }}
          />
        </div>
      </div>

      {/* جدول نمادهای پربیننده TSETMC */}
      <div style={{ overflowX: 'auto' }}>
        <table className="custom-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'right', fontSize: '0.8rem', fontWeight: 800 }}>نماد و نام شرکت</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.8rem', fontWeight: 800 }}>آخرین معامله (ریال)</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.8rem', fontWeight: 800 }}>قیمت پایانی (ریال)</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'center', fontSize: '0.8rem', fontWeight: 800 }}>درصد تغییر</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.8rem', fontWeight: 800 }}>حجم معاملات</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.8rem', fontWeight: 800 }}>ارزش معامله (تومان)</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'center', fontSize: '0.8rem', fontWeight: 800 }}>P/E</th>
            </tr>
          </thead>
          <tbody>
            {filteredSymbols.map((item, idx) => {
              const isPositive = item.changePercent > 0;
              const isNegative = item.changePercent < 0;

              return (
                <tr 
                  key={item.key}
                  style={{
                    borderBottom: '1px solid var(--border-color)',
                    background: idx % 2 === 0 ? 'transparent' : 'rgba(255, 255, 255, 0.02)',
                    transition: 'background 0.15s'
                  }}
                >
                  {/* نماد و نام */}
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <span style={{ 
                        fontSize: '0.92rem', 
                        fontWeight: 900, 
                        background: 'rgba(59, 130, 246, 0.1)',
                        color: '#3b82f6',
                        padding: '0.15rem 0.45rem',
                        borderRadius: '0.35rem'
                      }}>
                        {item.symbol}
                      </span>
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        {item.name}
                      </span>
                    </div>
                  </td>

                  {/* آخرین قیمت */}
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'left', fontWeight: 800, color: 'var(--text-primary)' }}>
                    {toPersian(formatNumber(item.lastPrice))}
                  </td>

                  {/* قیمت پایانی */}
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'left', fontWeight: 700, color: 'var(--text-secondary)' }}>
                    {toPersian(formatNumber(item.finalPrice))}
                  </td>

                  {/* درصد تغییر */}
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.2rem',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      padding: '0.2rem 0.55rem',
                      borderRadius: '0.4rem',
                      background: isPositive ? 'rgba(16, 185, 129, 0.12)' : isNegative ? 'rgba(239, 68, 68, 0.12)' : 'rgba(148, 163, 184, 0.12)',
                      color: isPositive ? '#10b981' : isNegative ? '#ef4444' : '#94a3b8',
                      direction: 'ltr'
                    }}>
                      {isPositive ? '+' : ''}{toPersian(item.changePercent)}%
                    </span>
                  </td>

                  {/* حجم معاملات */}
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    {toPersian((item.volume / 1000000).toFixed(1))} میلیون سهم
                  </td>

                  {/* ارزش معاملات */}
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {toPersian((item.valueToman / 1000000000).toFixed(1))} میلیارد ت
                  </td>

                  {/* P/E */}
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {item.pe !== null ? toPersian(item.pe) : '—'}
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
