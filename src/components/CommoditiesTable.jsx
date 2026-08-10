import { useState } from 'react';
import { 
  Boxes, 
  Search, 
  TrendingUp, 
  TrendingDown, 
  Minus,
  Layers, 
  Flame, 
  Building2, 
  Factory, 
  Clock, 
  ShieldCheck,
  Fuel,
  Droplet,
  LayoutGrid,
  Table as TableIcon
} from 'lucide-react';
import { formatPrice, toPersian, formatNumber } from '../utils';

export default function CommoditiesTable({ commodities = {}, activeSubTab = 'iron' }) {
  const [currentTab, setCurrentTab] = useState(activeSubTab || 'iron'); // iron, cement, bitumen, petrochemicals
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'

  const ironItems = commodities.ironAndSteel || [];
  const cementItems = commodities.cement || [];
  const bitumenItems = commodities.bitumen || [];
  const petroItems = commodities.petrochemicals || [];

  const getActiveList = () => {
    switch (currentTab) {
      case 'iron': return { title: 'آهن آلات، میلگرد و تیرآهن', icon: Boxes, color: 'text-slate-500', items: ironItems };
      case 'cement': return { title: 'سیمان پاکتی، فله و بورس کالا', icon: Factory, color: 'text-stone-500', items: cementItems };
      case 'bitumen': return { title: 'قیر پالایشگاهی، وکیوم باتوم و ایزوگام', icon: Droplet, color: 'text-sky-500', items: bitumenItems };
      case 'petrochemicals': return { title: 'محصولات پتروشیمی، پلیمر و متانول', icon: Flame, color: 'text-purple-500', items: petroItems };
      default: return { title: 'کالاهای پایه و صنعتی', icon: Boxes, color: 'text-slate-500', items: ironItems };
    }
  };

  const activeCategoryData = getActiveList();

  const filteredItems = activeCategoryData.items.filter(item => {
    if (!search) return true;
    return item.name.toLowerCase().includes(search.toLowerCase()) ||
           item.factory.toLowerCase().includes(search.toLowerCase()) ||
           (item.specification && item.specification.toLowerCase().includes(search.toLowerCase()));
  });

  return (
    <div id="commodities-market-section" style={{ marginBottom: '2.5rem' }}>
      {/* سربرگ */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-600 dark:text-sky-400 flex items-center justify-center flex-shrink-0">
            <Boxes size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-black text-[var(--text-primary)]">
                بازار کالاهای پایه، آهن، سیمان، قیر و پتروشیمی
              </h2>
              <span className="hidden sm:inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-500 border border-sky-500/30">
                بورس کالا و کارخانجات
              </span>
            </div>
            <p className="text-[11px] text-[var(--text-muted)]">
              نرخ روز انواع میلگرد، تیرآهن، سیمان پاکتی و فله، قیر صادراتی و مواد پلیمری و پتروشیمی
            </p>
          </div>
        </div>

        {/* سوئیچ نما */}
        <div className="flex items-center justify-end gap-2">
          <div className="flex bg-[var(--bg-secondary)] p-1 rounded-xl border border-[var(--border-color)]">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === 'grid'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
              title="نمای کارتی مدرن"
            >
              <LayoutGrid size={15} />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === 'table'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
              title="نمای جدول کامل"
            >
              <TableIcon size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* تب‌های دسته‌بندی و جستجو */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5 mb-4">
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {[
            { id: 'iron', label: '🔩 آهن و میلگرد', count: ironItems.length },
            { id: 'cement', label: '🧱 سیمان و مصالح', count: cementItems.length },
            { id: 'bitumen', label: '🛢️ قیر و عایق', count: bitumenItems.length },
            { id: 'petrochemicals', label: '🧪 پتروشیمی و پلیمر', count: petroItems.length }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                currentTab === tab.id
                  ? 'bg-sky-500 text-white font-black shadow-xs'
                  : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-color)]'
              }`}
            >
              <span>{tab.label}</span>
              <span className="text-[10px] opacity-75 mr-1 font-mono">({toPersian(tab.count)})</span>
            </button>
          ))}
        </div>

        {/* فیلد جستجو */}
        <div className="relative min-w-[200px]">
          <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            placeholder="جستجوی کالا، کارخانه..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-3 pr-8 py-1.5 text-xs rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-sky-500 transition-colors"
          />
        </div>
      </div>

      {/* نمایش کارتی یا جدولی */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {filteredItems.map((item) => {
            const isPositive = (item.changePercent || 0) > 0;
            const isNegative = (item.changePercent || 0) < 0;

            return (
              <div
                key={item.key}
                className="group relative rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-sky-500/50 p-4 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-sm font-extrabold text-[var(--text-primary)] group-hover:text-sky-500 transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-[11px] text-[var(--text-muted)] font-medium">
                        کارخانه: {item.factory}
                      </p>
                    </div>

                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-color)]">
                      {item.unit}
                    </span>
                  </div>

                  {item.specification && (
                    <div className="text-[11px] text-[var(--text-muted)] line-clamp-2 my-1.5 bg-[var(--bg-secondary)] px-2 py-1 rounded-lg">
                      {item.specification}
                    </div>
                  )}

                  {/* قیمت */}
                  <div className="my-2 flex items-baseline justify-between">
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl sm:text-2xl font-black text-sky-600 dark:text-sky-400 font-mono tracking-tight">
                        {toPersian(formatNumber(item.price))}
                      </span>
                      <span className="text-[11px] font-bold text-[var(--text-secondary)]">
                        تومان
                      </span>
                    </div>

                    <span className={`text-xs font-black font-mono inline-flex items-center gap-0.5 px-2 py-0.5 rounded-lg ${
                      isPositive ? 'text-emerald-500 bg-emerald-500/10' : isNegative ? 'text-rose-500 bg-rose-500/10' : 'text-slate-400'
                    }`}>
                      {isPositive ? <TrendingUp size={12} /> : isNegative ? <TrendingDown size={12} /> : <Minus size={12} />}
                      {toPersian(item.changePercent)}%
                    </span>
                  </div>
                </div>

                {/* فوتر */}
                <div className="flex items-center justify-between pt-2 border-t border-[var(--border-subtle)] text-[10px] text-[var(--text-muted)]">
                  <span>تحویل کارخانه / بورس</span>
                  <span className="text-emerald-500 font-bold">معاملات روز</span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="market-table-container">
          <table className="market-table">
            <thead>
              <tr>
                <th>نام کالا و محصول</th>
                <th>کارخانه / تولیدکننده</th>
                <th>مشخصات فنی و شرایط تحویل</th>
                <th>قیمت روز (تومان)</th>
                <th>واحد سنجش</th>
                <th>تغییر روزانه</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item) => {
                const isPositive = item.changePercent > 0;
                const isNegative = item.changePercent < 0;

                return (
                  <tr key={item.key}>
                    <td>
                      <span className="font-bold text-[var(--text-primary)]">{item.name}</span>
                    </td>
                    <td className="text-xs text-[var(--text-secondary)]">{item.factory}</td>
                    <td className="text-xs text-[var(--text-muted)]">{item.specification || '—'}</td>
                    <td>
                      <span className="font-black text-sky-600 dark:text-sky-400 font-mono text-base">
                        {toPersian(formatNumber(item.price))}
                      </span>
                    </td>
                    <td>
                      <span className="text-xs bg-[var(--bg-secondary)] px-2 py-0.5 rounded text-[var(--text-secondary)]">
                        {item.unit}
                      </span>
                    </td>
                    <td>
                      <span className={`text-xs font-bold font-mono inline-flex items-center gap-0.5 ${
                        isPositive ? 'text-emerald-500' : isNegative ? 'text-rose-500' : 'text-slate-400'
                      }`}>
                        {isPositive ? '+' : ''}{toPersian(item.changePercent)}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
