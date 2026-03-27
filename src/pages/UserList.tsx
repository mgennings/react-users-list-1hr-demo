import { Spinner } from '../components/Spinner'
import { ErrorNotice } from '../components/ErrorNotice'
import type { User, LoadState } from '../types'

export function UserList({
  usersState,
  selectedUserId,
  onSelect,
  onRetry,
}: {
  usersState: LoadState<User[]>
  selectedUserId: number | null
  onSelect: (id: number) => void
  onRetry: () => void
}) {
  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <div
        style={{
          fontWeight: 800,
          fontSize: '0.85rem',
          textTransform: 'uppercase',
          letterSpacing: '0.07em',
          color: '#777',
        }}
      >
        Users
      </div>

      {usersState.status === 'loading' && <Spinner label="Loading users…" />}
      {usersState.status === 'error' && (
        <ErrorNotice message={usersState.error} onRetry={onRetry} />
      )}
      {usersState.status === 'success' && (
        <div style={{ display: 'grid', gap: 8 }}>
          {usersState.data.map((u) => {
            const isSelected = u.id === selectedUserId
            return (
              <div
                key={u.id}
                style={{
                  background: '#fff',
                  border: `1px solid ${isSelected ? '#0071e3' : '#ddd'}`,
                  borderRadius: 12,
                  padding: 14,
                  boxShadow: isSelected
                    ? '0 0 0 2px rgba(0,113,227,0.18)'
                    : '0 1px 3px rgba(0,0,0,0.06)',
                  cursor: 'pointer',
                  transition: 'border-color 0.15s, box-shadow 0.15s',
                }}
                onClick={() => onSelect(u.id)}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onKeyDown={(e) => e.key === 'Enter' && onSelect(u.id)}
              >
                <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: 2 }}>
                  {u.name}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#666' }}>
                  @{u.username} · {u.email}
                </div>
                {u.company?.name && (
                  <div style={{ fontSize: '0.8rem', color: '#999', marginTop: 2 }}>
                    {u.company.name}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
