'use client'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  // Log but never expose raw error details to the user
  console.error('Global error:', error)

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
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.5rem' }}>
            服务启动中
          </h2>
          <p style={{ fontSize: '0.875rem', color: '#86868B', marginBottom: '1.5rem' }}>
            AI命理引擎正在预热，请稍后刷新重试
          </p>
          <button
            onClick={reset}
            style={{
              background: '#C9A55C',
              color: '#000',
              border: 'none',
              borderRadius: '12px',
              padding: '0.75rem 2rem',
              fontSize: '0.875rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            刷新页面
          </button>
        </div>
      </body>
    </html>
  )
}
