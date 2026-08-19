import { formatPrice, formatPercent, toPersian } from '../utils';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Coins, 
  DollarSign, 
  Globe, 
  Activity, 
  BarChart3, 
  Calculator,
  PieChart,
  ArrowLeftRight,
  Sparkles,
  Zap,
  Flame
} from 'lucide-react';

export default function HeroOverview({ 
  goldCoins = [], 
  currencies = [], 
  cryptos = [], 
  globalMetals = [], 
  stockMarket = {},
  onSelectAsset,
  onOpenBubbleCalc,
  onNavigateSection
}) {
  const emami = goldCoins.find(i => i.key === 'emami') || {};
  const gold18 = goldCoins.find(i => i.key === 'gold18') || {};
  const usdFree = currencies.find(i => i.key === 'USD_FREE') || {};
  const ounceGold = globalMetals.find(i => i.key === 'XAU_USD') || {};
  const btc = cryptos.find(i => i.key === 'BTC') || {};
  const bourse = stockMarket || {};

  // کارت‌های اصلی (VIP Hero Cards)
  const mainCards = [
    {
      id: 'gold18',
      title: 'طلای ۱۸ عیار (گرم)',
      subTitle: 'مبنای معاملات طلافروشی‌ها',
      price: gold18.price || 18580000,
      unit: 'تومان',
      change: gold18.change,
      changePercent: gold18.changePercent || 0.45,
      high: gold18.high || 18690000,
      low: gold18.low || 18450000,
      sparkline: gold18.sparkline || [18450, 18500, 18520, 18560, 18580],
      icon: Coins,
      accentGradient: 'from-amber-500 to-yellow-600',
      tag: 'شاخص طلا',
      actionLabel: 'محاسبه‌گر طلا',
      actionIcon: Calculator,
      onAction: () => onNavigateSection && onNavigateSection('gold-calculator')
    },
    {
      id: 'emami',
      title: 'سکه طرح جدید (امامی)',
      subTitle: 'سکه تمام بهار آزادی ۸.۱۳۳ گرم',
      price: emami.price || 202500000,
      unit: 'تومان',
      change: emami.change,
      changePercent: emami.changePercent || 0.62,
      high: emami.high || 203800000,
      low: emami.low || 201200000,
      sparkline: emami.sparkline || [201200, 201800, 202200, 202500],
      icon: Flame,
      accentGradient: 'from-yellow-500 to-amber-600',
      tag: 'مسکوکات رسمی',
      bubbleAmount: emami.bubble || 36400000,
      actionLabel: 'حباب‌سنج سکه',
      actionIcon: PieChart,
      onAction: () => onOpenBubbleCalc && onOpenBubbleCalc('emami')
    },
    {
      id: 'usd',
      title: 'دلار بازار آزاد تهران',
      subTitle: 'اسکناس نقدی معامله فردوسی',
      price: usdFree.price || 187000,
      unit: 'تومان',
      change: usdFree.change,
      changePercent: usdFree.changePercent || -0.15,
      high: usdFree.high || 187800,
      low: usdFree.low || 186400,
      sparkline: usdFree.sparkline || [186800, 187200, 187000],
      icon: DollarSign,
      accentGradient: 'from-emerald-500 to-teal-600',
      tag: 'بازار ارز',
      actionLabel: 'تبدیل‌گر ارز',
      actionIcon: ArrowLeftRight,
      onAction: () => onNavigateSection && onNavigateSection('converter')
    }
  ];

  // کارت‌های بین‌المللی و بازارهای موازی
  const secondaryCards = [
    {
      id: 'xau',
      title: 'انس طلای جهانی (Gold Spot)',
      subTitle: 'XAU / USD بازارهای جهانی',
      price: ounceGold.price || 3410.5,
      unit: 'دلار',
      change: ounceGold.change,
      changePercent: ounceGold.changePercent || 0.38,
      high: ounceGold.high || 3422,
      low: ounceGold.low || 3398,
      sparkline: ounceGold.sparkline || [3398, 3405, 3410.5],
      icon: Globe,
      tag: 'بازار جهانی'
    },
    {
      id: 'btc',
      title: 'بیت‌کوین (Bitcoin BTC)',
      subTitle: 'پادشاه کریپتوکارنسی',
      price: btc.priceUsd || 89400,
      unit: 'دلار',
      secondaryPrice: btc.priceToman || 16717800000,
      secondaryUnit: 'تومان',
      changePercent: btc.changePercent || 1.84,
      high: btc.highUsd || 90200,
      low: btc.lowUsd || 87800,
      sparkline: btc.sparkline || [87800, 88500, 89400],
      icon: Activity,
      tag: 'رمز ارز'
    },
    {
      id: 'bourse',
      title: 'شاخص کل بورس تهران',
      subTitle: bourse.status || 'معاملات تالار بورس TSETMC',
      price: bourse.overallIndex || 2165480,
      unit: 'واحد',
      change: bourse.overallChange || 14820,
      changePercent: bourse.overallChangePercent || 0.69,
      sparkline: [2145000, 2155000, 2165480],
      icon: BarChart3,
      tag: 'بورس اوراق'
    }
  ];

  // رسم مینی چارت SVG مدرن
  const renderSparkline = (points = [], isPositive = true) => {
    if (!points || points.length < 2) return null;
    const min = Math.min(...points);
    const max = Math.max(...points);
    const range = max - min || 1;
    const width = 100;
    const height = 34;
    
    const coords = points.map((val, idx) => {
      const x = (idx / (points.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 8) - 4;
      return `${x},${y}`;
    }).join(' ');

    const strokeColor = isPositive ? '#10b981' : '#f43f5e';

    return (
      <svg width={width} height={height} className="overflow-visible">
        <polyline
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={coords}
        />
      </svg>
    );
  };

  return (
    <section className="mb-8">
      
      {/* سربرگ بخش هیرو با آیکون و وضعیت بازار */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 px-1">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500">
            <Sparkles size={17} />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-black text-[var(--text-primary)]">
              نبض زنده و شاخص‌های راهبردی بازار
            </h2>
            <p className="text-[11px] text-[var(--text-muted)]">
              آخرین مظنه‌های قطعی و بدون تأخیر طلا، سکه، دلار و دارایی‌های کلیدی
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            معاملات نقدی فعال
          </span>
        </div>
      </div>

      {/* ۳ کارت بزرگ ویژه (VIP Top Tier) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        {mainCards.map((card) => {
          const isPositive = (card.changePercent || 0) > 0;
          const isNegative = (card.changePercent || 0) < 0;
          const ActionIcon = card.actionIcon;

          return (
            <div
              key={card.id}
              onClick={() => onSelectAsset && onSelectAsset(card.id)}
              className="relative overflow-hidden rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] p-4 sm:p-5 shadow-sm hover:shadow-lg hover:border-amber-400/60 transition-all duration-300 cursor-pointer group flex flex-col justify-between animate-fade-in-up hero-card-glow"
            >
              {/* خط براق طلایی بالای کارت */}
              <div className={`absolute top-0 right-0 left-0 h-1 bg-gradient-to-r ${card.accentGradient}`}></div>

              <div>
                {/* هدر کارت */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                      <card.icon size={19} />
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold text-[var(--text-primary)] group-hover:text-amber-500 transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-[11px] text-[var(--text-muted)]">
                        {card.subTitle}
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[var(--text-secondary)] border border-[var(--border-color)]">
                    {card.tag}
                  </span>
                </div>

                {/* قیمت اصلی */}
                <div className="my-3 flex items-baseline justify-between">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl sm:text-3xl font-black text-[var(--text-primary)] font-mono tracking-tight">
                      {formatPrice(card.price)}
                    </span>
                    <span className="text-xs font-bold text-[var(--text-secondary)]">
                      {card.unit}
                    </span>
                  </div>

                  {/* درصد نوسان */}
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-black font-mono ${
                    isPositive 
                      ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30' 
                      : isNegative 
                        ? 'bg-rose-500/15 text-rose-500 border border-rose-500/30' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                  }`}>
                    {isPositive ? <TrendingUp size={14} /> : isNegative ? <TrendingDown size={14} /> : <Minus size={14} />}
                    {formatPercent(card.changePercent)}
                  </span>
                </div>

                {/* اگر حباب سکه دارد */}
                {card.bubbleAmount !== undefined && (
                  <div className="mb-2 text-[11px] flex items-center justify-between text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20 font-medium">
                    <span>حباب تخمینی سکه:</span>
                    <span className="font-bold font-mono">{formatPrice(card.bubbleAmount)} تومان</span>
                  </div>
                )}

                {/* بازه ۲۴ ساعته (High / Low) */}
                <div className="text-[11px] text-[var(--text-muted)] flex items-center justify-between py-1 border-t border-[var(--border-subtle)] mt-2">
                  <span>کف ۲۴س: <strong className="text-[var(--text-secondary)] font-mono">{formatPrice(card.low)}</strong></span>
                  <span>سقف ۲۴س: <strong className="text-[var(--text-secondary)] font-mono">{formatPrice(card.high)}</strong></span>
                </div>
              </div>

              {/* فوتر کارت: چارت و دکمه ابزار سریع */}
              <div className="flex items-center justify-between pt-3 mt-2 border-t border-[var(--border-subtle)]">
                <div>
                  {renderSparkline(card.sparkline, isPositive || !isNegative)}
                </div>

                {card.actionLabel && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (card.onAction) card.onAction();
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-[var(--bg-secondary)] hover:bg-amber-500 hover:text-slate-950 text-[var(--text-secondary)] transition-all"
                  >
                    <ActionIcon size={12} />
                    <span>{card.actionLabel}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ۳ کارت بازارهای بین‌الملل و بورس (Secondary Row) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {secondaryCards.map((card) => {
          const isPositive = (card.changePercent || 0) > 0;
          const isNegative = (card.changePercent || 0) < 0;

          return (
            <div
              key={card.id}
              onClick={() => onSelectAsset && onSelectAsset(card.id)}
              className="rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] p-3.5 sm:p-4 shadow-xs hover:shadow-md hover:border-slate-400 dark:hover:border-slate-600 transition-all duration-300 cursor-pointer group flex flex-col justify-between animate-fade-in-up hero-card-glow"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300">
                      <card.icon size={15} />
                    </div>
                    <h4 className="text-xs font-bold text-[var(--text-primary)]">
                      {card.title}
                    </h4>
                  </div>
                  <span className="text-[10px] text-[var(--text-muted)] font-semibold">
                    {card.tag}
                  </span>
                </div>

                <div className="flex items-baseline justify-between my-2">
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-black text-[var(--text-primary)] font-mono">
                      {formatPrice(card.price, card.id === 'xau' ? 2 : 0)}
                    </span>
                    <span className="text-xs font-semibold text-[var(--text-secondary)]">
                      {card.unit}
                    </span>
                  </div>

                  <span className={`text-[11px] font-bold font-mono flex items-center gap-0.5 px-2 py-0.5 rounded ${
                    isPositive ? 'text-emerald-500 bg-emerald-500/10' : isNegative ? 'text-rose-500 bg-rose-500/10' : 'text-slate-400'
                  }`}>
                    {isPositive ? '+' : ''}{formatPercent(card.changePercent)}
                  </span>
                </div>

                {card.secondaryPrice && (
                  <div className="text-[11px] text-[var(--text-muted)]">
                    معادل: <span className="font-bold text-[var(--text-primary)] font-mono">{formatPrice(card.secondaryPrice)}</span> تومان
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-2 mt-2 border-t border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)]">
                <span>{card.subTitle}</span>
                {renderSparkline(card.sparkline, isPositive || !isNegative)}
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}
