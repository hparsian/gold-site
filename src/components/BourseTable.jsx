import { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus,
  Search, 
  Activity, 
  BarChart3, 
  PieChart, 
  Layers, 
  ArrowUpRight, 
  ArrowDownRight, 
  ShieldCheck, 
  Clock, 
  Info,
  Building2,
  Coins,
  LayoutGrid,
  Table as TableIcon
} from 'lucide-react';
import { formatPrice, toPersian, formatNumber } from '../utils';

export default function BourseTable({ stockMarket = {} }) {
  const [filterType, setFilterType] = useState('all'); // all, positive, negative, leveraged
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'

  const symbols = stockMarket.symbols || [];
  const indexTotal = stockMarket.totalIndex || 2185420;
  const indexTotalChange = stockMarket.totalIndexChange || 14850;
  const indexTotalPercent = stockMarket.totalIndexPercent || 0.68;

  const equalIndex = stockMarket.equalWeightedIndex || 712340;
  const equalIndexChange = stockMarket.equalWeightedChange || 3240;
  const equalIndexPercent = stockMarket.equalWeightedPercent || 0.46;

  const tradeValue = stockMarket.tradeValueToman || 4850000000000;
  const realMoney = stockMarket.realMoneyFlowToman || 185000000000;

  const filteredSymbols = symbols.filter(item => {
    const matchSearch = item.symbol.toLowerCase().includes(search.toLowerCase()) ||
                        item.name.toLowerCase().includes(search.toLowerCase());
    if (!matchSearch) return false;

    if (filterType === 'positive') return item.changePercent > 0;
    if (filterType === 'negative') return item.changePercent < 0;
    if (filterType === 'leveraged') return item.key === 'ahrom' || item.key === 'palayesh';
    return true;
  });

  return (
    <div id="bourse-market-section" style={{ marginBottom: '2.5rem' }}>
      {/* سربرگ بورس */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0">
            <BarChart3 size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-black text-[var(--text-primary)]">
                بازار بورس اوراق بهادار تهران (TSETMC)
              </h2>
              <span className="hidden sm:inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-500 border border-blue-500/30">
                ساعت معاملات رسمی
              </span>
            </div>
            <p className="text-[11px] text-[var(--text-muted)]">
              شاخص‌های اصلی، تراز پول حقیقی و نمادهای پربیننده بازار اول و دوم بورس و فرابورس
            </p>
          </div>
        </div>

        {/* سوئیچ نما */}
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

      {/* کارت‌های شاخص‌های کلیدی بورس در موبایل و دسکتاپ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5 mb-4">
        {/* شاخص کل */}
        <div className="p-3 sm:p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[11px] font-bold text-[var(--text-secondary)]">شاخص کل</span>
            <span className={`text-[10px] font-bold font-mono ${indexTotalPercent >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
              {indexTotalPercent >= 0 ? '+' : ''}{toPersian(indexTotalPercent)}%
            </span>
          </div>
          <div className="text-base sm:text-xl font-black text-[var(--text-primary)] font-mono">
            {toPersian(formatNumber(indexTotal))}
          </div>
          <div className="text-[10px] text-[var(--text-muted)] mt-1 flex items-center gap-0.5">
            {indexTotalChange >= 0 ? <TrendingUp size={11} className="text-emerald-500" /> : <TrendingDown size={11} className="text-rose-500" />}
            <span>{toPersian(formatNumber(Math.abs(indexTotalChange)))} واحد</span>
          </div>
        </div>

        {/* شاخص هم‌وزن */}
        <div className="p-3 sm:p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[11px] font-bold text-[var(--text-secondary)]">شاخص هم‌وزن</span>
            <span className={`text-[10px] font-bold font-mono ${equalIndexPercent >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
              {equalIndexPercent >= 0 ? '+' : ''}{toPersian(equalIndexPercent)}%
            </span>
          </div>
          <div className="text-base sm:text-xl font-black text-[var(--text-primary)] font-mono">
            {toPersian(formatNumber(equalIndex))}
          </div>
          <div className="text-[10px] text-[var(--text-muted)] mt-1 flex items-center gap-0.5">
            {equalIndexChange >= 0 ? <TrendingUp size={11} className="text-emerald-500" /> : <TrendingDown size={11} className="text-rose-500" />}
            <span>{toPersian(formatNumber(Math.abs(equalIndexChange)))} واحد</span>
          </div>
        </div>

        {/* ارزش معاملات */}
        <div className="p-3 sm:p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[11px] font-bold text-[var(--text-secondary)]">ارزش معاملات</span>
            <Activity size={13} className="text-blue-500" />
          </div>
          <div className="text-base sm:text-xl font-black text-blue-600 dark:text-blue-400 font-mono">
            {toPersian((tradeValue / 1000000000000).toFixed(2))} <span className="text-xs font-normal">همت</span>
          </div>
          <div className="text-[10px] text-[var(--text-muted)] mt-1">
            خرد سهام و حق تقدم
          </div>
        </div>

        {/* تراز پول حقیقی */}
        <div className="p-3 sm:p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)]">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[11px] font-bold text-[var(--text-secondary)]">پول حقیقی</span>
            <Coins size={13} className={realMoney >= 0 ? 'text-emerald-500' : 'text-rose-500'} />
          </div>
          <div className={`text-base sm:text-xl font-black font-mono ${realMoney >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
            {realMoney >= 0 ? '+' : ''}{toPersian((realMoney / 1000000000).toFixed(0))} <span className="text-xs font-normal">م.ت</span>
          </div>
          <div className="text-[10px] text-[var(--text-muted)] mt-1">
            {realMoney >= 0 ? '🟢 ورود پول حقیقی' : '🔴 خروج پول'}
          </div>
        </div>
      </div>

      {/* فیلترها و جستجوی نمادها */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5 mb-4">
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {[
            { id: 'all', label: 'همه نمادها' },
            { id: 'positive', label: 'نمادهای مثبت 🟢' },
            { id: 'negative', label: 'نمادهای منفی 🔴' },
            { id: 'leveraged', label: 'صندوق‌های اهرمی و ETF' }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilterType(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                filterType === f.id
                  ? 'bg-blue-500 text-white font-black shadow-xs'
                  : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-color)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative min-w-[200px]">
          <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            placeholder="جستجوی نماد (فولاد، فملی...)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-3 pr-8 py-1.5 text-xs rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </div>

      {/* نمایش کارتی یا جدولی */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {filteredSymbols.map((item) => {
            const isPositive = item.changePercent > 0;
            const isNegative = item.changePercent < 0;

            return (
              <div
                key={item.key}
                className="group relative rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-blue-500/50 p-4 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-black px-2 py-0.5 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                        {item.symbol}
                      </span>
                      <h3 className="text-xs font-bold text-[var(--text-secondary)]">
                        {item.name}
                      </h3>
                    </div>

                    <span className={`text-xs font-black font-mono inline-flex items-center gap-0.5 px-2 py-0.5 rounded-lg ${
                      isPositive ? 'text-emerald-500 bg-emerald-500/10' : isNegative ? 'text-rose-500 bg-rose-500/10' : 'text-slate-400'
                    }`}>
                      {isPositive ? <TrendingUp size={12} /> : isNegative ? <TrendingDown size={12} /> : <Minus size={12} />}
                      {toPersian(item.changePercent)}%
                    </span>
                  </div>

                  {/* قیمت آخرین معامله */}
                  <div className="my-2 flex items-baseline justify-between">
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-black text-[var(--text-primary)] font-mono">
                        {toPersian(formatNumber(item.lastPrice))}
                      </span>
                      <span className="text-[11px] font-bold text-[var(--text-secondary)]">
                        ریال
                      </span>
                    </div>

                    <div className="text-[11px] text-[var(--text-muted)]">
                      پایانی: <strong className="text-[var(--text-secondary)] font-mono">{toPersian(formatNumber(item.finalPrice))}</strong>
                    </div>
                  </div>

                  {/* آمار حجم و ارزش */}
                  <div className="space-y-1 py-1.5 px-2 bg-[var(--bg-secondary)] rounded-xl my-2 text-[11px] text-[var(--text-muted)]">
                    <div className="flex justify-between">
                      <span>حجم معاملات:</span>
                      <strong className="text-[var(--text-secondary)] font-mono">{toPersian((item.volume / 1000000).toFixed(1))} M</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>ارزش معامله:</span>
                      <strong className="text-[var(--text-secondary)] font-mono">{toPersian((item.valueToman / 1000000000).toFixed(1))} میلیارد ت</strong>
                    </div>
                  </div>
                </div>

                {/* فوتر */}
                <div className="flex items-center justify-between pt-2 border-t border-[var(--border-subtle)] text-[10px] text-[var(--text-muted)]">
                  <span>P/E: {item.pe !== null ? toPersian(item.pe) : '—'}</span>
                  <span className="text-blue-500 font-bold">بورس تهران</span>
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
                <th>نماد و نام شرکت</th>
                <th>آخرین معامله (ریال)</th>
                <th>قیمت پایانی (ریال)</th>
                <th>درصد تغییر</th>
                <th>حجم معاملات</th>
                <th>ارزش معامله (تومان)</th>
                <th>P/E</th>
              </tr>
            </thead>
            <tbody>
              {filteredSymbols.map((item) => {
                const isPositive = item.changePercent > 0;
                const isNegative = item.changePercent < 0;

                return (
                  <tr key={item.key}>
                    <td>
                      <div className="flex items-center gap-2">
                        <span className="font-black px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs">
                          {item.symbol}
                        </span>
                        <span className="text-xs text-[var(--text-secondary)]">{item.name}</span>
                      </div>
                    </td>
                    <td className="font-black font-mono text-[var(--text-primary)]">
                      {toPersian(formatNumber(item.lastPrice))}
                    </td>
                    <td className="font-bold font-mono text-[var(--text-secondary)]">
                      {toPersian(formatNumber(item.finalPrice))}
                    </td>
                    <td>
                      <span className={`text-xs font-bold font-mono inline-flex items-center gap-0.5 px-2 py-0.5 rounded ${
                        isPositive ? 'text-emerald-500 bg-emerald-500/10' : isNegative ? 'text-rose-500 bg-rose-500/10' : 'text-slate-400'
                      }`}>
                        {isPositive ? '+' : ''}{toPersian(item.changePercent)}%
                      </span>
                    </td>
                    <td className="text-xs text-[var(--text-secondary)] font-mono">
                      {toPersian((item.volume / 1000000).toFixed(1))} M
                    </td>
                    <td className="text-xs font-bold text-[var(--text-primary)] font-mono">
                      {toPersian((item.valueToman / 1000000000).toFixed(1))} میلیارد ت
                    </td>
                    <td className="text-xs text-[var(--text-muted)]">
                      {item.pe !== null ? toPersian(item.pe) : '—'}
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
