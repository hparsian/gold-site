import { useState } from 'react';
import { calculateCoinBubble, COIN_SPECIFICATIONS, formatPrice, formatPercent, toPersian } from '../utils';
import { PieChart, AlertTriangle, CheckCircle, HelpCircle, ArrowDownRight, Layers, Coins } from 'lucide-react';

export default function CoinBubbleCalculator({ 
  goldCoins = [], 
  goldOunceUsd = 2915.5, 
  freeUsdRate = 93500,
  initialCoin = 'emami'
}) {
  const [selectedCoin, setSelectedCoin] = useState(initialCoin);
  const [customOunce, setCustomOunce] = useState(goldOunceUsd);
  const [customUsd, setCustomUsd] = useState(freeUsdRate);
  
  const currentCoinData = goldCoins.find(i => i.key === selectedCoin) || {};
  const [customPrice, setCustomPrice] = useState(currentCoinData.price || 78500000);

  // محاسبه حباب سکه انتخابی
  const bubbleResult = calculateCoinBubble(
    selectedCoin, 
    Number(customPrice) || 0, 
    Number(customOunce) || 0, 
    Number(customUsd) || 0
  );

  // محاسبه حباب برای تمام سکه‌ها جهت جدول مقایسه‌ای
  const allCoinsComparison = Object.keys(COIN_SPECIFICATIONS).map(key => {
    const coinData = goldCoins.find(i => i.key === key) || {};
    const price = coinData.price || 0;
    const calc = calculateCoinBubble(key, price, Number(customOunce) || 0, Number(customUsd) || 0);
    return {
      key,
      name: COIN_SPECIFICATIONS[key].name,
      weight: COIN_SPECIFICATIONS[key].weight,
      marketPrice: price,
      intrinsicValue: calc.intrinsicValue,
      bubbleAmount: calc.bubbleAmount,
      bubblePercent: calc.bubblePercent,
      riskLevel: calc.riskLevel
    };
  });

  const spec = COIN_SPECIFICATIONS[selectedCoin] || {};

  return (
    <div className="card" style={{ padding: '1.75rem', marginBottom: '2.5rem', borderTop: '3px solid var(--gold-primary)' }}>
      {/* عنوان و راهنما */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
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
            <PieChart size={20} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
              حباب‌سنج تخصصی انواع سکه (فرمول اتحادیه طلا)
            </h2>
            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              محاسبه دقیق ارزش ذاتی طلای سکه و حباب بازار بر اساس انس جهانی و دلار آزاد
            </p>
          </div>
        </div>

        <div style={{ 
          background: 'var(--bg-secondary)', 
          padding: '0.4rem 0.85rem', 
          borderRadius: '0.5rem', 
          fontSize: '0.78rem',
          color: 'var(--text-secondary)'
        }}>
          💡 فرمول: <strong>ارزش ذاتی = [(انس × دلار) ÷ ۳۱.۱۰۳۵] × وزن × عیار + هزینه ضرب</strong>
        </div>
      </div>

      {/* انتخاب نوع سکه */}
      <div style={{ marginBottom: '1.5rem' }}>
        <label>انتخاب نوع سکه برای تحلیل:</label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.5rem' }}>
          {Object.keys(COIN_SPECIFICATIONS).map(key => {
            const isSelected = selectedCoin === key;
            const cData = goldCoins.find(i => i.key === key);
            return (
              <button
                key={key}
                onClick={() => {
                  setSelectedCoin(key);
                  if (cData?.price) setCustomPrice(cData.price);
                }}
                style={{
                  padding: '0.65rem 0.85rem',
                  borderRadius: '0.5rem',
                  border: isSelected ? '2px solid var(--gold-primary)' : '1px solid var(--border-color)',
                  background: isSelected ? 'var(--gold-light)' : 'var(--bg-card)',
                  color: isSelected ? 'var(--gold-dark)' : 'var(--text-primary)',
                  fontWeight: isSelected ? 800 : 500,
                  fontSize: '0.86rem',
                  textAlign: 'center',
                  transition: 'all 0.2s ease'
                }}
              >
                {COIN_SPECIFICATIONS[key].name}
              </button>
            );
          })}
        </div>
      </div>

      {/* ورودی‌های محاسباتی */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <label>قیمت بازار سکه (تومان):</label>
          <input
            id="bubble-coin-price"
            type="number"
            value={customPrice}
            onChange={(e) => setCustomPrice(e.target.value)}
            style={{ fontWeight: 700 }}
          />
        </div>
        <div>
          <label>قیمت انس طلای جهانی (دلار):</label>
          <input
            id="bubble-gold-ounce"
            type="number"
            step="0.1"
            value={customOunce}
            onChange={(e) => setCustomOunce(e.target.value)}
            style={{ fontWeight: 700 }}
          />
        </div>
        <div>
          <label>نرخ دلار آزاد (تومان):</label>
          <input
            id="bubble-usd-rate"
            type="number"
            value={customUsd}
            onChange={(e) => setCustomUsd(e.target.value)}
            style={{ fontWeight: 700 }}
          />
        </div>
      </div>

      {/* کارت‌های نتایج محاسبات */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        {/* ارزش ذاتی */}
        <div style={{ 
          background: 'var(--bg-secondary)', 
          padding: '1.25rem', 
          borderRadius: '0.75rem',
          border: '1px solid var(--border-color)'
        }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
            💎 ارزش طلای خالص (ارزش ذاتی)
          </span>
          <span style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            {formatPrice(bubbleResult.intrinsicValue)}
          </span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginRight: '0.3rem' }}>
            تومان
          </span>
          <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
            وزن: {toPersian(spec.weight)} گرم با عیار ۹۰۰ (۲۱.۶)
          </p>
        </div>

        {/* مبلغ حباب */}
        <div style={{ 
          background: bubbleResult.bubbleAmount >= 0 ? 'var(--warning-bg)' : 'var(--success-bg)', 
          padding: '1.25rem', 
          borderRadius: '0.75rem',
          border: '1px solid var(--border-color)'
        }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
            🎈 مبلغ حباب سکه
          </span>
          <span style={{ fontSize: '1.35rem', fontWeight: 800, color: bubbleResult.bubbleAmount >= 0 ? '#b45309' : 'var(--success-text)' }}>
            {formatPrice(bubbleResult.bubbleAmount)}
          </span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginRight: '0.3rem' }}>
            تومان
          </span>
          <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
            اختلاف قیمت تابلو با ارزش واقعی طلا
          </p>
        </div>

        {/* درصد حباب و درجه ریسک */}
        <div style={{ 
          background: bubbleResult.riskLevel === 'extreme' ? 'var(--danger-bg)' : bubbleResult.riskLevel === 'high' ? 'var(--warning-bg)' : 'var(--success-bg)', 
          padding: '1.25rem', 
          borderRadius: '0.75rem',
          border: `1px solid ${bubbleResult.riskLevel === 'extreme' ? 'var(--danger-border)' : 'var(--border-color)'}`
        }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
            📊 درصد حباب و ارزیابی ریسک
          </span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
            <span style={{ fontSize: '1.5rem', fontWeight: 800, color: bubbleResult.riskLevel === 'extreme' ? 'var(--danger-text)' : '#b45309' }}>
              {formatPercent(bubbleResult.bubblePercent)}
            </span>
          </div>
          <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.76rem', fontWeight: 600, color: bubbleResult.riskLevel === 'extreme' ? 'var(--danger-text)' : 'var(--text-secondary)' }}>
            {bubbleResult.riskLevel === 'low' && '🟢 حباب بسیار پایین (ریسک خرید کم)'}
            {bubbleResult.riskLevel === 'normal' && '🟡 حباب متعادل و نرمال بازار'}
            {bubbleResult.riskLevel === 'high' && '🟠 حباب بالا (احتیاط در خرید)'}
            {bubbleResult.riskLevel === 'extreme' && '🔴 حباب بسیار شدید (ریسک سنگین افت قیمت)'}
          </p>
        </div>
      </div>

      {/* جدول مقایسه‌ای حباب تمام سکه‌ها */}
      <div>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
          📋 مقایسه همزمان حباب انواع سکه در یک نگاه:
        </h3>
        <div className="market-table-container">
          <table className="market-table">
            <thead>
              <tr>
                <th>نوع سکه</th>
                <th>وزن استاندارد</th>
                <th>قیمت بازار</th>
                <th>ارزش ذاتی طلای سکه</th>
                <th>مبلغ حباب</th>
                <th>درصد حباب</th>
                <th>سطح ریسک</th>
              </tr>
            </thead>
            <tbody>
              {allCoinsComparison.map(c => (
                <tr key={c.key} style={{ background: selectedCoin === c.key ? 'var(--gold-light)' : 'inherit' }}>
                  <td style={{ fontWeight: 700 }}>{c.name}</td>
                  <td>{toPersian(c.weight)} گرم</td>
                  <td style={{ fontWeight: 700 }}>{formatPrice(c.marketPrice)} تومان</td>
                  <td>{formatPrice(c.intrinsicValue)} تومان</td>
                  <td style={{ color: c.bubbleAmount > 0 ? '#b45309' : 'inherit', fontWeight: 600 }}>
                    {formatPrice(c.bubbleAmount)} تومان
                  </td>
                  <td>
                    <span style={{ 
                      fontWeight: 700,
                      padding: '0.15rem 0.5rem',
                      borderRadius: '0.3rem',
                      fontSize: '0.8rem',
                      background: c.riskLevel === 'extreme' ? 'var(--danger-bg)' : c.riskLevel === 'high' ? 'var(--warning-bg)' : 'var(--success-bg)',
                      color: c.riskLevel === 'extreme' ? 'var(--danger-text)' : c.riskLevel === 'high' ? '#b45309' : 'var(--success-text)'
                    }}>
                      {formatPercent(c.bubblePercent)}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.78rem' }}>
                    {c.riskLevel === 'low' ? 'کم‌ریسک' : c.riskLevel === 'normal' ? 'متعادل' : c.riskLevel === 'high' ? 'پرریسک' : 'بسیار پرریسک'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
