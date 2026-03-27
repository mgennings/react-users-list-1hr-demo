const noticeStyle: React.CSSProperties = {
  borderColor: '#f5c6cb',
  background: '#fff5f5',
  border: '1px solid #f5c6cb',
  borderRadius: 12,
  padding: 14,
}

export function ErrorNotice({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div style={noticeStyle}>
      <div style={{ color: '#c0392b', fontWeight: 600, fontSize: '0.9rem', marginBottom: 6 }}>
        Something went wrong
      </div>
      <div style={{ fontSize: '0.85rem', color: '#666', marginBottom: onRetry ? 10 : 0 }}>
        {message}
      </div>
      {onRetry && (
        <button
          style={{
            background: '#0071e3',
            color: '#fff',
            border: 'none',
            borderRadius: 6,
            padding: '6px 14px',
            fontSize: '0.85rem',
            cursor: 'pointer',
          }}
          onClick={onRetry}
        >
          Try again
        </button>
      )}
    </div>
  )
}
