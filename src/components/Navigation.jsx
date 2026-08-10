import { 
  TrendingUp, 
  Coins, 
  DollarSign, 
  Activity, 
  BarChart3, 
  Car, 
  Boxes, 
  Briefcase, 
  Compass, 
  Calculator,
  PieChart,
  ArrowLeftRight,
  Layers,
  Sparkles
} from 'lucide-react';

export default function Navigation({ activeSection, setActiveSection }) {
  
  // دسته‌بندی‌های اصلی ناوبری
  const mainNavItems = [
    { id: 'all-markets', label: 'کل بازارها', icon: TrendingUp, fullLabel: 'تابلوی کل بازارها' },
    { id: 'gold', label: 'طلا و سکه', icon: Coins, fullLabel: 'طلا و انواع سکه' },
    { id: 'currencies', label: 'ارزهای آزاد', icon: DollarSign, fullLabel: 'ارزهای آزاد و حواله' },
    { id: 'crypto', label: 'ارز دیجیتال', icon: Activity, fullLabel: 'ارزهای دیجیتال (Crypto)' },
    { id: 'bourse', label: 'بورس تهران', icon: BarChart3, fullLabel: 'بورس اوراق بهادار تهران' },
    { id: 'cars', label: 'بازار خودرو', icon: Car, fullLabel: 'قیمت روز خودرو' },
    { id: 'commodities', label: 'آهن و کالا', icon: Boxes, fullLabel: 'آهن، سیمان، قیر و پتروشیمی' },
    { id: 'portfolio', label: 'سبد من', icon: Briefcase, fullLabel: 'سبد دارایی من', badge: 'جدید' },
    { id: 'arbitrage-radar', label: 'رادار ارزندگی', icon: Compass, fullLabel: 'رادار ارزندگی و دلار طلا' },
    { id: 'tools', label: 'ماشین‌حساب‌ها', icon: Calculator, fullLabel: 'ابزارها و محاسبه‌گرها' },
  ];

  // زیرمنوهای بخش ابزارها و ماشین‌حساب‌ها
  const toolSubItems = [
    { id: 'bubble-calculator', label: 'حباب‌سنج دقیق سکه', icon: PieChart, desc: 'ارزش ذاتی و حباب مسکوکات' },
    { id: 'gold-calculator', label: 'ماشین‌حساب فاکتور طلا', icon: Calculator, desc: 'اجرت، سود ۷٪ و مالیات ۹٪' },
    { id: 'converter', label: 'تبدیل‌گر جامع چندگانه', icon: ArrowLeftRight, desc: 'تبدیل متقابل ارزها و طلا' },
    { id: 'karat-calculator', label: 'تبدیل عیار و مثقال', icon: Layers, desc: 'تبدیل مثقال ۷۰۵ به گرم ۱۸ عیار' },
  ];

  const isToolActive = ['tools', 'bubble-calculator', 'gold-calculator', 'converter', 'karat-calculator'].includes(activeSection);

  return (
    <div 
      className="sticky top-[58px] z-30 transition-colors duration-200"
      style={{
        background: 'var(--bg-card)',
        borderBottom: '1px solid var(--border-color)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
      }}
    >
      <div className="container px-2 sm:px-4">
        
        {/* نوار اصلی تب‌ها با اسکرول نرم در موبایل */}
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto py-2 no-scrollbar">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === 'tools' ? isToolActive : activeSection === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'tools') {
                    if (!isToolActive) {
                      setActiveSection('bubble-calculator');
                    }
                  } else {
                    setActiveSection(item.id);
                  }
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 ${
                  isActive
                    ? 'shadow-sm'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
                style={{
                  background: isActive ? 'var(--gold-primary)' : 'transparent',
                  color: isActive ? '#0f172a' : 'var(--text-secondary)',
                  border: isActive ? '1px solid var(--gold-primary)' : '1px solid transparent'
                }}
              >
                <Icon size={15} strokeWidth={isActive ? 2.4 : 2} />
                <span>{item.label}</span>
                {item.badge && (
                  <span 
                    className="text-[10px] px-1.5 py-0.2 rounded-full font-extrabold mr-0.5"
                    style={{
                      background: isActive ? '#0f172a' : 'rgba(16, 185, 129, 0.15)',
                      color: isActive ? '#facc15' : '#10b981'
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* زیرمنوی ابزارها (در صورت انتخاب بخش ماشین‌حساب‌ها) */}
        {isToolActive && (
          <div 
            className="flex items-center gap-1.5 overflow-x-auto py-2 border-t no-scrollbar"
            style={{ borderColor: 'var(--border-color)' }}
          >
            <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1 whitespace-nowrap pl-1">
              <Sparkles size={13} className="text-yellow-500" />
              ابزار فعال:
            </span>
            {toolSubItems.map((tool) => {
              const ToolIcon = tool.icon;
              const isSelected = activeSection === tool.id || (activeSection === 'tools' && tool.id === 'bubble-calculator');

              return (
                <button
                  key={tool.id}
                  onClick={() => {
                    setActiveSection(tool.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 ${
                    isSelected ? 'shadow-sm' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                  style={{
                    background: isSelected ? 'rgba(212, 175, 55, 0.18)' : 'var(--bg-secondary)',
                    color: isSelected ? 'var(--gold-dark)' : 'var(--text-secondary)',
                    border: isSelected ? '1px solid var(--gold-primary)' : '1px solid var(--border-color)'
                  }}
                >
                  <ToolIcon size={14} className={isSelected ? 'text-yellow-500' : ''} />
                  <span>{tool.label}</span>
                </button>
              );
            })}
          </div>
        )}

      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
