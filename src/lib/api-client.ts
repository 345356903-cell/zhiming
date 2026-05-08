/**
 * API client with automatic error handling and response validation.
 * Ensures:
 * 1. HTTP status is checked before parsing JSON
 * 2. Error responses are properly formatted
 * 3. Network errors are distinguished from server errors
 */

interface APIError {
  error: string
  status?: number
  code?: string
}

class FetchError extends Error {
  constructor(
    message: string,
    public status: number,
    public response?: APIError,
  ) {
    super(message)
    this.name = 'FetchError'
  }
}

/**
 * Fetch JSON with automatic error handling
 * @param url - API endpoint URL
 * @param options - Fetch options
 * @returns Parsed JSON response
 * @throws FetchError on HTTP error or parsing failure
 */
export async function fetchJSON<T>(
  url: string,
  options?: RequestInit,
): Promise<T> {
  try {
    const res = await fetch(url, options)

    // Check HTTP status
    if (!res.ok) {
      let errorBody: APIError | null = null
      try {
        errorBody = (await res.json()) as APIError
      } catch {
        // Response is not valid JSON
      }

      throw new FetchError(
        errorBody?.error || `HTTP ${res.status} ${res.statusText}`,
        res.status,
        errorBody || undefined,
      )
    }

    // Parse response JSON
    try {
      return (await res.json()) as T
    } catch (error) {
      throw new FetchError(
        'Failed to parse response JSON',
        res.status,
      )
    }
  } catch (error) {
    // Re-throw our custom error
    if (error instanceof FetchError) {
      throw error
    }

    // Handle network errors
    if (error instanceof TypeError) {
      throw new FetchError(
        'Network error: ' + (error.message || 'Unknown error'),
        0,
      )
    }

    // Handle other errors
    throw error
  }
}

/**
 * Extract error message from various error types
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof FetchError) {
    return error.message
  }

  if (error instanceof Error) {
    return error.message
  }

  if (typeof error === 'object' && error !== null) {
    const err = error as Record<string, unknown>
    if (typeof err.message === 'string') {
      return err.message
    }
  }

  return 'Unknown error occurred'
}
