'use client'

import { useEffect } from 'react'

/**
 * Error boundary for the root layout.
 * Catches runtime errors in any route, including PreconditionFailed
 * errors from API calls that bubble up.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('App error:', error)
  }, [error])

  const errMsg = error?.message || String(error)
  const isPending = errMsg.includes('PreconditionFailed') || errMsg.includes('pending state')

  // Auto-retry for pending state errors
  useEffect(() => {
    if (isPending) {
      const timer = setTimeout(() => {
        window.location.reload()
      }, 8000)
      return () => clearTimeout(timer)
    }
  }, [isPending])

  return (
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
        width: 48,
        height: 48,
        borderRadius: 12,
        border: '2px solid #38383A',
        borderTopColor: '#C9A55C',
        animation: 'spin 1.2s linear infinite',
        marginBottom: '1.5rem',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>

      <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>
        {isPending ? 'AI服务启动中' : '出了点问题'}
      </h2>
      <p style={{ fontSize: '0.875rem', color: '#86868B', marginBottom: '1.5rem' }}>
        {isPending
          ? 'AI引擎正在预热，8秒后自动刷新...'
          : '请稍后重试'
        }
      </p>
      <button
        onClick={() => window.location.reload()}
        style={{
          background: '#C9A55C',
          color: '#000',
          border: 'none',
          borderRadius: '12px',
          padding: '0.625rem 1.5rem',
          fontSize: '0.875rem',
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        刷新页面
      </button>
    </div>
  )
}
