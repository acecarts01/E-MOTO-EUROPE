import { timingSafeEqual } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';

/** Returns an error response if the admin passcode is missing/wrong, otherwise null. */
export function requireAdmin(req: NextRequest): NextResponse | null {
  const expected = process.env.ADMIN_PASSCODE;
  if (!expected) return NextResponse.json({ error: 'ADMIN_PASSCODE is not configured on the server.' }, { status: 503 });
  const given = req.headers.get('x-admin-passcode') || '';
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return null;
}
