import { useState } from 'react';
import { formatPrice, formatPercent, toPersian } from '../utils';
import { LineChart, TrendingUp, Calendar, Clock } from 'lucide-react';

export default function InteractiveChart({ 
  goldCoins = [], 
  currencies = [], 
  cryptos = [], 
  globalMetals = [] 
}) {
  const [selectedAsset, setSelectedAsset] = useState('gold18');
  const [timeframe, setTimeframe] = useState('1D'); // '1D' | '1W' | '1M' | '1Y'
  const [hoveredPoint, setHoveredPoint] = useState(null);

  const assetOptions = [
    { key: 'gold18', name: 'طلای ۱۸ عیار (تومان)', currentPrice: goldCoins.find(g => g.key === 'gold18')?.price || 18580000, unit: 'تومان' },
    { key: 'emami', name: 'سکه تمام امامی (تومان)', currentPrice: goldCoins.find(g => g.key === 'emami')?.price || 186500000, unit: 'تومان' },
    { key: 'USD_FREE', name: 'دلار آزاد تهران (تومان)', currentPrice: currencies.find(c => c.key === 'USD_FREE')?.price || 187000, unit: 'تومان' },
    { key: 'XAU_USD', name: 'انس طلای جهانی (دلار)', currentPrice: globalMetals.find(m => m.key === 'XAU_USD')?.price || 3410.5, unit: 'دلار' },
    { key: 'BTC', name: 'بیت‌کوین (دلار)', currentPrice: cryptos.find(c => c.key === 'BTC')?.priceUsd || 92500, unit: 'دلار' },
  ];

  const currentOption = assetOptions.find(a => a.key === selectedAsset) || assetOptions[0];

  // داده‌های روند زمانی بر اساس بازه انتخابی
  const getHistoricalData = () => {
    const base = currentOption.currentPrice;
    
    if (timeframe === '1D') {
      return [
        { label: '۰۹:۰۰', val: base * 0.991 },
        { label: '۱۱:۰۰', val: base * 0.995 },
        { label: '۱۳:۰۰', val: base * 0.998 },
        { label: '۱۵:۰۰', val: base * 1.002 },
        { label: '۱۷:۰۰', val: base * 1.000 },
        { label: '۱۹:۰۰', val: base * 1.003 },
        { label: '۲۱:۰۰', val: base },
      ];
    } else if (timeframe === '1W') {
      return [
        { label: 'شنبه', val: base * 0.978 },
        { label: '۱شنبه', val: base * 0.983 },
        { label: '۲شنبه', val: base * 0.981 },
        { label: '۳شنبه', val: base * 0.992 },
        { label: '۴شنبه', val: base * 0.995 },
        { label: '۵شنبه', val: base * 0.998 },
        { label: 'امروز', val: base },
      ];
    } else if (timeframe === '1M') {
      return [
        { label: '۴ هفته پیش', val: base * 0.945 },
        { label: '۳ هفته پیش', val: base * 0.962 },
        { label: '۲ هفته پیش', val: base * 0.975 },
        { label: '۱ هفته پیش', val: base * 0.990 },
        { label: 'امروز', val: base },
      ];
    } else {
      // 1Y
      return [
        { label: 'فروردین', val: base * 0.82 },
        { label: 'خرداد', val: base * 0.88 },
        { label: 'مرداد', val: base * 0.91 },
        { label: 'مهر', val: base * 0.94 },
        { label: 'آذر', val: base * 0.96 },
        { label: 'بهمن', val: base * 0.98 },
        { label: 'کنونی', val: base },
      ];
    }
  };

  const chartData = getHistoricalData();
  const values = chartData.map(d => d.val);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const range = maxVal - minVal || 1;

  const svgWidth = 680;
  const svgHeight = 220;
  const paddingX = 40;
  const paddingY = 30;

  const points = chartData.map((d, i) => {
    const x = paddingX + (i / (chartData.length - 1)) * (svgWidth - paddingX * 2);
    const y = svgHeight - paddingY - ((d.val - minVal) / range) * (svgHeight - paddingY * 2);
    return { x, y, ...d };
  });

  const polylineStr = points.map(p => `${p.x},${p.y}`).join(' ');
  const areaPolylineStr = `${points[0].x},${svgHeight - paddingY} ${polylineStr} ${points[points.length - 1].x},${svgHeight - paddingY}`;

  return (
    <div className="card" style={{ padding: '1.5rem', marginBottom: '2.5rem', borderTop: '3px solid var(--gold-primary)' }}>
      {/* هدر نمودار و انتخاب دارایی */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div style={{ 
            width: '36px', 
            height: '36px', 
            borderRadius: '0.5rem', 
            background: 'var(--gold-light)', 
            color: 'var(--gold-dark)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <LineChart size={20} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
              نمودار تعاملی تحلیل روند قیمت‌ها
            </h2>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              بررسی تغییرات زمانی طلا، سکه، دلار و انس جهانی
            </p>
          </div>
        </div>

        {/* بازه‌های زمانی */}
        <div style={{ 
          display: 'flex', 
          background: 'var(--bg-secondary)', 
          padding: '0.2rem', 
          borderRadius: '0.5rem',
          border: '1px solid var(--border-color)'
        }}>
          {[
            { key: '1D', label: '۲۴ ساعت' },
            { key: '1W', label: '۱ هفته' },
            { key: '1M', label: '۱ ماه' },
            { key: '1Y', label: '۱ سال' },
          ].map(t => (
            <button
              key={t.key}
              onClick={() => setTimeframe(t.key)}
              style={{
                padding: '0.35rem 0.65rem',
                fontSize: '0.78rem',
                fontWeight: 600,
                border: 'none',
                borderRadius: '0.375rem',
                background: timeframe === t.key ? 'var(--gold-primary)' : 'transparent',
                color: timeframe === t.key ? '#0f172a' : 'var(--text-secondary)'
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* تب انتخاب دارایی */}
      <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
        {assetOptions.map(a => {
          const isSelected = selectedAsset === a.key;
          return (
            <button
              key={a.key}
              onClick={() => setSelectedAsset(a.key)}
              style={{
                padding: '0.45rem 0.85rem',
                borderRadius: '0.5rem',
                border: isSelected ? '1px solid var(--gold-primary)' : '1px solid var(--border-color)',
                background: isSelected ? 'var(--gold-light)' : 'var(--bg-secondary)',
                color: isSelected ? 'var(--gold-dark)' : 'var(--text-primary)',
                fontWeight: isSelected ? 700 : 500,
                fontSize: '0.82rem',
                whiteSpace: 'nowrap'
              }}
            >
              {a.name}
            </button>
          );
        })}
      </div>

      {/* کادر قیمت کنونی */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '1rem' }}>
        <span style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--text-primary)' }}>
          {formatPrice(currentOption.currentPrice)}
        </span>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          {currentOption.unit}
        </span>
        {hoveredPoint && (
          <span style={{ marginRight: '1rem', fontSize: '0.82rem', color: 'var(--gold-dark)', fontWeight: 600 }}>
            در تاریخ {hoveredPoint.label}: {formatPrice(hoveredPoint.val)} {currentOption.unit}
          </span>
        )}
      </div>

      {/* ناحیه رسم نمودار برداری SVG */}
      <div style={{ width: '100%', overflowX: 'auto' }}>
        <svg 
          viewBox={`0 0 ${svgWidth} ${svgHeight}`} 
          style={{ width: '100%', height: 'auto', minWidth: '480px', overflow: 'visible' }}
        >
          <defs>
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#d4af37" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* خطوط پس‌زمینه افقی */}
          {[0, 0.25, 0.5, 0.75, 1].map((pct, i) => {
            const y = paddingY + pct * (svgHeight - paddingY * 2);
            return (
              <line
                key={`grid-${i}`}
                x1={paddingX}
                y1={y}
                x2={svgWidth - paddingX}
                y2={y}
                stroke="var(--border-subtle)"
                strokeDasharray="4 4"
                strokeWidth="1"
              />
            );
          })}

          {/* مساحت پرشده زیر خط */}
          <polygon
            points={areaPolylineStr}
            fill="url(#goldGradient)"
          />

          {/* خط اصلی قیمت */}
          <polyline
            fill="none"
            stroke="var(--gold-primary)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polylineStr}
          />

          {/* نقاط داده و متن تاریخ */}
          {points.map((p, idx) => (
            <g 
              key={`dot-${idx}`}
              onMouseEnter={() => setHoveredPoint(p)}
              onMouseLeave={() => setHoveredPoint(null)}
              style={{ cursor: 'pointer' }}
            >
              <circle
                cx={p.x}
                cy={p.y}
                r={hoveredPoint?.label === p.label ? 6 : 4}
                fill="var(--gold-dark)"
                stroke="var(--bg-card)"
                strokeWidth="2"
              />
              <text
                x={p.x}
                y={svgHeight - 8}
                textAnchor="middle"
                fontSize="10"
                fill="var(--text-muted)"
                fontFamily="Vazirmatn, sans-serif"
              >
                {p.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
