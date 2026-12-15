import { NextRequest, NextResponse } from 'next/server';
import { getOrder } from '@/src/lib/reply/store';
import { parsePaymentDetail } from '@/src/lib/reply/email';

export const dynamic = 'force-dynamic';

// Public: only returns data once the shop has sent payment details for that order number.
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('id') || '';
  const o = id ? await getOrder(id) : null;
  if (!o || !o.paymentDetail) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({
    id: o.id,
    locale: o.locale,
    amount: o.finalTotal.toFixed(2),
    status: o.status,
    fields: parsePaymentDetail(o.paymentDetail),
  });
}
