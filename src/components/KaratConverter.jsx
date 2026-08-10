import { useState } from 'react';
import { mesghalToGram18, gram18ToMesghal, MESGHAL_GRAMS, formatPrice, toPersian } from '../utils';
import { Layers, Scale, CheckCircle } from 'lucide-react';

export default function KaratConverter({ gold18Price = 6720000, goldMesghalPrice = 29100000 }) {
  const [mesghalInput, setMesghalInput] = useState(goldMesghalPrice);
  const [gram18Input, setGram18Input] = useState(gold18Price);

  // تبدیل عیار دلخواه
  const [sourcePrice, setSourcePrice] = useState(gold18Price);
  const [sourceKarat, setSourceKarat] = useState(750); // عیار مبدأ (مثلاً 750 یا 18)
  const [targetKarat, setTargetKarat] = useState(999); // عیار مقصد (مثلاً 999 یا 24)

  // محاسبه مظنه به گرم ۱۸ عیار
  const calculatedGram18FromMesghal = mesghalToGram18(Number(mesghalInput) || 0);
  
  // محاسبه گرم ۱۸ عیار به مظنه
  const calculatedMesghalFromGram18 = gram18ToMesghal(Number(gram18Input) || 0);

  // محاسبه تبدیل عیار فرمول: (قیمت مبدا / عیار مبدا) * عیار مقصد
  const calculatedTargetPrice = sourceKarat > 0 
    ? Math.round((Number(sourcePrice) / Number(sourceKarat)) * Number(targetKarat))
    : 0;

  const karatPresets = [
    { name: 'عیار ۱۷ (مظنه آبشده ۷۰۵)', value: 705 },
    { name: 'عیار ۱۸ استاندارد (۷۵۰)', value: 750 },
    { name: 'عیار ۲۱ (کشورهای حاشیه خلیج فارس ۸۷۵)', value: 875 },
    { name: 'عیار ۲۲ (امارات و هندوستان ۹۱۶)', value: 916 },
    { name: 'عیار ۲۴ خالص (شمش طلا ۹۹۹)', value: 999 },
  ];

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
          <Layers size={20} />
        </div>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
            ماشین‌حساب تخصصی عیار، مثقال و مظنه طلا
          </h2>
          <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            تبدیل مظنه تهران به طلای ۱۸ عیار و تبدیل انواع عیارهای طلا (۱۷، ۱۸، ۲۱، ۲۲ و ۲۴)
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        
        {/* بخش ۱: تبدیل مظنه (مثقال ۱۷) به گرم ۱۸ */}
        <div style={{ 
          background: 'var(--bg-secondary)', 
          padding: '1.25rem', 
          borderRadius: '0.75rem',
          border: '1px solid var(--border-color)'
        }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.85rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Scale size={16} style={{ color: 'var(--gold-primary)' }} />
            تبدیل مظنه طلا (یک مثقال ۱۷) به گرم ۱۸ عیار
          </h3>

          <div style={{ marginBottom: '1rem' }}>
            <label>قیمت یک مثقال طلا (مظنه آبشده تهران):</label>
            <input
              type="number"
              value={mesghalInput}
              onChange={(e) => setMesghalInput(e.target.value)}
              style={{ fontWeight: 700 }}
            />
          </div>

          <div style={{ 
            background: 'var(--bg-card)', 
            padding: '0.85rem 1rem', 
            borderRadius: '0.5rem',
            border: '1px solid var(--border-color)'
          }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>قیمت معادل یک گرم طلای ۱۸ عیار (۷۵۰):</div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--gold-dark)', marginTop: '0.2rem' }}>
              {formatPrice(calculatedGram18FromMesghal)} <span style={{ fontSize: '0.8rem' }}>تومان</span>
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
              فرمول: (مظنه ÷ ۴.۶۰۸۳) × (۷۵۰ ÷ ۷۰۵)
            </div>
          </div>
        </div>

        {/* بخش ۲: تبدیل عیارهای مختلف */}
        <div style={{ 
          background: 'var(--bg-secondary)', 
          padding: '1.25rem', 
          borderRadius: '0.75rem',
          border: '1px solid var(--border-color)'
        }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.85rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Layers size={16} style={{ color: 'var(--gold-primary)' }} />
            تبدیل قیمت بر اساس عیارهای مختلف طلا
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <div>
              <label>عیار مبدأ:</label>
              <select value={sourceKarat} onChange={(e) => setSourceKarat(Number(e.target.value))}>
                {karatPresets.map(k => (
                  <option key={`src-${k.value}`} value={k.value}>{k.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label>عیار مقصد:</label>
              <select value={targetKarat} onChange={(e) => setTargetKarat(Number(e.target.value))}>
                {karatPresets.map(k => (
                  <option key={`tgt-${k.value}`} value={k.value}>{k.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label>قیمت هر گرم با عیار مبدأ ({sourceKarat}):</label>
            <input
              type="number"
              value={sourcePrice}
              onChange={(e) => setSourcePrice(e.target.value)}
              style={{ fontWeight: 700 }}
            />
          </div>

          <div style={{ 
            background: 'var(--bg-card)', 
            padding: '0.85rem 1rem', 
            borderRadius: '0.5rem',
            border: '1px solid var(--border-color)'
          }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>قیمت هر گرم با عیار مقصد ({targetKarat}):</div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--gold-dark)', marginTop: '0.2rem' }}>
              {formatPrice(calculatedTargetPrice)} <span style={{ fontSize: '0.8rem' }}>تومان</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
