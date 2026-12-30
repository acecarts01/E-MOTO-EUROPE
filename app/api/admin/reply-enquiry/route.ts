import { NextRequest, NextResponse } from 'next/server';
import { SITE } from '@/src/config/site';
import { requireAdmin } from '@/src/lib/reply/auth';
import { getEnquiry, saveEnquiry } from '@/src/lib/reply/store';
import { sendMail, mailConfigured, shopInbox } from '@/src/lib/reply/mailer';
import { shell, p, br, esc } from '@/src/lib/reply/email';
import { rt } from '@/src/lib/reply/text';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  const { id, message } = await req.json();
  const enq = await getEnquiry(String(id || ''));
  if (!enq) return NextResponse.json({ error: 'Enquiry not found' }, { status: 404 });
  const text = String(message || '').trim();
  if (text.length < 2) return NextResponse.json({ error: 'Message is empty' }, { status: 400 });
  if (!mailConfigured()) return NextResponse.json({ error: 'SMTP is not configured on the server.' }, { status: 503 });
  const v = { name: enq.name, ticket: enq.id, shop: SITE.name };
  const r = await sendMail({ to: enq.email, bcc: shopInbox(enq.type), subject: rt(enq.locale, 'replySubject', v), html: shell(rt(enq.locale, 'replySubject', v), p(esc(rt(enq.locale, 'enqHello', v))) + p(br(text)), rt(enq.locale, 'footer', v)), text });
  if (!r.sent) return NextResponse.json({ error: r.error || 'Send failed' }, { status: 502 });
  enq.status = 'replied';
  enq.repliedAt = new Date().toISOString();
  await saveEnquiry(enq);
  return NextResponse.json({ ok: true });
}
