import { 
  TrendingUp, 
  Coins, 
  DollarSign, 
  Activity, 
  BarChart3, 
  Car, 
  Boxes, 
  Globe,
  LineChart,
  Star,
  Briefcase, 
  Compass, 
  Calculator,
  PieChart,
  ArrowLeftRight,
  Layers,
  Sparkles
} from 'lucide-react';
import { toPersian } from '../utils';

export default function Navigation({ 
  activeSection, 
  setActiveSection, 
  watchlistCount = 0 
}) {
  
  // دسته‌بندی‌های جامع ناوبری
  const mainNavItems = [
    { id: 'all-markets', label: 'کل بازارها', icon: TrendingUp },
    { id: 'gold', label: 'طلا و سکه', icon: Coins, badge: 'زنده' },
    { id: 'currencies', label: 'ارزهای آزاد', icon: DollarSign },
    { id: 'crypto', label: 'ارز دیجیتال', icon: Activity },
    { id: 'bourse', label: 'بورس تهران', icon: BarChart3 },
    { id: 'cars', label: 'بازار خودرو', icon: Car },
    { id: 'commodities', label: 'آهن و کالا', icon: Boxes },
    { id: 'global-metals', label: 'انس و فلزات', icon: Globe },
    { id: 'chart', label: 'نمودار و تکنیکال', icon: LineChart },
    { id: 'watchlist', label: 'دیده‌بان من', icon: Star, badge: watchlistCount > 0 ? toPersian(watchlistCount) : null, badgeColor: 'gold' },
    { id: 'portfolio', label: 'سبد دارایی', icon: Briefcase, badge: 'پرتفوی' },
    { id: 'arbitrage-radar', label: 'رادار ارزندگی', icon: Compass },
    { id: 'tools', label: 'ماشین‌حساب‌ها', icon: Calculator },
  ];

  // زیرمنوهای بخش ابزارها و ماشین‌حساب‌ها
  const toolSubItems = [
    { id: 'bubble-calculator', label: 'حباب‌سنج دقیق سکه', icon: PieChart },
    { id: 'gold-calculator', label: 'ماشین‌حساب فاکتور طلا', icon: Calculator },
    { id: 'converter', label: 'تبدیل‌گر چندگانه ارزها', icon: ArrowLeftRight },
    { id: 'karat-calculator', label: 'تبدیل عیار و مثقال', icon: Layers },
  ];

  const isToolActive = ['tools', 'bubble-calculator', 'gold-calculator', 'converter', 'karat-calculator'].includes(activeSection);

  const handleNavClick = (itemId) => {
    if (itemId === 'tools') {
      if (!isToolActive) {
        setActiveSection('bubble-calculator');
      }
    } else {
      setActiveSection(itemId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="hidden md:block sticky top-16 z-40 bg-[var(--bg-card)] border-b border-[var(--border-color)] shadow-xs transition-colors backdrop-blur-md bg-opacity-95">
      <div className="max-w-[1400px] mx-auto px-2 sm:px-4">
        
        {/* نوار اصلی تب‌ها با اسکرول افقی روان */}
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto py-2.5 no-scrollbar">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === 'tools' ? isToolActive : activeSection === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 flex-shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 shadow-sm shadow-amber-500/30 font-black scale-105'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] hover:scale-102'
                }`}
              >
                <Icon size={15} strokeWidth={isActive ? 2.5 : 2} className={item.id === 'watchlist' && watchlistCount > 0 ? 'text-amber-400' : ''} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold mr-0.5 ${
                    isActive 
                      ? 'bg-slate-950 text-amber-400' 
                      : item.badgeColor === 'gold' 
                        ? 'bg-amber-500/20 text-amber-500 font-mono' 
                        : 'bg-emerald-500/15 text-emerald-500'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* زیرمنوی ابزارها (در صورت انتخاب بخش ماشین‌حساب‌ها) */}
        {isToolActive && (
          <div className="flex items-center gap-2 overflow-x-auto py-2 border-t border-[var(--border-subtle)] no-scrollbar animate-in slide-in-from-top-1 duration-150">
            <span className="text-[11px] font-bold text-[var(--text-muted)] flex items-center gap-1 whitespace-nowrap pl-1">
              <Sparkles size={13} className="text-amber-500" />
              ابزار انتخابی:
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
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${
                    isSelected 
                      ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/40 shadow-xs' 
                      : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--bg-card-hover)] border border-transparent'
                  }`}
                >
                  <ToolIcon size={13} />
                  <span>{tool.label}</span>
                </button>
              );
            })}
          </div>
        )}

      </div>
    </nav>
  );
}
