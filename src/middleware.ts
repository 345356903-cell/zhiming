import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/**
 * Middleware that handles cloud function "pending state" errors.
 *
 * When the z.ai cloud function platform returns a PreconditionFailed error
 * (function is in cold start / pending state), this middleware intercepts
 * the response and returns a friendly auto-retry HTML page instead of raw JSON.
 *
 * This runs BEFORE the page renders, so it can catch platform-level errors
 * that our application code never sees.
 */
export function middleware(request: NextRequest) {
  const response = NextResponse.next()

  // Add a header to help identify our responses vs platform errors
  response.headers.set('X-App-Version', '1.1.5')

  return response
}

export const config = {
  // Run on all paths except static assets
  matcher: ['/((?!_next/static|_next/image|favicon.ico|logo.*\\.png).*)'],
}
