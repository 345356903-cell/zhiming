/**
 * Generic cache manager with automatic cleanup and expiration.
 * Prevents memory leaks by:
 * 1. Automatically expiring old entries
 * 2. Cleaning up expired entries periodically
 * 3. Limiting total cache size
 */

interface CacheEntry<T> {
  data: T
  expiresAt: number
}

export class CacheManager<T> {
  private cache = new Map<string, CacheEntry<T>>()
  private maxSize: number
  private cleanupInterval: NodeJS.Timeout | null = null

  constructor(maxSize = 500) {
    this.maxSize = maxSize
    // Run cleanup every 5 minutes
    this.cleanupInterval = setInterval(() => this.cleanup(), 5 * 60 * 1000)
  }

  /**
   * Set a cache entry with optional TTL
   */
  set(key: string, data: T, ttlMs = 30 * 60 * 1000) {
    this.cache.set(key, {
      data,
      expiresAt: Date.now() + ttlMs,
    })

    // Trigger cleanup if cache exceeds max size
    if (this.cache.size > this.maxSize) {
      this.cleanup()
    }
  }

  /**
   * Get a cache entry (returns null if expired or not found)
   */
  get(key: string): T | null {
    const item = this.cache.get(key)
    if (!item) return null

    // Check if expired
    if (Date.now() > item.expiresAt) {
      this.cache.delete(key)
      return null
    }

    return item.data
  }

  /**
   * Check if key exists and is not expired
   */
  has(key: string): boolean {
    return this.get(key) !== null
  }

  /**
   * Clear all entries
   */
  clear() {
    this.cache.clear()
  }

  /**
   * Get current cache size
   */
  size(): number {
    return this.cache.size
  }

  /**
   * Manual cleanup of expired entries
   */
  private cleanup() {
    const now = Date.now()
    const expiredKeys: string[] = []

    for (const [key, entry] of this.cache) {
      if (entry.expiresAt <= now) {
        expiredKeys.push(key)
      }
    }

    expiredKeys.forEach((key) => this.cache.delete(key))

    // If still over limit after cleanup, remove oldest entries
    if (this.cache.size > this.maxSize * 0.8) {
      const excess = Math.ceil((this.cache.size - this.maxSize * 0.8) / 2)
      let removed = 0
      for (const key of this.cache.keys()) {
        if (removed >= excess) break
        this.cache.delete(key)
        removed++
      }
    }
  }

  /**
   * Destroy the cache manager and stop cleanup interval
   */
  destroy() {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval)
      this.cleanupInterval = null
    }
    this.clear()
  }
}
