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
    returnFees: 'https://schema.org/FreeReturn',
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
    deliveryTime: { '@type': 'ShippingDeliveryTime', handlingTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 2, unitCode: 'DAY' },
      transitTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 3, unitCode: 'DAY' } },
  };
}

export { brandOf } from '@/src/lib/brands';
