const spinnerStyle: React.CSSProperties = {
  width: 16,
  height: 16,
  borderRadius: '50%',
  border: '2px solid #ccc',
  borderTopColor: '#555',
  display: 'inline-block',
  animation: 'spin 0.6s linear infinite',
  flexShrink: 0,
}

const noticeStyle: React.CSSProperties = {
  background: '#fff',
  border: '1px solid #ddd',
  borderRadius: 12,
  padding: 14,
}

export function Spinner({ label }: { label: string }) {
  return (
    <div style={noticeStyle} aria-busy="true">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={spinnerStyle} role="status" aria-label="Loading" />
        <span style={{ fontSize: '0.9rem', color: '#555' }}>{label}</span>
      </div>
    </div>
  )
}
