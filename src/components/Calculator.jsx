import { useState } from 'react'
import { formatPrice } from '../utils'

export default function Calculator({ metals, currencies }) {
  const [calculationType, setCalculationType] = useState('gold-gram');
  const [amount, setAmount] = useState('1');
  const [baseCurrency, setBaseCurrency] = useState('USD');
  const [result, setResult] = useState(null);

  const karats = {
    '24': 0.999,
    '22': 0.917,
    '21': 0.875,
    '18': 0.75,
    '14': 0.585,
    '10': 0.417,
    '9': 0.375
  };

  const handleCalculate = () => {
    if (!amount || isNaN(amount)) {
      setResult(null);
      return;
    }

    let calcResult = null;

    if (calculationType.startsWith('gold')) {
      // طلا
      const goldPricePerOunce = metals?.XAU || 2450;
      const gramPerOunce = 31.1035;
      const goldPricePerGram = goldPricePerOunce / gramPerOunce;

      if (calculationType === 'gold-gram') {
        // وزن به گرم
        calcResult = {
          title: `${formatPrice(amount)} گرم طلای خالص (24 عیار)`,
          value: parseFloat(amount) * goldPricePerGram,
          unit: baseCurrency
        };
      } else if (calculationType === 'gold-ounce') {
        // وزن به اونس
        calcResult = {
          title: `${formatPrice(amount)} اونس طلای خالص`,
          value: parseFloat(amount) * goldPricePerOunce,
          unit: baseCurrency
        };
      } else if (calculationType.startsWith('gold-') && calculationType !== 'gold-gram' && calculationType !== 'gold-ounce') {
        // کارات
        const karat = calculationType.split('-')[1];
        const purity = karats[karat] || 0.99;
        const purityPercent = Math.round(purity * 100);
        
        calcResult = {
          title: `${formatPrice(amount)} گرم طلای ${karat} عیار (${purityPercent}%)`,
          value: parseFloat(amount) * goldPricePerGram * purity,
          unit: baseCurrency
        };
      }
    } else if (calculationType === 'exchange') {
      // تبدیل ارز
      const rate = currencies?.[baseCurrency] || 1;
      calcResult = {
        title: `${formatPrice(amount)} USD`,
        value: parseFloat(amount) * rate,
        unit: baseCurrency,
        exchangeRate: rate
      };
    }

    setResult(calcResult);
  };

  const conversionOptions = [
    { value: 'gold-gram', label: 'طلا (گرم)' },
    { value: 'gold-ounce', label: 'طلا (اونس)' },
    { value: 'gold-22', label: 'طلای 22 عیار' },
    { value: 'gold-18', label: 'طلای 18 عیار' },
    { value: 'gold-14', label: 'طلای 14 عیار' },
    { value: 'exchange', label: 'تبدیل ارز' }
  ];

  return (
    <div>
      <div className="card" style={{ background: '#f0f8ff', borderRight: '4px solid #d4af37' }}>
        <h3>🧮 محاسبه‌گر معتبر</h3>

        <div style={{ marginTop: '1.5rem' }}>
          <label>
            <strong>نوع محاسبه:</strong>
          </label>
          <select 
            value={calculationType}
            onChange={(e) => {
              setCalculationType(e.target.value);
              setResult(null);
            }}
          >
            {conversionOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label>
            <strong>مقدار:</strong>
          </label>
          <input 
            type="number"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setResult(null);
            }}
            placeholder="عدد را وارد کنید"
            step="0.01"
            min="0"
          />
        </div>

        <div>
          <label>
            <strong>واحد پول:</strong>
          </label>
          <select 
            value={baseCurrency}
            onChange={(e) => setBaseCurrency(e.target.value)}
          >
            <option value="USD">دلار آمریکا (USD)</option>
            <option value="EUR">یورو (EUR)</option>
            <option value="GBP">پوند انگلیس (GBP)</option>
            <option value="IRR">ریال ایران (IRR)</option>
            <option value="JPY">ین ژاپن (JPY)</option>
          </select>
        </div>

        <button 
          className="btn-primary" 
          onClick={handleCalculate}
          style={{ width: '100%' }}
        >
          محاسبه کن
        </button>
      </div>

      {/* نتیجه */}
      {result && (
        <div className="card" style={{ background: '#e8f5e9', borderLeft: '4px solid #27ae60' }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ opacity: 0.8, marginBottom: '1rem' }}>{result.title}</p>
            <h1 style={{ color: '#27ae60', margin: '1rem 0' }}>
              {formatPrice(result.value)} {result.unit}
            </h1>
            {result.exchangeRate && (
              <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>
                نرخ تبدیل: {formatPrice(result.exchangeRate)} {result.unit} به ازای ۱ USD
              </p>
            )}
          </div>
        </div>
      )}

      {/* جدول مرجع */}
      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>📊 جدول مرجع</h3>
        
        <h4 style={{ marginTop: '1.5rem' }}>عیارهای طلا:</h4>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #ddd' }}>
              <th style={{ padding: '0.5rem', textAlign: 'right' }}>عیار</th>
              <th style={{ padding: '0.5rem', textAlign: 'right' }}>خلوص</th>
              <th style={{ padding: '0.5rem', textAlign: 'right' }}>کاربرد</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '0.5rem' }}>24 عیار</td>
              <td style={{ padding: '0.5rem' }}>99.9%</td>
              <td style={{ padding: '0.5rem' }}>طلای خالص</td>
            </tr>
            <tr style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '0.5rem' }}>22 عیار</td>
              <td style={{ padding: '0.5rem' }}>91.7%</td>
              <td style={{ padding: '0.5rem' }}>طلای تزیینی</td>
            </tr>
            <tr style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '0.5rem' }}>18 عیار</td>
              <td style={{ padding: '0.5rem' }}>75%</td>
              <td style={{ padding: '0.5rem' }}>جواهرات</td>
            </tr>
            <tr style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '0.5rem' }}>14 عیار</td>
              <td style={{ padding: '0.5rem' }}>58.5%</td>
              <td style={{ padding: '0.5rem' }}>جواهرات ارزان</td>
            </tr>
            <tr>
              <td style={{ padding: '0.5rem' }}>10 عیار</td>
              <td style={{ padding: '0.5rem' }}>41.7%</td>
              <td style={{ padding: '0.5rem' }}>آلیاژ</td>
            </tr>
          </tbody>
        </table>

        <h4 style={{ marginTop: '1.5rem' }}>واحدهای وزن:</h4>
        <ul style={{ marginRight: '1.5rem' }}>
          <li>1 اونس (troy ounce) = {formatPrice(31.1035)} گرم</li>
          <li>1 کیلوگرم = {formatPrice(32.15)} اونس</li>
          <li>1 تولا (استفاده در ایران) = {formatPrice(3.11)} گرم</li>
        </ul>
      </div>
    </div>
  );
}
