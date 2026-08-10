import { useState } from 'react';
import { formatPrice, toPersian } from '../utils';
import { ArrowLeftRight, Repeat } from 'lucide-react';

export default function MultiConverter({ 
  goldCoins = [], 
  currencies = [], 
  cryptos = [], 
  globalMetals = [] 
}) {
  const [amount, setAmount] = useState(100);
  const [fromAsset, setFromAsset] = useState('USD');
  const [toAsset, setToAsset] = useState('TOMAN');

  // نرخ‌های تبدیل پایه بر اساس تومان
  const getAssetPriceInToman = (assetKey) => {
    if (assetKey === 'TOMAN') return 1;
    if (assetKey === 'IRR') return 0.1; // ریال
    if (assetKey === 'USD') return currencies.find(c => c.key === 'USD_FREE')?.price || 93500;
    if (assetKey === 'EUR') return currencies.find(c => c.key === 'EUR')?.price || 101500;
    if (assetKey === 'AED') return currencies.find(c => c.key === 'AED')?.price || 25500;
    if (assetKey === 'GBP') return currencies.find(c => c.key === 'GBP')?.price || 119500;
    if (assetKey === 'TRY') return currencies.find(c => c.key === 'TRY')?.price || 2720;
    if (assetKey === 'CAD') return currencies.find(c => c.key === 'CAD')?.price || 68200;
    if (assetKey === 'USDT') return currencies.find(c => c.key === 'USDT_TOMAN')?.price || 93800;
    if (assetKey === 'BTC') return cryptos.find(c => c.key === 'BTC')?.priceToman || 9051700000;
    if (assetKey === 'ETH') return cryptos.find(c => c.key === 'ETH')?.priceToman || 257950000;
    if (assetKey === 'GOLD18_GRAM') return goldCoins.find(g => g.key === 'gold18')?.price || 6720000;
    if (assetKey === 'GOLD_MESGHAL') return goldCoins.find(g => g.key === 'goldMelted')?.price || 29100000;
    if (assetKey === 'COIN_EMAMI') return goldCoins.find(g => g.key === 'emami')?.price || 78500000;
    if (assetKey === 'COIN_HALF') return goldCoins.find(g => g.key === 'half')?.price || 42800000;
    if (assetKey === 'COIN_QUARTER') return goldCoins.find(g => g.key === 'quarter')?.price || 24900000;
    return 1;
  };

  const assetList = [
    { key: 'TOMAN', name: 'تومان ایران (TOMAN)' },
    { key: 'IRR', name: 'ریال ایران (IRR)' },
    { key: 'USD', name: 'دلار آمریکا (USD)' },
    { key: 'USDT', name: 'دلار تتر (USDT)' },
    { key: 'AED', name: 'درهم امارات (AED)' },
    { key: 'EUR', name: 'یورو (EUR)' },
    { key: 'GBP', name: 'پوند انگلیس (GBP)' },
    { key: 'TRY', name: 'لیر ترکیه (TRY)' },
    { key: 'CAD', name: 'دلار کانادا (CAD)' },
    { key: 'GOLD18_GRAM', name: 'گرم طلای ۱۸ عیار' },
    { key: 'GOLD_MESGHAL', name: 'مثقال طلا (مظنه)' },
    { key: 'COIN_EMAMI', name: 'سکه تمام امامی' },
    { key: 'COIN_HALF', name: 'نیم سکه بهار' },
    { key: 'COIN_QUARTER', name: 'ربع سکه بهار' },
    { key: 'BTC', name: 'بیت‌کوین (BTC)' },
    { key: 'ETH', name: 'اتریوم (ETH)' },
  ];

  const fromPriceToman = getAssetPriceInToman(fromAsset);
  const toPriceToman = getAssetPriceInToman(toAsset);

  const convertedValue = (Number(amount) || 0) * (fromPriceToman / toPriceToman);

  const swapAssets = () => {
    setFromAsset(toAsset);
    setToAsset(fromAsset);
  };

  return (
    <div className="card" style={{ padding: '1.75rem', marginBottom: '2.5rem', borderTop: '3px solid var(--gold-primary)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.5rem' }}>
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
          <ArrowLeftRight size={20} />
        </div>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
            تبدیل‌گر هوشمند دارایی‌ها (ارز، طلا، سکه و کریپتو)
          </h2>
          <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            محاسبه آنی تبدیل تومان به دلار، درهم، گرم طلا، سکه، تتر و ارزهای دیجیتال با نرخ زنده
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '1rem', alignItems: 'center' }}>
        {/* مبدا */}
        <div>
          <label>مقدار و دارایی مبدأ:</label>
          <input
            id="converter-amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.5rem' }}
          />
          <select
            id="converter-from-asset"
            value={fromAsset}
            onChange={(e) => setFromAsset(e.target.value)}
            style={{ fontWeight: 600 }}
          >
            {assetList.map(a => (
              <option key={a.key} value={a.key}>{a.name}</option>
            ))}
          </select>
        </div>

        {/* دکمه جابجایی */}
        <div style={{ paddingTop: '0.5rem' }}>
          <button
            onClick={swapAssets}
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-primary)',
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: 'var(--shadow-sm)'
            }}
            title="جابجایی مبدأ و مقصد"
          >
            <Repeat size={18} />
          </button>
        </div>

        {/* مقصد */}
        <div>
          <label>نتیجه و دارایی مقصد:</label>
          <div style={{ 
            height: '46px', 
            background: 'var(--bg-secondary)', 
            border: '1px solid var(--border-color)', 
            borderRadius: '0.5rem',
            padding: '0.5rem 1rem',
            display: 'flex',
            alignItems: 'center',
            fontWeight: 800,
            fontSize: '1.2rem',
            color: 'var(--gold-dark)',
            marginBottom: '0.5rem'
          }}>
            {formatPrice(convertedValue, convertedValue < 1 ? 4 : 2)}
          </div>
          <select
            id="converter-to-asset"
            value={toAsset}
            onChange={(e) => setToAsset(e.target.value)}
            style={{ fontWeight: 600 }}
          >
            {assetList.map(a => (
              <option key={a.key} value={a.key}>{a.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* نمایش جزئیات نسبت تبدیل */}
      <div style={{ 
        marginTop: '1.25rem', 
        padding: '0.75rem 1rem', 
        background: 'var(--bg-secondary)', 
        borderRadius: '0.5rem',
        fontSize: '0.82rem',
        color: 'var(--text-secondary)',
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.5rem'
      }}>
        <span>
          نرخ برابری: ۱ {assetList.find(a => a.key === fromAsset)?.name} = <strong>{formatPrice(fromPriceToman / toPriceToman, 4)}</strong> {assetList.find(a => a.key === toAsset)?.name}
        </span>
        <span style={{ color: 'var(--text-muted)' }}>
          محاسبه بر اساس نرخ لحظه‌ای بازار آزاد
        </span>
      </div>
    </div>
  );
}
