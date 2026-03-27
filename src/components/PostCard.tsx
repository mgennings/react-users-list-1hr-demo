import { Spinner } from './Spinner'
import { ErrorNotice } from './ErrorNotice'
import type { Post, Comment, LoadState } from '../types'

export function PostCard({
  post,
  commentsState,
  onToggle,
}: {
  post: Post
  commentsState: LoadState<Comment[]>
  onToggle: () => void
}) {
  const isShowing = commentsState.status === 'success'
  const comments = isShowing ? commentsState.data : []

  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid #ddd',
        borderRadius: 12,
        padding: 14,
        boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
      }}
    >
      <div
        style={{
          fontWeight: 600,
          fontSize: '0.95rem',
          marginBottom: 4,
          textTransform: 'capitalize',
        }}
      >
        {post.title}
      </div>
      <div style={{ fontSize: '0.875rem', color: '#444', lineHeight: 1.5 }}>{post.body}</div>

      <button
        style={{
          marginTop: 10,
          background: 'none',
          border: '1px solid #ccc',
          borderRadius: 6,
          padding: '4px 10px',
          fontSize: '0.8rem',
          cursor: 'pointer',
          color: '#333',
        }}
        onClick={onToggle}
      >
        {commentsState.status === 'loading'
          ? 'Loading…'
          : isShowing
          ? `Hide comments (${comments.length})`
          : 'Show comments'}
      </button>

      {commentsState.status === 'loading' && (
        <div style={{ marginTop: 8 }}>
          <Spinner label="Loading comments…" />
        </div>
      )}

      {commentsState.status === 'error' && (
        <div style={{ marginTop: 8 }}>
          <ErrorNotice message={commentsState.error} onRetry={onToggle} />
        </div>
      )}

      {isShowing &&
        comments.map((c) => (
          <div
            key={c.id}
            style={{
              background: '#f4f6f8',
              border: '1px solid #e4e6e8',
              borderRadius: 8,
              padding: 10,
              marginTop: 8,
            }}
          >
            <div
              style={{
                fontWeight: 600,
                fontSize: '0.8rem',
                color: '#333',
                marginBottom: 2,
                textTransform: 'capitalize',
              }}
            >
              {c.name}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#888', marginBottom: 4 }}>{c.email}</div>
            <div style={{ fontSize: '0.8rem', color: '#555', lineHeight: 1.45 }}>{c.body}</div>
          </div>
        ))}
    </div>
  )
}
