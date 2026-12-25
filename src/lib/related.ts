// src/lib/related.ts - server-only: which products a product page links to.
// Parts that fit come first (from the "compatibility" data of the catalogue), then the next models
// of the same category in turn, so that every product is linked from several others.
import { PRODUCTS } from '@/src/config/site';

const LIGHT_BEE = ['sur-ron-light-bee-x', 'sur-ron-light-bee-s', 'sur-ron-light-bee-l1e'];
const ULTRA_BEE = ['sur-ron-ultra-bee', 'sur-ron-ultra-bee-road-version'];
const MX4 = ['talaria-sting-r-mx4', 'talaria-mx4'];
const BAFANG = ['bafang-bbs01-mid-drive-kit', 'bafang-bbs02-mid-drive-kit', 'bafang-bbshd-mid-drive-kit', 'bafang-m620-ultra-mid-drive-motor'];

const FITS: Record<string, string[]> = {
  'sur-ron-battery-oem': LIGHT_BEE,
  'sur-ron-light-bee-ladegeraet-60v-12a': LIGHT_BEE,
  'ewatt-akku-60v-65ah-sur-ron-light-bee': LIGHT_BEE,
  'sur-ron-controller': LIGHT_BEE,
  'sur-ron-throttle': LIGHT_BEE,
  'sur-ron-ultra-bee-ladegeraet': ULTRA_BEE,
  'sur-ron-ultra-bee-akku-74v-55ah': ULTRA_BEE,
  'sur-ron-hyper-bee-akku-50v-25ah': ['sur-ron-hyper-bee-kids'],
  'talaria-ladegeraet-60v-12a': [...MX4, 'talaria-x3'],
  'talaria-sting-r-mx4-akku-60v-43ah': MX4,
  'talaria-mx5-akku-72v': ['talaria-mx5'],
  'talaria-x3-akku-60v-40ah': ['talaria-x3'],
  'torp-tc500-controller-sur-ron-talaria': ['sur-ron-light-bee-x', ...MX4, 'torp-farbdisplay-tc500-tc1000'],
  'torp-tc1000-controller-sur-ron-talaria': ['sur-ron-light-bee-x', 'sur-ron-ultra-bee', 'talaria-mx3', 'talaria-mx4', 'talaria-mx5', 'torp-farbdisplay-tc500-tc1000'],
  'genuine-fx-cnc-praezisions-gasgriff': ['sur-ron-light-bee-x', 'talaria-sting-r-mx4', 'e-ride-pro-sr', 'e-ride-pro-ss-3-0'],
  'bafang-e-bike-display': [...BAFANG, 'bafang-hub-motor-kit'],
  'bafang-daumengas': BAFANG,
  'e-bike-halbgriff-gas-ft378x': BAFANG.slice(1),
  'e-bike-akku-36v-20ah-lg-m50l': ['bafang-bbs01-mid-drive-kit', '250w-pedelec-umbausatz-en-15194', 'e-bike-ladegeraet-42v-36v'],
  'e-bike-akku-48v-20ah-lg-m50l': ['bafang-bbs02-mid-drive-kit', 'bafang-bbshd-mid-drive-kit', 'bafang-m620-ultra-mid-drive-motor', 'bafang-hub-motor-kit', 'e-bike-ladegeraet-54-6v-48v'],
  'e-bike-akku-52v-17-5ah': ['hyper-drive-2000w-motor-52v-akku-bundle', 'bafang-bbshd-mid-drive-kit'],
  'ladegeraet-84v-72v-xlr': ['72v-42ah-traktionsakku-smart-bms-adr9', 'ultra-drive-3000w-motor-72v-batterie-bundle'],
};

const fits = new Map<string, Set<string>>();
const link = (a: string, b: string) => fits.set(a, (fits.get(a) || new Set<string>()).add(b));
for (const [part, targets] of Object.entries(FITS)) for (const t of targets) { link(part, t); link(t, part); }

export function relatedSlugs(slug: string, count = 6): string[] {
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return [];
  const known = new Set(PRODUCTS.map((p) => p.slug));
  const out = [...(fits.get(slug) || [])].filter((s) => known.has(s)).slice(0, count - 2);
  const mates = PRODUCTS.filter((p) => p.category === product.category).map((p) => p.slug);
  const at = mates.indexOf(slug);
  for (let i = 1; i < mates.length && out.length < count; i++) {
    const next = mates[(at + i) % mates.length];
    if (!out.includes(next)) out.push(next);
  }
  return out;
}
