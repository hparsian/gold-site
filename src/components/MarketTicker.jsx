import { formatPrice, formatPercent, toPersian } from '../utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function MarketTicker({ goldCoins = [], currencies = [], cryptos = [], globalMetals = [] }) {
  // جمع‌آوری نمادهای شاخص اصلی برای تیکر
  const tickerItems = [
    goldCoins.find(item => item.key === 'emami'),
    goldCoins.find(item => item.key === 'gold18'),
    goldCoins.find(item => item.key === 'goldMelted'),
    currencies.find(item => item.key === 'USD_FREE'),
    currencies.find(item => item.key === 'AED'),
    currencies.find(item => item.key === 'EUR'),
    globalMetals.find(item => item.key === 'XAU_USD'),
    globalMetals.find(item => item.key === 'XAG_USD'),
    cryptos.find(item => item.key === 'BTC'),
    cryptos.find(item => item.key === 'ETH'),
  ].filter(Boolean);

  if (tickerItems.length === 0) return null;

  // دو بار تکرار برای انیمیشن بی‌پایان یکنواخت
  const repeatedItems = [...tickerItems, ...tickerItems];

  return (
    <div className="ticker-wrap" title="نوار زنده نوسانات بازار (برای توقف ماوس را روی آن نگه دارید)">
      <div className="ticker-move">
        {repeatedItems.map((item, idx) => {
          const isPositive = (item.changePercent || 0) > 0;
          const isNegative = (item.changePercent || 0) < 0;
          const isCrypto = !!item.priceUsd;
          const displayPrice = isCrypto ? item.priceUsd : item.price;
          const displayUnit = isCrypto ? '$' : (item.unit || 'تومان');

          return (
            <div key={`${item.key}-${idx}`} className="ticker-item">
              <span style={{ fontWeight: 600, color: '#f8fafc' }}>{item.name}</span>
              <span style={{ fontWeight: 700, color: '#facc15' }}>
                {formatPrice(displayPrice)} {displayUnit}
              </span>
              <span style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '0.15rem',
                fontSize: '0.78rem',
                fontWeight: 600,
                color: isPositive ? '#34d399' : isNegative ? '#f87171' : '#94a3b8'
              }}>
                {isPositive ? <TrendingUp size={12} /> : isNegative ? <TrendingDown size={12} /> : <Minus size={12} />}
                {formatPercent(item.changePercent)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
