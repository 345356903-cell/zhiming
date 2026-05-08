import { NextRequest, NextResponse } from 'next/server'
import { logger } from './logger'

export class RequestParseError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'RequestParseError'
  }
}

export async function parseJSON<T>(request: NextRequest): Promise<T> {
  try {
    return await request.json() as T
  } catch (err) {
    logger.error('Failed to parse request JSON:', err)
    throw new RequestParseError('Invalid JSON in request body')
  }
}

export function handleParseError(error: Error) {
  if (error instanceof RequestParseError) {
    return NextResponse.json(
      { error: 'Invalid request format' },
      { status: 400 }
    )
  }
  return NextResponse.json(
    { error: 'Internal server error' },
    { status: 500 }
  )
}
