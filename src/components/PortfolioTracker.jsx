import { useState, useEffect, useMemo } from 'react';
import { 
  Briefcase, 
  PlusCircle, 
  TrendingUp, 
  TrendingDown, 
  Trash2, 
  Download, 
  Upload, 
  Printer, 
  Coins, 
  DollarSign, 
  Scale, 
  Sparkles,
  PieChart as PieIcon,
  Calendar,
  AlertCircle,
  CheckCircle2,
  FileText
} from 'lucide-react';
import { formatPrice, formatPercent, toPersian, formatJalaliDate } from '../utils';

// لیست دارایی‌های قابل پشتیبانی در سبد
const SUPPORTED_ASSETS = [
  { id: 'gold18', name: 'طلای ۱۸ عیار', category: 'gold', unit: 'گرم', priceKey: 'gold18' },
  { id: 'goldMelted', name: 'طلای آب‌شده (مظنه)', category: 'gold', unit: 'مثقال', priceKey: 'goldMelted' },
  { id: 'gold24', name: 'طلای ۲۴ عیار', category: 'gold', unit: 'گرم', priceKey: 'gold24' },
  { id: 'emami', name: 'سکه امامی (طرح جدید)', category: 'coin', unit: 'عدد', priceKey: 'emami' },
  { id: 'azadi', name: 'سکه بهار آزادی (طرح قدیم)', category: 'coin', unit: 'عدد', priceKey: 'azadi' },
  { id: 'half', name: 'نیم سکه بهار آزادی', category: 'coin', unit: 'عدد', priceKey: 'half' },
  { id: 'quarter', name: 'ربع سکه بهار آزادی', category: 'coin', unit: 'عدد', priceKey: 'quarter' },
  { id: 'gerami', name: 'سکه یک گرمی', category: 'coin', unit: 'عدد', priceKey: 'gerami' },
  { id: 'USD_FREE', name: 'دلار آمریکا (آزاد)', category: 'currency', unit: 'دلار', priceKey: 'USD_FREE' },
  { id: 'EUR', name: 'یورو اروپا', category: 'currency', unit: 'یورو', priceKey: 'EUR' },
  { id: 'AED', name: 'درهم امارات', category: 'currency', unit: 'درهم', priceKey: 'AED' },
  { id: 'USDT', name: 'تتر (USDT)', category: 'crypto', unit: 'تتر', priceKey: 'USDT' },
  { id: 'BTC', name: 'بیت‌کوین (BTC)', category: 'crypto', unit: 'واحد', priceKey: 'BTC' },
  { id: 'ETH', name: 'اتریوم (ETH)', category: 'crypto', unit: 'واحد', priceKey: 'ETH' },
];

export default function PortfolioTracker({ 
  goldCoins = [], 
  currencies = [], 
  cryptos = [], 
  globalMetals = [] 
}) {
  // نگهداری لیست دارایی‌های ذخیره‌شده در LocalStorage
  const [portfolio, setPortfolio] = useState(() => {
    try {
      const saved = localStorage.getItem('tgju_portfolio_v2');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    // داده‌های نمونه اولیه جهت نمایش ملموس کاربر
    return [
      {
        id: '1',
        assetId: 'gold18',
        amount: 15.5, // 15.5 گرم
        buyPrice: 6550000, // قیمت خرید نمونه
        buyDate: '۱۴۰۴/۰۸/۱۵',
        note: 'خرید پس‌انداز طلای زینتی'
      },
      {
        id: '2',
        assetId: 'emami',
        amount: 2, // ۲ عدد سکه امامی
        buyPrice: 75500000,
        buyDate: '۱۴۰۴/۰۹/۲۰',
        note: 'خرید سرمایه‌گذاری سکه'
      },
      {
        id: '3',
        assetId: 'USD_FREE',
        amount: 500, // ۵۰۰ دلار
        buyPrice: 91500,
        buyDate: '۱۴۰۴/۱۰/۱۰',
        note: 'ارز پس‌انداز'
      }
    ];
  });

  // فرم افزودن دارایی جدید
  const [selectedAssetId, setSelectedAssetId] = useState('gold18');
  const [amountInput, setAmountInput] = useState('');
  const [buyPriceInput, setBuyPriceInput] = useState('');
  const [noteInput, setNoteInput] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);

  // همگام‌سازی با LocalStorage
  useEffect(() => {
    localStorage.setItem('tgju_portfolio_v2', JSON.stringify(portfolio));
  }, [portfolio]);

  // مپ کردن قیمت لحظه‌ای دارایی‌ها
  const livePriceMap = useMemo(() => {
    const map = {};
    goldCoins.forEach(item => { map[item.key] = item.price; });
    currencies.forEach(item => { map[item.key] = item.price; });
    cryptos.forEach(item => { map[item.symbol] = item.priceToman || (item.priceUsd * 93500); });
    return map;
  }, [goldCoins, currencies, cryptos]);

  // تنظیم قیمت پیشنهادی خرید هنگام تغییر دارایی انتخابی
  useEffect(() => {
    const currentPrice = livePriceMap[selectedAssetId];
    if (currentPrice && !buyPriceInput) {
      setBuyPriceInput(currentPrice.toString());
    }
  }, [selectedAssetId, livePriceMap]);

  // محاسبات پیشرفته سبد
  const portfolioStats = useMemo(() => {
    let totalInvested = 0;
    let totalCurrentValue = 0;
    let totalGoldGrams = 0;

    const enrichedItems = portfolio.map(item => {
      const assetDef = SUPPORTED_ASSETS.find(a => a.id === item.assetId) || {
        name: item.assetId,
        unit: 'واحد',
        category: 'other'
      };
      
      const currentPrice = livePriceMap[item.assetId] || item.buyPrice;
      const totalCost = item.amount * item.buyPrice;
      const currentValue = item.amount * currentPrice;
      const profitLoss = currentValue - totalCost;
      const profitLossPercent = totalCost > 0 ? ((profitLoss / totalCost) * 100) : 0;

      totalInvested += totalCost;
      totalCurrentValue += currentValue;

      // محاسبه وزن طلای خالص (بر حسب طلای ۱۸ عیار)
      if (item.assetId === 'gold18') {
        totalGoldGrams += item.amount;
      } else if (item.assetId === 'goldMelted') {
        // ۱ مثقال = ۴.۶۰۸۳ گرم ۱۷ عیار = ۴.۳۳ گرم ۱۸ عیار
        totalGoldGrams += item.amount * 4.33;
      } else if (item.assetId === 'emami' || item.assetId === 'azadi') {
        // ۸.۱۳۳ گرم ۹۰۰ عیار = ۹.۷۵ گرم ۱۸ عیار (۷۵۰)
        totalGoldGrams += item.amount * (8.133 * 0.900 / 0.750);
      } else if (item.assetId === 'half') {
        totalGoldGrams += item.amount * (4.066 * 0.900 / 0.750);
      } else if (item.assetId === 'quarter') {
        totalGoldGrams += item.amount * (2.033 * 0.900 / 0.750);
      } else if (item.assetId === 'gerami') {
        totalGoldGrams += item.amount * (1.016 * 0.900 / 0.750);
      }

      return {
        ...item,
        name: assetDef.name,
        unit: assetDef.unit,
        category: assetDef.category,
        currentPrice,
        totalCost,
        currentValue,
        profitLoss,
        profitLossPercent
      };
    });

    const netProfitLoss = totalCurrentValue - totalInvested;
    const netProfitLossPercent = totalInvested > 0 ? ((netProfitLoss / totalInvested) * 100) : 0;

    return {
      items: enrichedItems,
      totalInvested,
      totalCurrentValue,
      netProfitLoss,
      netProfitLossPercent,
      totalGoldGrams: parseFloat(totalGoldGrams.toFixed(2))
    };
  }, [portfolio, livePriceMap]);

  // افزودن دارایی جدید
  const handleAddAsset = (e) => {
    e.preventDefault();
    const amountNum = parseFloat(amountInput);
    const buyPriceNum = parseFloat(buyPriceInput);

    if (!amountNum || amountNum <= 0 || !buyPriceNum || buyPriceNum <= 0) {
      alert('لطفاً مقادیر معتبر برای مقدار و قیمت خرید وارد نمایید.');
      return;
    }

    const newItem = {
      id: Date.now().toString(),
      assetId: selectedAssetId,
      amount: amountNum,
      buyPrice: buyPriceNum,
      buyDate: new Date().toLocaleDateString('fa-IR'),
      note: noteInput.trim() || '-'
    };

    setPortfolio(prev => [newItem, ...prev]);
    setAmountInput('');
    setNoteInput('');
    setIsFormOpen(false);
  };

  // حذف آیتم
  const handleDeleteItem = (id) => {
    if (window.confirm('آیا از حذف این ردیف دارایی اطمینان دارید؟')) {
      setPortfolio(prev => prev.filter(item => item.id !== id));
    }
  };

  // خروجی فایل پشتیبان JSON
  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(portfolio, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `gold-portfolio-backup-${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // بازیابی فایل پشتیبان
  const handleImportJSON = (event) => {
    const fileReader = new FileReader();
    if (event.target.files && event.target.files[0]) {
      fileReader.readAsText(event.target.files[0], "UTF-8");
      fileReader.onload = (e) => {
        try {
          const parsed = JSON.parse(e.target.result);
          if (Array.isArray(parsed)) {
            setPortfolio(parsed);
            alert('سبد سرمایه‌گذاری شما با موفقیت بازیابی شد.');
          }
        } catch (error) {
          alert('فایل انتخاب شده ساختار معتبری ندارد.');
        }
      };
    }
  };

  // چاپ گزارش سبد
  const handlePrint = () => {
    window.print();
  };

  const selectedDef = SUPPORTED_ASSETS.find(a => a.id === selectedAssetId);

  return (
    <div style={{ marginBottom: '2.5rem' }}>
      
      {/* هدر بخش پورتفولیو */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '1.25rem',
        flexWrap: 'wrap',
        gap: '0.75rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div style={{ 
            width: '38px', 
            height: '38px', 
            borderRadius: '0.6rem', 
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', 
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
          }}>
            <Briefcase size={20} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
              مدیریت سبد دارایی و سرمایه‌گذاری من
            </h2>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              محاسبه لحظه‌ای ارزش کل دارایی‌ها، سود/زیان خالص و وزن طلای تحت تملک شما با بالاترین امنیت محلی
            </p>
          </div>
        </div>

        {/* دکمه‌های کنترل */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => setIsFormOpen(!isFormOpen)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'var(--gold-primary)',
              color: '#0f172a',
              padding: '0.5rem 1rem',
              borderRadius: '0.5rem',
              border: 'none',
              fontSize: '0.84rem',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            <PlusCircle size={16} />
            <span>ثبت خرید دارایی جدید</span>
          </button>

          <button
            onClick={handleExportJSON}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              padding: '0.5rem 0.85rem',
              borderRadius: '0.5rem',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
            title="دانلود نسخه پشتیبان آفلاین"
          >
            <Download size={14} />
            <span>پشتیبان‌گیری</span>
          </button>

          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              padding: '0.5rem 0.85rem',
              borderRadius: '0.5rem',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
            title="بازیابی فایل ذخیره شده"
          >
            <Upload size={14} />
            <span>بازیابی</span>
            <input type="file" accept=".json" onChange={handleImportJSON} style={{ display: 'none' }} />
          </label>

          <button
            onClick={handlePrint}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              padding: '0.5rem 0.85rem',
              borderRadius: '0.5rem',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
            title="چاپ کارنامه دارایی‌ها"
          >
            <Printer size={14} />
            <span>چاپ گزارش</span>
          </button>
        </div>
      </div>

      {/* کارت‌های خلاصه آماری سبد */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
        gap: '1rem',
        marginBottom: '1.5rem'
      }}>
        
        {/* ارزش فعلی کل سبد */}
        <div className="card" style={{ padding: '1.1rem', background: 'var(--bg-card)', borderRight: '4px solid var(--gold-primary)' }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
            ارزش روز کل دارایی‌ها
          </div>
          <div style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
            {formatPrice(portfolioStats.totalCurrentValue)} <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>تومان</span>
          </div>
          <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
            مجموع سرمایه خرید: {formatPrice(portfolioStats.totalInvested)} تومان
          </div>
        </div>

        {/* سود / زیان کل */}
        <div className="card" style={{ 
          padding: '1.1rem', 
          background: 'var(--bg-card)', 
          borderRight: `4px solid ${portfolioStats.netProfitLoss >= 0 ? 'var(--success)' : 'var(--danger)'}` 
        }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
            سود / زیان کل سبد
          </div>
          <div style={{ 
            fontSize: '1.35rem', 
            fontWeight: 900, 
            color: portfolioStats.netProfitLoss >= 0 ? 'var(--success)' : 'var(--danger)',
            marginBottom: '0.2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem'
          }}>
            {portfolioStats.netProfitLoss >= 0 ? '+' : ''}{formatPrice(portfolioStats.netProfitLoss)} 
            <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>تومان</span>
          </div>
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: portfolioStats.netProfitLoss >= 0 ? 'var(--success)' : 'var(--danger)' }}>
            بازدهی کل: {formatPercent(portfolioStats.netProfitLossPercent)}
          </div>
        </div>

        {/* مجموع وزن طلای خالص */}
        <div className="card" style={{ padding: '1.1rem', background: 'var(--bg-card)', borderRight: '4px solid #3b82f6' }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
            مجموع طلای خالص دارایی‌ها
          </div>
          <div style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
            {toPersian(portfolioStats.totalGoldGrams)} <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>گرم طلای ۱۸</span>
          </div>
          <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
            معادل تقریبی {toPersian((portfolioStats.totalGoldGrams / 4.33).toFixed(2))} مثقال طلا
          </div>
        </div>

        {/* تعداد اقلام سبد */}
        <div className="card" style={{ padding: '1.1rem', background: 'var(--bg-card)', borderRight: '4px solid #8b5cf6' }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
            تعداد ردیف‌های ثبت‌شده
          </div>
          <div style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
            {toPersian(portfolio.length)} <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>دارایی</span>
          </div>
          <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
            ذخیره ایمن و محلی در مرورگر
          </div>
        </div>

      </div>

      {/* فرم ثبت دارایی جدید */}
      {isFormOpen && (
        <div className="card" style={{ 
          marginBottom: '1.5rem', 
          background: 'var(--bg-secondary)', 
          border: '1px solid var(--gold-primary)',
          borderRadius: '0.75rem',
          padding: '1.25rem'
        }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, margin: '0 0 1rem 0', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <PlusCircle size={18} style={{ color: 'var(--gold-primary)' }} />
            ثبت خرید دارایی جدید در سبد
          </h3>

          <form onSubmit={handleAddAsset} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            
            {/* انتخاب نوع دارایی */}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--text-primary)' }}>
                نوع دارایی:
              </label>
              <select
                value={selectedAssetId}
                onChange={(e) => {
                  setSelectedAssetId(e.target.value);
                  const p = livePriceMap[e.target.value];
                  if (p) setBuyPriceInput(p.toString());
                }}
                style={{
                  width: '100%',
                  padding: '0.55rem',
                  borderRadius: '0.45rem',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  fontSize: '0.85rem'
                }}
              >
                {SUPPORTED_ASSETS.map(asset => (
                  <option key={asset.id} value={asset.id}>
                    {asset.name} ({asset.unit})
                  </option>
                ))}
              </select>
            </div>

            {/* مقدار / تعداد */}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--text-primary)' }}>
                مقدار / وزن ({selectedDef?.unit}):
              </label>
              <input
                type="number"
                step="any"
                min="0.0001"
                placeholder={`مثلاً ${selectedDef?.unit === 'گرم' ? '۱۵.۵' : '۲'}`}
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '0.55rem',
                  borderRadius: '0.45rem',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  fontSize: '0.85rem'
                }}
              />
            </div>

            {/* قیمت واحد خرید */}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--text-primary)' }}>
                قیمت واحد خرید (تومان):
              </label>
              <input
                type="number"
                min="1"
                placeholder="قیمت هر واحد هنگام خرید"
                value={buyPriceInput}
                onChange={(e) => setBuyPriceInput(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '0.55rem',
                  borderRadius: '0.45rem',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  fontSize: '0.85rem'
                }}
              />
              {buyPriceInput && (
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {formatPrice(Number(buyPriceInput))} تومان
                </span>
              )}
            </div>

            {/* یادداشت اختیاری */}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--text-primary)' }}>
                یادداشت (اختیاری):
              </label>
              <input
                type="text"
                placeholder="مثلاً پس‌انداز ماه تیر"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.55rem',
                  borderRadius: '0.45rem',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  fontSize: '0.85rem'
                }}
              />
            </div>

            {/* دکمه ثبت */}
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem' }}>
              <button
                type="submit"
                style={{
                  flex: 1,
                  padding: '0.6rem 1rem',
                  background: 'var(--success)',
                  color: '#ffffff',
                  fontWeight: 700,
                  border: 'none',
                  borderRadius: '0.45rem',
                  fontSize: '0.85rem',
                  cursor: 'pointer'
                }}
              >
                ثبت در سبد
              </button>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                style={{
                  padding: '0.6rem 1rem',
                  background: 'transparent',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '0.45rem',
                  fontSize: '0.85rem',
                  cursor: 'pointer'
                }}
              >
                انصراف
              </button>
            </div>

          </form>
        </div>
      )}

      {/* جدول دارایی‌های موجود در سبد */}
      <div className="market-table-container">
        <table className="market-table">
          <thead>
            <tr>
              <th>عنوان دارایی</th>
              <th>مقدار تملک</th>
              <th>میانگین خرید</th>
              <th>قیمت زنده بازار</th>
              <th>ارزش روز کل</th>
              <th>سود / زیان (تومان)</th>
              <th>درصد بازدهی</th>
              <th>تاریخ ثبت</th>
              <th style={{ textAlign: 'center' }}>عملیات</th>
            </tr>
          </thead>
          <tbody>
            {portfolioStats.items.length === 0 ? (
              <tr>
                <td colSpan="9" style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-muted)' }}>
                  هنوز هیچ دارایی در سبد شما ثبت نشده است. روی دکمه «ثبت خرید دارایی جدید» کلیک کنید.
                </td>
              </tr>
            ) : (
              portfolioStats.items.map((item) => {
                const isProfitable = item.profitLoss >= 0;
                return (
                  <tr key={item.id}>
                    
                    {/* نام دارایی */}
                    <td>
                      <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                        {item.name}
                      </div>
                      {item.note && item.note !== '-' && (
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                          {item.note}
                        </div>
                      )}
                    </td>

                    {/* مقدار */}
                    <td>
                      <span style={{ fontWeight: 800, color: 'var(--text-primary)' }}>
                        {toPersian(item.amount)}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginRight: '0.25rem' }}>
                        {item.unit}
                      </span>
                    </td>

                    {/* قیمت خرید */}
                    <td>
                      <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                        {formatPrice(item.buyPrice)} تومان
                      </span>
                    </td>

                    {/* قیمت زنده */}
                    <td>
                      <span style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                        {formatPrice(item.currentPrice)} تومان
                      </span>
                    </td>

                    {/* ارزش روز کل */}
                    <td>
                      <span style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--gold-dark)' }}>
                        {formatPrice(item.currentValue)} تومان
                      </span>
                    </td>

                    {/* سود یا زیان */}
                    <td>
                      <span style={{ 
                        fontWeight: 700, 
                        fontSize: '0.9rem',
                        color: isProfitable ? 'var(--success)' : 'var(--danger)'
                      }}>
                        {isProfitable ? '+' : ''}{formatPrice(item.profitLoss)} تومان
                      </span>
                    </td>

                    {/* درصد سود یا زیان */}
                    <td>
                      <span className={isProfitable ? 'badge-up' : 'badge-down'}>
                        {isProfitable ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                        {formatPercent(item.profitLossPercent)}
                      </span>
                    </td>

                    {/* تاریخ خرید */}
                    <td>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {item.buyDate}
                      </span>
                    </td>

                    {/* حذف */}
                    <td style={{ textAlign: 'center' }}>
                      <button
                        onClick={() => handleDeleteItem(item.id)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: 'var(--danger)',
                          cursor: 'pointer',
                          padding: '0.3rem',
                          borderRadius: '0.3rem'
                        }}
                        title="حذف این دارایی از سبد"
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>

                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
