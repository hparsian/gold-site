import { formatPrice, toPersian } from '../utils'

export default function PriceBoard({ metals, currencies, crypto }) {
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

  return (
    <div>
      {/* فلزات */}
      <section>
        <h2 style={{ borderBottom: '2px solid #d4af37', paddingBottom: '0.5rem' }}>✨ فلزات گرانبها</h2>
        <div className="grid-4">
          <PriceCard title="طلا (اونس)" value={metals.XAU} unit="USD" />
          <PriceCard title="نقره (اونس)" value={metals.XAG} unit="USD" />
          <PriceCard title="پلاتین (اونس)" value={metals.XPT} unit="USD" />
          <PriceCard title="پالادیوم (اونس)" value={metals.XPD} unit="USD" />
        </div>
      </section>

      {/* ارزها */}
      <section style={{ marginTop: '3rem' }}>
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

      {/* کریپتو */}
      <section style={{ marginTop: '3rem' }}>
        <h2 style={{ borderBottom: '2px solid #d4af37', paddingBottom: '0.5rem' }}>₿ دارایی‌های دیجیتال</h2>
        <div className="grid-4">
          <PriceCard title="بیت‌کوین" value={crypto.BTC} unit="USD" />
          <PriceCard title="اتریوم" value={crypto.ETH} unit="USD" />
          {crypto.USDT && <PriceCard title="تتر" value={crypto.USDT} unit="USD" />}
          {crypto.BNB && <PriceCard title="بایننس کوین" value={crypto.BNB} unit="USD" />}
        </div>
      </section>

      {/* توضیحات */}
      <div className="card" style={{ marginTop: '3rem', background: '#f9f9f9', borderRight: '4px solid #d4af37' }}>
        <h3>📌 نکات مهم</h3>
        <ul style={{ marginRight: '1.5rem' }}>
          <li>تمام نرخ‌های طلا، نقره و فلزات دیگر بر اساس اونس (troy ounce) است</li>
          <li>نرخ‌های ارز و کریپتو به صورت لحظه‌ای بروزرسانی می‌شوند</li>
          <li>این قیمت‌ها از منابع معتبر بین‌المللی گردآوری شده‌اند</li>
          <li>برای تصمیمات مالی مهم، لطفاً درباره تأخیرهای احتمالی مطلع باشید</li>
        </ul>
      </div>
    </div>
  );
}
