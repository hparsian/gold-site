import { useState } from 'react';
import { 
  Boxes, 
  Search, 
  TrendingUp, 
  TrendingDown, 
  Layers, 
  Flame, 
  Building2, 
  Factory, 
  Clock, 
  ShieldCheck,
  Fuel,
  Droplet
} from 'lucide-react';
import { formatPrice, toPersian, formatNumber } from '../utils';

export default function CommoditiesTable({ commodities = {}, activeSubTab = 'iron' }) {
  const [currentTab, setCurrentTab] = useState(activeSubTab || 'iron'); // iron, cement, bitumen, petrochemicals
  const [search, setSearch] = useState('');

  const ironItems = commodities.ironAndSteel || [];
  const cementItems = commodities.cement || [];
  const bitumenItems = commodities.bitumen || [];
  const petroItems = commodities.petrochemicals || [];

  const getActiveList = () => {
    switch (currentTab) {
      case 'iron': return { title: 'آهن آلات، میلگرد و تیرآهن', icon: Boxes, color: '#64748b', items: ironItems };
      case 'cement': return { title: 'سیمان پاکتی، فله و بورس کالا', icon: Factory, color: '#78716c', items: cementItems };
      case 'bitumen': return { title: 'قیر پالایشگاهی، وکیوم باتوم و ایزوگام', icon: Droplet, color: '#0284c7', items: bitumenItems };
      case 'petrochemicals': return { title: 'محصولات پتروشیمی، پلیمر و متانول', icon: Flame, color: '#8b5cf6', items: petroItems };
      default: return { title: 'کالاهای پایه و صنعتی', icon: Boxes, color: '#64748b', items: ironItems };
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
    <div id="commodities-market-section" className="market-card" style={{ marginBottom: '2.5rem' }}>
      {/* سربرگ */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '0.65rem',
            background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            boxShadow: '0 4px 12px rgba(2, 132, 199, 0.3)'
          }}>
            <Boxes size={22} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800 }}>
                بازار کالاهای پایه، ساختمانی و بورس کالا (#آهن، #سیمان، #قیر، #پتروشیمی)
              </h2>
              <span style={{ 
                fontSize: '0.72rem', 
                fontWeight: 700, 
                padding: '0.15rem 0.5rem', 
                borderRadius: '1rem', 
                background: 'rgba(2, 132, 199, 0.12)', 
                color: '#0284c7',
                border: '1px solid rgba(2, 132, 199, 0.25)'
              }}>
                استعلام لحظه‌ای کارخانجات و بورس
              </span>
            </div>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              نرخ روز انواع میلگرد، تیرآهن، سیمان پاکتی و فله، قیر صادراتی و مواد پلیمری و پتروشیمی
            </p>
          </div>
        </div>

        {/* برچسب زمان */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
          <Clock size={14} />
          <span>بروزرسانی تالار صنعتی و معدنی: امروز</span>
        </div>
      </div>

      {/* تب‌های اختصاصی دسته‌های کالایی */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {[
            { id: 'iron', label: '🔩 آهن و میلگرد (#آهن)', count: ironItems.length },
            { id: 'cement', label: '🧱 سیمان و مصالح (#سیمان)', count: cementItems.length },
            { id: 'bitumen', label: '🛢️ قیر و عایق (#قیر)', count: bitumenItems.length },
            { id: 'petrochemicals', label: '🧪 مواد پتروشیمی و پلیمر (#پتروشیمی)', count: petroItems.length }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              style={{
                background: currentTab === tab.id ? '#0284c7' : 'var(--bg-secondary)',
                color: currentTab === tab.id ? '#ffffff' : 'var(--text-secondary)',
                border: '1px solid var(--border-color)',
                padding: '0.4rem 0.85rem',
                borderRadius: '0.5rem',
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.15s',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* جستجو */}
        <div style={{ position: 'relative', width: '220px' }}>
          <Search size={14} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input
            type="text"
            placeholder="جستجوی محصول، کارخانه..."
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

      {/* جدول اقلام */}
      <div style={{ overflowX: 'auto' }}>
        <table className="custom-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'right', fontSize: '0.8rem', fontWeight: 800 }}>نام کالا و محصول</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'right', fontSize: '0.8rem', fontWeight: 800 }}>کارخانه / تولیدکننده</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'right', fontSize: '0.8rem', fontWeight: 800 }}>مشخصات فنی و شرایط تحویل</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.8rem', fontWeight: 800 }}>قیمت روز</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'center', fontSize: '0.8rem', fontWeight: 800 }}>واحد سنجش</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'center', fontSize: '0.8rem', fontWeight: 800 }}>تغییر روزانه</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item, idx) => {
              const isPositive = item.changePercent > 0;
              const isNegative = item.changePercent < 0;

              return (
                <tr 
                  key={item.key}
                  style={{
                    borderBottom: '1px solid var(--border-color)',
                    background: idx % 2 === 0 ? 'transparent' : 'rgba(255, 255, 255, 0.02)',
                    transition: 'background 0.15s'
                  }}
                >
                  {/* نام محصول */}
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                      {item.name}
                    </span>
                  </td>

                  {/* کارخانه */}
                  <td style={{ padding: '0.75rem 1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    {item.factory}
                  </td>

                  {/* مشخصات */}
                  <td style={{ padding: '0.75rem 1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    {item.specification || '—'}
                  </td>

                  {/* قیمت */}
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'left' }}>
                    <div style={{ fontSize: '0.96rem', fontWeight: 900, color: '#0284c7' }}>
                      {toPersian(formatNumber(item.price))}
                    </div>
                  </td>

                  {/* واحد */}
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    <span style={{ background: 'var(--bg-secondary)', padding: '0.2rem 0.5rem', borderRadius: '0.35rem' }}>
                      {item.unit}
                    </span>
                  </td>

                  {/* تغییر */}
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>
                    <span style={{
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      color: isPositive ? '#10b981' : isNegative ? '#ef4444' : '#94a3b8',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.2rem',
                      direction: 'ltr'
                    }}>
                      {isPositive ? '+' : ''}{toPersian(item.changePercent)}%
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
