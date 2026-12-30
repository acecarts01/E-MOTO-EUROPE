import { NextRequest, NextResponse } from 'next/server';
import { getOrder, saveOrder } from '@/src/lib/reply/store';
import { sendMail, shopInbox } from '@/src/lib/reply/mailer';
import { shell, p, esc } from '@/src/lib/reply/email';
import { rateLimit } from '@/src/lib/rate-limit';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const limited = await rateLimit(req, 'confirm-payment', 5);
  if (limited) return limited;
  const { id } = await req.json().catch(() => ({ id: '' }));
  const o = id ? await getOrder(String(id)) : null;
  if (!o || !o.paymentDetail) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (o.status === 'paid-claimed') return NextResponse.json({ ok: true }); // already reported, no second email
  o.status = 'paid-claimed';
  o.paidClaimedAt = new Date().toISOString();
  await saveOrder(o);
  await sendMail({ to: shopInbox('order'), subject: `Customer reports payment: ${o.id}`, html: shell(`Payment reported for ${o.id}`, p(esc(`${o.name} says the payment of €${o.finalTotal.toFixed(2)} was sent. Please check your bank account.`)), 'Internal notification') });
  return NextResponse.json({ ok: true });
}
