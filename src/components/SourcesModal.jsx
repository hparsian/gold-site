import { ShieldCheck, CheckCircle2, Scale, Landmark, ExternalLink, HelpCircle, Layers, Cpu, Award } from 'lucide-react';
import { toPersian } from '../utils';

export default function SourcesModal({ isOpen, onClose }) {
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
          maxWidth: '720px',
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
              <ShieldCheck size={22} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                شفافیت داده‌ها، اصالت و مراجع رسمی قیمت‌گذاری
              </h3>
              <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                سامانه هوشمند پایش و تجمیع داده‌های مالی بازارهای طلا، ارز و مسکوکات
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

        {/* بخش ۱: منابع رسمی */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--gold-dark)', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
            <Landmark size={17} />
            منابع رسمی تغذیه و تجمیع نرخ‌ها
          </h4>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem' }}>
            
            <div style={{ padding: '0.85rem', background: 'var(--bg-secondary)', borderRadius: '0.6rem', borderRight: '3px solid var(--gold-primary)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span>🥇 شبکه اطلاع رسانی طلا و ارز (TGJU.org)</span>
                <a href="https://www.tgju.org/" target="_blank" rel="noreferrer" style={{ fontSize: '0.72rem', color: '#3b82f6', display: 'flex', alignItems: 'center', gap: '2px', textDecoration: 'none' }}>
                  مشاهده سایت <ExternalLink size={12} />
                </a>
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
                مرجع اصلی قیمت‌گذاری سکه امامی، بهار آزادی، مثقال مظنه آبشده و دلار آزاد تهران منطبق بر لحظه‌ای ترین نرخ‌های ثبت‌شده سامانه TGJU.
              </p>
            </div>

            <div style={{ padding: '0.85rem', background: 'var(--bg-secondary)', borderRadius: '0.6rem', borderRight: '3px solid #f59e0b' }}>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span>✨ پایگاه خبری طلا و جواهر (Tala.ir)</span>
                <a href="https://www.tala.ir/" target="_blank" rel="noreferrer" style={{ fontSize: '0.72rem', color: '#3b82f6', display: 'flex', alignItems: 'center', gap: '2px', textDecoration: 'none' }}>
                  مشاهده سایت <ExternalLink size={12} />
                </a>
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
                مرجع تخصصی اخبار طلا، مظنه زرگران بازار تهران، نرخ طلای ۱۸ و ۲۴ عیار و انواع مسکوکات و شمش‌های استاندارد.
              </p>
            </div>

            <div style={{ padding: '0.85rem', background: 'var(--bg-secondary)', borderRadius: '0.6rem', borderRight: '3px solid #3b82f6' }}>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                💵 بازار آزاد تهران و صرافی‌های دبی
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
                میانگین وزنی معاملات نقدی اسکناس دلار، درهم حواله دبی، یورو و سایر ارزهای شاخص بین‌المللی.
              </p>
            </div>

            <div style={{ padding: '0.85rem', background: 'var(--bg-secondary)', borderRadius: '0.6rem', borderRight: '3px solid #10b981' }}>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                🌐 انس جهانی و فلزات گرانبها
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
                نرخ لحظه‌ای Gold Spot (XAU/USD) از بورس‌های بین‌المللی لندن (LBMA) و نیویورک (COMEX) از طریق APIهای زنده.
              </p>
            </div>

            <div style={{ padding: '0.85rem', background: 'var(--bg-secondary)', borderRadius: '0.6rem', borderRight: '3px solid #8b5cf6' }}>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                ⚡ کریپتوکارنسی و تتر (USDT)
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
                تغذیه مستقیم از موتورهای قیمت‌گذاری نوبیتکس، بایننس و کوین‌گکو به صورت Real-time.
              </p>
            </div>

          </div>
        </div>

        {/* بخش ۲: استانداردهای دقیق عیار و اوزان */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--gold-dark)', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
            <Scale size={17} />
            استانداردهای ریاضی و اوزان رسمی مسکوکات
          </h4>

          <div style={{ background: 'var(--bg-secondary)', borderRadius: '0.6rem', padding: '0.85rem', fontSize: '0.82rem', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
            <ul style={{ margin: 0, paddingRight: '1.2rem' }}>
              <li><strong>سکه تمام بهار آزادی (امامی و قدیم):</strong> وزن دقیق ۸.۱۳۳ گرم، عیار ۲۱.۶ (۹۰۰ در هزار).</li>
              <li><strong>نیم سکه بهار آزادی:</strong> وزن دقیق ۴.۰۶۶ گرم، عیار ۲۱.۶ (۹۰۰ در هزار).</li>
              <li><strong>ربع سکه بهار آزادی:</strong> وزن دقیق ۲.۰۳۳ گرم، عیار ۲۱.۶ (۹۰۰ در هزار).</li>
              <li><strong>یک مثقال طلا (مظنه):</strong> معادل ۴.۶۰۸۳ گرم طلای ۱۷ عیار (۷۰۵ در هزار).</li>
              <li><strong>یک گرم طلای ۱۸ عیار:</strong> عیار ۷۵۰ در هزار که مبنای استاندارد ساخت و فروش طلا در ایران است.</li>
              <li><strong>یک انس تروا (Troy Ounce):</strong> معادل دقیق ۳۱.۱۰۳۴۷۶۸ گرم طلای ۲۴ عیار (۹۹۹.۹ در هزار).</li>
            </ul>
          </div>
        </div>

        {/* بخش ۳: فرمول علمی حباب و ارزش ذاتی */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--gold-dark)', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
            <Cpu size={17} />
            نحوه محاسبه ارزش ذاتی و حباب
          </h4>

          <div style={{ 
            background: 'var(--gold-light)', 
            border: '1px solid var(--gold-primary)', 
            borderRadius: '0.6rem', 
            padding: '0.85rem 1rem',
            fontSize: '0.8rem',
            lineHeight: 1.7,
            color: 'var(--text-primary)'
          }}>
            <p style={{ margin: '0 0 0.5rem 0', fontWeight: 700, color: 'var(--gold-dark)' }}>
              فرمول اتحادیه طلا و مسکوکات:
            </p>
            <div style={{ fontFamily: 'monospace', direction: 'ltr', background: 'rgba(0,0,0,0.06)', padding: '0.5rem', borderRadius: '0.35rem', marginBottom: '0.5rem', fontSize: '0.78rem' }}>
              ارزش ذاتی = [ (انس جهانی ÷ ۳۱.۱۰۳۵) × دلار آزاد × عیار سکه (۰.۹۰۰) × وزن سکه ] + هزینه ضرب
            </div>
            <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
              حباب سکه حاصل تفریق «قیمت معامله‌شده در بازار» از «ارزش ذاتی واقعی طلای داخل سکه» است.
            </p>
          </div>
        </div>

        {/* فوتر مدال */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
          <button
            onClick={onClose}
            style={{
              padding: '0.55rem 1.5rem',
              background: 'var(--gold-primary)',
              color: '#0f172a',
              fontWeight: 700,
              fontSize: '0.85rem',
              borderRadius: '0.5rem',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            متوجه شدم، بستن پنجره
          </button>
        </div>

      </div>
    </div>
  );
}
