import { useState, useEffect } from 'react'
import { getAllRates } from './api/rates'
import { formatJalaliDate, formatTime, toPersian } from './utils'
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
                coins={rates.coins}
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
