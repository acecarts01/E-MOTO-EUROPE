import { SITE } from '@/src/config/site';
import { saveOrder, saveEnquiry, StoredOrder, StoredEnquiry } from './store';
import { sendMail, shopInbox } from './mailer';
import { shell, p, row, table, esc, br, siteUrl, button } from './email';
import { rt } from './text';
import { productName, paymentName, countryName } from './names';

const eur = (n: number) => `€${n.toFixed(2)}`;

/** What the customer typed and saw, for the confirmation in their own language. */
export interface CustomerView { items: { slug: string; name: string; quantity: number; price: number }[]; shipping: number; street: string; country: string }

export async function notifyOrder(o: StoredOrder, view: CustomerView) {
  await saveOrder(o).catch((e) => console.error('saveOrder failed', e));
  const itemsRows = o.items.map((i) => row(`${i.quantity}× ${i.name}`, eur(i.price * i.quantity))).join('');
  const detail = table(itemsRows + row('Shipping', eur(view.shipping)) + row('Total', eur(o.finalTotal)) + row('Payment', paymentName('en', o.paymentMethod)) + row('Customer', `${o.name} · ${o.email} · ${o.phone}`) + row('Address', o.address) + row('Language', o.locale));
  const admin = shell(`New order ${o.id}`, detail + (o.notes ? p(br(o.notes)) : '') + button(`${siteUrl()}/admin/orders/${encodeURIComponent(o.id)}`, 'Open in admin'), 'Internal notification');
  await sendMail({ to: shopInbox('order'), subject: `New order ${o.id} (${eur(o.finalTotal)})`, html: admin, replyTo: o.email });
  const v = { name: o.name, order: o.id, shop: SITE.name };
  const body = p(esc(rt(o.locale, 'orderHello', v))) + p(esc(rt(o.locale, 'orderBody', v))) +
    table(
      row(rt(o.locale, 'orderRef'), o.id) +
      view.items.map((i) => row(`${i.quantity}× ${productName(o.locale, i.slug, i.name)}`, eur(i.price * i.quantity))).join('') +
      row(rt(o.locale, 'shipping'), eur(view.shipping)) +
      (o.cryptoDiscount ? row(rt(o.locale, 'discount'), `-${eur(o.cryptoDiscount)}`) : '') +
      row(rt(o.locale, 'orderTotal'), eur(o.finalTotal)) +
      row(rt(o.locale, 'payMethod'), paymentName(o.locale, o.paymentMethod)) +
      row(rt(o.locale, 'address'), `${view.street}, ${countryName(o.locale, view.country)}`)
    ) +
    (o.paymentMethod.startsWith('crypto') ? p(esc(rt(o.locale, 'payExtra'))) : '');
  await sendMail({ to: o.email, bcc: shopInbox('order'), subject: rt(o.locale, 'orderSubject', v), html: shell(rt(o.locale, 'orderSubject', v), body, rt(o.locale, 'footer', v)) });
}

export async function notifyEnquiry(e: StoredEnquiry) {
  await saveEnquiry(e).catch((err) => console.error('saveEnquiry failed', err));
  const extra = Object.entries(e.extra || {}).map(([k, v]) => row(k, v)).join('');
  const detail = table(row('From', `${e.name} · ${e.email} · ${e.phone}`) + row('Subject', e.subject) + extra + row('Language', e.locale)) + p(br(e.message));
  const admin = shell(`${e.type === 'wholesale' ? 'B2B request' : 'Inquiry'} ${e.id}`, detail + button(`${siteUrl()}/admin/enquiries/${encodeURIComponent(e.id)}`, 'Open in admin'), 'Internal notification');
  await sendMail({ to: shopInbox(e.type), subject: `${e.type === 'wholesale' ? 'B2B' : 'Inquiry'} ${e.id}: ${e.subject}`.slice(0, 150), html: admin, replyTo: e.email });
  const v = { name: e.name, ticket: e.id, shop: SITE.name };
  const body = p(esc(rt(e.locale, 'enqHello', v))) + p(esc(rt(e.locale, 'enqBody', v)));
  await sendMail({ to: e.email, bcc: shopInbox(e.type), subject: rt(e.locale, 'enqSubject', v), html: shell(rt(e.locale, 'enqSubject', v), body, rt(e.locale, 'footer', v)) });
}
