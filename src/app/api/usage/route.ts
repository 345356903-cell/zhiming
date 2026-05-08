import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { logger } from '@/lib/logger';
import { ensureUsageRecord, calcLimits, FREE_LIMIT_PER_DAY, SHARE_BONUS, MAX_SHARE_BONUS } from '@/lib/usage-limit';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const fingerprint = searchParams.get('fingerprint');

    if (!fingerprint) {
      return NextResponse.json({ error: 'Missing fingerprint parameter' }, { status: 400 });
    }

    const record = await ensureUsageRecord(fingerprint);
    const { limit: evalLimit, streakBonus, bonusFromShares } = calcLimits(record.streak, record.shareCount);
    const genLimit = evalLimit;

    // Countdown to midnight
    const now = new Date();
    const midnight = new Date(now);
    midnight.setDate(midnight.getDate() + 1);
    midnight.setHours(0, 0, 0, 0);
    const secondsUntilReset = Math.floor((midnight.getTime() - now.getTime()) / 1000);

    return NextResponse.json({
      evaluateCount: record.evaluateCount,
      generateCount: record.generateCount,
      shareCount: record.shareCount,
      streak: record.streak,
      streakBonus,
      evalLimit,
      genLimit,
      evaluateUsed: record.evaluateCount >= evalLimit,
      generateUsed: record.generateCount >= genLimit,
      freeLimit: FREE_LIMIT_PER_DAY,
      shareBonus: SHARE_BONUS,
      maxShareBonus: MAX_SHARE_BONUS,
      secondsUntilReset,
    });
  } catch (error) {
    logger.error('Usage API error:', error);
    return NextResponse.json({ error: 'Failed to query usage' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { fingerprint } = body;

    if (!fingerprint) {
      return NextResponse.json({ error: 'Missing fingerprint' }, { status: 400 });
    }

    const record = await ensureUsageRecord(fingerprint);
    const newShareCount = record.shareCount + 1;
    const updated = await db.usageLimit.update({
      where: { fingerprint },
      data: { shareCount: newShareCount },
    });

    const { limit: evalLimit, streakBonus, bonusFromShares } = calcLimits(updated.streak, newShareCount);
    const genLimit = evalLimit;

    return NextResponse.json({
      success: true,
      shareCount: newShareCount,
      streak: updated.streak,
      streakBonus,
      bonusFromShares,
      evalLimit,
      genLimit,
      evaluateCount: updated.evaluateCount,
      generateCount: updated.generateCount,
      evaluateUsed: updated.evaluateCount >= evalLimit,
      generateUsed: updated.generateCount >= genLimit,
    });
  } catch (error) {
    logger.error('Usage share API error:', error);
    return NextResponse.json({ error: 'Failed to record share' }, { status: 500 });
  }
}
