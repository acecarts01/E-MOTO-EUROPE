/**
 * Delivery rates from Germany, shared by the cart and the order API so both charge the same.
 * Sources (30 Dec 2026):
 *  - e-bike freight: shop.zweirad-stadler.de/versandkosten; BG HR LV LT RO GR IE CH: propain-bikes.com;
 *    GB: star-biker.com zone 2; CY: ebike24.com
 *  - heavy freight (e-motos, dirt bikes): Stadler freight table, 99 in Germany and 199 elsewhere
 *  - batteries (dangerous goods): Stadler bulky parcel; CH/GB: DHL zone 2, 20 kg
 *  - parcels: the shop's own 6.90 / 14.95; CH/GB: DHL zone 2, 5 kg
 *  - island surcharge per vehicle: lucky-bike.de freight, German islands 109 vs. mainland 29 (1 Jan 2027),
 *    applied to remote areas of every country
 */
export type ShipClass = 'parcel' | 'hazmat' | 'ebike' | 'moto';

/** `name` is the value stored with the order; `ebike` is the freight rate for one boxed e-bike. */
export const COUNTRIES = [
  ['DE', 'Deutschland', 39.9], ['AT', 'Österreich', 79.9], ['BE', 'Belgien', 89.9], ['BG', 'Bulgarien', 99.9],
  ['CH', 'Schweiz', 139.9], ['CY', 'Zypern', 350], ['CZ', 'Tschechien', 89.9], ['DK', 'Dänemark', 99.9],
  ['EE', 'Estland', 134.9], ['ES', 'Spanien', 114.9], ['FI', 'Finnland', 109.9], ['FR', 'Frankreich', 99.9],
  ['GB', 'Vereinigtes Königreich', 149], ['GR', 'Griechenland', 119.9], ['HR', 'Kroatien', 99.9], ['HU', 'Ungarn', 94.9],
  ['IE', 'Irland', 139.9], ['IT', 'Italien', 114.9], ['LT', 'Litauen', 99.9], ['LU', 'Luxemburg', 89.9],
  ['LV', 'Lettland', 99.9], ['MT', 'Malta', 329.9], ['NL', 'Niederlande', 89.9], ['PL', 'Polen', 99.9],
  ['PT', 'Portugal', 149.9], ['RO', 'Rumänien', 99.9], ['SE', 'Schweden', 99.9], ['SI', 'Slowenien', 94.9],
  ['SK', 'Slowakei', 89.9],
] as const;

const outsideEU = (code: string) => code === 'CH' || code === 'GB';

// Islands and remote areas, where vehicle freight costs more
const ISLAND_SURCHARGE = 80;
const REMOTE: Record<string, RegExp> = {
  DE: /^(18565|25849|25859|25863|25869|259[3-9]\d|264[6-9]\d|2657\d|27498)/,
  DK: /^37/,
  ES: /^(07|35|38|51|52)/,
  FI: /^22/,
  FR: /^20/,
  GB: /^(BT|GY|JE|IM|HS|ZE|KW|IV|PA[2-7]\d|KA2[78])/,
  GR: /^(7|8[1-5])/,
  IT: /^(07|08|09|9)/,
  PT: /^9/,
};

const clean = (zip: string) => zip.trim().toUpperCase();

/** Country code recognised from the postcode, only where the format points to one country. */
export function countryFromPostcode(zip: string): string | null {
  const z = clean(zip);
  const prefix = z.match(/^([A-Z]{1,2})-\s?\d/)?.[1];
  if (prefix) {
    const code = prefix === 'A' ? 'AT' : prefix === 'D' ? 'DE' : prefix;
    return COUNTRIES.some(([c]) => c === code) ? code : null;
  }
  if (/^\d{4}\s?[A-Z]{2}$/.test(z)) return 'NL';
  if (/^\d{2}-\d{3}$/.test(z)) return 'PL';
  if (/^\d{4}-\d{3}$/.test(z)) return 'PT';
  if (/^[A-Z]{3}\s?\d{4}$/.test(z)) return 'MT';
  if (/^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/.test(z)) return 'GB';
  if (/^([AC-FHKNPRTV-Y]\d{2}|D6W)\s?[0-9AC-FHKNPRTV-Y]{4}$/.test(z)) return 'IE';
  return null;
}

/**
 * Shipping for a cart. Vehicles pay freight per unit and everything else travels with them;
 * otherwise a battery sets the dangerous-goods rate; otherwise the parcel rate, free from the threshold.
 * Returns null only for a country we do not deliver to.
 */
export function shippingFor(
  lines: { ship: ShipClass; price: number; quantity: number }[],
  country: string,
  zip: string,
  rates: { freeShippingThreshold: number; shippingFee: number; shippingFeeEU: number },
): number | null {
  const found = COUNTRIES.find(([, name]) => name === country);
  if (!found) return null;
  const [code, , ebike] = found;
  if (lines.length === 0) return 0;
  const vehicles = lines.filter((l) => l.ship === 'ebike' || l.ship === 'moto');
  if (vehicles.length) {
    const extra = REMOTE[code]?.test(clean(zip).replace(/^[A-Z]{1,2}-\s?/, '')) ? ISLAND_SURCHARGE : 0;
    const moto = code === 'DE' ? 99 : Math.max(199, ebike);
    const sum = vehicles.reduce((s, l) => s + ((l.ship === 'moto' ? moto : ebike) + extra) * l.quantity, 0);
    return Math.round(sum * 100) / 100;
  }
  if (lines.some((l) => l.ship === 'hazmat')) return code === 'DE' ? 14.95 : outsideEU(code) ? 48.99 : 24.9;
  if (lines.reduce((s, l) => s + l.price * l.quantity, 0) >= rates.freeShippingThreshold) return 0;
  return code === 'DE' ? rates.shippingFee : outsideEU(code) ? 26.99 : rates.shippingFeeEU;
}
