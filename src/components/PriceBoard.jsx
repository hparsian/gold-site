import { useState } from 'react'
import { formatPrice } from '../utils'

export default function PriceBoard({ metals, currencies, crypto, coins }) {
  const [activeTab, setActiveTab] = useState('metals')

  if (!metals || !currencies || !crypto) {
    return <div className="alert alert-danger">خطا در بارگذاری نرخ‌ها</div>;
  }

  const PriceCard = ({ title, value, unit, change = null }) => (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <p style={{ margin: '0 0 0.5rem 0', opacity: 0.8, fontSize: '0.9rem' }}>{title}</p>
          <h3 style={{ margin: 0, color: '#d4af37' }}>
            {formatPrice(value)} {unit}
          </h3>
        </div>
        {change && (
          <div style={{ 
            background: change >= 0 ? '#d4edda' : '#f8d7da',
            padding: '0.5rem',
            borderRadius: '0.5rem',
            fontSize: '0.9rem',
            color: change >= 0 ? '#155724' : '#721c24'
          }}>
            {change >= 0 ? '📈' : '📉'} {formatPrice(Math.abs(change))}
          </div>
        )}
      </div>
    </div>
  );

  const tabs = [
    { id: 'metals', label: '✨ فلزات جهانی' },
    { id: 'coins', label: '🪙 سکه و طلای ایران' },
    { id: 'currencies', label: '💵 ارزها' },
    { id: 'crypto', label: '₿ دیجیتال' },
  ];

  return (
    <div>
      {/* تب‌های دسته‌بندی */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem', borderBottom: '2px solid #eee', paddingBottom: '0.5rem' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              background: activeTab === tab.id ? '#d4af37' : 'transparent',
              color: activeTab === tab.id ? '#1a1a1a' : '#333',
              border: activeTab === tab.id ? 'none' : '1px solid #ddd',
              padding: '0.6rem 1.25rem',
              cursor: 'pointer',
              borderRadius: '0.5rem',
              fontWeight: activeTab === tab.id ? 'bold' : 'normal',
              transition: 'all 0.2s'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* فلزات جهانی */}
      {activeTab === 'metals' && (
        <section>
          <h2 style={{ borderBottom: '2px solid #d4af37', paddingBottom: '0.5rem' }}>✨ فلزات گرانبها (اونس جهانی)</h2>
          <div className="grid-4">
            <PriceCard title="طلا (اونس)" value={metals.XAU} unit="USD" />
            <PriceCard title="نقره (اونس)" value={metals.XAG} unit="USD" />
            <PriceCard title="پلاتین (اونس)" value={metals.XPT} unit="USD" />
            <PriceCard title="پالادیوم (اونس)" value={metals.XPD} unit="USD" />
          </div>
        </section>
      )}

      {/* سکه و طلای ایران */}
      {activeTab === 'coins' && (
        <section>
          <h2 style={{ borderBottom: '2px solid #d4af37', paddingBottom: '0.5rem' }}>🪙 سکه و طلای ایران</h2>
          {!coins || !coins.items || coins.items.length === 0 ? (
            <div className="alert alert-danger">نرخ سکه در دسترس نیست</div>
          ) : (
            <>
              {coins.source === 'mock' && (
                <div className="alert alert-info">
                  ⚠️ این مقادیر نمونه (mock) هستند. برای نرخ واقعی، سایت را روی Vercel دیپلوی کنید.
                </div>
              )}
              {coins.source === 'mock-fallback' && (
                <div className="alert alert-info">
                  ⚠️ ساختار پاسخ منبع خارجی هنوز شناسایی نشده و مقادیر نمونه نمایش داده می‌شود.
                </div>
              )}
              <div className="grid-4">
                {coins.items.map(item => (
                  <PriceCard key={item.key} title={item.name} value={item.price} unit={item.unit} />
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {/* ارزها */}
      {activeTab === 'currencies' && (
        <section>
          <h2 style={{ borderBottom: '2px solid #d4af37', paddingBottom: '0.5rem' }}>💵 ارزهای اصلی</h2>
          <div className="grid-4">
            <PriceCard title="دلار آمریکا" value={currencies.USD || 1} unit="USD" />
            <PriceCard title="یورو" value={currencies.EUR} unit="USD" />
            <PriceCard title="پوند انگلیس" value={currencies.GBP} unit="USD" />
            <PriceCard title="ریال ایران" value={currencies.IRR || 42000} unit="IRR" />
            {currencies.JPY && <PriceCard title="ین ژاپن" value={currencies.JPY} unit="JPY" />}
            {currencies.CHF && <PriceCard title="فرانک سوئیس" value={currencies.CHF} unit="CHF" />}
          </div>
        </section>
      )}

      {/* کریپتو */}
      {activeTab === 'crypto' && (
        <section>
          <h2 style={{ borderBottom: '2px solid #d4af37', paddingBottom: '0.5rem' }}>₿ دارایی‌های دیجیتال</h2>
          <div className="grid-4">
            <PriceCard title="بیت‌کوین" value={crypto.BTC} unit="USD" />
            <PriceCard title="اتریوم" value={crypto.ETH} unit="USD" />
            {crypto.USDT && <PriceCard title="تتر" value={crypto.USDT} unit="USD" />}
            {crypto.BNB && <PriceCard title="بایننس کوین" value={crypto.BNB} unit="USD" />}
          </div>
        </section>
      )}

      {/* توضیحات */}
      <div className="card" style={{ marginTop: '3rem', background: '#f9f9f9', borderRight: '4px solid #d4af37' }}>
        <h3>📌 نکات مهم</h3>
        <ul style={{ marginRight: '1.5rem' }}>
          <li>نرخ فلزات جهانی بر اساس اونس (troy ounce) و به دلار است</li>
          <li>نرخ سکه و طلای ایران به تومان و بر اساس بازار داخلی است (شامل حباب بازار)</li>
          <li>نرخ‌ها از منابع معتبر گردآوری شده‌اند اما ممکن است با تأخیر بروزرسانی شوند</li>
          <li>برای تصمیمات مالی مهم، لطفاً با منابع رسمی تماس بگیرید</li>
        </ul>
      </div>
    </div>
  );
}
