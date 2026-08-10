import { useState } from 'react'
import { formatPrice } from '../utils'

export default function PriceBoard({ metals = {}, currencies = {}, crypto = {}, coins = {} }) {
  const [activeTab, setActiveTab] = useState('metals')

  const safeMetals = metals || {};
  const safeCurrencies = currencies || {};
  const safeCrypto = crypto || {};
  const safeCoins = coins?.items || [];

  const PriceCard = ({ title, value, unit, change = null }) => (
    <div className="card" style={{ transition: 'transform 0.2s, box-shadow 0.2s' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <p style={{ margin: '0 0 0.5rem 0', opacity: 0.8, fontSize: '0.9rem' }}>{title}</p>
          <h3 style={{ margin: 0, color: '#d4af37' }}>
            {formatPrice(value)} {unit}
          </h3>
        </div>
        {change !== null && change !== undefined && (
          <div style={{ 
            background: change >= 0 ? '#d4edda' : '#f8d7da',
            padding: '0.4rem 0.6rem',
            borderRadius: '0.5rem',
            fontSize: '0.85rem',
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
    { id: 'currencies', label: '💵 ارزهای رایج' },
    { id: 'crypto', label: '₿ ارزهای دیجیتال' },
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
              background: activeTab === tab.id ? '#d4af37' : '#fff',
              color: activeTab === tab.id ? '#1a1a1a' : '#555',
              border: activeTab === tab.id ? '1px solid #d4af37' : '1px solid #ddd',
              padding: '0.6rem 1.25rem',
              cursor: 'pointer',
              borderRadius: '0.5rem',
              fontWeight: activeTab === tab.id ? 'bold' : '500',
              boxShadow: activeTab === tab.id ? '0 2px 8px rgba(212,175,55,0.3)' : 'none',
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
          <h2 style={{ borderBottom: '2px solid #d4af37', paddingBottom: '0.5rem' }}>✨ فلزات گرانبها (اونس جهانی به دلار)</h2>
          <div className="grid-4">
            <PriceCard title="طلا (اونس XAU)" value={safeMetals.XAU || 2450.8} unit="USD" />
            <PriceCard title="نقره (اونس XAG)" value={safeMetals.XAG || 29.45} unit="USD" />
            <PriceCard title="پلاتین (اونس XPT)" value={safeMetals.XPT || 985} unit="USD" />
            <PriceCard title="پالادیوم (اونس XPD)" value={safeMetals.XPD || 920} unit="USD" />
          </div>
        </section>
      )}

      {/* سکه و طلای ایران */}
      {activeTab === 'coins' && (
        <section>
          <h2 style={{ borderBottom: '2px solid #d4af37', paddingBottom: '0.5rem' }}>🪙 سکه و طلای بازار ایران</h2>
          {safeCoins.length === 0 ? (
            <div className="alert alert-info">در حال حاضر داده‌های پیش‌فرض نمایش داده می‌شود.</div>
          ) : null}
          <div className="grid-4">
            {safeCoins.map(item => (
              <PriceCard key={item.key} title={item.name} value={item.price} unit={item.unit || 'تومان'} />
            ))}
          </div>
        </section>
      )}

      {/* ارزها */}
      {activeTab === 'currencies' && (
        <section>
          <h2 style={{ borderBottom: '2px solid #d4af37', paddingBottom: '0.5rem' }}>💵 نرخ برابری ارزها نسبت به دلار آمریکا</h2>
          <div className="grid-4">
            <PriceCard title="دلار آمریکا (USD)" value={safeCurrencies.USD || 1} unit="USD" />
            <PriceCard title="یورو (EUR)" value={safeCurrencies.EUR || 0.92} unit="EUR" />
            <PriceCard title="پوند انگلیس (GBP)" value={safeCurrencies.GBP || 0.79} unit="GBP" />
            <PriceCard title="درهم امارات (AED)" value={safeCurrencies.AED || 3.67} unit="AED" />
            <PriceCard title="لیر ترکیه (TRY)" value={safeCurrencies.TRY || 32.85} unit="TRY" />
            <PriceCard title="فرانک سوئیس (CHF)" value={safeCurrencies.CHF || 0.89} unit="CHF" />
            <PriceCard title="دلار کانادا (CAD)" value={safeCurrencies.CAD || 1.36} unit="CAD" />
            <PriceCard title="دلار استرالیا (AUD)" value={safeCurrencies.AUD || 1.52} unit="AUD" />
            <PriceCard title="ین ژاپن (JPY)" value={safeCurrencies.JPY || 155.4} unit="JPY" />
            <PriceCard title="یوان چین (CNY)" value={safeCurrencies.CNY || 7.25} unit="CNY" />
            <PriceCard title="ریال ایران (IRR دولتی)" value={safeCurrencies.IRR || 42000} unit="IRR" />
          </div>
        </section>
      )}

      {/* کریپتو */}
      {activeTab === 'crypto' && (
        <section>
          <h2 style={{ borderBottom: '2px solid #d4af37', paddingBottom: '0.5rem' }}>₿ ارزهای دیجیتال (به دلار)</h2>
          <div className="grid-4">
            <PriceCard title="بیت‌کوین (BTC)" value={safeCrypto.BTC || 64200} unit="USD" />
            <PriceCard title="اتریوم (ETH)" value={safeCrypto.ETH || 2750} unit="USD" />
            <PriceCard title="بایننس کوین (BNB)" value={safeCrypto.BNB || 565} unit="USD" />
            <PriceCard title="سولانا (SOL)" value={safeCrypto.SOL || 155} unit="USD" />
            <PriceCard title="تون کوین (TON)" value={safeCrypto.TON || 6.2} unit="USD" />
            <PriceCard title="ریپل (XRP)" value={safeCrypto.XRP || 0.58} unit="USD" />
            <PriceCard title="دوج کوین (DOGE)" value={safeCrypto.DOGE || 0.12} unit="USD" />
            <PriceCard title="تتر (USDT)" value={safeCrypto.USDT || 1.00} unit="USD" />
          </div>
        </section>
      )}

      {/* توضیحات */}
      <div className="card" style={{ marginTop: '3rem', background: '#f9f9f9', borderRight: '4px solid #d4af37' }}>
        <h3>📌 نکات مهم</h3>
        <ul style={{ marginRight: '1.5rem' }}>
          <li>نرخ فلزات جهانی بر اساس هر اونس تروا (31.1035 گرم) و به دلار آمریکا محاسبه می‌شود.</li>
          <li>نرخ انواع سکه و طلا در ایران بر پایه معاملات روز بازار داخلی و به تومان است.</li>
          <li>نرخ‌های بین‌المللی و کریپتوکارنسی به طور خودکار از منابع معتبر جهانی بروزرسانی می‌شوند.</li>
          <li>برای انجام معاملات حساس و سنگین همواره قیمت روز صرافی‌های رسمی را ملاک قرار دهید.</li>
        </ul>
      </div>
    </div>
  );
}

