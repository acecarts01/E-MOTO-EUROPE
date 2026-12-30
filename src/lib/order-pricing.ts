import { randomInt } from 'crypto';
import { PRODUCTS, SHOP } from '@/src/config/site';
import { PRODUCTS as CATALOGUE } from '@/src/config/site-client';
import { shippingFor } from '@/src/lib/shipping';

export interface OrderLine { slug: string; name: string; quantity: number; price: number }

const cents = (n: number) => Math.round(n * 100) / 100;

/**
 * Prices an order from the catalogue. Only slug and quantity are taken from the browser;
 * names, prices, shipping and discount are never trusted. Returns null for an unusable cart.
 */
export function priceOrder(items: unknown, paymentMethod: string, country: string, zip: string) {
  if (!Array.isArray(items) || items.length === 0 || items.length > 50) return null;
  const lines: OrderLine[] = [];
  for (const item of items) {
    const product = PRODUCTS.find((p) => p.slug === item?.slug);
    const quantity = Number(item?.quantity);
    if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) return null;
    lines.push({ slug: product.slug, name: product.name, quantity, price: product.price });
  }
  // Same rules as the cart (src/lib/cart-context.tsx)
  const subtotal = cents(lines.reduce((sum, l) => sum + l.price * l.quantity, 0));
  const shipping = shippingFor(
    lines.map((l) => ({ ...l, ship: CATALOGUE.find((p) => p.slug === l.slug)?.ship ?? 'parcel' })),
    country, zip, SHOP,
  );
  if (shipping === null) return 'no-rate' as const;
  const cryptoDiscount = paymentMethod.startsWith('crypto') ? cents(subtotal * (SHOP.cryptoDiscount / 100)) : 0;
  return { lines, subtotal, shipping, cryptoDiscount, finalTotal: cents(subtotal - cryptoDiscount + shipping) };
}

// No 0/O, 1/I/L: the number is read out on the phone and typed into bank references
const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';

/** EMO-YYMMDD-XXXXX-EU: shop prefix, order date (Berlin), random code that cannot be guessed. */
export function newOrderNumber(now = new Date()) {
  const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: '2-digit', month: '2-digit', day: '2-digit' })
    .format(now).replace(/-/g, '');
  const code = Array.from({ length: 5 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('');
  return `EMO-${date}-${code}-EU`;
}
