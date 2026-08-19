import { useState, useEffect, useMemo, useCallback } from 'react';
import { INITIAL_MARKET_DATA } from './data/marketData';
import { getAllRates } from './api/rates';
import Header from './components/Header';
import Navigation from './components/Navigation';
import MarketTicker from './components/MarketTicker';
import MarketStatusBanner from './components/MarketStatusBanner';
import HeroOverview from './components/HeroOverview';
import Watchlist from './components/Watchlist';
import GoldCoinTable from './components/GoldCoinTable';
import CurrencyTable from './components/CurrencyTable';
import CryptoTable from './components/CryptoTable';
import GlobalMetalsTable from './components/GlobalMetalsTable';
import BourseTable from './components/BourseTable';
import CarMarketTable from './components/CarMarketTable';
import CommoditiesTable from './components/CommoditiesTable';
import CoinBubbleCalculator from './components/CoinBubbleCalculator';
import GoldInvoiceCalculator from './components/GoldInvoiceCalculator';
import KaratConverter from './components/KaratConverter';
import MultiConverter from './components/MultiConverter';
import PortfolioTracker from './components/PortfolioTracker';
import ArbitrageRadar from './components/ArbitrageRadar';
import SourcesModal from './components/SourcesModal';
import PriceAlertsModal from './components/PriceAlertsModal';
import InteractiveChart from './components/InteractiveChart';
import MobileBottomNav from './components/MobileBottomNav';
import Footer from './components/Footer';
import { formatPrice, formatPercent, toPersian } from './utils';
import { Newspaper, TrendingUp, Sparkles, CheckCircle2, ShieldCheck, Flame, PieChart, Calculator, Layers, ArrowLeftRight, Activity, Briefcase, Compass } from 'lucide-react';

export default function App() {
  // تم تاریک/روشن با ذخیره‌سازی در حافظه مرورگر
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('tgju_theme') || 'light';
  });

  // بخش فعال ناوبری
  const [activeSection, setActiveSection] = useState('all-markets');

  // دیده‌بان کاربر (Watchlist)
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem('tgju_watchlist');
      return saved ? JSON.parse(saved) : ['emami', 'gold18', 'USD_FREE', 'AED', 'BTC', 'XAU_USD'];
    } catch {
      return ['emami', 'gold18', 'USD_FREE', 'AED', 'BTC', 'XAU_USD'];
    }
  });

  // مدال‌های وضعیت
  const [showSourcesModal, setShowSourcesModal] = useState(false);
  const [showAlertsModal, setShowAlertsModal] = useState(false);

  // متن جستجوی لحظه‌ای
  const [searchQuery, setSearchQuery] = useState('');

  // داده‌های بازار
  const [marketData, setMarketData] = useState(INITIAL_MARKET_DATA);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const AUTO_REFRESH_INTERVAL = 60; // ۱ دقیقه = ۶۰ ثانیه — بروزرسانی لحظه‌ای
  const [autoRefreshCountdown, setAutoRefreshCountdown] = useState(AUTO_REFRESH_INTERVAL);

  // سکه انتخاب‌شده برای حباب‌سنج
  const [bubbleCoinKey, setBubbleCoinKey] = useState('emami');

  // تغییر تم و همگام‌سازی با سند
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('tgju_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // ذخیره لیست علاقه‌مندی‌ها
  const handleToggleWatchlist = (key) => {
    setWatchlist(prev => {
      const next = prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key];
      localStorage.setItem('tgju_watchlist', JSON.stringify(next));
      return next;
    });
  };

  // دریافت داده‌های تازه از API و ادغام با داده‌های بازار
  const fetchLiveData = useCallback(async (showIndicator = true) => {
    if (showIndicator) setIsRefreshing(true);
    try {
      const liveRates = await getAllRates();
      
      setMarketData(prev => {
        // بروزرسانی فلزات جهانی از gold-api.com (رایگان)
        const updatedMetals = prev.globalMetals.map(metal => {
          const metalKey = metal.symbol === 'XAU' ? 'XAU' : metal.symbol === 'XAG' ? 'XAG' : metal.symbol === 'XPT' ? 'XPT' : metal.symbol === 'XPD' ? 'XPD' : null;
          if (metalKey && liveRates.metals?.[metalKey]) {
            const oldPrice = metal.price;
            const newPrice = liveRates.metals[metalKey];
            if (oldPrice && oldPrice > 0) {
              const diff = newPrice - oldPrice;
              return { ...metal, price: newPrice, change: diff, changePercent: ((diff / oldPrice) * 100) };
            }
            return { ...metal, price: newPrice };
          }
          // بروزرسانی نفت برنت از oilpriceapi.com (رایگان)
          if (metal.key === 'BRENT_CRUDE' && liveRates.oil?.brent) {
            const oldPrice = metal.price;
            const newPrice = liveRates.oil.brent;
            if (oldPrice && oldPrice > 0) {
              const diff = newPrice - oldPrice;
              return { ...metal, price: newPrice, change: diff, changePercent: ((diff / oldPrice) * 100) };
            }
            return { ...metal, price: newPrice };
          }
          // بروزرسانی مس از gold-api.com (رایگان)
          if (metal.key === 'COPPER_USD' && liveRates.metals?.HG) {
            const oldPrice = metal.price;
            const newPrice = liveRates.metals.HG;
            if (oldPrice && oldPrice > 0) {
              const diff = newPrice - oldPrice;
              return { ...metal, price: newPrice, change: diff, changePercent: ((diff / oldPrice) * 100) };
            }
            return { ...metal, price: newPrice };
          }
          return metal;
        });

        // بروزرسانی ارزها
        // اولویت با نرخ واقعی تومانی BrsApi (tomanRates) است، نه محاسبه‌ی تخمینی.
        // اگر BrsApi نرخ یک ارز را نداد، آن ردیف دست‌نخورده (آخرین مقدار شناخته‌شده) می‌ماند.
        const toman = liveRates.currencies?.tomanRates || {};
        const liveUsdFree = toman.USD_FREE || null;
        const liveUsdtRate = liveRates.coins?.usdFreeRate || toman.USD_FREE || null;

        const updatedCurrencies = prev.currencies.map(curr => {
          if (toman[curr.key] !== undefined) {
            return { ...curr, price: toman[curr.key] };
          }
          // برابری‌های غیر ایرانی (اگر BrsApi رقم تومانی نداشت) از نرخ جهانی دلار محاسبه می‌شود
          if (liveUsdFree && liveRates.currencies?.[curr.key]) {
            const rate = liveRates.currencies[curr.key];
            // برای ارزهایی که در فرمول جهانی «واحد به ازای ۱ دلار» هستند (TRY/CAD/AUD/CNY) تقسیم می‌شود
            const isDivideType = ['TRY', 'CAD', 'AUD', 'CNY'].includes(curr.key);
            return { ...curr, price: Math.round(isDivideType ? liveUsdFree / rate : liveUsdFree * rate) };
          }
          if (curr.key === 'USDT_TOMAN' && liveUsdtRate) {
            return { ...curr, price: liveUsdtRate };
          }
          return curr;
        });

        // بروزرسانی کریپتو
        const updatedCryptos = prev.cryptos.map(crypto => {
          if (liveRates.crypto?.[crypto.symbol]) {
            const newUsd = liveRates.crypto[crypto.symbol];
            return {
              ...crypto,
              priceUsd: newUsd,
              priceToman: Math.round(newUsd * liveUsdtRate)
            };
          }
          return crypto;
        });

        // بروزرسانی سکه‌ها در صورت وجود داده از سرور
        let updatedCoins = prev.goldAndCoins;
        if (liveRates.coins?.items && liveRates.coins.items.length > 0) {
          updatedCoins = prev.goldAndCoins.map(coin => {
            const matched = liveRates.coins.items.find(i => i.key === coin.key);
            if (matched && matched.price) {
              return { ...coin, price: matched.price };
            }
            return coin;
          });
        }

        // بروزرسانی نمادهای بورس تهران (از BrsApi → TSETMC)
        let updatedStockMarket = prev.stockMarket;
        if (liveRates.stocks?.symbols?.length > 0) {
          const updatedSymbols = prev.stockMarket.symbols.map(sym => {
            const matched = liveRates.stocks.symbols.find(s => s.key === sym.key);
            return matched ? { ...sym, ...matched } : sym;
          });
          updatedStockMarket = { ...prev.stockMarket, symbols: updatedSymbols };
        }

        // بروزرسانی کالاهای داخلی (میلگرد/سیمان/قیر/پتروشیمی از BrsApi → IME بورس کالا)
        let updatedCommodities = prev.commodities;
        if (liveRates.commodities?.commodities) {
          const liveByCategory = liveRates.commodities.commodities;
          updatedCommodities = { ...prev.commodities };
          Object.keys(liveByCategory).forEach(category => {
            const liveItems = liveByCategory[category] || [];
            if (liveItems.length === 0 || !prev.commodities[category]) return;
            updatedCommodities[category] = prev.commodities[category].map(item => {
              const matched = liveItems.find(i => i.key === item.key);
              return matched ? { ...item, price: matched.price, tradeDate: matched.tradeDate } : item;
            });
          });
        }

        // بروزرسانی قیمت خودرو (از ApiEco → SourceArena Car، در صورت فعال بودن سرویس پولی)
        let updatedCars = prev.cars;
        if (liveRates.cars?.cars?.length > 0) {
          updatedCars = prev.cars.map(car => {
            const matched = liveRates.cars.cars.find(c => c.key === car.key);
            return matched ? { ...car, price: matched.price } : car;
          });
        }

        return {
          ...prev,
          currencies: updatedCurrencies,
          globalMetals: updatedMetals,
          cryptos: updatedCryptos,
          goldAndCoins: updatedCoins,
          stockMarket: updatedStockMarket,
          commodities: updatedCommodities,
          cars: updatedCars
        };
      });
    } catch (e) {
      // در صورت خطا داده‌های قبلی حفظ می‌شوند
    } finally {
      if (showIndicator) setIsRefreshing(false);
      setAutoRefreshCountdown(AUTO_REFRESH_INTERVAL);
    }
  }, []);

  // بارگذاری اولیه
  useEffect(() => {
    fetchLiveData(false);
  }, [fetchLiveData]);

  // تایمر معکوس برای تازه‌سازی خودکار هر ۵ دقیقه
  useEffect(() => {
    const timer = setInterval(() => {
      setAutoRefreshCountdown(prev => {
        if (prev <= 1) {
          fetchLiveData(false);
          return AUTO_REFRESH_INTERVAL;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [fetchLiveData]);

  // دسترسی سریع به متغیرهای کلیدی
  const goldOunceUsd = marketData.globalMetals.find(m => m.key === 'XAU_USD')?.price || 3410.5;
  const freeUsdRate = marketData.currencies.find(c => c.key === 'USD_FREE')?.price || 187000;
  const gold18Price = marketData.goldAndCoins.find(g => g.key === 'gold18')?.price || 18580000;
  const goldMesghalPrice = marketData.goldAndCoins.find(g => g.key === 'goldMelted')?.price || 80480000;

  // تمام آیتم‌ها جهت دیده‌بان و جستجو
  const allMarketItems = useMemo(() => {
    return [
      ...marketData.goldAndCoins,
      ...marketData.currencies,
      ...marketData.globalMetals,
      ...marketData.cryptos
    ];
  }, [marketData]);

  // فیلتر کردن هوشمند براساس عبارت جستجوی کاربر
  const filterBySearch = (items) => {
    if (!searchQuery.trim()) return items;
    const query = searchQuery.trim().toLowerCase();
    return items.filter(item => 
      (item.name && item.name.toLowerCase().includes(query)) ||
      (item.enName && item.enName.toLowerCase().includes(query)) ||
      (item.symbol && item.symbol.toLowerCase().includes(query)) ||
      (item.key && item.key.toLowerCase().includes(query))
    );
  };

  const filteredGoldCoins = useMemo(() => filterBySearch(marketData.goldAndCoins), [marketData.goldAndCoins, searchQuery]);
  const filteredCurrencies = useMemo(() => filterBySearch(marketData.currencies), [marketData.currencies, searchQuery]);
  const filteredCryptos = useMemo(() => filterBySearch(marketData.cryptos), [marketData.cryptos, searchQuery]);
  const filteredGlobalMetals = useMemo(() => filterBySearch(marketData.globalMetals), [marketData.globalMetals, searchQuery]);

  // باز کردن مستقیم حباب‌سنج برای سکه خاص
  const handleOpenBubbleCalc = (coinKey) => {
    setBubbleCoinKey(coinKey);
    setActiveSection('bubble-calculator');
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-main)' }}>
      
      {/* هدر سایت با جستجو، ساعت، تاریخ، تغییر تم و منوی واکنش‌گرا */}
      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        onRefresh={() => fetchLiveData(true)}
        isRefreshing={isRefreshing}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        autoRefreshTime={autoRefreshCountdown}
        onOpenSourcesModal={() => setShowSourcesModal(true)}
        onOpenAlertsModal={() => setShowAlertsModal(true)}
        allMarketItems={allMarketItems}
        onSelectAsset={(id) => {
          if (['gold18', 'emami', 'bahar', 'nim', 'rob', 'gerami', 'goldMelted', 'gold24'].includes(id)) {
            setActiveSection('gold');
          } else if (['USD_FREE', 'usd', 'EUR', 'AED', 'GBP', 'TRY', 'CAD', 'AUD', 'CNY', 'USDT'].includes(id)) {
            setActiveSection('currencies');
          } else if (['BTC', 'btc', 'ETH', 'SOL', 'TON', 'DOGE', 'XRP', 'ADA'].includes(id)) {
            setActiveSection('crypto');
          } else if (['XAU_USD', 'xau', 'XAG_USD', 'OIL_BRENT', 'PLATINUM'].includes(id)) {
            setActiveSection('global-metals');
          } else if (id === 'bourse') {
            setActiveSection('bourse');
          }
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* نوار ناوبری اصلی و تب‌های دسته‌بندی */}
      <Navigation
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        watchlistCount={watchlist.length}
      />

      {/* نوار تیکر متحرک بالای صفحه */}
      <MarketTicker
        goldCoins={marketData.goldAndCoins}
        currencies={marketData.currencies}
        cryptos={marketData.cryptos}
        globalMetals={marketData.globalMetals}
      />

      {/* محتوای اصلی */}
      <main className="container" style={{ flex: 1, padding: '1rem' }}>
        
        {/* نوار وضعیت رسمی بازارها، هشدار قیمت، شفافیت و صوت */}
        <MarketStatusBanner
          onOpenSourcesModal={() => setShowSourcesModal(true)}
          onOpenAlertsModal={() => setShowAlertsModal(true)}
          goldCoins={marketData.goldAndCoins}
          currencies={marketData.currencies}
          globalMetals={marketData.globalMetals}
        />
        
        {/* دیده‌بان اختصاصی کاربر (در صورت وجود آیتم‌های ذخیره‌شده) */}
        <Watchlist
          watchlistKeys={watchlist}
          allItems={allMarketItems}
          onRemoveFromWatchlist={handleToggleWatchlist}
        />

        {/* وضعیت جستجو در صورت وجود */}
        {searchQuery.trim() && (
          <div style={{ 
            marginBottom: '1.5rem', 
            padding: '0.85rem 1.25rem', 
            background: 'var(--gold-light)', 
            border: '1px solid var(--gold-primary)', 
            borderRadius: '0.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--gold-dark)', fontWeight: 700 }}>
              🔍 نتایج جستجو برای: «{searchQuery}»
            </span>
            <button
              onClick={() => setSearchQuery('')}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--gold-dark)',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              پاک کردن فیلتر ✕
            </button>
          </div>
        )}

        {/* ۱. نمایش صفحه تابلوی زنده تمام بازارها */}
        {activeSection === 'all-markets' && (
          <div>
            {/* کارت‌های شاخص برگزیده (طلا، سکه، دلار، انس، بیت‌کوین، بورس) */}
            <HeroOverview
              goldCoins={marketData.goldAndCoins}
              currencies={marketData.currencies}
              cryptos={marketData.cryptos}
              globalMetals={marketData.globalMetals}
              stockMarket={marketData.stockMarket}
              onSelectAsset={(id) => {
                if (id === 'emami' || id === 'gold18') {
                  setBubbleCoinKey('emami');
                }
              }}
              onOpenBubbleCalc={handleOpenBubbleCalc}
              onNavigateSection={(sec) => {
                setActiveSection(sec);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* نمودار تحلیلی تعاملی */}
            <InteractiveChart
              goldCoins={marketData.goldAndCoins}
              currencies={marketData.currencies}
              cryptos={marketData.cryptos}
              globalMetals={marketData.globalMetals}
            />

            {/* جدول طلا و سکه */}
            <div id="market-tab-gold">
              <GoldCoinTable
                items={filteredGoldCoins}
                goldOunceUsd={goldOunceUsd}
                freeUsdRate={freeUsdRate}
                onOpenBubbleCalc={handleOpenBubbleCalc}
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
              />
            </div>

            {/* جدول ارزهای خارجی */}
            <div id="market-tab-currencies">
              <CurrencyTable
                items={filteredCurrencies}
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
              />
            </div>

            {/* جدول کریپتوکارنسی */}
            <div id="market-tab-crypto">
              <CryptoTable
                items={filteredCryptos}
                freeUsdRate={freeUsdRate}
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
              />
            </div>

            {/* جدول بورس تهران */}
            <div id="market-tab-bourse">
              <BourseTable stockMarket={marketData.stockMarket} />
            </div>

            {/* جدول بازار خودرو */}
            <div id="market-tab-cars">
              <CarMarketTable cars={marketData.cars} />
            </div>

            {/* جدول کالاهای پایه و صنعتی */}
            <div id="market-tab-commodities">
              <CommoditiesTable commodities={marketData.commodities} />
            </div>

            {/* جدول فلزات گرانبهای جهانی */}
            <GlobalMetalsTable
              items={filteredGlobalMetals}
              watchlist={watchlist}
              onToggleWatchlist={handleToggleWatchlist}
            />

            {/* اخبار فوری و تحولات بازار */}
            <div className="card" style={{ marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <Newspaper size={18} style={{ color: 'var(--gold-primary)' }} />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, margin: 0 }}>
                  نبض بازار و تحلیل‌های لحظه‌ای
                </h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                {marketData.marketNews.map(news => (
                  <div 
                    key={news.id} 
                    style={{ 
                      padding: '0.85rem 1rem', 
                      background: 'var(--bg-secondary)', 
                      borderRadius: '0.5rem',
                      borderRight: '3px solid var(--gold-primary)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between'
                    }}
                  >
                    <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.88rem', fontWeight: 600, lineHeight: 1.6, color: 'var(--text-primary)' }}>
                      {news.title}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      <span style={{ 
                        background: 'var(--bg-card)', 
                        padding: '0.15rem 0.45rem', 
                        borderRadius: '0.25rem',
                        fontWeight: 600,
                        color: 'var(--gold-dark)'
                      }}>
                        {news.tag}
                      </span>
                      <span>{news.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ۱.۱ بخش اختصاصی طلا و انواع سکه */}
        {activeSection === 'gold' && (
          <div>
            <HeroOverview
              goldCoins={marketData.goldAndCoins}
              currencies={marketData.currencies}
              cryptos={marketData.cryptos}
              globalMetals={marketData.globalMetals}
              stockMarket={marketData.stockMarket}
              onSelectAsset={(id) => {
                if (id === 'emami' || id === 'gold18') {
                  setBubbleCoinKey('emami');
                }
              }}
              onOpenBubbleCalc={handleOpenBubbleCalc}
              onNavigateSection={(sec) => {
                setActiveSection(sec);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <InteractiveChart
              goldCoins={marketData.goldAndCoins}
              currencies={marketData.currencies}
              cryptos={marketData.cryptos}
              globalMetals={marketData.globalMetals}
            />
            <GoldCoinTable
              items={filteredGoldCoins}
              goldOunceUsd={goldOunceUsd}
              freeUsdRate={freeUsdRate}
              onOpenBubbleCalc={handleOpenBubbleCalc}
              watchlist={watchlist}
              onToggleWatchlist={handleToggleWatchlist}
            />
            <GlobalMetalsTable
              items={filteredGlobalMetals}
              watchlist={watchlist}
              onToggleWatchlist={handleToggleWatchlist}
            />
          </div>
        )}

        {/* ۱.۲ بخش اختصاصی ارزهای آزاد و حواله */}
        {activeSection === 'currencies' && (
          <div>
            <HeroOverview
              goldCoins={marketData.goldAndCoins}
              currencies={marketData.currencies}
              cryptos={marketData.cryptos}
              globalMetals={marketData.globalMetals}
              stockMarket={marketData.stockMarket}
              onOpenBubbleCalc={handleOpenBubbleCalc}
              onNavigateSection={(sec) => {
                setActiveSection(sec);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <InteractiveChart
              goldCoins={marketData.goldAndCoins}
              currencies={marketData.currencies}
              cryptos={marketData.cryptos}
              globalMetals={marketData.globalMetals}
            />
            <CurrencyTable
              items={filteredCurrencies}
              watchlist={watchlist}
              onToggleWatchlist={handleToggleWatchlist}
            />
          </div>
        )}

        {/* ۱.۳ بخش اختصاصی ارزهای دیجیتال */}
        {activeSection === 'crypto' && (
          <div>
            <HeroOverview
              goldCoins={marketData.goldAndCoins}
              currencies={marketData.currencies}
              cryptos={marketData.cryptos}
              globalMetals={marketData.globalMetals}
              stockMarket={marketData.stockMarket}
              onOpenBubbleCalc={handleOpenBubbleCalc}
              onNavigateSection={(sec) => {
                setActiveSection(sec);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <InteractiveChart
              goldCoins={marketData.goldAndCoins}
              currencies={marketData.currencies}
              cryptos={marketData.cryptos}
              globalMetals={marketData.globalMetals}
            />
            <CryptoTable
              items={filteredCryptos}
              freeUsdRate={freeUsdRate}
              watchlist={watchlist}
              onToggleWatchlist={handleToggleWatchlist}
            />
          </div>
        )}

        {/* ۱.۴ بخش اختصاصی بورس تهران */}
        {activeSection === 'bourse' && (
          <BourseTable stockMarket={marketData.stockMarket} />
        )}

        {/* ۱.۵ بخش اختصاصی بازار خودرو */}
        {activeSection === 'cars' && (
          <CarMarketTable cars={marketData.cars} />
        )}

        {/* ۱.۶ بخش اختصاصی آهن، سیمان، قیر و پتروشیمی */}
        {activeSection === 'commodities' && (
          <CommoditiesTable commodities={marketData.commodities} />
        )}

        {/* ۱.۷ بخش اختصاصی انس جهانی، نقره و نفت */}
        {activeSection === 'global-metals' && (
          <div>
            <HeroOverview
              goldCoins={marketData.goldAndCoins}
              currencies={marketData.currencies}
              cryptos={marketData.cryptos}
              globalMetals={marketData.globalMetals}
              stockMarket={marketData.stockMarket}
              onOpenBubbleCalc={handleOpenBubbleCalc}
              onNavigateSection={(sec) => {
                setActiveSection(sec);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <InteractiveChart
              goldCoins={marketData.goldAndCoins}
              currencies={marketData.currencies}
              cryptos={marketData.cryptos}
              globalMetals={marketData.globalMetals}
            />
            <GlobalMetalsTable
              items={filteredGlobalMetals}
              watchlist={watchlist}
              onToggleWatchlist={handleToggleWatchlist}
            />
          </div>
        )}

        {/* ۱.۸ بخش اختصاصی نمودارها و تحلیل تکنیکال */}
        {activeSection === 'chart' && (
          <div>
            <InteractiveChart
              goldCoins={marketData.goldAndCoins}
              currencies={marketData.currencies}
              cryptos={marketData.cryptos}
              globalMetals={marketData.globalMetals}
            />
            <ArbitrageRadar
              goldCoins={marketData.goldAndCoins}
              currencies={marketData.currencies}
              globalMetals={marketData.globalMetals}
            />
          </div>
        )}

        {/* ۱.۹ بخش اختصاصی دیده‌بان من */}
        {activeSection === 'watchlist' && (
          <div>
            <div className="mb-5 p-4 sm:p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500 font-bold">
                  ★
                </div>
                <div>
                  <h2 className="text-base font-black text-[var(--text-primary)]">دیده‌بان اختصاصی دارایی‌های من</h2>
                  <p className="text-xs text-[var(--text-muted)]">نمادهای برگزیده برای پایش سریع نوسانات بازار</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 text-xs font-bold font-mono">
                  {toPersian(watchlist.length)} نماد در دیده‌بان
                </span>
              </div>
            </div>

            {/* حالت دیده‌بان خالی با دکمه‌های افزودن سریع */}
            {watchlist.length === 0 && (
              <div className="p-8 rounded-2xl bg-[var(--bg-card)] border border-dashed border-[var(--border-color)] text-center my-6">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto mb-3 text-2xl">
                  ★
                </div>
                <h3 className="text-sm sm:text-base font-black text-[var(--text-primary)] mb-1">
                  دیده‌بان شما هنوز خالی است
                </h3>
                <p className="text-xs text-[var(--text-muted)] max-w-md mx-auto mb-5 leading-relaxed">
                  می‌توانید با کلیک روی آیکون ستاره (★) در کنار هر دارایی در جداول بازار، آن را به دیده‌بان شخصی خود اضافه کنید تا تغییرات لحظه‌ای آن را بدون زحمت رصد نمایید.
                </p>

                <div className="text-xs font-bold text-[var(--text-secondary)] mb-3">افزودن سریع نمادهای شاخص:</div>
                <div className="flex flex-wrap items-center justify-center gap-2 max-w-lg mx-auto">
                  {[
                    { key: 'gold18', label: '+ طلای ۱۸ عیار' },
                    { key: 'emami', label: '+ سکه امامی' },
                    { key: 'USD_FREE', label: '+ دلار آزاد' },
                    { key: 'USDT', label: '+ تتر' },
                    { key: 'BTC', label: '+ بیت‌کوین' },
                    { key: 'XAU_USD', label: '+ انس جهانی طلا' }
                  ].map(btn => (
                    <button
                      key={btn.key}
                      onClick={() => handleToggleWatchlist(btn.key)}
                      className="px-3 py-1.5 rounded-xl bg-[var(--bg-secondary)] hover:bg-amber-500 hover:text-slate-950 text-xs font-bold text-[var(--text-primary)] border border-[var(--border-color)] transition-all cursor-pointer"
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            {/* جدول اقلام طلا در دیده‌بان */}
            {filteredGoldCoins.filter(i => watchlist.includes(i.key)).length > 0 && (
              <GoldCoinTable
                items={filteredGoldCoins.filter(i => watchlist.includes(i.key))}
                goldOunceUsd={goldOunceUsd}
                freeUsdRate={freeUsdRate}
                onOpenBubbleCalc={handleOpenBubbleCalc}
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
              />
            )}

            {/* جدول اقلام ارز در دیده‌بان */}
            {filteredCurrencies.filter(i => watchlist.includes(i.key)).length > 0 && (
              <CurrencyTable
                items={filteredCurrencies.filter(i => watchlist.includes(i.key))}
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
              />
            )}

            {/* جدول کریپتو در دیده‌بان */}
            {filteredCryptos.filter(i => watchlist.includes(i.key)).length > 0 && (
              <CryptoTable
                items={filteredCryptos.filter(i => watchlist.includes(i.key))}
                freeUsdRate={freeUsdRate}
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
              />
            )}

            {/* جدول فلزات جهانی در دیده‌بان */}
            {filteredGlobalMetals.filter(i => watchlist.includes(i.key)).length > 0 && (
              <GlobalMetalsTable
                items={filteredGlobalMetals.filter(i => watchlist.includes(i.key))}
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
              />
            )}
          </div>
        )}

        {/* ۲. بخش مدیریت و ارزیابی سبد دارایی شخصی (Portfolio) */}
        {activeSection === 'portfolio' && (
          <PortfolioTracker
            goldCoins={marketData.goldAndCoins}
            currencies={marketData.currencies}
            cryptos={marketData.cryptos}
            globalMetals={marketData.globalMetals}
          />
        )}

        {/* ۳. رادار ارزندگی، دلار ضمنی طلا و آربیتراژ */}
        {activeSection === 'arbitrage-radar' && (
          <ArbitrageRadar
            goldCoins={marketData.goldAndCoins}
            currencies={marketData.currencies}
            globalMetals={marketData.globalMetals}
          />
        )}

        {/* ۴. بخش تخصصی حباب‌سنج سکه و ابزارها */}
        {(activeSection === 'bubble-calculator' || activeSection === 'tools') && (
          <CoinBubbleCalculator
            goldCoins={marketData.goldAndCoins}
            goldOunceUsd={goldOunceUsd}
            freeUsdRate={freeUsdRate}
            initialCoin={bubbleCoinKey}
          />
        )}

        {/* ۵. بخش ماشین‌حساب فاکتور و اجرت طلا */}
        {activeSection === 'gold-calculator' && (
          <GoldInvoiceCalculator
            gold18Price={gold18Price}
          />
        )}

        {/* ۶. بخش تبدیل‌گر جامع دارایی‌ها */}
        {activeSection === 'converter' && (
          <MultiConverter
            goldCoins={marketData.goldAndCoins}
            currencies={marketData.currencies}
            cryptos={marketData.cryptos}
            globalMetals={marketData.globalMetals}
          />
        )}

        {/* ۷. بخش تبدیل عیار و مثقال */}
        {activeSection === 'karat-calculator' && (
          <KaratConverter
            gold18Price={gold18Price}
            goldMesghalPrice={goldMesghalPrice}
          />
        )}

      </main>

      {/* مدال شفافیت مراجع رسمی و فرمول‌ها */}
      <SourcesModal
        isOpen={showSourcesModal}
        onClose={() => setShowSourcesModal(false)}
      />

      {/* مدال تنظیم هشدارهای قیمت */}
      <PriceAlertsModal
        isOpen={showAlertsModal}
        onClose={() => setShowAlertsModal(false)}
        goldCoins={marketData.goldAndCoins}
        currencies={marketData.currencies}
        cryptos={marketData.cryptos}
        globalMetals={marketData.globalMetals}
      />

      {/* فوتر استاندارد با تعاریف اوزان و شفافیت */}
      <Footer onOpenSourcesModal={() => setShowSourcesModal(true)} />

      {/* نوار ناوبری اختصاصی و چابک برای موبایل */}
      <MobileBottomNav
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onOpenAlertsModal={() => setShowAlertsModal(true)}
        onOpenSourcesModal={() => setShowSourcesModal(true)}
        watchlistCount={watchlist.length}
      />

    </div>
  );
}

