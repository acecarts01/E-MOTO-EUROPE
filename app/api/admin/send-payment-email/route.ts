import { NextRequest, NextResponse } from 'next/server';
import { SITE } from '@/src/config/site';
import { requireAdmin } from '@/src/lib/reply/auth';
import { getOrder, saveOrder } from '@/src/lib/reply/store';
import { sendMail, mailConfigured, shopInbox } from '@/src/lib/reply/mailer';
import { shell, p, row, table, button, esc, siteUrl, parsePaymentDetail } from '@/src/lib/reply/email';
import { rt } from '@/src/lib/reply/text';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  const { id, paymentDetail, send } = await req.json();
  const order = await getOrder(String(id || ''));
  if (!order) return NextResponse.json({ error: 'Order not found' }, { status: 404 });
  const detail = String(paymentDetail || '').trim();
  if (!detail) return NextResponse.json({ error: 'Payment details are empty' }, { status: 400 });

  order.paymentDetail = detail;
  order.status = 'payment-sent';
  order.paymentSentAt = new Date().toISOString();
  await saveOrder(order);

  const link = `${siteUrl()}/order/payment-details?id=${encodeURIComponent(order.id)}&lang=${encodeURIComponent(order.locale)}`;
  let sent = false;
  if (send !== false) {
    if (!mailConfigured()) return NextResponse.json({ ok: true, sent: false, link, warning: 'SMTP is not configured; details saved, email not sent.' });
    const v = { name: order.name, order: order.id, shop: SITE.name };
    const fields = parsePaymentDetail(detail).filter((f) => f.label).map((f) => row(f.label, f.value)).join('');
    const body = p(esc(rt(order.locale, 'orderHello', v))) + p(esc(rt(order.locale, 'payIntro', v))) +
      table(row(rt(order.locale, 'payAmount'), `€${order.finalTotal.toFixed(2)}`) + row(rt(order.locale, 'payReference'), order.id) + fields) +
      button(link, rt(order.locale, 'payButton'));
    const r = await sendMail({ to: order.email, bcc: shopInbox('order'), subject: rt(order.locale, 'paySubject', v), html: shell(rt(order.locale, 'paySubject', v), body, rt(order.locale, 'footer', v)) });
    sent = r.sent;
  }
  return NextResponse.json({ ok: true, sent, link });
}
