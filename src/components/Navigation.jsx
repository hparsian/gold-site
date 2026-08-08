export default function Navigation({ currentPage, setCurrentPage }) {
  const navItems = [
    { id: 'home', label: '🏠 صفحه‌اصلی' },
    { id: 'calculator', label: '🧮 محاسبه‌گر' },
    { id: 'about', label: 'ℹ️ درباره' }
  ];

  return (
    <header style={{ background: '#1a1a1a', color: 'white', padding: '1rem 0', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <div className="container">
        <nav className="flex" style={{ justifyContent: 'space-between' }}>
          <h2 style={{ margin: 0, fontSize: '1.5rem' }}>💰 مرجع قیمت‌ها</h2>
          
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                style={{
                  background: currentPage === item.id ? '#d4af37' : 'transparent',
                  color: currentPage === item.id ? '#1a1a1a' : 'white',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  cursor: 'pointer',
                  borderRadius: '0.5rem',
                  transition: 'all 0.2s',
                  fontWeight: currentPage === item.id ? 'bold' : 'normal'
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
