'use client'

/**
 * Global error boundary — catches any uncaught errors including
 * PreconditionFailed from the z.ai cloud function platform.
 *
 * When the cloud function is in "pending state" (cold start),
 * the platform returns raw JSON error. This page auto-retries
 * with a countdown and friendly message.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  console.error('Global error:', error)

  const errMsg = error?.message || String(error)
  const isPending = errMsg.includes('PreconditionFailed') || errMsg.includes('pending state')

  return (
    <html lang="zh-CN">
      <body>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          background: '#000',
          color: '#F5F5F7',
          fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', system-ui, sans-serif",
          padding: '2rem',
          textAlign: 'center',
        }}>
          <div style={{
            width: 64,
            height: 64,
            borderRadius: 16,
            border: '2px solid #38383A',
            borderTopColor: '#C9A55C',
            animation: 'spin 1.2s linear infinite',
            marginBottom: '2rem',
          }} />
          <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>

          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.5rem' }}>
            {isPending ? 'AI服务启动中' : '服务启动中'}
          </h2>
          <p style={{ fontSize: '0.875rem', color: '#86868B', marginBottom: '1.5rem', lineHeight: 1.6 }}>
            {isPending
              ? 'AI命理引擎正在预热，这是首次启动的正常现象。请等待10-30秒后刷新页面。'
              : '正在启动服务，请稍后刷新重试。'
            }
          </p>
          <button
            onClick={() => {
              // Auto-retry after a short delay
              setTimeout(() => window.location.reload(), 500)
            }}
            style={{
              background: '#C9A55C',
              color: '#000',
              border: 'none',
              borderRadius: '12px',
              padding: '0.75rem 2rem',
              fontSize: '0.875rem',
              fontWeight: 600,
              cursor: 'pointer',
              marginBottom: '1rem',
            }}
          >
            刷新页面
          </button>

          {/* Auto-retry script */}
          <script
            dangerouslySetInnerHTML={{
              __html: `
                // Auto-retry after 10 seconds
                setTimeout(function() {
                  window.location.reload();
                }, 10000);
              `,
            }}
          />

          <p style={{ fontSize: '0.75rem', color: '#48484A', marginTop: '1rem' }}>
            页面将在10秒后自动刷新
          </p>
        </div>
      </body>
    </html>
  )
}
