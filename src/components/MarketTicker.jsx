import { formatPrice, formatPercent, toPersian } from '../utils';
import { TrendingUp, TrendingDown, Minus, Flame } from 'lucide-react';

export default function MarketTicker({ goldCoins = [], currencies = [], cryptos = [], globalMetals = [] }) {
  // جمع‌آوری نمادهای شاخص اصلی برای تیکر زنده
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

  // دو بار تکرار برای انیمیشن بی‌پایان روان
  const repeatedItems = [...tickerItems, ...tickerItems];

  return (
    <div 
      className="w-full overflow-hidden bg-slate-900/95 border-b border-slate-800/80 py-2 shadow-inner flex items-center relative select-none"
      title="نوار زنده نوسانات بازار (برای توقف ماوس را روی آن نگه دارید)"
    >
      {/* نشان تیکر طلایی در سمت راست */}
      <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-amber-500 text-slate-950 text-xs font-black rounded-l-lg shadow-sm z-10 flex-shrink-0 mr-1">
        <Flame size={14} />
        <span>نبض زنده</span>
      </div>

      <div className="ticker-move flex items-center">
        {repeatedItems.map((item, idx) => {
          const isPositive = (item.changePercent || 0) > 0;
          const isNegative = (item.changePercent || 0) < 0;
          const isCrypto = !!item.priceUsd;
          const displayPrice = isCrypto ? item.priceUsd : item.price;
          const displayUnit = isCrypto ? '$' : (item.unit || 'تومان');

          return (
            <div key={`${item.key}-${idx}`} className="inline-flex items-center gap-2 px-4 text-xs border-l border-slate-800">
              <span className="font-bold text-slate-300">{item.name}:</span>
              <span className="font-black text-amber-400 font-mono">
                {formatPrice(displayPrice, isCrypto ? 0 : 0)} {displayUnit}
              </span>
              <span className={`inline-flex items-center gap-0.5 text-[11px] font-bold font-mono px-1.5 py-0.5 rounded ${
                isPositive ? 'text-emerald-400 bg-emerald-500/10' : isNegative ? 'text-rose-400 bg-rose-500/10' : 'text-slate-400'
              }`}>
                {isPositive ? <TrendingUp size={11} /> : isNegative ? <TrendingDown size={11} /> : <Minus size={11} />}
                {formatPercent(item.changePercent)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
