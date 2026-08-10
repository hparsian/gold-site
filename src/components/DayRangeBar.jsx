import { formatPrice, toPersian } from '../utils';

export default function DayRangeBar({ low, high, current, unit = 'تومان', compact = false }) {
  if (!low || !high || !current || low >= high) {
    return (
      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
        <span>کف: {formatPrice(low)}</span> - <span>سقف: {formatPrice(high)}</span>
      </div>
    );
  }

  // محاسبه موقعیت فعلی در بازه ۰ تا ۱۰۰ درصد
  const range = high - low;
  const positionPercent = Math.min(100, Math.max(0, ((current - low) / range) * 100));

  if (compact) {
    return (
      <div style={{ minWidth: '110px' }} title={`کف: ${formatPrice(low)} | سقف: ${formatPrice(high)}`}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: '0.15rem' }}>
          <span>{formatPrice(low)}</span>
          <span>{formatPrice(high)}</span>
        </div>
        <div style={{
          height: '4px',
          background: 'var(--bg-secondary)',
          borderRadius: '2px',
          position: 'relative',
          overflow: 'visible',
          border: '1px solid var(--border-color)'
        }}>
          <div style={{
            height: '100%',
            width: `${positionPercent}%`,
            background: 'linear-gradient(90deg, #ef4444 0%, #eab308 50%, #22c55e 100%)',
            borderRadius: '2px'
          }} />
          <div style={{
            position: 'absolute',
            left: `${positionPercent}%`,
            top: '50%',
            transform: 'translate(-50%, -50%)',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: 'var(--text-primary)',
            boxShadow: '0 0 4px rgba(0,0,0,0.5)',
            border: '1.5px solid var(--bg-card)'
          }} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: '100%', minWidth: '130px' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        fontSize: '0.72rem', 
        color: 'var(--text-secondary)',
        marginBottom: '0.2rem'
      }}>
        <div>
          <span style={{ color: 'var(--danger)', fontWeight: 600 }}>کف: </span>
          <span>{formatPrice(low)}</span>
        </div>
        <div>
          <span style={{ color: 'var(--success)', fontWeight: 600 }}>سقف: </span>
          <span>{formatPrice(high)}</span>
        </div>
      </div>

      <div style={{
        height: '5px',
        background: 'var(--bg-secondary)',
        borderRadius: '3px',
        position: 'relative',
        border: '1px solid var(--border-color)'
      }}>
        <div style={{
          height: '100%',
          width: `${positionPercent}%`,
          background: 'linear-gradient(90deg, #ef4444 0%, #eab308 50%, #22c55e 100%)',
          borderRadius: '3px'
        }} />
        <div style={{
          position: 'absolute',
          left: `${positionPercent}%`,
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: '9px',
          height: '9px',
          borderRadius: '50%',
          background: 'var(--gold-primary)',
          boxShadow: '0 0 6px rgba(212, 175, 55, 0.8)',
          border: '1.5px solid var(--bg-card)'
        }} />
      </div>
    </div>
  );
}
