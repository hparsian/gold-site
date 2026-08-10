import { useState } from 'react';
import { 
  TrendingUp, 
  Coins, 
  DollarSign, 
  Activity, 
  Grid,
  BarChart3, 
  Car, 
  Boxes, 
  Globe, 
  LineChart, 
  PieChart, 
  Calculator, 
  ArrowLeftRight, 
  Layers, 
  Briefcase, 
  Compass, 
  Bell, 
  ShieldCheck, 
  Star, 
  X, 
  Sparkles,
  ChevronLeft
} from 'lucide-react';

export default function MobileBottomNav({ 
  activeSection, 
  setActiveSection, 
  onOpenAlertsModal,
  onOpenSourcesModal,
  watchlistCount = 0
}) {
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  // ۴ تب اصلی همیشه در دسترس نوار پایین
  const mainNavItems = [
    { id: 'all-markets', label: 'همه بازارها', icon: TrendingUp },
    { id: 'gold', label: 'طلا و سکه', icon: Coins, badge: 'زنده' },
    { id: 'currencies', label: 'ارز آزاد', icon: DollarSign },
    { id: 'crypto', label: 'کریپتو', icon: Activity },
  ];

  // لیست سایر بازارها برای شیت منوی بیشتر
  const otherMarkets = [
    { id: 'bourse', label: 'بورس تهران', desc: 'شاخص کل، نمادها و صندوق‌ها', icon: BarChart3, color: 'text-sky-500 bg-sky-500/10' },
    { id: 'cars', label: 'بازار خودرو', desc: 'قیمت روز خودروهای داخلی و مونتاژی', icon: Car, color: 'text-blue-500 bg-blue-500/10' },
    { id: 'commodities', label: 'آهن و کالا', desc: 'میلگرد، تیرآهن، سیمان و پتروشیمی', icon: Boxes, color: 'text-amber-500 bg-amber-500/10' },
    { id: 'global-metals', label: 'انس و فلزات', desc: 'انس جهانی طلا، نقره و نفت', icon: Globe, color: 'text-indigo-500 bg-indigo-500/10' },
    { id: 'chart', label: 'نمودار و تکنیکال', desc: 'تحلیل تعاملی و مقایسه بازه‌ها', icon: LineChart, color: 'text-violet-500 bg-violet-500/10' },
    { id: 'watchlist', label: 'دیده‌بان من', desc: 'پایش سریع دارایی‌های منتخب شما', icon: Star, color: 'text-amber-400 bg-amber-400/10', count: watchlistCount },
  ];

  // لیست ماشین‌حساب‌ها و ابزارهای تحلیلی
  const financialTools = [
    { id: 'bubble-calculator', label: 'حباب‌سنج سکه', desc: 'محاسبه دقیق حباب و ارزش ذاتی انواع سکه', icon: PieChart, color: 'text-emerald-500 bg-emerald-500/10' },
    { id: 'gold-calculator', label: 'ماشین‌حساب فاکتور طلا', desc: 'محاسبه اجرت، سود طلافروش و مالیات', icon: Calculator, color: 'text-amber-500 bg-amber-500/10' },
    { id: 'converter', label: 'تبدیل‌گر جامع ارزها', desc: 'تبدیل آنی دلار، تتر، طلا و ریال', icon: ArrowLeftRight, color: 'text-cyan-500 bg-cyan-500/10' },
    { id: 'karat-calculator', label: 'تبدیل عیار و مثقال', desc: 'فرمول مظنه مثقال به گرم ۱۸ و ۲۴ عیار', icon: Layers, color: 'text-orange-500 bg-orange-500/10' },
    { id: 'portfolio', label: 'سبد دارایی من', desc: 'مدیریت و ارزیابی سود/زیان پورتفوی', icon: Briefcase, color: 'text-purple-500 bg-purple-500/10' },
    { id: 'arbitrage-radar', label: 'رادار ارزندگی و آربیتراژ', desc: 'دلار ضمنی طلا، تتر و فرصت‌های خرید', icon: Compass, color: 'text-rose-500 bg-rose-500/10' },
  ];

  // بررسی اینکه آیا تب فعال یکی از آیتم‌های منوی بیشتر است
  const isMoreMenuActive = [
    'bourse', 
    'cars', 
    'commodities', 
    'global-metals', 
    'chart', 
    'watchlist', 
    'bubble-calculator', 
    'gold-calculator', 
    'converter', 
    'karat-calculator', 
    'portfolio', 
    'arbitrage-radar', 
    'tools'
  ].includes(activeSection);

  const handleSelectSection = (sectionId) => {
    setActiveSection(sectionId);
    setShowMoreMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* ۱. نوار شناور اصلی پایین صفحه در موبایل */}
      <nav 
        aria-label="Mobile Navigation Bar"
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[var(--bg-card)]/95 backdrop-blur-xl border-t border-[var(--border-color)] px-2 py-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.15)] transition-all max-w-full overflow-hidden"
      >
        <div className="flex items-center justify-around max-w-md mx-auto w-full">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleSelectSection(item.id)}
                className={`relative flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all min-w-[62px] ${
                  isActive
                    ? 'text-amber-500 font-black'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] active:scale-95'
                }`}
              >
                {/* خط نشانگر فعال بودن */}
                {isActive && (
                  <div className="absolute -top-1.5 w-8 h-1 rounded-full bg-amber-500 shadow-sm shadow-amber-500/50 animate-in fade-in zoom-in-50 duration-200" />
                )}

                <div className={`p-1 rounded-lg transition-colors ${
                  isActive ? 'bg-amber-500/15 text-amber-500' : 'bg-transparent'
                }`}>
                  <Icon size={19} strokeWidth={isActive ? 2.5 : 2} />
                </div>

                <span className="text-[10px] mt-0.5 tracking-tight font-medium">
                  {item.label}
                </span>

                {item.badge && !isActive && (
                  <span className="absolute top-0.5 right-2 w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                )}
              </button>
            );
          })}

          {/* دکمه پنجم: منوی بیشتر و ابزارها */}
          <button
            onClick={() => setShowMoreMenu(true)}
            className={`relative flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all min-w-[62px] ${
              isMoreMenuActive || showMoreMenu
                ? 'text-amber-500 font-black'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] active:scale-95'
            }`}
          >
            {(isMoreMenuActive || showMoreMenu) && (
              <div className="absolute -top-1.5 w-8 h-1 rounded-full bg-amber-500 shadow-sm shadow-amber-500/50 animate-in fade-in zoom-in-50 duration-200" />
            )}

            <div className={`p-1 rounded-lg transition-colors ${
              isMoreMenuActive || showMoreMenu ? 'bg-amber-500/15 text-amber-500' : 'bg-transparent'
            }`}>
              <Grid size={19} strokeWidth={isMoreMenuActive || showMoreMenu ? 2.5 : 2} />
            </div>

            <span className="text-[10px] mt-0.5 tracking-tight font-medium">
              سایر و ابزار
            </span>
          </button>
        </div>
      </nav>

      {/* ۲. شیت کشویی (Bottom Sheet Drawer) برای همه بازارها و ابزارها */}
      {showMoreMenu && (
        <div 
          className="md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200 flex flex-col justify-end"
          onClick={() => setShowMoreMenu(false)}
        >
          <div 
            className="bg-[var(--bg-card)] rounded-t-3xl border-t border-[var(--border-color)] max-h-[85vh] overflow-y-auto p-4 pb-12 shadow-2xl animate-in slide-in-from-bottom duration-300 w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* دستگیره شیت و هدر */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--border-subtle)] sticky top-0 bg-[var(--bg-card)] z-10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
                  <Grid size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-black text-[var(--text-primary)]">
                    دسترسی سریع به بازارها و ابزارها
                  </h3>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    بخش مورد نظر خود را انتخاب کنید
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowMoreMenu(false)}
                className="w-8 h-8 rounded-xl bg-[var(--bg-secondary)] hover:bg-[var(--bg-card-hover)] text-[var(--text-muted)] flex items-center justify-center"
              >
                <X size={18} />
              </button>
            </div>

            {/* دسته‌بندی اول: بازارهای تخصصی */}
            <div className="mb-5">
              <div className="text-xs font-black text-amber-600 dark:text-amber-400 mb-2 flex items-center gap-1.5 px-1">
                <Sparkles size={14} />
                <span>بازارهای مالی و تخصصی</span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {otherMarkets.map((market) => {
                  const MarketIcon = market.icon;
                  const isSelected = activeSection === market.id;

                  return (
                    <button
                      key={market.id}
                      onClick={() => handleSelectSection(market.id)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-right transition-all ${
                        isSelected 
                          ? 'bg-amber-500/15 border-amber-500/50 text-amber-600 dark:text-amber-400 font-bold' 
                          : 'bg-[var(--bg-secondary)] border-[var(--border-color)] text-[var(--text-primary)] hover:border-amber-400/40'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${market.color}`}>
                          <MarketIcon size={17} />
                        </div>
                        <div>
                          <div className="text-xs font-extrabold flex items-center gap-1.5">
                            {market.label}
                            {market.count !== undefined && market.count > 0 && (
                              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-amber-500 text-slate-950 font-black">
                                {market.count}
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-[var(--text-muted)]">{market.desc}</div>
                        </div>
                      </div>
                      <ChevronLeft size={16} className="text-[var(--text-muted)]" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* دسته‌بندی دوم: ماشین‌حساب‌ها و تحلیل‌گرها */}
            <div className="mb-5">
              <div className="text-xs font-black text-amber-600 dark:text-amber-400 mb-2 flex items-center gap-1.5 px-1">
                <Calculator size={14} />
                <span>ماشین‌حساب‌ها و ابزارهای طلایی</span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {financialTools.map((tool) => {
                  const ToolIcon = tool.icon;
                  const isSelected = activeSection === tool.id;

                  return (
                    <button
                      key={tool.id}
                      onClick={() => handleSelectSection(tool.id)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-right transition-all ${
                        isSelected 
                          ? 'bg-amber-500/15 border-amber-500/50 text-amber-600 dark:text-amber-400 font-bold' 
                          : 'bg-[var(--bg-secondary)] border-[var(--border-color)] text-[var(--text-primary)] hover:border-amber-400/40'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${tool.color}`}>
                          <ToolIcon size={17} />
                        </div>
                        <div>
                          <div className="text-xs font-extrabold">{tool.label}</div>
                          <div className="text-[10px] text-[var(--text-muted)]">{tool.desc}</div>
                        </div>
                      </div>
                      <ChevronLeft size={16} className="text-[var(--text-muted)]" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* دسته‌بندی سوم: امکانات و هشدارهای سریع */}
            <div>
              <div className="text-xs font-black text-[var(--text-secondary)] mb-2 flex items-center gap-1.5 px-1">
                <span>امکانات جانبی</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setShowMoreMenu(false);
                    if (onOpenAlertsModal) onOpenAlertsModal();
                  }}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-primary)]"
                >
                  <Bell size={16} className="text-amber-500" />
                  <span>تنظیم هشدار قیمت</span>
                </button>

                <button
                  onClick={() => {
                    setShowMoreMenu(false);
                    if (onOpenSourcesModal) onOpenSourcesModal();
                  }}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-primary)]"
                >
                  <ShieldCheck size={16} className="text-emerald-500" />
                  <span>مراجع معتبر نرخ‌ها</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}

