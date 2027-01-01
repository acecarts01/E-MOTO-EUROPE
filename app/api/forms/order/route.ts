import { NextRequest, NextResponse } from 'next/server';
import { notifyOrder, notifyEnquiry } from '@/src/lib/reply/notify';
import { localeFromRequest, normLocale } from '@/src/lib/reply/text';
import { productName, countryName } from '@/src/lib/reply/names';
import { rateLimit } from '@/src/lib/rate-limit';
import { priceOrder, newOrderNumber } from '@/src/lib/order-pricing';
import { SHOP } from '@/src/config/site';

function sanitize(str: unknown): string {
  if (typeof str !== 'string') return '';
  return str.trim().replace(/[<>]/g, '').slice(0, 5000);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  const limited = await rateLimit(req, 'order', 10);
  if (limited) return limited;
  try {
    const data = await req.json();

    const name = sanitize(data.name);
    const email = sanitize(data.email);
    const phone = sanitize(data.phone);
    const street = sanitize(data.street);
    const city = sanitize(data.city);
    const zip = sanitize(data.zip);
    const country = sanitize(data.country) || 'Deutschland';
    const paymentMethod = sanitize(data.paymentMethod) || 'sepa-vorkasse';
    const notes = sanitize(data.notes);
    const ageConfirmed = Boolean(data.ageConfirmed);

    if (!name || name.length < 2) {
      return NextResponse.json({ success: false, error: 'Bitte Namen angeben' }, { status: 400 });
    }

    if (!email || !isValidEmail(email)) {
      return NextResponse.json({ success: false, error: 'Ungültige E-Mail-Adresse' }, { status: 400 });
    }

    if (!street || !city || !zip) {
      return NextResponse.json({ success: false, error: 'Vollständige Lieferadresse erforderlich' }, { status: 400 });
    }

    if (!ageConfirmed) {
      return NextResponse.json({ success: false, error: 'Bitte bestätigen Sie das Mindestalter von 16 Jahren' }, { status: 400 });
    }

    if (!SHOP.paymentMethods.some((m) => m.id === paymentMethod)) {
      return NextResponse.json({ success: false, error: 'Unbekannte Zahlungsart' }, { status: 400 });
    }

    // Totals are calculated here from the catalogue; amounts sent by the browser are ignored
    const priced = priceOrder(data.items, paymentMethod, country, zip);
    if (priced === 'no-rate') {
      return NextResponse.json({ success: false, error: 'Für diese Lieferadresse ist ein individuelles Frachtangebot nötig. Bitte kontaktieren Sie uns.' }, { status: 400 });
    }
    if (!priced) {
      return NextResponse.json({ success: false, error: 'Warenkorb ist leer oder enthält einen nicht mehr verfügbaren Artikel' }, { status: 400 });
    }
    const { lines: items, subtotal: total, shipping, cryptoDiscount, finalTotal } = priced;
    // The dashboard and shop emails are in English; the customer's email follows their language
    const locale = data.locale ? normLocale(data.locale) : localeFromRequest(req);
    const englishItems = items.map((l) => ({ ...l, name: productName('en', l.slug, l.name) }));

    // Auto-generate clean order number
    const orderNumber = newOrderNumber();

    // Forward to CRM / Webhook if configured
    const webhookUrl = process.env.ZOHO_ORDER_WEBHOOK_URL;
    if (webhookUrl && webhookUrl.startsWith('http')) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderNumber,
            name,
            email,
            phone,
            address: `${street}, ${zip} ${city}, ${country}`,
            paymentMethod,
            items,
            subtotal: total,
            cryptoDiscount,
            finalTotal,
            notes,
            submittedAt: new Date().toISOString()
          })
        });
      } catch (webhookErr) {
        console.error('Order webhook delivery error:', webhookErr);
      }
    }

    await notifyOrder({
      id: orderNumber,
      createdAt: new Date().toISOString(),
      locale,
      channel: paymentMethod === 'whatsapp-concierge' ? 'whatsapp' : 'email',
      status: 'new',
      name, email, phone,
      address: `${street}, ${zip} ${city}, ${countryName('en', country)}`,
      paymentMethod,
      items: englishItems.map(({ name, quantity, price }) => ({ name, quantity, price })),
      subtotal: total,
      cryptoDiscount,
      finalTotal,
      notes,
    }, { items, shipping, street: `${street}, ${zip} ${city}`, country });

    return NextResponse.json({
      success: true,
      orderNumber,
      message: 'Bestellung erfolgreich vorbereitet. Die Zahlungsdaten senden wir nach Prüfung per E-Mail.',
      redirect: `/order-confirmation/?order=${orderNumber}&method=${encodeURIComponent(paymentMethod)}&total=${finalTotal.toFixed(2)}${cryptoDiscount > 0 ? `&discount=${cryptoDiscount.toFixed(2)}` : ''}&name=${encodeURIComponent(name)}`
    });

  } catch (error: unknown) {
    console.error('order form failed', error);
    return NextResponse.json({ success: false, error: 'Fehler bei der Auftragsübermittlung' }, { status: 500 });
  }
}
