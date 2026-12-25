// src/lib/schema.ts - server-only structured-data (schema.org) building blocks.
import { SHOP, SITE, type Product } from '@/src/config/site';
import { localizedUrl } from '@/src/lib/i18n';

export const ORG_ID = `https://${SITE.domain}/#organization`;

export const EU27 = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE'];
/** Countries the shop delivers to. */
export const SHIPS_TO = [...EU27, 'CH', 'GB'];

export function breadcrumb(locale: string, items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: localizedUrl(it.path, locale) })),
  };
}

/** The 14-day right of withdrawal described on /widerruf/. */
export function returnPolicy(locale: string) {
  return {
    '@type': 'MerchantReturnPolicy',
    applicableCountry: EU27,
    returnPolicyCountry: 'DE',
    returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
    merchantReturnDays: 14,
    returnMethod: 'https://schema.org/ReturnByMail',
    merchantReturnLink: localizedUrl('/widerruf', locale),
  };
}

/** Parcel shipping inside Germany. Bikes and dangerous goods go by freight at a quoted price, so they get none. */
export function shippingDetails(product: Product) {
  const freight = ['komplette-e-motos', 'e-bikes-pedelecs'].includes(product.category) || /UN\s?3480|UN\s?3481/.test(product.legalNotice);
  if (freight) return undefined;
  return {
    '@type': 'OfferShippingDetails',
    shippingRate: { '@type': 'MonetaryAmount', value: product.price >= SHOP.freeShippingThreshold ? 0 : SHOP.shippingFee, currency: SITE.currency },
    shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'DE' },
    deliveryTime: { '@type': 'ShippingDeliveryTime', handlingTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 2, unitCode: 'DAY' } },
  };
}

// Makers, matched on the start of the slug. Unbranded batteries, chargers and small parts get no brand.
const BRANDS: [string, string][] = [
  ['2026-etm', 'ETM'], ['strike-cycles', 'Strike Cycles'], ['sur-ron', 'Sur-Ron'], ['talaria', 'Talaria'], ['e-ride-pro', 'E Ride Pro'],
  ['stark-varg', 'Stark Future'], ['ktm', 'KTM'], ['segway', 'Segway'], ['zero', 'Zero Motorcycles'], ['79bike', '79Bike'], ['kuberg', 'Kuberg'],
  ['hyper-drive', 'HYPER-DRIVE'], ['ultra-drive', 'ULTRA-DRIVE'], ['72v-42ah', 'APEX'], ['bafang', 'Bafang'], ['torp', 'Torp'], ['ewatt', 'EWATT'],
  ['genuine-fx', 'Genuine FX'], ['alpinestars', 'Alpinestars'], ['fox', 'Fox Racing'], ['leatt', 'Leatt'], ['troy-lee-designs', 'Troy Lee Designs'],
  ['ixs', 'iXS'], ['engwe', 'ENGWE'], ['fiido', 'Fiido'], ['ado', 'ADO'], ['eleglide', 'Eleglide'], ['lankeleisi', 'Lankeleisi'], ['himiway', 'Himiway'],
  ['cube', 'Cube'], ['haibike', 'Haibike'], ['specialized', 'Specialized'], ['orbea', 'Orbea'], ['tenways', 'Tenways'], ['vanmoof', 'VanMoof'],
  ['kalkhoff', 'Kalkhoff'], ['cannondale', 'Cannondale'], ['gazelle', 'Gazelle'], ['tern', 'Tern'], ['trek', 'Trek'], ['mondraker', 'Mondraker'],
  ['focus', 'Focus'], ['brompton', 'Brompton'], ['urban-arrow', 'Urban Arrow'], ['lapierre', 'Lapierre'], ['giant', 'Giant'], ['scott', 'Scott'],
  ['canyon', 'Canyon'], ['babboe', 'Babboe'], ['super73', 'Super73'], ['cowboy', 'Cowboy'], ['merida', 'Merida'], ['riese-m-ller', 'Riese & Müller'],
  ['rose', 'Rose'], ['gocycle', 'Gocycle'],
];

export function brandOf(slug: string): string | undefined {
  return BRANDS.find(([k]) => slug.startsWith(`${k}-`))?.[1];
}
