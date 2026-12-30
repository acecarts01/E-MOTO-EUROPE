// src/lib/brands.ts - maker of each product (used by the structured data and the shop filter).
// Makers, matched on the start of the slug. Parts with no known maker get no brand.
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
  ['bosch', 'Bosch'], ['shimano', 'Shimano'], ['airoh', 'Airoh'], ['bell', 'Bell'], ['oneal', 'O\'Neal'], ['revvi', 'Revvi'], ['strike-shadow', 'Strike Cycles'],
  ['abus', 'ABUS'], ['thule', 'Thule'], ['prophete', 'Prophete'], ['batavus', 'Batavus'], ['phylion', 'Phylion'], ['yamaha', 'Yamaha'], ['garmin', 'Garmin'],
  ['ortlieb', 'Ortlieb'], ['hamax', 'Hamax'], ['axa', 'AXA'], ['uvex', 'uvex'], ['ergon', 'Ergon'], ['schwalbe', 'Schwalbe'], ['sks', 'SKS'], ['lupine', 'Lupine'],
  ['powunity', 'PowUnity'], ['supernova', 'Supernova'], ['eufab', 'Eufab'], ['kryptonite', 'Kryptonite'], ['sigma', 'Sigma'], ['burley', 'Burley'],
  ['uebler', 'Uebler'], ['atera', 'Atera'], ['tongsheng', 'Tongsheng'], ['yose', 'Yose Power'], ['fafrees', 'Fafrees'], ['flyer', 'FLYER'], ['cortina', 'Cortina'],
  ['hitway', 'Hitway'], ['duotts', 'DUOTTS'], ['zuendapp', 'Zündapp'], ['veloretti', 'Veloretti'], ['fischer', 'FISCHER'], ['touroll', 'Touroll'],
  ['samebike', 'Samebike'], ['legend', 'Legend'], ['kayo', 'Kayo'], ['250w-pedelec-umbausatz', 'Varstrom'],
];

// Batteries and chargers from UPP (Unit Pack Power), matched on the whole slug.
const UPP = new Set([
  'e-bike-akku-36v-20ah-lg-m50l',
  'e-bike-akku-48v-20ah-lg-m50l',
  'e-bike-akku-52v-17-5ah',
  'akku-60v-28ah-lg-mj1',
  'e-bike-akku-48v-13ah-unterrohr',
  'e-bike-ladegeraet-42v-36v',
  'e-bike-ladegeraet-54-6v-48v',
  'ladegeraet-84v-72v-xlr',
  'e-bike-ladegeraet-58-8v-52v-akku',
  'ladegeraet-67-2v-3a-60v-akku',
]);

export function brandOf(slug: string): string | undefined {
  if (UPP.has(slug)) return 'UPP';
  return BRANDS.find(([k]) => slug.startsWith(`${k}-`))?.[1];
}
