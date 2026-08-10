import { useState } from 'react';
import { calculateGoldInvoice, formatPrice, toPersian, formatJalaliDate } from '../utils';
import { Calculator, Copy, Check, Info, Sparkles, FileText, CheckCircle2, Printer, ShieldCheck } from 'lucide-react';

export default function GoldInvoiceCalculator({ gold18Price = 6720000 }) {
  const [weight, setWeight] = useState(5.5);
  const [goldPrice, setGoldPrice] = useState(gold18Price);
  const [ojratValue, setOjratValue] = useState(12); // ۱۲ درصد اجرت ساخت
  const [ojratType, setOjratType] = useState('percent'); // 'percent' | 'fixed'
  const [profitPercent, setProfitPercent] = useState(7); // ۷ درصد سود اتحادیه
  const [taxPercent, setTaxPercent] = useState(9); // ۹ درصد مالیات ارزش افزوده بر سود و اجرت
  const [copied, setCopied] = useState(false);
  const [showPrintableInvoice, setShowPrintableInvoice] = useState(false);

  const [customerName, setCustomerName] = useState('مشتری گرامی');
  const [productTitle, setProductTitle] = useState('دستبند طلای ۱۸ عیار');

  const result = calculateGoldInvoice({
    weightGrams: weight,
    gold18PriceToman: goldPrice,
    ojratValue,
    ojratType,
    profitPercent,
    taxPercent
  });

  const handleCopyInvoice = () => {
    const text = `🧾 پیش‌فاکتور خرید طلا
کالا: ${productTitle}
وزن طلا: ${toPersian(weight)} گرم
قیمت طلای ۱۸ عیار: ${formatPrice(goldPrice)} تومان
اجرت ساخت: ${toPersian(ojratValue)} ${ojratType === 'percent' ? 'درصد' : 'تومان/گرم'} (${formatPrice(result.ojratCost)} تومان)
سود طلافروش (${toPersian(profitPercent)}٪): ${formatPrice(result.profitCost)} تومان
مالیات بر ارزش افزوده (${toPersian(taxPercent)}٪ روی اجرت و سود): ${formatPrice(result.taxCost)} تومان
━━━━━━━━━━━━━━━
مبلغ نهایی پرداختی: ${formatPrice(result.totalPayable)} تومان
بهای تمام‌شده هر گرم: ${formatPrice(result.finalPricePerGram)} تومان
مرجع: طلا و ارز پلاس`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="card" style={{ padding: '1.75rem', marginBottom: '2.5rem', borderTop: '3px solid var(--gold-primary)' }}>
      {/* عنوان و راهنما */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div style={{ 
            width: '36px', 
            height: '36px', 
            borderRadius: '0.5rem', 
            background: 'var(--gold-light)', 
            color: 'var(--gold-dark)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Calculator size={20} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
              ماشین‌حساب و صدور رسمی فاکتور طلا و اجرت
            </h2>
            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              محاسبه دقیق قیمت نهایی خرید زیورآلات و طلای ساخته‌شده طبق آخرین مصوبه مالیاتی اتحادیه طلا
            </p>
          </div>
        </div>

        <div style={{ 
          background: 'var(--info-bg)', 
          padding: '0.4rem 0.85rem', 
          borderRadius: '0.5rem', 
          fontSize: '0.78rem',
          color: 'var(--info)'
        }}>
          ⚖️ طبق قانون جدید، <strong>اصل طلا از مالیات معاف است</strong> و مالیات ۹٪ تنها بر مجموع اجرت و سود تعلق می‌گیرد.
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        
        {/* ستون ورودی‌ها */}
        <div>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>
            ۱. مشخصات و پارامترهای فاکتور
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            
            {/* عنوان کالا و مشتری */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div>
                <label>نام کالا / زیور:</label>
                <input
                  type="text"
                  value={productTitle}
                  onChange={(e) => setProductTitle(e.target.value)}
                  placeholder="دستبند، النگو، انگشتر..."
                />
              </div>
              <div>
                <label>نام خریدار:</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="نام مشتری"
                />
              </div>
            </div>

            {/* وزن طلا */}
            <div>
              <label>وزن طلا (گرم):</label>
              <input
                id="invoice-gold-weight"
                type="number"
                step="0.01"
                min="0.01"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                style={{ fontWeight: 700 }}
              />
            </div>

            {/* قیمت طلای ۱۸ عیار */}
            <div>
              <label>قیمت هر گرم طلای ۱۸ عیار (تومان):</label>
              <input
                id="invoice-gold-price"
                type="number"
                value={goldPrice}
                onChange={(e) => setGoldPrice(e.target.value)}
                style={{ fontWeight: 700 }}
              />
            </div>

            {/* اجرت ساخت */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                <label style={{ margin: 0 }}>اجرت ساخت طلا:</label>
                <div style={{ display: 'flex', gap: '0.3rem' }}>
                  <button
                    onClick={() => setOjratType('percent')}
                    style={{
                      padding: '0.2rem 0.5rem',
                      fontSize: '0.75rem',
                      borderRadius: '0.3rem',
                      border: '1px solid var(--border-color)',
                      background: ojratType === 'percent' ? 'var(--gold-primary)' : 'var(--bg-secondary)',
                      color: ojratType === 'percent' ? '#0f172a' : 'var(--text-secondary)',
                      fontWeight: 600
                    }}
                  >
                    درصدی (٪)
                  </button>
                  <button
                    onClick={() => setOjratType('fixed')}
                    style={{
                      padding: '0.2rem 0.5rem',
                      fontSize: '0.75rem',
                      borderRadius: '0.3rem',
                      border: '1px solid var(--border-color)',
                      background: ojratType === 'fixed' ? 'var(--gold-primary)' : 'var(--bg-secondary)',
                      color: ojratType === 'fixed' ? '#0f172a' : 'var(--text-secondary)',
                      fontWeight: 600
                    }}
                  >
                    تومان به ازای هر گرم
                  </button>
                </div>
              </div>
              <input
                id="invoice-ojrat-value"
                type="number"
                step={ojratType === 'percent' ? '0.5' : '10000'}
                value={ojratValue}
                onChange={(e) => setOjratValue(e.target.value)}
                placeholder={ojratType === 'percent' ? 'مثلاً ۱۲ درصد' : 'مثلاً ۳۵۰,۰۰۰ تومان'}
                style={{ fontWeight: 700 }}
              />
            </div>

            {/* سود طلافروش و مالیات */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div>
                <label>سود طلافروش (درصد):</label>
                <input
                  id="invoice-profit-percent"
                  type="number"
                  value={profitPercent}
                  onChange={(e) => setProfitPercent(e.target.value)}
                  style={{ fontWeight: 700 }}
                />
              </div>
              <div>
                <label>مالیات ارزش افزوده (درصد):</label>
                <input
                  id="invoice-tax-percent"
                  type="number"
                  value={taxPercent}
                  onChange={(e) => setTaxPercent(e.target.value)}
                  style={{ fontWeight: 700 }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ستون فاکتور تفکیکی نهایی */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
              ۲. پیش‌نمایش فاکتور رسمی
            </h3>
            
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <button
                onClick={handlePrint}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.35rem 0.75rem',
                  fontSize: '0.78rem',
                  borderRadius: '0.4rem',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-secondary)',
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
                title="چاپ فاکتور رسمی"
              >
                <Printer size={14} />
                <span>چاپ فاکتور</span>
              </button>

              <button
                onClick={handleCopyInvoice}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.35rem 0.75rem',
                  fontSize: '0.78rem',
                  borderRadius: '0.4rem',
                  border: '1px solid var(--border-color)',
                  background: copied ? 'var(--success-bg)' : 'var(--bg-secondary)',
                  color: copied ? 'var(--success-text)' : 'var(--text-primary)',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'کپی شد!' : 'کپی متن'}</span>
              </button>
            </div>
          </div>

          <div style={{ 
            background: 'var(--bg-secondary)', 
            borderRadius: '0.75rem', 
            padding: '1.25rem',
            border: '1px solid var(--border-color)'
          }}>
            {/* ردیف‌های فاکتور */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px dashed var(--border-color)' }}>
                <span style={{ color: 'var(--text-secondary)' }}>بهای طلای خام ({toPersian(weight)} گرم):</span>
                <span style={{ fontWeight: 700 }}>{formatPrice(result.rawGoldCost)} تومان</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px dashed var(--border-color)' }}>
                <span style={{ color: 'var(--text-secondary)' }}>
                  اجرت ساخت ({toPersian(ojratValue)} {ojratType === 'percent' ? '٪' : 'تومان/گرم'}):
                </span>
                <span style={{ fontWeight: 700 }}>{formatPrice(result.ojratCost)} تومان</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px dashed var(--border-color)' }}>
                <span style={{ color: 'var(--text-secondary)' }}>سود مجاز طلافروش ({toPersian(profitPercent)}٪):</span>
                <span style={{ fontWeight: 700 }}>{formatPrice(result.profitCost)} تومان</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
                <span style={{ color: 'var(--text-secondary)' }}>مالیات بر ارزش افزوده ({toPersian(taxPercent)}٪ روی اجرت و سود):</span>
                <span style={{ fontWeight: 700 }}>{formatPrice(result.taxCost)} تومان</span>
              </div>

              {/* مبلغ نهایی کل فاکتور */}
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                background: 'var(--bg-card)', 
                padding: '0.85rem 1rem', 
                borderRadius: '0.5rem',
                border: '1px solid var(--gold-primary)',
                marginTop: '0.35rem'
              }}>
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>مبلغ نهایی فاکتور پرداختی:</div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--gold-dark)' }}>
                    {formatPrice(result.totalPayable)} <span style={{ fontSize: '0.85rem' }}>تومان</span>
                  </div>
                </div>
                <div style={{ textAlign: 'left', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  بهای هر گرم تمام‌شده:
                  <div style={{ fontWeight: 800, color: 'var(--text-primary)', fontSize: '0.92rem' }}>
                    {formatPrice(result.finalPricePerGram)} تومان
                  </div>
                </div>
              </div>

              {/* یادداشت قانون جدید مالیات */}
              <div style={{ 
                fontSize: '0.74rem', 
                color: 'var(--success-text)', 
                background: 'var(--success-bg)', 
                padding: '0.5rem 0.75rem', 
                borderRadius: '0.4rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                marginTop: '0.35rem'
              }}>
                <CheckCircle2 size={15} />
                <span>با قانون جدید مالیاتی، شما مبلغ <strong>{formatPrice(result.taxSavedComparedToOldLaw)} تومان</strong> کمتر مالیات پرداخت می‌کنید.</span>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
