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
  Tag
} from 'lucide-react';
import { formatPrice, toPersian, formatNumber } from '../utils';

export default function CarMarketTable({ cars = [] }) {
  const [activeCategory, setActiveCategory] = useState('all'); // all, domestic, assembled, imported
  const [selectedCompany, setSelectedCompany] = useState('all');
  const [search, setSearch] = useState('');

  const filteredCars = cars.filter(car => {
    if (activeCategory !== 'all' && car.category !== activeCategory) return false;
    if (selectedCompany !== 'all' && !car.company.includes(selectedCompany)) return false;
    if (search && !car.name.toLowerCase().includes(search.toLowerCase()) && !car.company.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div id="car-market-section" className="market-card" style={{ marginBottom: '2.5rem' }}>
      {/* سربرگ خودرو */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '0.65rem',
            background: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)'
          }}>
            <Car size={22} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800 }}>
                قیمت روز بازار خودرو (داخلی، مونتاژ و وارداتی)
              </h2>
              <span style={{ 
                fontSize: '0.72rem', 
                fontWeight: 700, 
                padding: '0.15rem 0.5rem', 
                borderRadius: '1rem', 
                background: 'rgba(239, 68, 68, 0.12)', 
                color: '#ef4444',
                border: '1px solid rgba(239, 68, 68, 0.25)'
              }}>
                قیمت بازار آزاد و کارخانه
              </span>
            </div>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              مقایسه شفاف قیمت تحویل نمایندگی و معاملات واقعی بازار آزاد تهران با احتساب اختلاف و حباب
            </p>
          </div>
        </div>

        {/* برچسب بروزرسانی */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
          <Clock size={14} />
          <span>استعلام قیمت میدانی: امروز</span>
        </div>
      </div>

      {/* فیلترها و دسته‌بندی‌ها */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
        
        {/* تب‌های دسته‌بندی */}
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {[
            { id: 'all', label: 'همه خودروها' },
            { id: 'domestic', label: 'خودروهای داخلی (ایران خودرو / سایپا)' },
            { id: 'assembled', label: 'مونتاژی (مدیران / بهمن / کرمان)' },
            { id: 'imported', label: 'خودروهای وارداتی (تویوتا / هیوندای)' }
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                background: activeCategory === cat.id ? '#ef4444' : 'var(--bg-secondary)',
                color: activeCategory === cat.id ? '#ffffff' : 'var(--text-secondary)',
                border: '1px solid var(--border-color)',
                padding: '0.4rem 0.85rem',
                borderRadius: '0.5rem',
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.15s'
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* جستجو */}
        <div style={{ position: 'relative', width: '220px' }}>
          <Search size={14} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input
            type="text"
            placeholder="جستجوی خودرو (تارا، دنا، تیگو...)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '0.4rem 2rem 0.4rem 0.75rem',
              fontSize: '0.78rem',
              borderRadius: '0.5rem',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              marginBottom: 0
            }}
          />
        </div>

      </div>

      {/* جدول خودروها */}
      <div style={{ overflowX: 'auto' }}>
        <table className="custom-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'right', fontSize: '0.8rem', fontWeight: 800 }}>مدل خودرو و مشخصات</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'right', fontSize: '0.8rem', fontWeight: 800 }}>سازنده / واردکننده</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.8rem', fontWeight: 800 }}>قیمت بازار آزاد (تومان)</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.8rem', fontWeight: 800 }}>قیمت مصوب کارخانه (تومان)</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'center', fontSize: '0.8rem', fontWeight: 800 }}>اختلاف کارخانه و بازار</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'center', fontSize: '0.8rem', fontWeight: 800 }}>تغییر روز</th>
            </tr>
          </thead>
          <tbody>
            {filteredCars.map((car, idx) => {
              const diff = car.marketPrice - car.factoryPrice;
              const diffPercent = ((diff / car.factoryPrice) * 100).toFixed(1);
              const isPositiveChange = car.changePercent >= 0;

              return (
                <tr 
                  key={car.key}
                  style={{
                    borderBottom: '1px solid var(--border-color)',
                    background: idx % 2 === 0 ? 'transparent' : 'rgba(255, 255, 255, 0.02)',
                    transition: 'background 0.15s'
                  }}
                >
                  {/* نام خودرو */}
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                        {car.name}
                      </span>
                      <span style={{ 
                        fontSize: '0.7rem', 
                        color: 'var(--text-secondary)', 
                        background: 'var(--bg-secondary)', 
                        padding: '0.1rem 0.4rem', 
                        borderRadius: '0.3rem' 
                      }}>
                        مدل {toPersian(car.year)}
                      </span>
                    </div>
                  </td>

                  {/* سازنده */}
                  <td style={{ padding: '0.75rem 1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    {car.company}
                  </td>

                  {/* قیمت بازار آزاد */}
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'left' }}>
                    <div style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ef4444' }}>
                      {toPersian(formatNumber(car.marketPrice))}
                    </div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>تومان</span>
                  </td>

                  {/* قیمت کارخانه */}
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'left' }}>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                      {toPersian(formatNumber(car.factoryPrice))}
                    </div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>تومان</span>
                  </td>

                  {/* اختلاف */}
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                    <span style={{
                      display: 'inline-flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      background: 'rgba(239, 68, 68, 0.08)',
                      border: '1px solid rgba(239, 68, 68, 0.2)',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '0.4rem'
                    }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#ef4444' }}>
                        +{toPersian(diffPercent)}%
                      </span>
                      <span style={{ fontSize: '0.68rem', color: 'var(--text-secondary)' }}>
                        ({toPersian(formatNumber(Math.round(diff / 1000000)))} م.ت)
                      </span>
                    </span>
                  </td>

                  {/* تغییر روز */}
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                    <span style={{
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      color: isPositiveChange ? '#ef4444' : '#10b981',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.2rem',
                      direction: 'ltr'
                    }}>
                      {isPositiveChange ? '+' : ''}{toPersian(car.changePercent)}%
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
