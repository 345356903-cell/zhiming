import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

/**
 * Lazy-initialize PrismaClient with error handling.
 * Uses SQLite with relative path that works in both dev and production.
 * If the database file doesn't exist, SQLite will create it automatically
 * when the first query is executed (directory must exist).
 */
export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query'] : ['error'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db

/**
 * Ensure the database is accessible and tables exist.
 * Called lazily — only when an API route needs the database.
 * This avoids crashing the server at startup if the DB is unavailable.
 */
let dbInitialized = false

export async function ensureDB(): Promise<void> {
  if (dbInitialized) return
  try {
    // Simple query to check if the database is accessible
    await db.usageLimit.findFirst()
    dbInitialized = true
  } catch (error: any) {
    // If tables don't exist, try to push the schema
    if (error?.message?.includes('no such table') || error?.code === 'P2021') {
      console.warn('Database tables not found, running db push...')
      try {
        const { execSync } = await import('child_process')
        execSync('npx prisma db push --skip-generate', {
          stdio: 'inherit',
          env: { ...process.env },
        })
        dbInitialized = true
      } catch (pushError) {
        console.error('Failed to push database schema:', pushError)
        throw new Error('Database initialization failed')
      }
    } else {
      console.error('Database connection error:', error)
      throw error
    }
  }
}
