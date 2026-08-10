import { useState, useMemo } from 'react';
import { 
  Compass, 
  TrendingUp, 
  TrendingDown, 
  Percent, 
  Coins, 
  DollarSign, 
  ShieldCheck, 
  Award, 
  HelpCircle, 
  Sparkles,
  ArrowRightLeft,
  Flame
} from 'lucide-react';
import { formatPrice, formatPercent, toPersian, calculateCoinBubble } from '../utils';

export default function ArbitrageRadar({ 
  goldCoins = [], 
  currencies = [], 
  globalMetals = [] 
}) {
  const goldOunceUsd = globalMetals.find(m => m.key === 'XAU_USD')?.price || 2915.5;
  const freeUsdRate = currencies.find(c => c.key === 'USD_FREE')?.price || 93500;

  // محاسبه دلار ضمنی مسکوکات و طلا
  // دلار ضمنی = نرخی از دلار که اگر در فرمول ضرب شود ارزش ذاتی دقیقاً مساوی قیمت بازار می‌شود!
  const impliedRates = useMemo(() => {
    const TROY_OUNCE = 31.1034768;
    const goldGramUsd = goldOunceUsd / TROY_OUNCE;

    // ۱. سکه امامی
    const emamiPrice = goldCoins.find(c => c.key === 'emami')?.price || 78500000;
    const emamiGoldWeight = 8.133 * 0.900;
    const emamiImpliedUsd = Math.round(emamiPrice / (emamiGoldWeight * goldGramUsd));

    // ۲. سکه بهار آزادی
    const azadiPrice = goldCoins.find(c => c.key === 'azadi')?.price || 72800000;
    const azadiGoldWeight = 8.133 * 0.900;
    const azadiImpliedUsd = Math.round(azadiPrice / (azadiGoldWeight * goldGramUsd));

    // ۳. نیم سکه
    const halfPrice = goldCoins.find(c => c.key === 'half')?.price || 42800000;
    const halfGoldWeight = 4.0665 * 0.900;
    const halfImpliedUsd = Math.round(halfPrice / (halfGoldWeight * goldGramUsd));

    // ۴. ربع سکه
    const quarterPrice = goldCoins.find(c => c.key === 'quarter')?.price || 24900000;
    const quarterGoldWeight = 2.03325 * 0.900;
    const quarterImpliedUsd = Math.round(quarterPrice / (quarterGoldWeight * goldGramUsd));

    // ۵. طلای ۱۸ عیار
    const gold18Price = goldCoins.find(c => c.key === 'gold18')?.price || 6720000;
    const gold18ImpliedUsd = Math.round(gold18Price / (0.750 * goldGramUsd));

    // ۶. طلای آب‌شده
    const meltedPrice = goldCoins.find(c => c.key === 'goldMelted')?.price || 29100000;
    const meltedImpliedUsd = Math.round((meltedPrice / 4.6083 * (750 / 705)) / (0.750 * goldGramUsd));

    return [
      {
        name: 'طلای آب‌شده (مظنه بازار)',
        symbol: 'Melted Gold',
        impliedUsd: meltedImpliedUsd,
        marketPrice: meltedPrice,
        unit: 'مثقال',
        gapPercent: ((meltedImpliedUsd - freeUsdRate) / freeUsdRate) * 100,
        risk: 'بسیار کم (صفر حباب)',
        score: 98
      },
      {
        name: 'طلای ۱۸ عیار خام',
        symbol: 'Gold 18k',
        impliedUsd: gold18ImpliedUsd,
        marketPrice: gold18Price,
        unit: 'گرم',
        gapPercent: ((gold18ImpliedUsd - freeUsdRate) / freeUsdRate) * 100,
        risk: 'بسیار کم',
        score: 95
      },
      {
        name: 'سکه بهار آزادی (طرح قدیم)',
        symbol: 'Azadi Coin',
        impliedUsd: azadiImpliedUsd,
        marketPrice: azadiPrice,
        unit: 'عدد',
        gapPercent: ((azadiImpliedUsd - freeUsdRate) / freeUsdRate) * 100,
        risk: 'متوسط',
        score: 82
      },
      {
        name: 'سکه امامی (طرح جدید)',
        symbol: 'Emami Coin',
        impliedUsd: emamiImpliedUsd,
        marketPrice: emamiPrice,
        unit: 'عدد',
        gapPercent: ((emamiImpliedUsd - freeUsdRate) / freeUsdRate) * 100,
        risk: 'بالا',
        score: 68
      },
      {
        name: 'نیم سکه بهار آزادی',
        symbol: 'Half Coin',
        impliedUsd: halfImpliedUsd,
        marketPrice: halfPrice,
        unit: 'عدد',
        gapPercent: ((halfImpliedUsd - freeUsdRate) / freeUsdRate) * 100,
        risk: 'بسیار بالا',
        score: 55
      },
      {
        name: 'ربع سکه بهار آزادی',
        symbol: 'Quarter Coin',
        impliedUsd: quarterImpliedUsd,
        marketPrice: quarterPrice,
        unit: 'عدد',
        gapPercent: ((quarterImpliedUsd - freeUsdRate) / freeUsdRate) * 100,
        risk: 'ریسک حباب شدید',
        score: 42
      }
    ];
  }, [goldCoins, goldOunceUsd, freeUsdRate]);

  return (
    <div style={{ marginBottom: '2.5rem' }}>
      
      {/* هدر بخش رادار آربیتراژ */}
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
            background: 'linear-gradient(135deg, #d4af37 0%, #ca8a04 100%)', 
            color: '#0f172a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(212, 175, 55, 0.4)'
          }}>
            <Compass size={22} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
              رادار ارزندگی سرمایه‌گذاری و دلار ضمنی طلا
            </h2>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              تحلیل آربیتراژ، محاسبه نرخ دلار مستتر در طلا و رتبه‌بندی امن‌ترین گزینه‌های خرید
            </p>
          </div>
        </div>

        {/* نرخ دلار آزاد مبنا */}
        <div style={{ 
          background: 'var(--bg-secondary)', 
          border: '1px solid var(--border-color)', 
          padding: '0.45rem 0.95rem', 
          borderRadius: '0.5rem',
          fontSize: '0.82rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <span style={{ color: 'var(--text-secondary)' }}>دلار آزاد بازار:</span>
          <span style={{ fontWeight: 800, color: 'var(--gold-dark)' }}>{formatPrice(freeUsdRate)} تومان</span>
        </div>
      </div>

      {/* توضیح دلار ضمنی */}
      <div style={{ 
        background: 'var(--bg-card)', 
        border: '1px solid var(--border-color)', 
        borderRadius: '0.75rem', 
        padding: '1rem 1.25rem',
        marginBottom: '1.5rem',
        fontSize: '0.82rem',
        lineHeight: 1.7,
        color: 'var(--text-secondary)'
      }}>
        <strong style={{ color: 'var(--gold-dark)', display: 'block', marginBottom: '0.25rem' }}>
          💡 دلار ضمنی (Implied Dollar Rate) چیست و چه کاربردی دارد؟
        </strong>
        دلار ضمنی نشان می‌دهد که در حال حاضر هر کالای طلا بر مبنای چه نرخی از دلار قیمت‌گذاری شده است.
        اگر دلار ضمنی یک دارایی کمتر یا نزدیک به دلار آزاد ({formatPrice(freeUsdRate)} تومان) باشد، آن کالا <strong>ارزش ذاتی بالاتری</strong> داشته و حباب کمتری دارد. در مقابل هر چه دلار ضمنی بالاتر باشد، نشان‌دهنده حباب روانی و ریسک سرمایه‌گذاری بیشتر است.
      </div>

      {/* جدول ماتریس ارزندگی */}
      <div className="market-table-container">
        <table className="market-table">
          <thead>
            <tr>
              <th style={{ textAlign: 'center', width: '50px' }}>رتبه</th>
              <th>عنوان دارایی</th>
              <th>قیمت بازار</th>
              <th>دلار ضمنی (تومان)</th>
              <th>اختلاف با دلار آزاد</th>
              <th>سطح ریسک حباب</th>
              <th>امتیاز ارزندگی خرید</th>
            </tr>
          </thead>
          <tbody>
            {impliedRates.map((item, index) => {
              const isOverpriced = item.gapPercent > 10;
              return (
                <tr key={item.symbol}>
                  {/* رتبه ارزندگی */}
                  <td style={{ textAlign: 'center' }}>
                    <span style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: index === 0 ? 'var(--gold-primary)' : 'var(--bg-secondary)',
                      color: index === 0 ? '#0f172a' : 'var(--text-secondary)',
                      fontWeight: 800,
                      fontSize: '0.78rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {toPersian(index + 1)}
                    </span>
                  </td>

                  {/* نام دارایی */}
                  <td>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {item.symbol}
                    </div>
                  </td>

                  {/* قیمت بازار */}
                  <td>
                    <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                      {formatPrice(item.marketPrice)}
                    </span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginRight: '0.25rem' }}>
                      تومان / {item.unit}
                    </span>
                  </td>

                  {/* دلار ضمنی */}
                  <td>
                    <span style={{ fontWeight: 800, fontSize: '0.98rem', color: 'var(--gold-dark)' }}>
                      {formatPrice(item.impliedUsd)} تومان
                    </span>
                  </td>

                  {/* اختلاف با دلار آزاد */}
                  <td>
                    <span className={item.gapPercent > 15 ? 'badge-down' : 'badge-up'}>
                      {item.gapPercent >= 0 ? '+' : ''}{formatPercent(item.gapPercent)}
                    </span>
                  </td>

                  {/* سطح ریسک */}
                  <td>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '0.2rem 0.5rem',
                      borderRadius: '0.35rem',
                      background: item.score >= 90 ? 'var(--success-bg)' : item.score >= 70 ? 'var(--warning-bg)' : 'var(--danger-bg)',
                      color: item.score >= 90 ? 'var(--success-text)' : item.score >= 70 ? '#b45309' : 'var(--danger-text)'
                    }}>
                      {item.risk}
                    </span>
                  </td>

                  {/* امتیاز ارزندگی */}
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{
                        flex: 1,
                        height: '6px',
                        background: 'var(--bg-secondary)',
                        borderRadius: '3px',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          height: '100%',
                          width: `${item.score}%`,
                          background: item.score >= 90 ? 'var(--success)' : item.score >= 70 ? 'var(--gold-primary)' : 'var(--danger)',
                          borderRadius: '3px'
                        }} />
                      </div>
                      <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-primary)', minWidth: '35px' }}>
                        {toPersian(item.score)}/۱۰۰
                      </span>
                    </div>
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
