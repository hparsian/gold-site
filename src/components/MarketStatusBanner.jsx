import { useState, useEffect } from 'react';
import { 
  Building2, 
  Globe2, 
  Landmark, 
  Volume2, 
  VolumeX, 
  ShieldCheck, 
  Bell, 
  Share2, 
  Copy, 
  Check, 
  Layers, 
  Clock, 
  AlertCircle,
  TrendingUp,
  Sparkles,
  Info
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
      return { status: 'closed', label: 'جمعه - بازار فیزیکی تعطیل (معاملات غیررسمی)', color: '#f59e0b' };
    }
    if (currentMin >= openMin && currentMin <= closeMin) {
      return { status: 'open', label: 'بازار فیزیکی تهران: باز و فعال', color: '#22c55e' };
    }
    if (currentMin < openMin) {
      const remainingMins = openMin - currentMin;
      const h = Math.floor(remainingMins / 60);
      const m = remainingMins % 60;
      return { 
        status: 'pending', 
        label: `بازار تهران: گشایش در ${h > 0 ? toPersian(h) + ' ساعت و ' : ''}${toPersian(m)} دقیقه دیگر`, 
        color: '#3b82f6' 
      };
    }
    return { status: 'closed', label: 'بازار تهران: پایان ساعت معاملات رسمی', color: '#94a3b8' };
  };

  const getGlobalMarketStatus = () => {
    const day = time.getDay();
    // انس جهانی شنبه و یکشنبه بسته است
    if (day === 6 || day === 0) {
      return { status: 'closed', label: 'انس جهانی: تعطیلات پایان هفته بین‌الملل', color: '#94a3b8' };
    }
    return { status: 'open', label: 'انس جهانی (نیویورک/لندن): فعال ۲۴ ساعته', color: '#22c55e' };
  };

  const getNimaMarketStatus = () => {
    const day = time.getDay();
    const hour = time.getHours();
    if (day === 5 || day === 4) { // پنج‌شنبه و جمعه نیمه‌تعطیل/تعطیل
      return { status: 'closed', label: 'سامانه نیما و مرکز مبادله: تعطیل', color: '#94a3b8' };
    }
    if (hour >= 9 && hour < 17) {
      return { status: 'open', label: 'مرکز مبادله و سامانه نیما: فعال', color: '#22c55e' };
    }
    return { status: 'closed', label: 'مرکز مبادله: بسته', color: '#94a3b8' };
  };

  const tehran = getTehranMarketStatus();
  const global = getGlobalMarketStatus();
  const nima = getNimaMarketStatus();

  // کپی خلاصه نرخ‌ها برای تلگرام و واتساپ
  const handleCopySummary = () => {
    const emami = goldCoins.find(c => c.key === 'emami')?.price || 0;
    const gold18 = goldCoins.find(c => c.key === 'gold18')?.price || 0;
    const usd = currencies.find(c => c.key === 'USD_FREE')?.price || 0;
    const ounce = globalMetals.find(m => m.key === 'XAU_USD')?.price || 0;

    const summaryText = `📢 آخرین نرخ‌های بازار طلا و ارز پلاس
🗓 ${time.toLocaleDateString('fa-IR')} - ساعت ${time.toLocaleTimeString('fa-IR')}

🪙 سکه امامی: ${formatPrice(emami)} تومان
✨ طلای ۱۸ عیار: ${formatPrice(gold18)} تومان
💵 دلار آزاد: ${formatPrice(usd)} تومان
🌐 انس جهانی طلا: ${formatPrice(ounce, 2)} دلار

🔍 تحلیل و حباب‌سنج در سامانه طلا و ارز پلاس`;

    navigator.clipboard.writeText(summaryText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border-color)',
      borderRadius: '0.75rem',
      padding: '0.85rem 1.25rem',
      marginBottom: '1.5rem',
      boxShadow: 'var(--shadow-sm)'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        
        {/* وضعیت بازارها */}
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '1.25rem' }}>
          
          {/* وضعیت بازار تهران */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem' }}>
            <span style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: tehran.color,
              display: 'inline-block',
              boxShadow: tehran.status === 'open' ? `0 0 8px ${tehran.color}` : 'none'
            }} />
            <Building2 size={15} style={{ color: 'var(--text-secondary)' }} />
            <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{tehran.label}</span>
          </div>

          {/* وضعیت انس جهانی */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem' }}>
            <span style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: global.color,
              display: 'inline-block',
              boxShadow: global.status === 'open' ? `0 0 8px ${global.color}` : 'none'
            }} />
            <Globe2 size={15} style={{ color: 'var(--text-secondary)' }} />
            <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{global.label}</span>
          </div>

          {/* وضعیت مرکز مبادله */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem' }}>
            <Landmark size={15} style={{ color: 'var(--text-secondary)' }} />
            <span style={{ color: 'var(--text-secondary)' }}>{nima.label}</span>
          </div>
        </div>

        {/* دکمه‌های کنترل و ابزارهای سریع */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          
          {/* صدای زنده تیک */}
          <button
            onClick={handleToggleSound}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.4rem 0.75rem',
              borderRadius: '0.45rem',
              border: '1px solid var(--border-color)',
              background: soundEnabled ? 'var(--gold-light)' : 'var(--bg-secondary)',
              color: soundEnabled ? 'var(--gold-dark)' : 'var(--text-secondary)',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
            title={soundEnabled ? 'صدای تیک قیمت‌ها فعال است' : 'فعال‌سازی صدای ملایم نوسان زنده قیمت'}
          >
            {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span>{soundEnabled ? 'صدا فعال' : 'صدای تیک'}</span>
          </button>

          {/* هشدار قیمت */}
          <button
            onClick={onOpenAlertsModal}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.4rem 0.75rem',
              borderRadius: '0.45rem',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
            title="تعریف هشدار قیمت دلخواه برای سکه، دلار، طلا یا کریپتو"
          >
            <Bell size={14} style={{ color: 'var(--gold-primary)' }} />
            <span>هشدار قیمت</span>
          </button>

          {/* شفافیت و منابع رسمی */}
          <button
            onClick={onOpenSourcesModal}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.4rem 0.75rem',
              borderRadius: '0.45rem',
              border: '1px solid var(--gold-primary)',
              background: 'var(--gold-light)',
              color: 'var(--gold-dark)',
              fontSize: '0.78rem',
              fontWeight: 700,
              cursor: 'pointer'
            }}
            title="مشاهده مراجع نرخ‌گذاری و استانداردهای عیار و اصالت"
          >
            <ShieldCheck size={14} />
            <span>اصالت و مراجع نرخ</span>
          </button>

          {/* کپی سریع خلاصه نرخ‌ها */}
          <button
            onClick={handleCopySummary}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.4rem 0.75rem',
              borderRadius: '0.45rem',
              border: '1px solid var(--border-color)',
              background: copied ? 'var(--success-bg)' : 'var(--bg-secondary)',
              color: copied ? 'var(--success-text)' : 'var(--text-secondary)',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
            title="کپی خلاصه قیمت‌های روز در کلیپ‌بورد جهت اشتراک در شبکه‌های اجتماعی"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? 'کپی شد!' : 'کپی خلاصه'}</span>
          </button>

        </div>
      </div>
    </div>
  );
}
