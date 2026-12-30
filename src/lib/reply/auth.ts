import { timingSafeEqual } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { failureLimit } from '@/src/lib/rate-limit';

/** Returns an error response if the admin passcode is missing/wrong, otherwise null. */
export async function requireAdmin(req: NextRequest): Promise<NextResponse | null> {
  const expected = process.env.ADMIN_PASSCODE;
  if (!expected) return NextResponse.json({ error: 'ADMIN_PASSCODE is not configured on the server.' }, { status: 503 });
  // 10 wrong passcodes lock that visitor out for 15 minutes
  const locked = await failureLimit(req, 'admin', 10);
  if (locked) return locked;
  const given = req.headers.get('x-admin-passcode') || '';
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    await failureLimit(req, 'admin', 10, 900, true);
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return null;
}
