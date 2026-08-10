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
  const [autoRefreshCountdown, setAutoRefreshCountdown] = useState(30);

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
        // بروزرسانی فلزات جهانی
        const updatedMetals = prev.globalMetals.map(metal => {
          if (metal.symbol === 'XAU' && liveRates.metals?.XAU) {
            const oldPrice = metal.price;
            const newPrice = liveRates.metals.XAU;
            const diff = newPrice - oldPrice;
            return { ...metal, price: newPrice, change: diff, changePercent: ((diff / oldPrice) * 100) };
          }
          if (metal.symbol === 'XAG' && liveRates.metals?.XAG) {
            const oldPrice = metal.price;
            const newPrice = liveRates.metals.XAG;
            const diff = newPrice - oldPrice;
            return { ...metal, price: newPrice, change: diff, changePercent: ((diff / oldPrice) * 100) };
          }
          return metal;
        });

        // بروزرسانی ارزها
        const liveUsdtRate = liveRates.coins?.usdtRate || 93800;
        const liveUsdFree = liveUsdtRate > 1000 ? Math.round(liveUsdtRate - 300) : 93500;

        const updatedCurrencies = prev.currencies.map(curr => {
          if (curr.key === 'USD_FREE') {
            return { ...curr, price: liveUsdFree };
          }
          if (curr.key === 'USDT_TOMAN') {
            return { ...curr, price: liveUsdtRate };
          }
          if (curr.key === 'AED') {
            return { ...curr, price: Math.round(liveUsdFree / 3.6725) };
          }
          if (curr.key === 'EUR' && liveRates.currencies?.EUR) {
            return { ...curr, price: Math.round(liveUsdFree * liveRates.currencies.EUR) };
          }
          if (curr.key === 'GBP' && liveRates.currencies?.GBP) {
            return { ...curr, price: Math.round(liveUsdFree * liveRates.currencies.GBP) };
          }
          if (curr.key === 'TRY' && liveRates.currencies?.TRY) {
            return { ...curr, price: Math.round(liveUsdFree / liveRates.currencies.TRY) };
          }
          if (curr.key === 'CAD' && liveRates.currencies?.CAD) {
            return { ...curr, price: Math.round(liveUsdFree / liveRates.currencies.CAD) };
          }
          if (curr.key === 'AUD' && liveRates.currencies?.AUD) {
            return { ...curr, price: Math.round(liveUsdFree / liveRates.currencies.AUD) };
          }
          if (curr.key === 'CNY' && liveRates.currencies?.CNY) {
            return { ...curr, price: Math.round(liveUsdFree / liveRates.currencies.CNY) };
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

        return {
          ...prev,
          currencies: updatedCurrencies,
          globalMetals: updatedMetals,
          cryptos: updatedCryptos,
          goldAndCoins: updatedCoins
        };
      });
    } catch (e) {
      // در صورت خطا داده‌های قبلی حفظ می‌شوند
    } finally {
      if (showIndicator) setIsRefreshing(false);
      setAutoRefreshCountdown(30);
    }
  }, []);

  // بارگذاری اولیه
  useEffect(() => {
    fetchLiveData(false);
  }, [fetchLiveData]);

  // تایمر معکوس برای تازه‌سازی خودکار و ایجاد نوسانات ملایم زنده
  useEffect(() => {
    const timer = setInterval(() => {
      setAutoRefreshCountdown(prev => {
        if (prev <= 1) {
          fetchLiveData(false);
          return 30;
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
      />

      {/* نوار ناوبری اصلی و تب‌های دسته‌بندی */}
      <Navigation
        activeSection={activeSection}
        setActiveSection={setActiveSection}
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

    </div>
  );
}

