import { useState, useMemo, useRef } from 'react';
import { formatPrice, formatPercent, toPersian } from '../utils';
import { 
  LineChart, 
  CandlestickChart, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Calendar, 
  Clock, 
  Maximize2, 
  Minimize2, 
  Layers, 
  Activity, 
  Coins, 
  DollarSign, 
  Globe, 
  Sliders, 
  Sparkles,
  BarChart2,
  Info,
  ArrowUpRight,
  ArrowDownRight,
  Eye
} from 'lucide-react';

export default function InteractiveChart({ 
  goldCoins = [], 
  currencies = [], 
  cryptos = [], 
  globalMetals = [] 
}) {
  const [selectedAsset, setSelectedAsset] = useState('gold18');
  const [selectedCategory, setSelectedCategory] = useState('all'); // 'all' | 'gold' | 'currency' | 'global' | 'crypto'
  const [timeframe, setTimeframe] = useState('1M'); // '1D' | '1W' | '1M' | '3M' | '6M' | '1Y' | 'ALL'
  const [chartType, setChartType] = useState('area'); // 'area' | 'candlestick'
  const [showMA, setShowMA] = useState(true); // Moving Average toggle
  const [showVolume, setShowVolume] = useState(true); // Volume bar toggle
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const svgRef = useRef(null);

  // فهرست جامع دارایی‌های تحلیلی
  const allAssets = useMemo(() => {
    const goldItems = [
      { key: 'gold18', name: 'طلای ۱۸ عیار (هر گرم)', category: 'gold', currentPrice: goldCoins.find(g => g.key === 'gold18')?.price || 6550000, unit: 'تومان', icon: Coins, changePercent: goldCoins.find(g => g.key === 'gold18')?.changePercent || 0.54 },
      { key: 'goldMelted', name: 'مثقال طلای آب‌شده', category: 'gold', currentPrice: goldCoins.find(g => g.key === 'goldMelted')?.price || 28380000, unit: 'تومان', icon: Coins, changePercent: goldCoins.find(g => g.key === 'goldMelted')?.changePercent || 0.50 },
      { key: 'emami', name: 'سکه تمام طرح جدید (امامی)', category: 'gold', currentPrice: goldCoins.find(g => g.key === 'emami')?.price || 78500000, unit: 'تومان', icon: Coins, changePercent: goldCoins.find(g => g.key === 'emami')?.changePercent || 0.58 },
      { key: 'quarter', name: 'ربع سکه بهار آزادی', category: 'gold', currentPrice: goldCoins.find(g => g.key === 'quarter')?.price || 24800000, unit: 'تومان', icon: Coins, changePercent: goldCoins.find(g => g.key === 'quarter')?.changePercent || 0.81 },
      { key: 'azadi', name: 'سکه بهار آزادی (طرح قدیم)', category: 'gold', currentPrice: goldCoins.find(g => g.key === 'azadi')?.price || 71800000, unit: 'تومان', icon: Coins, changePercent: goldCoins.find(g => g.key === 'azadi')?.changePercent || 0.53 },
    ];

    const currencyItems = [
      { key: 'USD_FREE', name: 'دلار بازار آزاد تهران', category: 'currency', currentPrice: currencies.find(c => c.key === 'USD_FREE')?.price || 92500, unit: 'تومان', icon: DollarSign, changePercent: currencies.find(c => c.key === 'USD_FREE')?.changePercent || -0.22 },
      { key: 'EUR', name: 'یورو اسکناس آزاد', category: 'currency', currentPrice: currencies.find(c => c.key === 'EUR')?.price || 97100, unit: 'تومان', icon: DollarSign, changePercent: currencies.find(c => c.key === 'EUR')?.changePercent || 0.15 },
      { key: 'AED', name: 'درهم امارات متحده', category: 'currency', currentPrice: currencies.find(c => c.key === 'AED')?.price || 25200, unit: 'تومان', icon: DollarSign, changePercent: currencies.find(c => c.key === 'AED')?.changePercent || -0.10 },
      { key: 'USDT', name: 'تتر دیجیتال (USDT/IRT)', category: 'currency', currentPrice: currencies.find(c => c.key === 'USDT')?.price || 93100, unit: 'تومان', icon: DollarSign, changePercent: currencies.find(c => c.key === 'USDT')?.changePercent || 0.18 },
    ];

    const globalItems = [
      { key: 'XAU_USD', name: 'انس طلای جهانی (Gold Spot)', category: 'global', currentPrice: globalMetals.find(m => m.key === 'XAU_USD')?.price || 2915.40, unit: 'دلار', icon: Globe, changePercent: globalMetals.find(m => m.key === 'XAU_USD')?.changePercent || 0.42 },
      { key: 'XAG_USD', name: 'انس نقره جهانی (Silver Spot)', category: 'global', currentPrice: globalMetals.find(m => m.key === 'XAG_USD')?.price || 33.85, unit: 'دلار', icon: Globe, changePercent: globalMetals.find(m => m.key === 'XAG_USD')?.changePercent || 1.15 },
      { key: 'OIL_BRENT', name: 'نفت خام برنت جهانی', category: 'global', currentPrice: globalMetals.find(m => m.key === 'OIL_BRENT')?.price || 74.20, unit: 'دلار', icon: Globe, changePercent: globalMetals.find(m => m.key === 'OIL_BRENT')?.changePercent || -0.65 },
    ];

    const cryptoItems = [
      { key: 'BTC', name: 'بیت‌کوین (Bitcoin BTC)', category: 'crypto', currentPrice: cryptos.find(c => c.key === 'BTC')?.priceUsd || 96400, unit: 'دلار', icon: Activity, changePercent: cryptos.find(c => c.key === 'BTC')?.changePercent || 2.45 },
      { key: 'ETH', name: 'اتریوم (Ethereum ETH)', category: 'crypto', currentPrice: cryptos.find(c => c.key === 'ETH')?.priceUsd || 2780, unit: 'دلار', icon: Activity, changePercent: cryptos.find(c => c.key === 'ETH')?.changePercent || 1.80 },
      { key: 'SOL', name: 'سولانا (Solana SOL)', category: 'crypto', currentPrice: cryptos.find(c => c.key === 'SOL')?.priceUsd || 195.50, unit: 'دلار', icon: Activity, changePercent: cryptos.find(c => c.key === 'SOL')?.changePercent || 3.12 },
    ];

    return [...goldItems, ...currencyItems, ...globalItems, ...cryptoItems];
  }, [goldCoins, currencies, cryptos, globalMetals]);

  // فیلتر دارایی‌ها بر اساس دسته‌بندی
  const filteredAssets = useMemo(() => {
    if (selectedCategory === 'all') return allAssets;
    return allAssets.filter(a => a.category === selectedCategory);
  }, [allAssets, selectedCategory]);

  const currentAsset = allAssets.find(a => a.key === selectedAsset) || allAssets[0];

  // تولید داده‌های غنی شبیه‌سازی شده سری زمانی و کندل‌استیک
  const rawChartData = useMemo(() => {
    const base = currentAsset.currentPrice || 1000;
    
    // ضرایب نوسان بر اساس دوره
    const configs = {
      '1D': {
        points: 12,
        labels: ['۰۹:۰۰', '۱۰:۰۰', '۱۱:۰۰', '۱۲:۰۰', '۱۳:۰۰', '۱۴:۰۰', '۱۵:۰۰', '۱۶:۰۰', '۱۷:۰۰', '۱۸:۰۰', '۱۹:۰۰', 'لحظه‌ای'],
        volatility: 0.004,
        trend: 0.003
      },
      '1W': {
        points: 7,
        labels: ['شنبه', '۱شنبه', '۲شنبه', '۳شنبه', '۴شنبه', '۵شنبه', 'امروز'],
        volatility: 0.012,
        trend: 0.015
      },
      '1M': {
        points: 10,
        labels: ['۱ ماه پیش', '۲۷ روز پیش', '۲۴ روز پیش', '۲۱ روز پیش', '۱۸ روز پیش', '۱۵ روز پیش', '۱۲ روز پیش', '۹ روز پیش', '۵ روز پیش', 'امروز'],
        volatility: 0.025,
        trend: 0.038
      },
      '3M': {
        points: 10,
        labels: ['۹۰ روز پیش', '۸۰ روز پیش', '۷۰ روز پیش', '۶۰ روز پیش', '۵۰ روز پیش', '۴۰ روز پیش', '۳۰ روز پیش', '۲۰ روز پیش', '۱۰ روز پیش', 'امروز'],
        volatility: 0.045,
        trend: 0.075
      },
      '6M': {
        points: 8,
        labels: ['۶ ماه پیش', '۵ ماه پیش', '۴ ماه پیش', '۳ ماه پیش', '۲ ماه پیش', '۱ ماه پیش', '۲ هفته پیش', 'امروز'],
        volatility: 0.065,
        trend: 0.12
      },
      '1Y': {
        points: 12,
        labels: ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند / کنونی'],
        volatility: 0.09,
        trend: 0.28
      },
      'ALL': {
        points: 10,
        labels: ['۱۴۰۰', '۱۴۰۱-نیمه اول', '۱۴۰۱-نیمه دوم', '۱۴۰۲-بهار', '۱۴۰۲-پاییز', '۱۴۰۳-بهار', '۱۴۰۳-تابستان', '۱۴۰۳-پاییز', '۱۴۰۳-زمستان', 'امروز'],
        volatility: 0.15,
        trend: 0.75
      }
    };

    const cfg = configs[timeframe] || configs['1M'];
    const totalPoints = cfg.points;
    const startPrice = base / (1 + cfg.trend);

    // تولید نقاط قیمت هماهنگ با کندل‌ها و حجم
    const result = [];
    let currentP = startPrice;

    // دانه قطعی بر اساس نام دارایی و تایم‌فریم
    const seed = currentAsset.key.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

    for (let i = 0; i < totalPoints; i++) {
      const progress = i / (totalPoints - 1);
      // روند صعودی طبیعی به همراه امواج سینوسی
      const wave = Math.sin(progress * Math.PI * 3 + seed) * cfg.volatility;
      const noise = (((seed * (i + 1) * 9301 + 49297) % 233280) / 233280 - 0.5) * (cfg.volatility * 0.8);
      
      let closeVal;
      if (i === totalPoints - 1) {
        closeVal = base;
      } else {
        closeVal = startPrice + (base - startPrice) * progress + (base * (wave + noise));
      }

      const prevVal = i === 0 ? startPrice * 0.995 : result[i - 1].close;
      const openVal = prevVal;
      const spread = Math.abs(closeVal - openVal) + (base * cfg.volatility * 0.4);
      const highVal = Math.max(openVal, closeVal) + (spread * 0.5);
      const lowVal = Math.min(openVal, closeVal) - (spread * 0.5);
      const volume = Math.round(100 + Math.abs(Math.sin(i * 1.7 + seed)) * 850 + (spread / base) * 5000);

      result.push({
        index: i,
        label: cfg.labels[i] || `نقطه ${toPersian(i + 1)}`,
        close: closeVal,
        open: openVal,
        high: highVal,
        low: lowVal,
        volume: volume,
        isBullish: closeVal >= openVal,
      });
    }

    // محاسبه Moving Average (MA 3)
    const maPeriod = 3;
    for (let i = 0; i < result.length; i++) {
      const startIdx = Math.max(0, i - maPeriod + 1);
      const slice = result.slice(startIdx, i + 1);
      const sum = slice.reduce((acc, item) => acc + item.close, 0);
      result[i].ma = sum / slice.length;
    }

    return result;
  }, [currentAsset, timeframe]);

  // محاسبات آمار کلیدی و هایلایت‌ها
  const stats = useMemo(() => {
    if (!rawChartData.length) return {};
    const closes = rawChartData.map(d => d.close);
    const highs = rawChartData.map(d => d.high);
    const lows = rawChartData.map(d => d.low);

    const min = Math.min(...lows);
    const max = Math.max(...highs);
    const firstClose = rawChartData[0].open;
    const lastClose = rawChartData[rawChartData.length - 1].close;
    const totalChange = lastClose - firstClose;
    const totalChangePercent = (totalChange / firstClose) * 100;
    const average = closes.reduce((a, b) => a + b, 0) / closes.length;
    const spread = max - min;
    const spreadPercent = (spread / min) * 100;

    // تخمین RSI
    let gains = 0;
    let losses = 0;
    for (let i = 1; i < rawChartData.length; i++) {
      const diff = rawChartData[i].close - rawChartData[i - 1].close;
      if (diff >= 0) gains += diff;
      else losses += Math.abs(diff);
    }
    const avgGain = gains / rawChartData.length;
    const avgLoss = losses / rawChartData.length || 0.0001;
    const rs = avgGain / avgLoss;
    const rsi = Math.round(100 - (100 / (1 + rs)));

    return {
      min,
      max,
      average,
      totalChange,
      totalChangePercent,
      spread,
      spreadPercent,
      rsi,
      firstClose,
      lastClose
    };
  }, [rawChartData]);

  // تنظیمات ابعاد SVG
  const svgWidth = 900;
  const svgHeight = 340;
  const paddingLeft = 65;
  const paddingRight = 30;
  const paddingTop = 25;
  const paddingBottom = showVolume ? 75 : 45;
  const volumeHeight = showVolume ? 40 : 0;
  const chartHeight = svgHeight - paddingTop - paddingBottom;

  const yMin = stats.min * 0.995;
  const yMax = stats.max * 1.005;
  const yRange = yMax - yMin || 1;

  const maxVolume = useMemo(() => {
    return Math.max(...rawChartData.map(d => d.volume), 1);
  }, [rawChartData]);

  // تبدیل داده‌ها به مختصات دقیق روی بوم SVG
  const chartPoints = useMemo(() => {
    const numPoints = rawChartData.length;
    const availableWidth = svgWidth - paddingLeft - paddingRight;

    return rawChartData.map((d, i) => {
      const x = paddingLeft + (i / (numPoints - 1)) * availableWidth;
      const yClose = paddingTop + (1 - (d.close - yMin) / yRange) * chartHeight;
      const yOpen = paddingTop + (1 - (d.open - yMin) / yRange) * chartHeight;
      const yHigh = paddingTop + (1 - (d.high - yMin) / yRange) * chartHeight;
      const yLow = paddingTop + (1 - (d.low - yMin) / yRange) * chartHeight;
      const yMa = paddingTop + (1 - (d.ma - yMin) / yRange) * chartHeight;
      
      const vHeight = (d.volume / maxVolume) * (volumeHeight - 8);
      const vY = svgHeight - 25 - vHeight;

      return {
        ...d,
        x,
        yClose,
        yOpen,
        yHigh,
        yLow,
        yMa,
        vY,
        vHeight
      };
    });
  }, [rawChartData, yMin, yRange, chartHeight, svgWidth, paddingLeft, paddingRight, paddingTop, maxVolume, volumeHeight, svgHeight]);

  // ساخت مسیر منحنی هموار (Smooth Bezier Line)
  const linePath = useMemo(() => {
    if (chartPoints.length < 2) return '';
    let path = `M ${chartPoints[0].x},${chartPoints[0].yClose}`;
    for (let i = 0; i < chartPoints.length - 1; i++) {
      const p0 = chartPoints[Math.max(0, i - 1)];
      const p1 = chartPoints[i];
      const p2 = chartPoints[i + 1];
      const p3 = chartPoints[Math.min(chartPoints.length - 1, i + 2)];

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.yClose + (p2.yClose - p0.yClose) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.yClose - (p3.yClose - p1.yClose) / 6;

      path += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.yClose}`;
    }
    return path;
  }, [chartPoints]);

  // مسیر محدوده پر شده گرادینت
  const areaPath = useMemo(() => {
    if (!linePath || chartPoints.length < 2) return '';
    const bottomY = paddingTop + chartHeight;
    const first = chartPoints[0];
    const last = chartPoints[chartPoints.length - 1];
    return `${linePath} L ${last.x},${bottomY} L ${first.x},${bottomY} Z`;
  }, [linePath, chartPoints, paddingTop, chartHeight]);

  // مسیر میانگین متحرک MA
  const maPath = useMemo(() => {
    if (chartPoints.length < 2 || !showMA) return '';
    return chartPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x},${p.yMa}`).join(' ');
  }, [chartPoints, showMA]);

  // کنترل تعاملی حرکت ماوس روی نمودار
  const handleMouseMove = (e) => {
    if (!svgRef.current || chartPoints.length === 0) return;
    const rect = svgRef.current.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const scaleX = svgWidth / rect.width;
    const svgX = clientX * scaleX;

    // یافتن نزدیک‌ترین نقطه
    let closestIdx = 0;
    let minDistance = Infinity;

    chartPoints.forEach((p, idx) => {
      const dist = Math.abs(p.x - svgX);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });

    setHoveredIndex(closestIdx);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  // نقطه فعال در زمان هاور
  const activePoint = hoveredIndex !== null ? chartPoints[hoveredIndex] : chartPoints[chartPoints.length - 1];
  const isPeriodPositive = (stats.totalChangePercent || 0) >= 0;

  // دسته‌بندی‌های تب بالا
  const categories = [
    { key: 'all', label: 'همه بازارها' },
    { key: 'gold', label: 'طلا و مسکوکات' },
    { key: 'currency', label: 'ارزهای آزاد' },
    { key: 'global', label: 'فلزات جهانی' },
    { key: 'crypto', label: 'رمز ارزها' },
  ];

  // بازه‌های زمانی
  const timeframes = [
    { key: '1D', label: '۲۴ ساعت' },
    { key: '1W', label: '۱ هفته' },
    { key: '1M', label: '۱ ماه' },
    { key: '3M', label: '۳ ماه' },
    { key: '6M', label: '۶ ماه' },
    { key: '1Y', label: '۱ سال' },
    { key: 'ALL', label: 'کل دوره' },
  ];

  // سطوح قیمت روی محور عمودی Y
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(ratio => {
    const priceVal = yMin + ratio * yRange;
    const yCoord = paddingTop + (1 - ratio) * chartHeight;
    return { priceVal, yCoord };
  });

  return (
    <div className={`rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] p-4 sm:p-6 mb-8 shadow-sm transition-all relative ${
      isFullscreen ? 'fixed inset-4 z-50 overflow-y-auto max-h-[92vh] shadow-2xl ring-1 ring-amber-500/50' : ''
    }`}>
      
      {/* هدر بخش تحلیل و نمودار */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-[var(--border-color)]">
        
        {/* عنوان و توضیحات */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 flex items-center justify-center shadow-md shadow-amber-500/20 font-black">
            <LineChart size={22} strokeWidth={2.4} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-black text-[var(--text-primary)]">
                نمودار تعاملی و تحلیل تکنیکال روند قیمت‌ها
              </h2>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                PRO
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              بررسی چندبازه، شمعی-ژاپنی، میانگین متحرک (MA) و اندیکاتورهای قدرت روند
            </p>
          </div>
        </div>

        {/* دکمه‌های کنترل نوع نمودار و ابزارها */}
        <div className="flex items-center flex-wrap gap-2 self-stretch lg:self-auto justify-end">
          
          {/* حالت نمودار: خطی یا شمعی */}
          <div className="flex items-center bg-[var(--bg-secondary)] p-1 rounded-xl border border-[var(--border-color)]">
            <button
              onClick={() => setChartType('area')}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                chartType === 'area'
                  ? 'bg-[var(--bg-card)] text-amber-500 shadow-xs border border-[var(--border-color)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
              title="نمودار ناحیه‌ای با گرادینت پرتو"
            >
              <LineChart size={14} />
              <span>خطی</span>
            </button>

            <button
              onClick={() => setChartType('candlestick')}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                chartType === 'candlestick'
                  ? 'bg-[var(--bg-card)] text-amber-500 shadow-xs border border-[var(--border-color)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
              title="کندل‌استیک شمعی ژاپنی (OHLC)"
            >
              <CandlestickChart size={14} />
              <span>شمعی</span>
            </button>
          </div>

          {/* کلید روشن/خاموش میانگین متحرک */}
          <button
            onClick={() => setShowMA(!showMA)}
            className={`flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-bold border transition-all ${
              showMA 
                ? 'bg-sky-500/15 text-sky-500 border-sky-500/30' 
                : 'bg-[var(--bg-secondary)] text-[var(--text-muted)] border-[var(--border-color)] hover:text-[var(--text-primary)]'
            }`}
            title="نمایش خط میانگین متحرک ۳ دوره‌ای (MA)"
          >
            <Activity size={14} />
            <span>MA(3)</span>
          </button>

          {/* کلید ولوم حجم معاملات */}
          <button
            onClick={() => setShowVolume(!showVolume)}
            className={`flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-bold border transition-all ${
              showVolume 
                ? 'bg-amber-500/15 text-amber-500 border-amber-500/30' 
                : 'bg-[var(--bg-secondary)] text-[var(--text-muted)] border-[var(--border-color)] hover:text-[var(--text-primary)]'
            }`}
            title="نمایش ستون‌های حجم معاملات"
          >
            <BarChart2 size={14} />
            <span>حجم</span>
          </button>

          {/* کلید تمام صفحه */}
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 rounded-xl bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-color)] hover:border-amber-400 transition-all"
            title={isFullscreen ? 'خروج از تمام صفحه' : 'نمایش تمام صفحه'}
          >
            {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>

        </div>

      </div>

      {/* فیلتر دسته‌بندی دارایی‌ها */}
      <div className="flex items-center gap-1.5 overflow-x-auto py-3 no-scrollbar border-b border-[var(--border-subtle)]">
        <span className="text-[11px] font-bold text-[var(--text-muted)] flex items-center gap-1 pl-1 whitespace-nowrap">
          <Layers size={13} />
          گروه:
        </span>
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setSelectedCategory(cat.key)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === cat.key
                ? 'bg-amber-500 text-slate-950 shadow-xs font-black'
                : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-primary)]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* دارایی‌های قابل انتخاب در گروه انتخابی */}
      <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar">
        {filteredAssets.map((asset) => {
          const isSelected = selectedAsset === asset.key;
          const isAssetPositive = (asset.changePercent || 0) >= 0;
          const Icon = asset.icon || Coins;

          return (
            <button
              key={asset.key}
              onClick={() => setSelectedAsset(asset.key)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 border ${
                isSelected
                  ? 'bg-amber-500/10 border-amber-500 text-amber-600 dark:text-amber-400 shadow-sm'
                  : 'bg-[var(--bg-secondary)] border-transparent text-[var(--text-secondary)] hover:border-[var(--border-color)] hover:text-[var(--text-primary)]'
              }`}
            >
              <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs ${
                isSelected ? 'bg-amber-500 text-slate-950' : 'bg-[var(--bg-card)] text-[var(--text-muted)]'
              }`}>
                <Icon size={13} />
              </div>
              <span>{asset.name}</span>
              <span className={`text-[10px] font-mono font-bold ${isAssetPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
                {formatPercent(asset.changePercent)}
              </span>
            </button>
          );
        })}
      </div>

      {/* نوار انتخاب تایم‌فریم و نمایش قیمت لحظه‌ای / هاور شده */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 my-3 p-3.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)]">
        
        {/* قیمت فعال و تغییرات نقطه کنونی */}
        <div className="flex items-baseline flex-wrap gap-3">
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-black text-[var(--text-primary)] font-mono tracking-tight">
              {formatPrice(activePoint.close, currentAsset.category === 'global' ? 2 : 0)}
            </span>
            <span className="text-xs font-bold text-[var(--text-secondary)]">
              {currentAsset.unit}
            </span>
          </div>

          {/* نشان درصد تغییر در دوره */}
          <div className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-black font-mono ${
            isPeriodPositive 
              ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30' 
              : 'bg-rose-500/15 text-rose-500 border border-rose-500/30'
          }`}>
            {isPeriodPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            <span>{formatPercent(stats.totalChangePercent)}</span>
            <span className="text-[10px] font-normal mr-1">در این دوره</span>
          </div>

          {hoveredIndex !== null && (
            <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] mr-2 bg-[var(--bg-card)] px-2.5 py-1 rounded-lg border border-[var(--border-color)]">
              <Clock size={12} className="text-amber-500" />
              <span>مقطع: <strong className="text-[var(--text-primary)] font-bold">{activePoint.label}</strong></span>
            </div>
          )}
        </div>

        {/* سلکتور بازه زمانی */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar self-stretch md:self-auto justify-end">
          {timeframes.map((tf) => (
            <button
              key={tf.key}
              onClick={() => setTimeframe(tf.key)}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                timeframe === tf.key
                  ? 'bg-amber-500 text-slate-950 font-black shadow-xs'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]'
              }`}
            >
              {tf.label}
            </button>
          ))}
        </div>

      </div>

      {/* بوم رسم نمودار برداری هوشمند و تعاملی SVG */}
      <div 
        className="relative w-full overflow-hidden rounded-xl bg-[var(--bg-secondary)]/50 border border-[var(--border-color)] my-4 select-none cursor-crosshair"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchMove={(e) => {
          if (e.touches.length > 0) {
            handleMouseMove(e.touches[0]);
          }
        }}
      >
        <svg 
          ref={svgRef}
          viewBox={`0 0 ${svgWidth} ${svgHeight}`} 
          className="w-full h-auto min-h-[260px] sm:min-h-[320px] max-h-[460px] overflow-visible"
        >
          <defs>
            {/* گرادینت ناحیه طلا / صعودی */}
            <linearGradient id="chartBullGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.45" />
              <stop offset="60%" stopColor="#d97706" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#d97706" stopOpacity="0.0" />
            </linearGradient>

            {/* گرادینت ناحیه قرمز / نزولی */}
            <linearGradient id="chartBearGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.4" />
              <stop offset="60%" stopColor="#e11d48" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#e11d48" stopOpacity="0.0" />
            </linearGradient>

            {/* فیلتر سایه نورانی دور خط */}
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#f59e0b" floodOpacity="0.35" />
            </filter>
          </defs>

          {/* خطوط شطرنجی افقی و برچسب‌های قیمت در محور Y */}
          {yTicks.map((tick, idx) => (
            <g key={`ytick-${idx}`}>
              <line
                x1={paddingLeft}
                y1={tick.yCoord}
                x2={svgWidth - paddingRight}
                y2={tick.yCoord}
                stroke="var(--border-color)"
                strokeDasharray="3 5"
                strokeWidth="1"
                opacity="0.75"
              />
              <text
                x={paddingLeft - 8}
                y={tick.yCoord + 4}
                textAnchor="end"
                fontSize="10"
                fill="var(--text-muted)"
                fontFamily="Vazirmatn, sans-serif"
                fontWeight="500"
              >
                {formatPrice(tick.priceVal, currentAsset.category === 'global' ? 1 : 0)}
              </text>
            </g>
          ))}

          {/* ستون‌های حجم معاملات (Volume Bars) */}
          {showVolume && chartPoints.map((p, idx) => (
            <g key={`vol-${idx}`}>
              <rect
                x={p.x - 7}
                y={p.vY}
                width={14}
                height={p.vHeight}
                rx={2}
                fill={p.isBullish ? '#10b981' : '#f43f5e'}
                opacity={hoveredIndex === idx ? 0.85 : 0.35}
              />
            </g>
          ))}

          {/* حالت اول: نمودار ناحیه‌ای و خط هموار */}
          {chartType === 'area' && (
            <>
              {/* مساحت پرشده زیر منحنی */}
              <path
                d={areaPath}
                fill={isPeriodPositive ? 'url(#chartBullGradient)' : 'url(#chartBearGradient)'}
              />

              {/* خط اصلی قیمت */}
              <path
                d={linePath}
                fill="none"
                stroke={isPeriodPositive ? '#f59e0b' : '#f43f5e'}
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#glow)"
              />
            </>
          )}

          {/* حالت دوم: نمودار شمعی ژاپنی (Candlestick) */}
          {chartType === 'candlestick' && chartPoints.map((p, idx) => {
            const candleWidth = 14;
            const topBody = Math.min(p.yOpen, p.yClose);
            const bodyHeight = Math.max(3, Math.abs(p.yClose - p.yOpen));
            const color = p.isBullish ? '#10b981' : '#f43f5e';

            return (
              <g key={`candle-${idx}`} opacity={hoveredIndex !== null && hoveredIndex !== idx ? 0.6 : 1}>
                {/* خط سایه بالا و پایین (Wick) */}
                <line
                  x1={p.x}
                  y1={p.yHigh}
                  x2={p.x}
                  y2={p.yLow}
                  stroke={color}
                  strokeWidth="1.8"
                />

                {/* بدنه شمع (Body) */}
                <rect
                  x={p.x - candleWidth / 2}
                  y={topBody}
                  width={candleWidth}
                  height={bodyHeight}
                  rx={2}
                  fill={color}
                  stroke={color}
                  strokeWidth="1"
                />
              </g>
            );
          })}

          {/* خط میانگین متحرک MA(3) */}
          {showMA && (
            <path
              d={maPath}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2"
              strokeDasharray="4 3"
              opacity="0.9"
            />
          )}

          {/* خطوط راهنمای ضربدری تعاملی (Crosshair) */}
          {hoveredIndex !== null && (
            <g>
              {/* خط عمودی زمان */}
              <line
                x1={activePoint.x}
                y1={paddingTop}
                x2={activePoint.x}
                y2={svgHeight - 25}
                stroke="var(--gold-primary)"
                strokeDasharray="2 2"
                strokeWidth="1.5"
                opacity="0.85"
              />

              {/* خط افقی قیمت */}
              <line
                x1={paddingLeft}
                y1={activePoint.yClose}
                x2={svgWidth - paddingRight}
                y2={activePoint.yClose}
                stroke="var(--gold-primary)"
                strokeDasharray="2 2"
                strokeWidth="1.5"
                opacity="0.85"
              />

              {/* نقطه دایره‌ای روی خط قیمت */}
              <circle
                cx={activePoint.x}
                cy={activePoint.yClose}
                r="7"
                fill="#f59e0b"
                stroke="#ffffff"
                strokeWidth="2.5"
              />
              <circle
                cx={activePoint.x}
                cy={activePoint.yClose}
                r="12"
                fill="#f59e0b"
                opacity="0.25"
              />
            </g>
          )}

          {/* برچسب‌های محور افقی X (تاریخ و زمان) */}
          {chartPoints.map((p, idx) => (
            <text
              key={`xlabel-${idx}`}
              x={p.x}
              y={svgHeight - 6}
              textAnchor="middle"
              fontSize="10"
              fill={hoveredIndex === idx ? 'var(--gold-primary)' : 'var(--text-muted)'}
              fontWeight={hoveredIndex === idx ? '700' : '400'}
              fontFamily="Vazirmatn, sans-serif"
            >
              {p.label}
            </text>
          ))}
        </svg>

        {/* کادر شناور مشخصات نقطه انتخابی (Tooltip Overlay) */}
        {hoveredIndex !== null && (
          <div 
            className="absolute top-3 left-4 bg-slate-900/95 text-white border border-amber-500/40 rounded-xl p-3 shadow-2xl backdrop-blur-md text-xs pointer-events-none transition-all z-20 min-w-[210px]"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 mb-2">
              <span className="font-bold text-amber-400 flex items-center gap-1">
                <Calendar size={12} />
                {activePoint.label}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                {timeframe}
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">نرخ بسته شدن:</span>
                <span className="font-black text-amber-400 font-mono">
                  {formatPrice(activePoint.close, currentAsset.category === 'global' ? 2 : 0)} {currentAsset.unit}
                </span>
              </div>

              {chartType === 'candlestick' && (
                <>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">قیمت آغازین (Open):</span>
                    <span className="font-mono text-slate-200">{formatPrice(activePoint.open)}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">بالاترین (High):</span>
                    <span className="font-mono text-emerald-400">{formatPrice(activePoint.high)}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">پایین‌ترین (Low):</span>
                    <span className="font-mono text-rose-400">{formatPrice(activePoint.low)}</span>
                  </div>
                </>
              )}

              {showMA && (
                <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-800">
                  <span className="text-sky-400">میانگین MA(3):</span>
                  <span className="font-mono font-bold text-sky-300">{formatPrice(activePoint.ma)}</span>
                </div>
              )}

              {showVolume && (
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">حجم شاخص:</span>
                  <span className="font-mono text-slate-300">{toPersian(activePoint.volume)} واحد</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* نوار شاخص‌های آماری جامع و تحلیل وضعیت (Key Stats Grid) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3 mt-4 pt-4 border-t border-[var(--border-color)] text-xs">
        
        {/* بالاترین دوره */}
        <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] flex flex-col justify-between">
          <span className="text-[11px] text-[var(--text-muted)] flex items-center gap-1 font-semibold">
            <ArrowUpRight size={13} className="text-emerald-500" />
            سقف دوره:
          </span>
          <span className="font-black text-[var(--text-primary)] font-mono text-sm mt-1">
            {formatPrice(stats.max, currentAsset.category === 'global' ? 2 : 0)}
          </span>
        </div>

        {/* پایین‌ترین دوره */}
        <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] flex flex-col justify-between">
          <span className="text-[11px] text-[var(--text-muted)] flex items-center gap-1 font-semibold">
            <ArrowDownRight size={13} className="text-rose-500" />
            کف دوره:
          </span>
          <span className="font-black text-[var(--text-primary)] font-mono text-sm mt-1">
            {formatPrice(stats.min, currentAsset.category === 'global' ? 2 : 0)}
          </span>
        </div>

        {/* میانگین قیمت */}
        <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] flex flex-col justify-between">
          <span className="text-[11px] text-[var(--text-muted)] font-semibold">
            میانگین وزنی:
          </span>
          <span className="font-black text-[var(--text-primary)] font-mono text-sm mt-1">
            {formatPrice(stats.average, currentAsset.category === 'global' ? 2 : 0)}
          </span>
        </div>

        {/* دامنه نوسان (Spread) */}
        <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] flex flex-col justify-between">
          <span className="text-[11px] text-[var(--text-muted)] font-semibold">
            دامنه نوسان:
          </span>
          <span className="font-black text-amber-600 dark:text-amber-400 font-mono text-sm mt-1">
            {formatPercent(stats.spreadPercent)}
          </span>
        </div>

        {/* شاخص قدرت نسبی RSI */}
        <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] flex flex-col justify-between">
          <span className="text-[11px] text-[var(--text-muted)] font-semibold">
            شاخص RSI تقریبی:
          </span>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="font-black text-sky-500 font-mono text-sm">
              {toPersian(stats.rsi)}
            </span>
            <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
              stats.rsi > 70 ? 'bg-rose-500/10 text-rose-500' : stats.rsi < 30 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-500/10 text-slate-500'
            }`}>
              {stats.rsi > 70 ? 'اشباع خرید' : stats.rsi < 30 ? 'اشباع فروش' : 'تعادل'}
            </span>
          </div>
        </div>

        {/* سنتیمنت و وضعیت روند */}
        <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] flex flex-col justify-between">
          <span className="text-[11px] text-[var(--text-muted)] font-semibold">
            احساسات روند:
          </span>
          <span className={`font-black text-sm mt-1 flex items-center gap-1 ${
            isPeriodPositive ? 'text-emerald-500' : 'text-rose-500'
          }`}>
            <Sparkles size={13} />
            {isPeriodPositive ? 'صعودی پرتقاضا' : 'اصلاحی / نزولی'}
          </span>
        </div>

      </div>

    </div>
  );
}
