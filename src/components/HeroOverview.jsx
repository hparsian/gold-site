import { formatPrice, formatPercent, toPersian } from '../utils';
import { TrendingUp, TrendingDown, Minus, ShieldCheck, Zap, Activity } from 'lucide-react';

export default function HeroOverview({ 
  goldCoins = [], 
  currencies = [], 
  cryptos = [], 
  globalMetals = [], 
  stockMarket = {},
  onSelectAsset
}) {
  const emami = goldCoins.find(i => i.key === 'emami') || {};
  const gold18 = goldCoins.find(i => i.key === 'gold18') || {};
  const usdFree = currencies.find(i => i.key === 'USD_FREE') || {};
  const ounceGold = globalMetals.find(i => i.key === 'XAU_USD') || {};
  const btc = cryptos.find(i => i.key === 'BTC') || {};
  const aed = currencies.find(i => i.key === 'AED') || {};

  const overviewCards = [
    {
      id: 'gold18',
      title: 'طلای ۱۸ عیار (گرم)',
      subTitle: 'مبنای معاملات طلافروشی',
      price: gold18.price,
      unit: 'تومان',
      change: gold18.change,
      changePercent: gold18.changePercent,
      high: gold18.high,
      low: gold18.low,
      sparkline: gold18.sparkline || [3550, 3580, 3610, 3630, 3650, 3675],
      badge: 'شاخص طلا',
      badgeColor: '#facc15',
      accentColor: '#d4af37'
    },
    {
      id: 'emami',
      title: 'سکه تمام بهار (امامی)',
      subTitle: 'سکه طرح جدید بانک مرکزی',
      price: emami.price,
      unit: 'تومان',
      change: emami.change,
      changePercent: emami.changePercent,
      high: emami.high,
      low: emami.low,
      sparkline: emami.sparkline || [4280, 4310, 4330, 4340, 4350, 4365],
      badge: 'مسکوکات',
      badgeColor: '#f59e0b',
      accentColor: '#f59e0b'
    },
    {
      id: 'usd',
      title: 'دلار آمریکا (بازار آزاد)',
      subTitle: 'اسکناس نقدی تهران',
      price: usdFree.price,
      unit: 'تومان',
      change: usdFree.change,
      changePercent: usdFree.changePercent,
      high: usdFree.high,
      low: usdFree.low,
      sparkline: usdFree.sparkline || [61000, 61200, 61400, 61600, 61750, 61850],
      badge: 'بازار ارز',
      badgeColor: '#10b981',
      accentColor: '#10b981'
    },
    {
      id: 'xau',
      title: 'انس طلای جهانی',
      subTitle: 'Gold Spot / USD',
      price: ounceGold.price,
      unit: 'دلار',
      change: ounceGold.change,
      changePercent: ounceGold.changePercent,
      high: ounceGold.high,
      low: ounceGold.low,
      sparkline: ounceGold.sparkline || [2420, 2435, 2440, 2445, 2450, 2452],
      badge: 'بازار جهانی',
      badgeColor: '#3b82f6',
      accentColor: '#3b82f6'
    },
    {
      id: 'btc',
      title: 'بیت‌کوین (BTC)',
      subTitle: 'پادشاه ارزهای دیجیتال',
      price: btc.priceUsd,
      unit: 'دلار',
      secondaryPrice: btc.priceToman,
      secondaryUnit: 'تومان',
      changePercent: btc.changePercent,
      high: btc.highUsd,
      low: btc.lowUsd,
      sparkline: btc.sparkline || [62800, 63400, 63800, 64100, 64300, 64550],
      badge: 'کریپتوکارنسی',
      badgeColor: '#8b5cf6',
      accentColor: '#8b5cf6'
    },
    {
      id: 'bourse',
      title: 'شاخص کل بورس تهران',
      subTitle: stockMarket.status || 'معاملات بورس',
      price: stockMarket.overallIndex || 2165480,
      unit: 'واحد',
      change: stockMarket.overallChange || 14820,
      changePercent: stockMarket.overallChangePercent || 0.69,
      sparkline: [2140000, 2148000, 2153000, 2158000, 2162000, 2165480],
      badge: 'بورس اوراق',
      badgeColor: '#ec4899',
      accentColor: '#ec4899'
    }
  ];

  // رسم یک مینی چارت SVG ساده و فوق‌العاده سبک
  const renderSparkline = (points = [], isPositive = true) => {
    if (!points || points.length < 2) return null;
    const min = Math.min(...points);
    const max = Math.max(...points);
    const range = max - min || 1;
    const width = 110;
    const height = 36;
    
    const coords = points.map((val, idx) => {
      const x = (idx / (points.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 8) - 4;
      return `${x},${y}`;
    }).join(' ');

    const strokeColor = isPositive ? '#10b981' : '#ef4444';
    const fillColor = isPositive ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.12)';

    return (
      <svg width={width} height={height} style={{ overflow: 'visible' }}>
        <polyline
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={coords}
        />
      </svg>
    );
  };

  return (
    <div style={{ marginBottom: '2rem' }}>
      {/* پیام راهنمای زنده */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        marginBottom: '1rem',
        flexWrap: 'wrap',
        gap: '0.5rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Activity size={18} style={{ color: 'var(--gold-primary)' }} />
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, margin: 0 }}>شاخص‌های برگزیده و لحظه‌ای بازار</h2>
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Zap size={14} style={{ color: '#10b981' }} />
          <span>بروزرسانی زنده بر پایه آخرین معاملات معتبر بازار</span>
        </div>
      </div>

      {/* شبکه کارت‌های شاخص */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', 
        gap: '0.85rem' 
      }}>
        {overviewCards.map((card) => {
          const isPositive = (card.changePercent || 0) > 0;
          const isNegative = (card.changePercent || 0) < 0;

          return (
            <div 
              key={card.id} 
              className="card card-highlight"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '1.1rem',
                borderTopColor: card.accentColor,
                cursor: 'pointer'
              }}
              onClick={() => onSelectAsset && onSelectAsset(card.id)}
            >
              <div>
                {/* برچسب و عنوان */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <div>
                    <h3 style={{ fontSize: '0.98rem', fontWeight: 700, margin: '0 0 0.15rem 0', color: 'var(--text-primary)' }}>
                      {card.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {card.subTitle}
                    </p>
                  </div>
                  <span style={{ 
                    fontSize: '0.7rem', 
                    fontWeight: 600, 
                    padding: '0.15rem 0.5rem', 
                    borderRadius: '0.375rem', 
                    background: `${card.accentColor}18`,
                    color: card.accentColor,
                    border: `1px solid ${card.accentColor}33`
                  }}>
                    {card.badge}
                  </span>
                </div>

                {/* قیمت اصلی و نوسان */}
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', margin: '0.85rem 0 0.4rem 0' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem' }}>
                    <span style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
                      {formatPrice(card.price)}
                    </span>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                      {card.unit}
                    </span>
                  </div>

                  {/* نشان درصد تغییرات */}
                  <span className={isPositive ? 'badge-up' : isNegative ? 'badge-down' : 'badge-neutral'}>
                    {isPositive ? <TrendingUp size={13} /> : isNegative ? <TrendingDown size={13} /> : <Minus size={13} />}
                    {formatPercent(card.changePercent)}
                  </span>
                </div>

                {/* اگر قیمت ثانویه دارد (مثل معادل تومانی بیت‌کوین) */}
                {card.secondaryPrice && (
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    معادل: <strong style={{ color: 'var(--text-primary)' }}>{formatPrice(card.secondaryPrice)}</strong> {card.secondaryUnit}
                  </p>
                )}
              </div>

              {/* ردیف پایین: چارت خطی و کف/سقف */}
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between', 
                paddingTop: '0.6rem', 
                borderTop: '1px solid var(--border-subtle)',
                marginTop: '0.5rem'
              }}>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  {card.high && card.low ? (
                    <div>
                      <span>کف: {formatPrice(card.low)}</span> | <span>سقف: {formatPrice(card.high)}</span>
                    </div>
                  ) : card.change ? (
                    <div>
                      نوسان: <strong>{formatPrice(Math.abs(card.change))}</strong> {card.unit}
                    </div>
                  ) : (
                    <span>روند ۲۴ ساعت گذشته</span>
                  )}
                </div>
                <div>
                  {renderSparkline(card.sparkline, !isNegative)}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
