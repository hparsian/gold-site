import { Coins, ShieldCheck, Scale, Heart, Sparkles, Activity, Layers } from 'lucide-react';

export default function Footer() {
  const hashtags = ['#دلار', '#طلا', '#ارزدیجیتال', '#بورس', '#خودرو', '#آهن', '#سیمان', '#قیر', '#پتروشیمی'];

  return (
    <footer style={{ 
      background: 'var(--footer-bg)', 
      color: 'var(--footer-text)', 
      borderTop: '1px solid var(--border-color)',
      padding: '2.5rem 0 1.5rem 0',
      marginTop: '3rem'
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
          
          {/* ستون ۱: معرفی سامانه */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem' }}>
              <div style={{ 
                width: '32px', 
                height: '32px', 
                borderRadius: '0.5rem', 
                background: 'linear-gradient(135deg, #d4af37 0%, #b89628 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0f172a'
              }}>
                <Coins size={18} />
              </div>
              <h4 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#f8fafc' }}>
                طلا و ارز <span style={{ color: '#facc15' }}>پلاس</span>
              </h4>
            </div>
            <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: '1.7', margin: 0 }}>
              مرجع مستقل و لحظه‌ای نرخ طلا، سکه، دلار و ارزهای آزاد، بازار خودرو، شاخص بورس تهران (TSETMC)، و کالاهای اساسی (آهن، سیمان، قیر و پتروشیمی).
            </p>
          </div>

          {/* ستون ۲: مقررات و استانداردهای بازار */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#f8fafc', marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Scale size={16} style={{ color: '#facc15' }} />
              قوانین و استانداردهای طلا و مسکوکات
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.8rem', color: '#94a3b8', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>• وزن سکه تمام بهار آزادی: ۸.۱۳۳ گرم با عیار ۹۰۰ (۲۱.۶)</li>
              <li>• وزن نیم سکه: ۴.۰۶۶ گرم | ربع سکه: ۲.۰۳۳ گرم</li>
              <li>• سود قانونی طلافروش: حداکثر ۷ درصد مصوب اتحادیه</li>
              <li>• مالیات ۹٪ ارزش افزوده فقط روی اجرت و سود طلا محاسبه می‌گردد.</li>
            </ul>
          </div>

          {/* ستون ۳: هشتگ‌های پربازدید و سلب مسئولیت */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#f8fafc', marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={16} style={{ color: '#10b981' }} />
              پوشش بازارها و سلب مسئولیت
            </h4>
            <p style={{ fontSize: '0.8rem', color: '#94a3b8', lineHeight: '1.7', margin: '0 0 0.85rem 0' }}>
              تمامی قیمت‌ها و شاخص‌های آماری صرفاً جهت اطلاع‌رسانی و شفافیت بازار بازنشر می‌شوند.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {hashtags.map(tag => (
                <span 
                  key={tag} 
                  style={{ 
                    fontSize: '0.72rem', 
                    fontWeight: 700, 
                    color: '#facc15', 
                    background: 'rgba(250, 204, 21, 0.1)', 
                    padding: '0.15rem 0.5rem', 
                    borderRadius: '0.35rem',
                    border: '1px solid rgba(250, 204, 21, 0.2)'
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* کپی‌رایت */}
        <div style={{ 
          paddingTop: '1.5rem', 
          borderTop: '1px solid rgba(255, 255, 255, 0.08)', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem',
          fontSize: '0.78rem',
          color: '#64748b'
        }}>
          <div>
            © {new Date().getFullYear()} سامانه جامع طلا، ارز، بورس، خودرو و کالاهای اساسی. تمامی حقوق محفوظ است.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            پایگاه داده زنده و هوشمند بازار
          </div>
        </div>
      </div>
    </footer>
  );
}
