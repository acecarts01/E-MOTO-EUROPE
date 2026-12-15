import nodemailer, { Transporter } from 'nodemailer';

let transport: Transporter | null | undefined;

function getTransport(): Transporter | null {
  if (transport !== undefined) return transport;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return (transport = null);
  const port = Number(SMTP_PORT || 465);
  transport = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
  return transport;
}

export const mailConfigured = () => !!getTransport();

/** Sends one email. Never throws: returns { sent:false } when SMTP is not configured or fails. */
export async function sendMail(opts: { to: string; subject: string; html: string; text?: string; replyTo?: string; bcc?: string }): Promise<{ sent: boolean; error?: string }> {
  const t = getTransport();
  if (!t) return { sent: false, error: 'SMTP not configured' };
  try {
    await t.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: opts.to,
      subject: opts.subject,
      html: opts.html,
      text: opts.text,
      replyTo: opts.replyTo,
      bcc: opts.bcc,
    });
    return { sent: true };
  } catch (e) {
    console.error('sendMail failed', e);
    return { sent: false, error: e instanceof Error ? e.message : 'send failed' };
  }
}

export const shopInbox = (kind: 'order' | 'contact' | 'wholesale') =>
  (kind === 'order' && process.env.ORDER_EMAIL) || (kind === 'wholesale' && process.env.WHOLESALE_EMAIL) || process.env.CONTACT_EMAIL || 'sales@emoto-europe.com';
