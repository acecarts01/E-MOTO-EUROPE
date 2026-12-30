import { createHash } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { getRedis } from './reply/redis';

// Used when no database is configured (local runs) or it cannot be reached; per server instance
const memory = new Map<string, { n: number; until: number }>();

/** Counter key per route and visitor. The IP address is stored only as a salted hash. */
function keyFor(req: NextRequest, name: string) {
  const ip = req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const hash = createHash('sha256').update(`${process.env.ADMIN_PASSCODE || 'emo'}|${ip}`).digest('hex').slice(0, 32);
  return `emo:rl:${name}:${hash}`;
}

/** Adds `by` (0 only reads) to the visitor's counter for this window and returns the total. */
async function hit(key: string, windowSec: number, by: 0 | 1): Promise<number> {
  const redis = getRedis();
  if (redis) {
    try {
      if (by === 0) return Number(await redis.get(key)) || 0;
      const n = await redis.incr(key);
      if (n === 1) await redis.expire(key, windowSec);
      return n;
    } catch (e) {
      console.error('rate limit store failed', e);
    }
  }
  const now = Date.now();
  if (memory.size > 5000) memory.forEach((v, k) => { if (v.until < now) memory.delete(k); });
  let entry = memory.get(key);
  if (!entry || entry.until < now) entry = { n: 0, until: now + windowSec * 1000 };
  entry.n += by;
  if (by) memory.set(key, entry);
  return entry.n;
}

const tooMany = (windowSec: number) =>
  NextResponse.json(
    { success: false, error: 'Zu viele Anfragen. Bitte versuchen Sie es in einigen Minuten erneut. / Too many requests, please try again in a few minutes.' },
    { status: 429, headers: { 'Retry-After': String(windowSec) } },
  );

/** Counts this request; returns a 429 response once the visitor is over `max` per window. */
export async function rateLimit(req: NextRequest, name: string, max: number, windowSec = 600) {
  return (await hit(keyFor(req, name), windowSec, 1)) > max ? tooMany(windowSec) : null;
}

/** For passwords: only failures are counted (`record`), and the visitor is locked out after `max`. */
export async function failureLimit(req: NextRequest, name: string, max: number, windowSec = 900, record = false) {
  const n = await hit(keyFor(req, name), windowSec, record ? 1 : 0);
  return n >= max && !record ? tooMany(windowSec) : null;
}
