import { Spinner } from '../components/Spinner'
import { ErrorNotice } from '../components/ErrorNotice'
import { PostCard } from '../components/PostCard'
import type { User, Post, Comment, LoadState } from '../types'

export function UserDetail({
  user,
  postsState,
  commentsById,
  onToggleComments,
  onRetryPosts,
}: {
  user: User
  postsState: LoadState<Post[]>
  commentsById: Record<number, LoadState<Comment[]>>
  onToggleComments: (postId: number) => void
  onRetryPosts: () => void
}) {
  const posts = postsState.status === 'success' ? postsState.data : []

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      {/* User detail card */}
      <div
        style={{
          fontWeight: 800,
          fontSize: '0.85rem',
          textTransform: 'uppercase',
          letterSpacing: '0.07em',
          color: '#777',
        }}
      >
        Details
      </div>
      <div
        style={{
          background: '#fff',
          border: '1px solid #ddd',
          borderRadius: 12,
          padding: 14,
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
        }}
      >
        <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: 4 }}>{user.name}</div>
        <div style={{ fontSize: '0.85rem', color: '#555', lineHeight: 1.7 }}>
          @{user.username}
          {' · '}
          <a href={`mailto:${user.email}`} style={{ color: '#0071e3' }}>
            {user.email}
          </a>
          {user.phone && (
            <>
              <br />
              {user.phone}
            </>
          )}
          {user.website && (
            <>
              <br />
              <a
                href={`https://${user.website}`}
                target="_blank"
                rel="noreferrer"
                style={{ color: '#0071e3' }}
              >
                {user.website}
              </a>
            </>
          )}
          {user.address?.city && (
            <>
              <br />
              {user.address.street}, {user.address.city}
            </>
          )}
          {user.company?.name && (
            <>
              <br />
              <em>{user.company.name}</em>
              {user.company.catchPhrase && ` — ${user.company.catchPhrase}`}
            </>
          )}
        </div>
      </div>

      {/* Posts */}
      <div
        style={{
          fontWeight: 800,
          fontSize: '0.85rem',
          textTransform: 'uppercase',
          letterSpacing: '0.07em',
          color: '#777',
        }}
      >
        Posts
      </div>

      {postsState.status === 'loading' && <Spinner label="Loading posts…" />}
      {postsState.status === 'error' && (
        <ErrorNotice message={postsState.error} onRetry={onRetryPosts} />
      )}
      {postsState.status === 'success' && (
        <div style={{ display: 'grid', gap: 8 }}>
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              commentsState={
                commentsById[post.id] ?? { status: 'idle', data: null, error: null }
              }
              onToggle={() => onToggleComments(post.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
