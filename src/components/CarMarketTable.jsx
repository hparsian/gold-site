import { useState } from 'react';
import { 
  Car, 
  Search, 
  TrendingUp, 
  TrendingDown, 
  CheckCircle2, 
  Layers, 
  Building2, 
  ShieldCheck, 
  SlidersHorizontal,
  Clock,
  Sparkles,
  Tag,
  LayoutGrid,
  Table as TableIcon
} from 'lucide-react';
import { formatPrice, toPersian, formatNumber } from '../utils';

export default function CarMarketTable({ cars = [] }) {
  const [activeCategory, setActiveCategory] = useState('all'); // all, domestic, assembled, imported
  const [selectedCompany, setSelectedCompany] = useState('all');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'

  const filteredCars = cars.filter(car => {
    if (activeCategory !== 'all' && car.category !== activeCategory) return false;
    if (selectedCompany !== 'all' && !car.company.includes(selectedCompany)) return false;
    if (search && !car.name.toLowerCase().includes(search.toLowerCase()) && !car.company.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div id="car-market-section" style={{ marginBottom: '2.5rem' }}>
      {/* سربرگ خودرو */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-red-500/15 border border-red-500/30 text-red-600 dark:text-red-400 flex items-center justify-center flex-shrink-0">
            <Car size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-black text-[var(--text-primary)]">
                قیمت روز بازار خودرو (داخلی، مونتاژ و وارداتی)
              </h2>
              <span className="hidden sm:inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-500/15 text-red-500 border border-red-500/30">
                بازار آزاد و کارخانه
              </span>
            </div>
            <p className="text-[11px] text-[var(--text-muted)]">
              مقایسه شفاف قیمت تحویل نمایندگی و معاملات واقعی بازار آزاد تهران با احتساب اختلاف و حباب
            </p>
          </div>
        </div>

        {/* سوئیچ نما و تاریخ */}
        <div className="flex items-center justify-between sm:justify-end gap-2">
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

      {/* فیلترها و دسته‌بندی‌ها */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5 mb-4">
        {/* تب‌های دسته‌بندی */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {[
            { id: 'all', label: 'همه خودروها' },
            { id: 'domestic', label: 'داخلی (ایران خودرو/سایپا)' },
            { id: 'assembled', label: 'مونتاژی (مدیران/بهمن/کرمان)' },
            { id: 'imported', label: 'وارداتی (تویوتا/هیوندای)' }
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-red-500 text-white font-black shadow-xs'
                  : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-color)]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* جستجوی خودرو */}
        <div className="relative min-w-[200px]">
          <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            placeholder="جستجوی خودرو (تارا، دنا، تیگو...)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-3 pr-8 py-1.5 text-xs rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-red-500 transition-colors"
          />
        </div>
      </div>

      {/* نمایش کارتی یا جدولی */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {filteredCars.map((car) => {
            const diff = car.marketPrice - car.factoryPrice;
            const diffPercent = ((diff / car.factoryPrice) * 100).toFixed(1);
            const isPositiveChange = car.changePercent >= 0;

            return (
              <div
                key={car.key}
                className="group relative rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-red-500/50 p-4 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* ردیف اول: نام و سال */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-sm font-extrabold text-[var(--text-primary)] group-hover:text-red-500 transition-colors">
                        {car.name}
                      </h3>
                      <p className="text-[10px] text-[var(--text-muted)]">
                        {car.company}
                      </p>
                    </div>

                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-color)]">
                      مدل {toPersian(car.year)}
                    </span>
                  </div>

                  {/* قیمت بازار آزاد */}
                  <div className="my-2.5 flex items-baseline justify-between">
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl sm:text-2xl font-black text-red-600 dark:text-red-400 font-mono tracking-tight">
                        {toPersian(formatNumber(car.marketPrice))}
                      </span>
                      <span className="text-[11px] font-bold text-[var(--text-secondary)]">
                        تومان
                      </span>
                    </div>

                    <span className={`text-xs font-black font-mono inline-flex items-center gap-0.5 px-2 py-0.5 rounded-lg ${
                      isPositiveChange ? 'text-emerald-500 bg-emerald-500/10' : 'text-rose-500 bg-rose-500/10'
                    }`}>
                      {isPositiveChange ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {toPersian(car.changePercent)}%
                    </span>
                  </div>

                  {/* قیمت کارخانه و اختلاف */}
                  <div className="space-y-1.5 py-2 px-2.5 bg-[var(--bg-secondary)] rounded-xl my-2 text-xs">
                    <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                      <span>مصوب کارخانه:</span>
                      <strong className="text-[var(--text-secondary)] font-mono">{toPersian(formatNumber(car.factoryPrice))} تومان</strong>
                    </div>

                    <div className="flex items-center justify-between text-[11px] pt-1 border-t border-[var(--border-subtle)]">
                      <span className="text-red-500 font-bold">اختلاف بازار و کارخانه:</span>
                      <span className="font-mono font-bold text-red-600 dark:text-red-400">
                        +{toPersian(diffPercent)}% ({toPersian(formatNumber(Math.round(diff / 1000000)))} م.ت)
                      </span>
                    </div>
                  </div>
                </div>

                {/* فوتر کارت */}
                <div className="flex items-center justify-between pt-2 border-t border-[var(--border-subtle)] text-[10px] text-[var(--text-muted)]">
                  <span>تحویل نمایندگی / آزاد</span>
                  <span className="text-emerald-500 font-bold">استعلام میدانی امروز</span>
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
                <th>مدل خودرو و مشخصات</th>
                <th>سازنده / شرکت</th>
                <th>قیمت بازار آزاد (تومان)</th>
                <th>قیمت مصوب کارخانه (تومان)</th>
                <th>اختلاف کارخانه و بازار</th>
                <th>تغییر روز</th>
              </tr>
            </thead>
            <tbody>
              {filteredCars.map((car) => {
                const diff = car.marketPrice - car.factoryPrice;
                const diffPercent = ((diff / car.factoryPrice) * 100).toFixed(1);
                const isPositiveChange = car.changePercent >= 0;

                return (
                  <tr key={car.key}>
                    <td>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[var(--text-primary)]">{car.name}</span>
                        <span className="text-[10px] bg-[var(--bg-secondary)] px-1.5 py-0.5 rounded text-[var(--text-muted)]">
                          مدل {toPersian(car.year)}
                        </span>
                      </div>
                    </td>
                    <td className="text-xs text-[var(--text-secondary)]">{car.company}</td>
                    <td>
                      <span className="font-black text-red-600 dark:text-red-400 font-mono text-base">
                        {toPersian(formatNumber(car.marketPrice))}
                      </span>
                      <span className="text-[10px] text-[var(--text-muted)] mr-1">تومان</span>
                    </td>
                    <td>
                      <span className="font-bold text-[var(--text-secondary)] font-mono text-sm">
                        {toPersian(formatNumber(car.factoryPrice))}
                      </span>
                    </td>
                    <td>
                      <span className="inline-flex flex-col items-center bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded text-xs font-bold text-red-500">
                        <span>+{toPersian(diffPercent)}%</span>
                        <span className="text-[10px] text-[var(--text-muted)]">({toPersian(formatNumber(Math.round(diff / 1000000)))} م.ت)</span>
                      </span>
                    </td>
                    <td>
                      <span className={`text-xs font-bold font-mono inline-flex items-center gap-0.5 ${
                        isPositiveChange ? 'text-emerald-500' : 'text-rose-500'
                      }`}>
                        {isPositiveChange ? '+' : ''}{toPersian(car.changePercent)}%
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
