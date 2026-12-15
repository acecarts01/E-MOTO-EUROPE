import { SITE, CONTACT } from '@/src/config/site';

const BRAND = '#2F6BFF';
const HEADER = '#0B0D14';

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const br = (s: string) => esc(s).replace(/\n/g, '<br>');

/** Light email shell: white body, dark brand header band (dark-mode safe). */
export function shell(title: string, bodyHtml: string, footer: string): string {
  return `<!doctype html><html><body style="margin:0;background:#f4f5f7;font-family:Arial,Helvetica,sans-serif;color:#111827">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f5f7;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden">
<tr><td style="background:${HEADER};padding:18px 24px;color:#ffffff;font-size:18px;font-weight:bold;letter-spacing:1px">${esc(SITE.name)}</td></tr>
<tr><td style="padding:24px"><h1 style="margin:0 0 16px;font-size:20px;color:#111827">${esc(title)}</h1>${bodyHtml}</td></tr>
<tr><td style="padding:16px 24px;background:#f9fafb;border-top:1px solid #e5e7eb;font-size:12px;color:#6b7280">${esc(footer)}<br>${esc(SITE.legalName)} &middot; ${CONTACT.emailEncoded}</td></tr>
</table></td></tr></table></body></html>`;
}

export const p = (s: string) => `<p style="margin:0 0 14px;font-size:15px;line-height:1.55;color:#111827">${s}</p>`;
export const row = (k: string, v: string) => `<tr><td style="padding:8px 12px;border:1px solid #e5e7eb;background:#f9fafb;font-size:13px;color:#4b5563">${esc(k)}</td><td style="padding:8px 12px;border:1px solid #e5e7eb;font-size:14px;font-weight:bold;color:#111827">${esc(v)}</td></tr>`;
export const table = (rows: string) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 0 16px">${rows}</table>`;
export const button = (href: string, label: string) => `<p style="margin:20px 0"><a href="${esc(href)}" style="display:inline-block;background:${BRAND};color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:6px">${esc(label)}</a></p>`;

/** Splits a pasted "Label: value" block into individually copyable fields. Works for any country or payment rail. */
export function parsePaymentDetail(raw: string): { label: string; value: string }[] {
  const out: { label: string; value: string }[] = [];
  for (const line of raw.split(/\r?\n/)) {
    const t = line.trim();
    if (!t) continue;
    const m = t.match(/^([^:=]{1,40})[:=]\s*(.+)$/);
    if (m) out.push({ label: m[1].trim(), value: m[2].trim() });
    else out.push({ label: '', value: t });
  }
  return out;
}

export const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL || `https://${SITE.domain}`).replace(/\/$/, '');
