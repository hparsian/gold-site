import { useState, useEffect, useRef } from 'react';
import { 
  Sun, 
  Moon, 
  RefreshCw, 
  Search, 
  Coins, 
  Clock, 
  Calendar,
  ShieldCheck, 
  Bell, 
  Volume2, 
  VolumeX,
  X,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Sparkles,
  Command
} from 'lucide-react';
import { formatJalaliDate, formatTime, formatPrice, formatPercent, toPersian } from '../utils';
import { soundManager } from '../utils/audio';

export default function Header({ 
  theme, 
  toggleTheme, 
  onRefresh, 
  isRefreshing, 
  searchQuery, 
  setSearchQuery,
  autoRefreshTime = 30,
  onOpenSourcesModal,
  onOpenAlertsModal,
  allMarketItems = [],
  onSelectAsset
}) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const searchInputRef = useRef(null);

  // بروزرسانی زمان زنده هر ثانیه
  useEffect(() => {
    const timer = setInterval(() => setCurrentDate(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // کلید میانبر جستجو (Ctrl+K یا /)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowMobileSearch(true);
        setTimeout(() => searchInputRef.current?.focus(), 100);
      }
      if (e.key === 'Escape') {
        setSearchFocused(false);
        setShowMobileSearch(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleToggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    soundManager.setSoundEnabled(nextState);
    if (nextState) {
      soundManager.playUpTick();
    }
  };

  // نتایج جستجوی زنده در هدر
  const searchResults = searchQuery.trim().length > 0 
    ? allMarketItems.filter(item => 
        (item.name && item.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.enName && item.enName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.symbol && item.symbol.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.key && item.key.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 6)
    : [];

  return (
    <header className="sticky top-0 z-50 bg-[#0f172a] text-white border-b border-slate-800 shadow-lg backdrop-blur-md bg-opacity-95 transition-all">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-5">
        
        {/* ردیف اصلی هدر */}
        <div className="flex items-center justify-between h-16 gap-3">
          
          {/* لوگو و عنوان برند */}
          <div className="flex items-center gap-3 flex-shrink-0 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-yellow-600 flex items-center justify-center shadow-md shadow-amber-500/20 text-slate-950 font-bold transform hover:rotate-6 transition-transform">
              <Coins size={22} strokeWidth={2.4} />
            </div>
            
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-1">
                  طلا و ارز <span className="text-amber-400">پلاس</span>
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block"></span>
                  زنده
                </span>
              </div>
              <span className="hidden md:block text-[11px] text-slate-400 font-normal">
                مرجع لحظه‌ای قیمت طلا، سکه، ارز آزاد، بورس و ابزارهای مالی
              </span>
            </div>
          </div>

          {/* فیلد جستجوی دسکتاپ */}
          <div className="hidden lg:block relative flex-1 max-w-md mx-4">
            <div className={`relative flex items-center rounded-xl transition-all duration-200 ${
              searchFocused 
                ? 'bg-slate-800/90 ring-2 ring-amber-400/50 shadow-inner' 
                : 'bg-slate-800/60 hover:bg-slate-800/80 border border-slate-700/60'
            }`}>
              <Search 
                size={16} 
                className={`mr-3 ml-2 transition-colors ${searchFocused ? 'text-amber-400' : 'text-slate-400'}`} 
              />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 250)}
                placeholder="جستجوی طلا، سکه امامی، دلار، تتر، خودرو، بورس..."
                className="w-full bg-transparent text-sm py-2 px-1 text-slate-100 placeholder-slate-400 focus:outline-none"
              />
              
              {searchQuery ? (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="p-1.5 ml-2 text-slate-400 hover:text-white rounded-lg"
                  title="پاک کردن"
                >
                  <X size={14} />
                </button>
              ) : (
                <div className="ml-2.5 px-2 py-0.5 rounded bg-slate-700/60 text-[10px] text-slate-400 border border-slate-600/40 hidden xl:flex items-center gap-1 select-none">
                  <Command size={10} />
                  <span>K</span>
                </div>
              )}
            </div>

            {/* نتایج زنده جستجو شناور در زیر اینپوت */}
            {searchFocused && searchResults.length > 0 && (
              <div className="absolute top-full right-0 left-0 mt-2 bg-slate-900 border border-slate-700/80 rounded-xl shadow-2xl overflow-hidden z-50 divide-y divide-slate-800/80 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="p-2 bg-slate-800/50 text-[11px] text-slate-400 font-bold flex items-center justify-between">
                  <span>یافته‌های سریع بازار ({toPersian(searchResults.length)})</span>
                  <span className="text-amber-400">کلیک برای نمایش</span>
                </div>
                {searchResults.map((item) => {
                  const isPositive = (item.changePercent || 0) > 0;
                  const isNegative = (item.changePercent || 0) < 0;
                  const price = item.priceUsd ? item.priceUsd : item.price;
                  const unit = item.priceUsd ? 'دلار' : (item.unit || 'تومان');
                  
                  return (
                    <div
                      key={item.key || item.name}
                      onClick={() => {
                        if (onSelectAsset) onSelectAsset(item.key);
                        setSearchQuery(item.name);
                        setSearchFocused(false);
                      }}
                      className="p-2.5 px-3 hover:bg-slate-800 flex items-center justify-between cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center text-amber-400 border border-slate-700">
                          <Coins size={14} />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-100">{item.name}</div>
                          <div className="text-[10px] text-slate-400">{item.category || item.enName || 'بازار آزاد'}</div>
                        </div>
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-black text-amber-400 font-mono">
                          {formatPrice(price)} <span className="text-[10px] font-normal text-slate-300">{unit}</span>
                        </div>
                        <div className={`text-[10px] font-bold ${isPositive ? 'text-emerald-400' : isNegative ? 'text-rose-400' : 'text-slate-400'}`}>
                          {formatPercent(item.changePercent)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* ابزارها و دکمه‌های کنترل */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            
            {/* دکمه جستجو در موبایل */}
            <button
              onClick={() => setShowMobileSearch(!showMobileSearch)}
              className="lg:hidden p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700/50"
              title="جستجو در بازار"
            >
              <Search size={18} />
            </button>

            {/* ساعت و تاریخ زنده شمسی */}
            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/70 border border-slate-700/60 text-xs">
              <div className="flex items-center gap-1 text-slate-300">
                <Calendar size={13} className="text-amber-400" />
                <span className="font-medium">{formatJalaliDate(currentDate)}</span>
              </div>
              <span className="text-slate-600">|</span>
              <div className="flex items-center gap-1 text-amber-400 font-mono font-bold">
                <Clock size={13} />
                <span>{formatTime(currentDate)}</span>
              </div>
            </div>

            {/* دکمه بروزرسانی زنده همراه با شمارنده */}
            <button
              onClick={onRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950 font-bold text-xs shadow-md shadow-amber-500/20 transition-all"
              title="بروزرسانی داده‌های زنده بازار"
            >
              <RefreshCw size={14} className={isRefreshing ? 'animate-spin' : ''} />
              <span className="hidden sm:inline">بروزرسانی</span>
              <span className="px-1.5 py-0.2 rounded-md bg-slate-950/20 text-slate-900 font-mono text-[11px]">
                {toPersian(autoRefreshTime)}s
              </span>
            </button>

            {/* دکمه هشدارهای قیمتی */}
            <button
              onClick={onOpenAlertsModal}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-amber-400 transition-colors border border-slate-700/50 relative"
              title="تنظیم هشدارهای هوشمند قیمتی"
            >
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-400"></span>
            </button>

            {/* کلید صدا */}
            <button
              onClick={handleToggleSound}
              className={`p-2 rounded-xl border transition-all ${
                soundEnabled 
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-400' 
                  : 'bg-slate-800/80 hover:bg-slate-700 border-slate-700/50 text-slate-400 hover:text-white'
              }`}
              title={soundEnabled ? 'صوت تغییرات فعال است' : 'فعال‌سازی صوت لحظه‌ای نوسان'}
            >
              {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>

            {/* دکمه تغییر تم شب / روز */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-amber-400 transition-colors border border-slate-700/50"
              title={theme === 'dark' ? 'تغییر به تم روشن' : 'تغییر به تم تاریک'}
            >
              {theme === 'dark' ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
            </button>

            {/* دکمه شفافیت و منابع */}
            <button
              onClick={onOpenSourcesModal}
              className="hidden sm:flex items-center gap-1 px-2.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700/50 text-xs font-semibold"
              title="مشاهده منابع قیمت‌ها و استانداردهای حباب"
            >
              <ShieldCheck size={15} className="text-emerald-400" />
              <span className="hidden md:inline">منابع معتبر</span>
            </button>

          </div>

        </div>

        {/* فیلد جستجوی باز شونده در موبایل */}
        {showMobileSearch && (
          <div className="lg:hidden py-2.5 pb-3 border-t border-slate-800 animate-in slide-in-from-top-2 duration-150">
            <div className="relative flex items-center rounded-xl bg-slate-800 border border-slate-700 px-3 py-1.5">
              <Search size={16} className="text-amber-400 mr-1 ml-2" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجوی طلا، سکه، دلار، تتر، خودرو..."
                className="w-full bg-transparent text-xs py-1 text-slate-100 placeholder-slate-400 focus:outline-none"
              />
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setShowMobileSearch(false);
                }}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            {/* لیست نتایج جستجو در موبایل */}
            {searchResults.length > 0 && (
              <div className="mt-2 bg-slate-900 rounded-xl border border-slate-800 divide-y divide-slate-800">
                {searchResults.map((item) => (
                  <div
                    key={item.key || item.name}
                    onClick={() => {
                      if (onSelectAsset) onSelectAsset(item.key);
                      setSearchQuery(item.name);
                      setShowMobileSearch(false);
                    }}
                    className="p-2.5 flex items-center justify-between text-xs"
                  >
                    <span className="font-bold text-slate-200">{item.name}</span>
                    <span className="font-bold text-amber-400 font-mono">
                      {formatPrice(item.price || item.priceUsd)} {item.priceUsd ? '$' : 'تومان'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </header>
  );
}
