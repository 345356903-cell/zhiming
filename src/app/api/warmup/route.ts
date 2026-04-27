import { NextResponse } from 'next/server';
import { warmUpZAI } from '@/lib/llm';

/**
 * Warmup endpoint — frontend calls this on page load to pre-warm
 * the ZAI cloud function before the user clicks any button.
 */
export async function GET() {
  try {
    const ready = await warmUpZAI();
    if (ready) {
      return NextResponse.json({ ready: true });
    }
    return NextResponse.json(
      { ready: false, retryAfter: 10 },
      { status: 503, headers: { 'Retry-After': '10' } }
    );
  } catch {
    return NextResponse.json(
      { ready: false, retryAfter: 10 },
      { status: 503, headers: { 'Retry-After': '10' } }
    );
  }
}
