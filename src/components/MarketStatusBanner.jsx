import { useState, useEffect } from 'react';
import { 
  Building2, 
  Globe2, 
  Landmark, 
  Volume2, 
  VolumeX, 
  ShieldCheck, 
  Bell, 
  Copy, 
  Check, 
  Clock, 
  Share2
} from 'lucide-react';
import { soundManager } from '../utils/audio';
import { formatPrice, toPersian } from '../utils';

export default function MarketStatusBanner({ 
  onOpenSourcesModal, 
  onOpenAlertsModal,
  goldCoins = [],
  currencies = [],
  globalMetals = []
}) {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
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

  // بررسی وضعیت بازارهای مختلف بر اساس ساعت رسمی ایران
  const getTehranMarketStatus = () => {
    const day = time.getDay(); // 0: یکشنبه, 5: جمعه, 6: شنبه
    const hour = time.getHours();
    const minute = time.getMinutes();
    const currentMin = hour * 60 + minute;
    const openMin = 10 * 60 + 30; // 10:30
    const closeMin = 19 * 60; // 19:00

    if (day === 5) {
      return { status: 'closed', label: 'جمعه - بازار فیزیکی تعطیل', color: 'bg-amber-500 text-amber-500' };
    }
    if (currentMin >= openMin && currentMin <= closeMin) {
      return { status: 'open', label: 'بازار فیزیکی تهران: باز و فعال', color: 'bg-emerald-500 text-emerald-500' };
    }
    if (currentMin < openMin) {
      const remainingMins = openMin - currentMin;
      const h = Math.floor(remainingMins / 60);
      const m = remainingMins % 60;
      return { 
        status: 'pending', 
        label: `گشایش در ${h > 0 ? toPersian(h) + ' ساعت و ' : ''}${toPersian(m)} دقیقه`, 
        color: 'bg-sky-500 text-sky-500' 
      };
    }
    return { status: 'closed', label: 'بازار فیزیکی تهران: پایان معاملات', color: 'bg-slate-400 text-slate-400' };
  };

  const getGlobalMarketStatus = () => {
    const day = time.getDay();
    if (day === 6 || day === 0) {
      return { status: 'closed', label: 'انس جهانی: تعطیلات هفتگی', color: 'bg-slate-400 text-slate-400' };
    }
    return { status: 'open', label: 'انس جهانی: فعال ۲۴ ساعته', color: 'bg-emerald-500 text-emerald-500' };
  };

  const getNimaMarketStatus = () => {
    const day = time.getDay();
    const hour = time.getHours();
    if (day === 5 || day === 4) {
      return { status: 'closed', label: 'سامانه نیما: تعطیل', color: 'bg-slate-400 text-slate-400' };
    }
    if (hour >= 9 && hour < 17) {
      return { status: 'open', label: 'مرکز مبادله: فعال', color: 'bg-emerald-500 text-emerald-500' };
    }
    return { status: 'closed', label: 'مرکز مبادله: بسته', color: 'bg-slate-400 text-slate-400' };
  };

  const tehran = getTehranMarketStatus();
  const global = getGlobalMarketStatus();
  const nima = getNimaMarketStatus();

  // کپی خلاصه نرخ‌ها برای پیام‌رسان‌ها
  const handleCopySummary = () => {
    const emami = goldCoins.find(c => c.key === 'emami')?.price || 0;
    const gold18 = goldCoins.find(c => c.key === 'gold18')?.price || 0;
    const usd = currencies.find(c => c.key === 'USD_FREE')?.price || 0;
    const ounce = globalMetals.find(m => m.key === 'XAU_USD')?.price || 0;

    const summaryText = `📢 آخرین مظنه بازار طلا و ارز پلاس
🗓 ${time.toLocaleDateString('fa-IR')} - ساعت ${time.toLocaleTimeString('fa-IR')}

🪙 سکه امامی: ${formatPrice(emami)} تومان
✨ طلای ۱۸ عیار: ${formatPrice(gold18)} تومان
💵 دلار آزاد تهران: ${formatPrice(usd)} تومان
🌐 انس جهانی طلا: ${formatPrice(ounce, 2)} دلار

🔍 سامانه لحظه‌ای طلا و ارز پلاس`;

    navigator.clipboard.writeText(summaryText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] p-3 sm:p-3.5 mb-6 shadow-xs flex flex-wrap items-center justify-between gap-3">
      
      {/* نشانگرهای وضعیت بازارها */}
      <div className="flex items-center flex-wrap gap-2.5 sm:gap-4 text-xs font-semibold">
        
        {/* بازار تهران */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--bg-secondary)] text-[var(--text-primary)]">
          <span className={`w-2 h-2 rounded-full ${tehran.status === 'open' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`}></span>
          <Building2 size={13} className="text-amber-500" />
          <span>{tehran.label}</span>
        </div>

        {/* انس جهانی */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--bg-secondary)] text-[var(--text-secondary)] hidden sm:flex">
          <span className={`w-2 h-2 rounded-full ${global.status === 'open' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`}></span>
          <Globe2 size={13} className="text-sky-500" />
          <span>{global.label}</span>
        </div>

        {/* سامانه نیما / مرکز مبادله */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--bg-secondary)] text-[var(--text-secondary)] hidden md:flex">
          <Landmark size={13} className="text-slate-400" />
          <span>{nima.label}</span>
        </div>

      </div>

      {/* ابزارهای سریع */}
      <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
        
        {/* دکمه کپی خلاصه نرخ‌ها */}
        <button
          onClick={handleCopySummary}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
            copied 
              ? 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30' 
              : 'bg-[var(--bg-secondary)] hover:bg-amber-500/15 text-[var(--text-secondary)] hover:text-amber-500 border-transparent hover:border-amber-500/30'
          }`}
          title="کپی متن خلاصه قیمت‌ها برای اشتراک در تلگرام، ایتا و واتساپ"
        >
          {copied ? <Check size={13} /> : <Share2 size={13} />}
          <span>{copied ? 'کپی شد!' : 'اشتراک مظنه'}</span>
        </button>

        {/* دکمه تنظیم هشدار قیمت */}
        <button
          onClick={onOpenAlertsModal}
          className="px-3 py-1.5 rounded-lg bg-[var(--bg-secondary)] hover:bg-amber-500/15 text-[var(--text-secondary)] hover:text-amber-500 border border-transparent hover:border-amber-500/30 text-xs font-bold transition-all"
        >
          <Bell size={13} />
          <span className="hidden sm:inline">هشدار قیمت</span>
        </button>

        {/* مراجع نرخ و اصالت */}
        <button
          onClick={onOpenSourcesModal}
          className="px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/20 text-xs font-bold transition-all"
        >
          <ShieldCheck size={13} />
          <span>مراجع معتبر</span>
        </button>

      </div>

    </div>
  );
}
