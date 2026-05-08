/**
 * Centralized logging system for development/production environments.
 * In production, debug logs are suppressed to avoid console pollution.
 */

type LogData = string | number | boolean | object | Error | undefined

export const logger = {
  /**
   * Debug log - only shown in development
   */
  log: (msg: string, data?: LogData) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`[LOG] ${msg}`, data ? (data instanceof Error ? data.message : data) : '')
    }
  },

  /**
   * Warning log - always shown
   */
  warn: (msg: string, data?: LogData) => {
    console.warn(`[WARN] ${msg}`, data ? (data instanceof Error ? data.message : data) : '')
  },

  /**
   * Error log - always shown
   */
  error: (msg: string, error?: LogData) => {
    console.error(`[ERROR] ${msg}`, error ? (error instanceof Error ? error.message : error) : '')
  },
}
