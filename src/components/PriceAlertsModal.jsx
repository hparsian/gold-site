import { useState, useEffect } from 'react';
import { Bell, Plus, Trash2, CheckCircle2, AlertTriangle, ArrowUpRight, ArrowDownRight, Volume2 } from 'lucide-react';
import { formatPrice, toPersian } from '../utils';

const ALERT_ASSETS = [
  { id: 'USD_FREE', name: 'دلار آمریکا (آزاد)', category: 'currency', defaultPrice: 61850 },
  { id: 'gold18', name: 'طلای ۱۸ عیار (هر گرم)', category: 'gold', defaultPrice: 3675000 },
  { id: 'emami', name: 'سکه امامی (طرح جدید)', category: 'coin', defaultPrice: 43200000 },
  { id: 'quarter', name: 'ربع سکه بهار آزادی', category: 'coin', defaultPrice: 15400000 },
  { id: 'XAU_USD', name: 'انس جهانی طلا (دلار)', category: 'metal', defaultPrice: 2452 },
  { id: 'USDT', name: 'تتر (USDT)', category: 'crypto', defaultPrice: 61900 },
  { id: 'BTC', name: 'بیت‌کوین (دلار)', category: 'crypto', defaultPrice: 60500 },
];

export default function PriceAlertsModal({ 
  isOpen, 
  onClose,
  goldCoins = [],
  currencies = [],
  cryptos = [],
  globalMetals = []
}) {
  const [alerts, setAlerts] = useState(() => {
    try {
      const saved = localStorage.getItem('tgju_price_alerts');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [
      {
        id: '1',
        assetId: 'USD_FREE',
        condition: 'above', // 'above' | 'below'
        targetPrice: 65000,
        createdAt: '۱۴۰۳/۰۵/۰۱',
        triggered: false
      },
      {
        id: '2',
        assetId: 'gold18',
        condition: 'below',
        targetPrice: 3600000,
        createdAt: '۱۴۰۳/۰۵/۰۱',
        triggered: false
      }
    ];
  });

  const [selectedAssetId, setSelectedAssetId] = useState('USD_FREE');
  const [condition, setCondition] = useState('above');
  const [targetPriceInput, setTargetPriceInput] = useState('');

  // همگام‌سازی ذخیره در مرورگر
  useEffect(() => {
    localStorage.setItem('tgju_price_alerts', JSON.stringify(alerts));
  }, [alerts]);

  // دریافت قیمت فعلی
  const getCurrentPrice = (assetId) => {
    const coin = goldCoins.find(c => c.key === assetId);
    if (coin) return coin.price;
    const curr = currencies.find(c => c.key === assetId);
    if (curr) return curr.price;
    const metal = globalMetals.find(m => m.key === assetId);
    if (metal) return metal.price;
    const cr = cryptos.find(c => c.symbol === assetId);
    if (cr) return cr.priceUsd;
    return 0;
  };

  const handleAddAlert = (e) => {
    e.preventDefault();
    const priceNum = parseFloat(targetPriceInput);
    if (!priceNum || priceNum <= 0) {
      alert('لطفاً قیمت هدف معتبر وارد نمایید.');
      return;
    }

    const newAlert = {
      id: Date.now().toString(),
      assetId: selectedAssetId,
      condition,
      targetPrice: priceNum,
      createdAt: new Date().toLocaleDateString('fa-IR'),
      triggered: false
    };

    setAlerts(prev => [newAlert, ...prev]);
    setTargetPriceInput('');
  };

  const handleDeleteAlert = (id) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.65)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1rem'
    }}
    onClick={onClose}
    >
      <div 
        style={{
          background: 'var(--bg-card)',
          borderRadius: '1rem',
          maxWidth: '650px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '1.75rem',
          border: '1px solid var(--border-color)',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)',
          direction: 'rtl'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* هدر مدال */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ 
              width: '36px', 
              height: '36px', 
              borderRadius: '0.6rem', 
              background: 'var(--gold-light)', 
              color: 'var(--gold-dark)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Bell size={20} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                سامانه هوشمند هشدار و گوش‌به‌زنگ قیمت
              </h3>
              <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                تنظیم تارگت و اطلاع‌رسانی خودکار به محض رسیدن قیمت‌ها به هدف
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            style={{
              background: 'var(--bg-secondary)',
              border: 'none',
              borderRadius: '50%',
              width: '30px',
              height: '30px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              fontWeight: 700
            }}
          >
            ✕
          </button>
        </div>

        {/* فرم ثبت هشدار جدید */}
        <form onSubmit={handleAddAlert} style={{ 
          background: 'var(--bg-secondary)', 
          padding: '1rem', 
          borderRadius: '0.75rem', 
          border: '1px solid var(--border-color)',
          marginBottom: '1.5rem'
        }}>
          <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: '0.75rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Plus size={16} style={{ color: 'var(--gold-primary)' }} />
            تعریف هشدار جدید
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
            
            {/* دارایی */}
            <div>
              <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 600, marginBottom: '0.25rem', color: 'var(--text-secondary)' }}>
                انتخاب دارایی:
              </label>
              <select
                value={selectedAssetId}
                onChange={(e) => setSelectedAssetId(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.45rem',
                  borderRadius: '0.4rem',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  fontSize: '0.82rem'
                }}
              >
                {ALERT_ASSETS.map(a => (
                  <option key={a.id} value={a.id}>{a.name}</option>
                ))}
              </select>
            </div>

            {/* شرط */}
            <div>
              <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 600, marginBottom: '0.25rem', color: 'var(--text-secondary)' }}>
                شرط هشدار:
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.45rem',
                  borderRadius: '0.4rem',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  fontSize: '0.82rem'
                }}
              >
                <option value="above">افزایش به بالاتر از هدف (≥</option>
                <option value="below">کاهش به کمتر از هدف (≤)</option>
              </select>
            </div>

            {/* قیمت هدف */}
            <div>
              <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 600, marginBottom: '0.25rem', color: 'var(--text-secondary)' }}>
                قیمت هدف:
              </label>
              <input
                type="number"
                placeholder="مثلاً ۶۵۰۰۰۰"
                value={targetPriceInput}
                onChange={(e) => setTargetPriceInput(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '0.45rem',
                  borderRadius: '0.4rem',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  fontSize: '0.82rem'
                }}
              />
            </div>

          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              قیمت فعلی: {formatPrice(getCurrentPrice(selectedAssetId))}
            </span>
            <button
              type="submit"
              style={{
                padding: '0.45rem 1.25rem',
                background: 'var(--gold-primary)',
                color: '#0f172a',
                border: 'none',
                borderRadius: '0.4rem',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              فعال‌سازی هشدار
            </button>
          </div>
        </form>

        {/* لیست هشدارهای فعال */}
        <div>
          <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
            هشدارهای ثبت‌شده شما ({toPersian(alerts.length)})
          </h4>

          {alerts.length === 0 ? (
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', textAlign: 'center', padding: '1.5rem' }}>
              هیچ هشداری تنظیم نشده است.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {alerts.map((alert) => {
                const asset = ALERT_ASSETS.find(a => a.id === alert.assetId) || { name: alert.assetId };
                const current = getCurrentPrice(alert.assetId);
                const isTriggered = alert.condition === 'above' ? current >= alert.targetPrice : current <= alert.targetPrice;

                return (
                  <div 
                    key={alert.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.75rem 1rem',
                      borderRadius: '0.5rem',
                      background: isTriggered ? 'var(--gold-light)' : 'var(--bg-secondary)',
                      border: `1px solid ${isTriggered ? 'var(--gold-primary)' : 'var(--border-color)'}`
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        {alert.condition === 'above' ? (
                          <ArrowUpRight size={16} style={{ color: 'var(--success)' }} />
                        ) : (
                          <ArrowDownRight size={16} style={{ color: 'var(--danger)' }} />
                        )}
                        <span>{asset.name}</span>
                        <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                          {alert.condition === 'above' ? 'رسیدن به بالاتر از' : 'رسیدن به کمتر از'} {formatPrice(alert.targetPrice)}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                        قیمت فعلی: {formatPrice(current)} {isTriggered && ' • 🔔 شرط محقق شد!'}
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeleteAlert(alert.id)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--danger)',
                        cursor: 'pointer',
                        padding: '0.3rem'
                      }}
                      title="حذف هشدار"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* فوتر مدال */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', marginTop: '1.25rem' }}>
          <button
            onClick={onClose}
            style={{
              padding: '0.45rem 1.25rem',
              background: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              borderRadius: '0.45rem',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            بستن
          </button>
        </div>

      </div>
    </div>
  );
}
