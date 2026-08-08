import { useState, useEffect } from 'react'
import { getAllRates } from './api/rates'
import { formatPrice, formatJalaliDate, formatTime, toPersian } from './utils'
import PriceBoard from './components/PriceBoard'
import Calculator from './components/Calculator'
import Navigation from './components/Navigation'

export default function App() {
  const [rates, setRates] = useState(null)
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState('home')
  const [lastUpdate, setLastUpdate] = useState(new Date())

  useEffect(() => {
    const fetchRates = async () => {
      setLoading(true)
      const data = await getAllRates()
      setRates(data)
      setLastUpdate(new Date())
      setLoading(false)
    }

    fetchRates()

    // بروزرسانی هر ۱۰ دقیقه
    const interval = setInterval(fetchRates, 600000)
    return () => clearInterval(interval)
  }, [])

  const handleRefresh = async () => {
    setLoading(true)
    const data = await getAllRates()
    setRates(data)
    setLastUpdate(new Date())
    setLoading(false)
  }

  return (
    <div className="app">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />

      <main className="container page">
        {loading && <div className="alert alert-info">در حال بارگذاری...</div>}

        {/* صفحه اصلی */}
        {currentPage === 'home' && (
          <div>
            <header style={{ background: 'linear-gradient(135deg, #d4af37 0%, #c9a428 100%)', color: '#1a1a1a', padding: '3rem 0', marginBottom: '2rem', marginLeft: '-1rem', marginRight: '-1rem', paddingLeft: '1rem', paddingRight: '1rem' }}>
              <div className="container">
                <h1>مرجع قیمت‌های معتبر</h1>
                <p>قیمت‌های لحظه‌ای طلا، فلزات گرانبها، ارزها و کریپتوکارنسی</p>
              </div>
            </header>

            {/* اطلاعات بروزرسانی */}
            <div className="card" style={{ background: '#f0f8ff', borderRight: '4px solid #d4af37' }}>
              <div className="flex">
                <div>
                  <strong>تاریخ:</strong> {formatJalaliDate(lastUpdate)}
                  <br />
                  <strong>ساعت آخرین‌بروزرسانی:</strong> {formatTime(lastUpdate)}
                </div>
                <button className="btn-primary" onClick={handleRefresh} disabled={loading}>
                  {loading ? 'بروزرسانی...' : '🔄 بروزرسانی'}
                </button>
              </div>
            </div>

            {/* نمایشگر قیمت‌ها */}
            {rates && !loading && (
              <PriceBoard 
                metals={rates.metals}
                currencies={rates.currencies}
                crypto={rates.crypto}
              />
            )}
          </div>
        )}

        {/* صفحه محاسبه‌گر */}
        {currentPage === 'calculator' && (
          <div>
            <h1>محاسبه‌گر قیمت</h1>
            {rates && !loading && (
              <Calculator 
                metals={rates.metals}
                currencies={rates.currencies}
              />
            )}
          </div>
        )}

        {/* صفحه درباره */}
        {currentPage === 'about' && (
          <div>
            <h1>درباره ما</h1>
            <div className="card">
              <h3>هدف این سایت</h3>
              <p>
                این سایت به عنوان یک مرجع معتبر برای قیمت‌های لحظه‌ای طلا، فلزات گرانبها، ارزها و دارایی‌های دیجیتال طراحی شده است. 
              </p>
              <p>
                ما اطلاعات خود را از منابع معتبر بین‌المللی جمع‌آوری می‌کنیم و آن‌ها را با کمترین تأخیر برای شما نمایش می‌دهیم.
              </p>

              <h3 style={{ marginTop: '2rem' }}>منابع داده</h3>
              <ul style={{ marginRight: '2rem' }}>
                <li>CurrencyFreaks - برای ارزها و فلزات</li>
                <li>بازارهای جهانی - برای اطلاعات لحظه‌ای</li>
              </ul>

              <h3 style={{ marginTop: '2rem' }}>سلب مسئولیت</h3>
              <p>
                این سایت صرفاً برای اطلاع‌رسانی است. قیمت‌های نمایش‌داده‌شده ممکن است با تأخیر به‌روزرسانی شوند. 
                برای تصمیمات مالی مهم، لطفاً با منابع رسمی تماس بگیرید.
              </p>
            </div>
          </div>
        )}
      </main>

      <footer>
        <div className="container">
          <p>&copy; {toPersian(new Date().getFullYear())} - مرجع قیمت‌های معتبر</p>
          <p style={{ marginTop: '0.5rem', opacity: 0.8 }}>تمام حقوق محفوظ است</p>
        </div>
      </footer>
    </div>
  )
}
