import { useState, useEffect } from 'react';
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
  X
} from 'lucide-react';
import { formatJalaliDate, formatTime, toPersian } from '../utils';
import { soundManager } from '../utils/audio';

export default function Header({ 
  theme, 
  toggleTheme, 
  onRefresh, 
  isRefreshing, 
  searchQuery, 
  setSearchQuery,
  autoRefreshTime,
  onOpenSourcesModal,
  onOpenAlertsModal
}) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  // بروزرسانی زمان هر ثانیه
  useEffect(() => {
    const timer = setInterval(() => setCurrentDate(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleToggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    soundManager.setSoundEnabled(nextState);
    if (nextState) {
      soundManager.playUpTick();
    }
  };

  return (
    <header 
      className="sticky top-0 z-40 transition-colors duration-200" 
      style={{ 
        background: 'var(--header-bg)', 
        color: 'var(--header-text)', 
        borderBottom: '1px solid var(--border-color)', 
        boxShadow: '0 2px 12px rgba(0,0,0,0.12)' 
      }}
    >
      <div className="container py-2.5 px-3 sm:px-4">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          
          {/* لوگو و نام برند */}
          <div className="flex items-center gap-2.5 sm:gap-3 flex-shrink-0">
            <div style={{ 
              width: '38px', 
              height: '38px', 
              borderRadius: '0.65rem', 
              background: 'linear-gradient(135deg, #d4af37 0%, #b89628 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 3px 10px rgba(212, 175, 55, 0.35)',
              color: '#0f172a',
              flexShrink: 0
            }}>
              <Coins size={20} strokeWidth={2.5} />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base sm:text-lg font-extrabold tracking-tight text-white">
                  طلا و ارز <span style={{ color: '#facc15' }}>پلاس</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <span className="live-pulse"></span>
                  زنده
                </span>
              </div>
              <p className="hidden md:block text-[11px] text-slate-400 leading-none mt-0.5">
                مرجع لحظه‌ای قیمت طلا، سکه، ارز، بورس و خودرو
              </p>
            </div>
          </div>

          {/* فیلد جستجوی زنده (دسکتاپ و تبلت) */}
          <div className="hidden sm:block relative flex-1 max-w-xs md:max-w-sm lg:max-w-md mx-2">
            <Search 
              size={15} 
              style={{ 
                position: 'absolute', 
                right: '0.85rem', 
                top: '50%', 
                transform: 'translateY(-50%)', 
                color: searchFocused ? '#facc15' : '#94a3b8',
                pointerEvents: 'none'
              }} 
            />
            <input 
              id="global-market-search"
              type="text"
              placeholder="جستجوی سکه، دلار، طلا، تتر، خودرو، بورس..."
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.45rem 2.2rem 0.45rem 2rem',
                fontSize: '0.82rem',
                background: searchFocused ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.08)',
                color: '#ffffff',
                border: searchFocused ? '1px solid #facc15' : '1px solid rgba(255, 255, 255, 0.16)',
                borderRadius: '0.55rem',
                outline: 'none',
                transition: 'all 0.2s ease',
                marginBottom: 0
              }}
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                style={{
                  position: 'absolute',
                  left: '0.5rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: '#94a3b8',
                  fontSize: '0.75rem',
                  padding: '0.2rem',
                  cursor: 'pointer'
                }}
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* ابزارهای کاربردی هدر: تاریخ و ساعت، رفرش، هشدارها، مراجع، صوت، تم */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            
            {/* تاریخ و ساعت زنده شمسی */}
            <div className="hidden lg:flex flex-col items-end text-[11px] text-slate-300 px-2.5 py-1 bg-white/5 rounded-lg border border-white/10">
              <div className="flex items-center gap-1">
                <Calendar size={11} className="text-yellow-400" />
                <span className="font-semibold">{formatJalaliDate(currentDate)}</span>
              </div>
              <div className="flex items-center gap-1 text-slate-400 font-mono" style={{ direction: 'ltr' }}>
                <Clock size={10} />
                <span>{formatTime(currentDate)}</span>
              </div>
            </div>

            {/* دکمه هشدارهای قیمت */}
            {onOpenAlertsModal && (
              <button
                onClick={onOpenAlertsModal}
                title="تنظیم هشدارهای نوسان قیمت"
                className="p-1.5 sm:p-2 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 hover:text-yellow-400 border border-white/10 transition-all flex items-center gap-1 text-xs"
              >
                <Bell size={15} />
                <span className="hidden xl:inline text-[11px]">هشدارها</span>
              </button>
            )}

            {/* دکمه مراجع رسمی و شفافیت */}
            {onOpenSourcesModal && (
              <button
                onClick={onOpenSourcesModal}
                title="مشاهده مراجع و استانداردهای رسمی نرخ‌گذاری"
                className="p-1.5 sm:p-2 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 hover:text-yellow-400 border border-white/10 transition-all flex items-center gap-1 text-xs"
              >
                <ShieldCheck size={15} className="text-emerald-400" />
                <span className="hidden xl:inline text-[11px]">منابع رسمی</span>
              </button>
            )}

            {/* دکمه فعال/غیرفعال‌سازی صوت تغییرات */}
            <button
              onClick={handleToggleSound}
              title={soundEnabled ? 'صوت تغییر قیمت فعال است' : 'صوت تغییر قیمت خاموش است'}
              className={`p-1.5 sm:p-2 rounded-lg border transition-all ${
                soundEnabled 
                  ? 'bg-yellow-400/20 text-yellow-400 border-yellow-400/40' 
                  : 'bg-white/5 hover:bg-white/15 text-slate-400 border-white/10'
              }`}
            >
              {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>

            {/* دکمه تازه‌سازی خودکار نرخ‌ها */}
            <button
              id="refresh-rates-btn"
              onClick={onRefresh}
              title={`تازه‌سازی خودکار هر ${toPersian(autoRefreshTime)} ثانیه`}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all"
              style={{
                background: 'rgba(250, 204, 21, 0.12)',
                color: '#facc15',
                border: '1px solid rgba(200, 160, 20, 0.35)',
                cursor: 'pointer'
              }}
            >
              <RefreshCw size={13} className={isRefreshing ? 'spin-anim' : ''} style={{ animation: isRefreshing ? 'spin 1s linear infinite' : 'none' }} />
              <span className="text-[11px] font-mono">{toPersian(autoRefreshTime)}ث</span>
            </button>

            {/* تغییر تم شب/روز */}
            <button
              id="theme-toggle-btn"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'حالت روشن' : 'حالت تاریک'}
              className="p-1.5 sm:p-2 rounded-lg bg-white/10 text-white border border-white/15 hover:bg-white/20 transition-all"
            >
              {theme === 'dark' ? <Sun size={15} className="text-yellow-400" /> : <Moon size={15} />}
            </button>

          </div>
        </div>

        {/* فیلد جستجوی سریع موبایل */}
        <div className="sm:hidden mt-2 relative">
          <Search 
            size={14} 
            style={{ 
              position: 'absolute', 
              right: '0.75rem', 
              top: '50%', 
              transform: 'translateY(-50%)', 
              color: '#94a3b8',
              pointerEvents: 'none'
            }} 
          />
          <input 
            type="text"
            placeholder="جستجوی سریع سکه، طلا، دلار، خودرو، بورس..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '0.45rem 2rem 0.45rem 1.8rem',
              fontSize: '0.78rem',
              background: 'rgba(255, 255, 255, 0.08)',
              color: '#ffffff',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '0.5rem',
              outline: 'none',
              marginBottom: 0
            }}
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              style={{
                position: 'absolute',
                left: '0.5rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: '#94a3b8',
                fontSize: '0.75rem',
                padding: '0.2rem',
                cursor: 'pointer'
              }}
            >
              <X size={13} />
            </button>
          )}
        </div>

      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </header>
  );
}
