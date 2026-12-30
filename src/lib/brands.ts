// src/lib/brands.ts - maker of each product (used by the structured data and the shop filter).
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
  ['bosch', 'Bosch'], ['shimano', 'Shimano'], ['airoh', 'Airoh'], ['bell', 'Bell'], ['oneal', 'O\'Neal'], ['revvi', 'Revvi'], ['strike-shadow', 'Strike Cycles'],
  ['abus', 'ABUS'], ['thule', 'Thule'], ['prophete', 'Prophete'], ['batavus', 'Batavus'], ['phylion', 'Phylion'], ['yamaha', 'Yamaha'], ['garmin', 'Garmin'],
  ['ortlieb', 'Ortlieb'], ['hamax', 'Hamax'], ['axa', 'AXA'], ['uvex', 'uvex'], ['ergon', 'Ergon'], ['schwalbe', 'Schwalbe'], ['sks', 'SKS'], ['lupine', 'Lupine'],
  ['powunity', 'PowUnity'], ['supernova', 'Supernova'], ['eufab', 'Eufab'], ['kryptonite', 'Kryptonite'], ['sigma', 'Sigma'], ['burley', 'Burley'],
  ['uebler', 'Uebler'], ['atera', 'Atera'], ['tongsheng', 'Tongsheng'], ['yose', 'Yose Power'], ['fafrees', 'Fafrees'], ['flyer', 'FLYER'], ['cortina', 'Cortina'],
  ['hitway', 'Hitway'], ['duotts', 'DUOTTS'], ['zuendapp', 'Zündapp'], ['veloretti', 'Veloretti'], ['fischer', 'FISCHER'], ['touroll', 'Touroll'],
  ['samebike', 'Samebike'], ['legend', 'Legend'], ['kayo', 'Kayo'],
];

export function brandOf(slug: string): string | undefined {
  return BRANDS.find(([k]) => slug.startsWith(`${k}-`))?.[1];
}
