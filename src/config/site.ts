// src/config/site.ts - TypeScript Single Source of Truth for E-MOTO EUROPE

export interface ProductSpec {
  power?: string;
  torque?: string;
  battery?: string;
  topSpeed?: string;
  range?: string;
  weight?: string;
  compatibility?: string;
  suspension?: string;
  brakes?: string;
  frame?: string;
  controller?: string;
  rim?: string;
  material?: string;
  bearing?: string;
  connector?: string;
  cutoffSpeed?: string;
  sensor?: string;
  display?: string;
  voltage?: string;
  capacity?: string;
  cells?: string;
  bms?: string;
  voltageRange?: string;
  peakPower?: string;
  motor?: string;
  certification?: string;
  features?: string;
  cooling?: string;
  current?: string;
  connectivity?: string;
  output?: string;
  input?: string;
  dimensions?: string;
  included?: string;
  usage?: string;
}

export interface Product {
  slug: string;
  name: string;
  price: number;
  category: string;
  categoryName: string;
  shortDescription: string;
  description: string;
  badge: string;
  featured: boolean;
  isStVZO: boolean;
  legalNotice: string;
  specs: ProductSpec;
  images: string[];
}

export interface Category {
  slug: string;
  name: string;
  nameEn: string;
  description: string;
  legalStatus: string;
  icon: string;
  image: string;
  subcategories: string[];
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
  content: string;
  /** ISO date of the last real edit (shown as "Last updated", used as dateModified). */
  updated?: string;
  /** Product slugs for the "related products" block. */
  related?: string[];
  /** German alt text of the hero image (localized in messages). */
  imageAlt?: string;
  /** German tag keywords from the keyword bank (rendered on de/de-CH only). */
  tags?: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface CartItem {
  slug: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  category: string;
  categoryName?: string;
  isStVZO: boolean;
}

export const SITE = {
  name: 'E-MOTO EUROPE',
  legalName: 'E-MOTO Europe Mobility Systems GmbH i.Gr.',
  tagline: 'Europas Spezialist für High-Performance E-Motos, Umbausätze & Custom Upgrades',
  taglineEn: "Europe's High-Performance E-Motos, Conversion Kits & Custom Upgrades Hub",
  domain: 'emoto-europe.com',
  locale: 'de',
  defaultLanguage: 'de',
  supportedLanguages: [
    { code: 'de', label: 'Deutsch', flag: '🇩🇪', region: 'Deutschland / Österreich' },
    { code: 'de-CH', label: 'Schweiz (DE)', flag: '🇨🇭', region: 'Schweiz' },
    { code: 'en', label: 'English', flag: '🇪🇺', region: 'Pan-Europe / UK' },
    { code: 'fr', label: 'Français', flag: '🇫🇷', region: 'France / Belgique' },
    { code: 'it', label: 'Italiano', flag: '🇮🇹', region: 'Italia' },
    { code: 'es', label: 'Español', flag: '🇪🇸', region: 'España' },
    { code: 'nl', label: 'Nederlands', flag: '🇳🇱', region: 'Nederland / België' },
    { code: 'pl', label: 'Polski', flag: '🇵🇱', region: 'Polska' },
    { code: 'pt', label: 'Português', flag: '🇵🇹', region: 'Portugal' },
    { code: 'cs', label: 'Čeština', flag: '🇨🇿', region: 'Česká republika' },
  ],
  currency: 'EUR',
  currencySymbol: '€',
  target: 'vercel',
  primaryColor: '#FF3B30',
  darkColor: '#09090c',
  accentColor: '#00F0FF',
  gscVerification: 'GSC-EMOTO-EU-2026-VERIFIED',
  indexNowKey: 'emotoeurope2026indexnowkey',
  cartKey: 'emoto-cart',
};

export const CONTACT = {
  email: 'support@emoto-europe.com',
  emailEncoded: 'support&#64;emoto-europe.com',
  phone: '+49 (0) 89 2154 7890',
  phoneClean: '+498921547890',
  whatsapp: '+49 176 8923 4510',
  whatsappClean: '4917689234510',
  telegram: '@EMotoEuropeSupport',
  signal: '+49 176 8923 4510',
  address: 'Industriepark Süd 14, 85356 Freising / München, Deutschland',
  hq: 'Freising / München, Bayern, Deutschland',
  country: 'Deutschland',
  serving: 'Deutschland, Österreich, Schweiz, alle EU-Mitgliedstaaten und das Vereinigte Königreich',
  commercialRegistry: 'Amtsgericht München HRB 289412',
  vatId: 'DE 368 491 825',
  weeeReg: 'DE 94182736',
  battGReg: 'DE 83910247',
  lucidReg: 'DE4829104829104',
  openingHours: 'Mo–Fr 09:00 – 18:00 Uhr CET (Telefonische Fachberatung & Werkstatt)'
};

export const SHOP = {
  minOrder: 0,
  freeShippingThreshold: 199,
  shippingFee: 6.90,
  shippingFeeEU: 14.95,
  cryptoDiscount: 5,
  taxRatePercent: 19,
  priceSuffix: 'inkl. 19% MwSt., zzgl. Versand',
  taxNotice: 'inkl. 19% MwSt., zzgl. Versand',
  paymentMethods: [
    { id: 'sepa-vorkasse', name: 'SEPA Banküberweisung / Vorkasse', fee: 0, note: 'Bankdaten per E-Mail nach Prüfung der Bestellung' },
    { id: 'crypto-btc', name: 'Kryptowährung (Bitcoin BTC)', fee: 0, discount: 5, note: '5% Direktrabatt an der Kasse' },
    { id: 'crypto-usdt', name: 'Kryptowährung (USDT TRC20/ERC20)', fee: 0, discount: 5, note: '5% Direktrabatt an der Kasse' },
    { id: 'klarna-rechnung', name: 'Klarna Rechnungskauf / Sofort', fee: 0, note: 'Bequem per Klarna Pay Later' },
    { id: 'ideal', name: 'iDEAL (Niederlande)', fee: 0, note: 'Direktes Online-Banking für NL' },
    { id: 'blik', name: 'BLIK (Polen)', fee: 0, note: 'Instant Mobile Banking für PL' },
    { id: 'whatsapp-concierge', name: 'WhatsApp VIP Concierge', fee: 0, note: 'Persönliche Prüfung durch Meisterwerkstatt' }
  ],
  dangerousGoodsNotice: 'Lithium-Traktionsbatterien über 100Wh unterliegen den Gefahrgutvorschriften ADR Klasse 9 (UN 3480 / UN 3481) und werden in zertifizierten Spezialkartons mit Gefahrgut-Zulassung per Spedition versandt.'
};

export const FORMS = {
  provider: 'custom',
  contactEndpoint: '/api/forms/contact',
  orderEndpoint: '/api/forms/order',
  wholesaleEndpoint: '/api/forms/wholesale',
  zohoContactWebhook: process.env.ZOHO_CONTACT_WEBHOOK_URL || '',
  zohoOrderWebhook: process.env.ZOHO_ORDER_WEBHOOK_URL || '',
  zohoWholesaleWebhook: process.env.ZOHO_WHOLESALE_WEBHOOK_URL || '',
};

export const CHAT = {
  channels: [
    { type: 'whatsapp', label: 'WhatsApp Fachberatung', value: '+49 176 8923 4510', href: 'https://wa.me/4917689234510?text=Hallo%20E-MOTO%20Europe%2C%20ich%20habe%20eine%20technische%20Frage' },
    { type: 'telegram', label: 'Telegram Support', value: '@EMotoEuropeSupport', href: 'https://t.me/EMotoEuropeSupport' },
    { type: 'phone', label: 'Zentrale München', value: '+49 (0) 89 2154 7890', href: 'tel:+498921547890' },
    { type: 'email', label: 'E-Mail Ticketsystem', value: 'support@emoto-europe.com', href: 'mailto:support@emoto-europe.com' }
  ]
};

export const BRAND = {
  foundingYear: '2021',
  foundingLocation: 'Freising bei München, Deutschland',
  description: 'Europas spezialisierter Fachbetrieb für High-Performance E-Motos, Hochvolt-Umbausätze (1000W–5000W), 72V Traktionsbatterien nach ADR Klasse 9 sowie EN-15194-konforme Pedelec-Systeme.',
  milestones: [
    { year: '2021', event: 'Gründung des Entwicklungs- und Werkstattstandorts in Freising bei München mit Fokus auf bürstenlose Hochleistungs-Elektroantriebe.' },
    { year: '2022', event: 'Inbetriebnahme des ersten stationären Prüfstands (Dyno) zur Validierung realer Dauerleistungen und thermischer Lastkurven.' },
    { year: '2023', event: 'Zertifizierung der ADR-Gefahrgutlogistik (Klasse 9) für den europaweiten Speditionsversand von Traktionsbatterien über 1000Wh.' },
    { year: '2024', event: 'Erweiterung des Sortiments um rennfertige E-Dirt-Bikes (ETM, Strike, Sur-Ron/Talaria Komponenten) und FOC Sinus-Controller.' },
    { year: '2025', event: 'Einführung des EN-15194-konformen 250W Pedelec-Umbausatzes nach europäischer Norm EN 15194:2017+A1:2024.' },
    { year: '2026', event: 'Eröffnung des B2B-Großhandelsportals und Bereitstellung des automatisierten europäischen MCP & Agent-Commerce-Katalogs.' }
  ],
  differentiation: [
    'TÜV- und ingenieurgeprüfte Messdaten statt ungedeckter Marketingangaben (reale Dauer- vs. Peakleistung)',
    'Zertifizierte Gefahrgut-Logistik nach ADR Klasse 9 mit telefonischer Speditionsavisierung und Ladebordwand',
    'Klare Trennung: EN-15194-konforme 250W Pedelecs vs. reine Offroad-Sportgeräte mit Aufklärungspflicht',
    'Eigene Fachwerkstatt in Bayern für Akku-Diagnostik, Controller-Mapping und Ersatzteilversorgung'
  ],
  sameAs: [
    'https://de.trustpilot.com/review/emoto-europe.com',
    'https://www.youtube.com/@EMotoEurope',
    'https://www.instagram.com/emoto_europe'
  ],
  awards: [
    'Zertifizierter ADR Gefahrgut-Fachbetrieb 2024/2026',
    'Bayerischer E-Mobility Handwerksbetrieb eingetragen in Handwerksrolle'
  ]
};

export const CATEGORIES: Category[] = [
  {
    slug: 'komplette-e-motos',
    name: 'Komplette E-Motos & Dirt Bikes',
    nameEn: 'Complete E-Motos & Dirt Bikes',
    description: 'Leistungsstarke elektrische Offroad-Motorräder, Trail-Bikes und Enduros für abgesperrte Strecken und Privatgelände.',
    legalStatus: 'Reine Offroad-Sportgeräte (Nicht zulässig im Geltungsbereich der StVZO)',
    icon: 'Bike',
    image: '/images/cat-motos.webp',
    subcategories: [
      'High-Power E-Dirt Bikes (72V bis 12kW)',
      'Pit Bikes & Junioren-Crosser',
      'Enduro & Trail E-Motos'
    ]
  },
  {
    slug: 'e-bike-umbausaetze',
    name: 'E-Bike Umbausätze & Motoren',
    nameEn: 'E-Bike Conversion Kits & Motors',
    description: 'Umrüstsätze für Fahrräder und Mountainbikes – von 250W StVZO-Pedelec-Kits bis zu 5000W Offroad-Kraftpaketen.',
    legalStatus: 'Differenziert: 250W StVZO-konform / 1000W–5000W Offroad-Sportgeräte',
    icon: 'Zap',
    image: '/images/cat-kits.webp',
    subcategories: [
      '250W StVZO Pedelec Kits (EN 15194)',
      '1000W–2000W High-Torque Heckmotoren',
      '3000W–5000W Offroad-Monster Kits'
    ]
  },
  {
    slug: 'akkus-ladetechnik',
    name: 'Akkus & Ladetechnik (ADR 9)',
    nameEn: 'Batteries & Chargers (ADR Class 9)',
    description: 'Gefahrgut-zertifizierte 36V bis 72V Lithium-Traktionsbatterien mit Smart-BMS und Schnellladegeräte.',
    legalStatus: 'ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) Speditionsversand',
    icon: 'BatteryCharging',
    image: '/images/cat-batteries.webp',
    subcategories: [
      '36V bis 60V Unterrohr- und Rahmentaschenakkus',
      '72V High-Ampere Traktionsbatterien (Molicel / Samsung)',
      'CNC-Aluminium Schnellladegeräte (bis 15A)'
    ]
  },
  {
    slug: 'komponenten-drivetrain',
    name: 'Komponenten, Drivetrain & Cockpit',
    nameEn: 'Components, Drivetrain & Cockpit',
    description: 'Verstärkte Drehmomentstützen, CNC Gasgriffe, FOC Sinuswellen-Controller, Kettenkits und Bremsen.',
    legalStatus: 'Offroad- und Tuning-Ersatzteile',
    icon: 'Cpu',
    image: '/images/cat-components.webp',
    subcategories: [
      'CNC-gefräste Gasgriffe & HiGo Kabelbäume',
      'FOC Sinus-Controller (programmierbar)',
      'Laser-Cut Drehmomentstützen & Kettenräder'
    ]
  },
  {
    slug: 'sicherheitsausruestung',
    name: 'Sicherheitsausrüstung & Zubehör',
    nameEn: 'Safety Gear & Accessories',
    description: 'ECE 22.06 zertifizierte Helme, Downhill-Protektoren, E-Prüfzeichen LED-Scheinwerfer und Schwerlast-Heckträger.',
    legalStatus: 'ECE & TÜV-geprüfte Sicherheitsausrüstung',
    icon: 'ShieldCheck',
    image: '/images/cat-gear.webp',
    subcategories: [
      'ECE 22.06 Vollvisierhelme & Protektoren',
      'E-Prüfzeichen LED-Scheinwerfer & Blinkersätze',
      'Schwerlast Heckträger für Anhängerkupplung (bis 100kg)'
    ]
  },
  {
    "slug": "e-bikes-pedelecs",
    "name": "E-Bikes & Pedelecs",
    "nameEn": "E-Bikes & Pedelecs",
    "description": "Elektrofahrräder, E-Mountainbikes, Lasten- und Falträder europäischer und internationaler Hersteller – lieferbar in EU, Schweiz und UK.",
    "legalStatus": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die jeweilige EU-Ausführung",
    "icon": "Bike",
    "image": "/images/cat-ebikes.webp",
    "subcategories": [
      "E-Mountainbikes & Fullys",
      "Trekking-, City- & Lastenräder",
      "Fatbikes & Falträder"
    ]
  }
];

export const PRODUCTS: Product[] = [
  {
    slug: 'hyper-drive-2000w-motor-52v-akku-bundle',
    name: 'HYPER-DRIVE 2000W Motor & 52V Akku Bundle (inkl. CNC Gasgriff)',
    price: 995.00,
    category: 'e-bike-umbausaetze',
    categoryName: 'E-Bike Umbausätze & Motoren',
    shortDescription: 'Kraftvoller 2000W bürstenloser Hecknabenmotor gepaart mit einem kapazitätsstarken 52V Lithium-Ionen-Akkupack und direktem CNC-Gasgriff.',
    description: 'Verwandeln Sie Ihr Mountainbike in ein kompromissloses Offroad-Fahrzeug. Das Set beinhaltet einen extrem drehmomentstarken 2000W Hecknabenmotor, eingespeicht in eine verstärkte Aluminium-Hohlkammerfelge, einen 52V High-Discharge-Akku mit Smart-BMS, Sinuswellen-Controller, Farb-LCD-Display sowie verstärkte CNC Drehmomentstützen. Plug-and-Play Anschluss. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO.',
    badge: 'Bestseller',
    featured: true,
    isStVZO: false,
    legalNotice: 'Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO.',
    specs: {
      power: '2000 Watt Peak / 1500W Nennleistung',
      torque: '125 Nm Drehmoment',
      battery: '52V 20Ah (1040Wh) mit 50A Smart BMS',
      topSpeed: 'ca. 55-60 km/h (Offroad ungedrosselt)',
      range: 'bis zu 75 km je nach Fahrmodus',
      weight: 'Motor 6.8 kg, Akku 5.2 kg',
      compatibility: '135mm Hinterbau-Einbaubreite (Standard MTB Schnellspanner/Schraubachse)'
    },
    images: ['/images/products/hyper-drive-2000w-bundle.webp', '/images/products/hyper-drive-2000w-motor.webp']
  },
  {
    slug: '2026-etm-rtr-sport-elektro-dirt-bike',
    name: '2026 ETM™ RTR SPORT Elektro Dirt Bike',
    price: 4190.00,
    category: 'komplette-e-motos',
    categoryName: 'Komplette E-Motos & Dirt Bikes',
    shortDescription: 'Das 2026 ETM RTR Sport bietet maximale Beschleunigung, sofortige Gasannahme und eine verstärkte Offroad-Fahrwerksgeometrie.',
    description: 'Gebaut für anspruchsvolle Singletrails und Motocross-Strecken. Ausgestattet mit einem hocheffizienten bürstenlosen Motor, einstellbarem Upside-Down-Fahrwerk, hydraulischen 4-Kolben-Bremsen und bissiger Bereifung. Keine Kupplung, kein Benzin, sofortiges Drehmoment. Reines Offroad-Sportgerät ohne StVZO-Zulassung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481) per Spedition mit Hebebühne.',
    badge: 'Modell 2026',
    featured: true,
    isStVZO: false,
    legalNotice: 'Reines Offroad-Sportgerät ohne StVZO-Zulassung. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only).',
    specs: {
      power: '8000 Watt Peak Power',
      torque: '280 Nm am Hinterrad',
      battery: '72V 35Ah High-Rate Lithium (2520Wh)',
      topSpeed: 'ca. 85 km/h',
      suspension: '200mm Fully Adjustable Inverted Fork + Fastace Linkage Shock',
      brakes: 'Hydraulische 4-Kolben Bremsanlage mit 220mm Scheiben',
      weight: '59 kg fahrfertig'
    },
    images: ['/images/products/etm-rtr-sport.webp', '/images/products/etm-rtr-side.webp']
  },
  {
    slug: 'strike-cycles-shadow-72v-7kw-dirt-bike',
    name: 'Strike Cycles SHADOW 72V / 7kW Elektro Dirt Bike',
    price: 3990.00,
    category: 'komplette-e-motos',
    categoryName: 'Komplette E-Motos & Dirt Bikes',
    shortDescription: '7000W Peak Motocross-Power mit kompromissloser 72V-Architektur für höchste Endgeschwindigkeiten und extreme Steigungen.',
    description: 'Die Strike Cycles SHADOW liefert brachiale 72V-Performance. Entwickelt mit einem ultraleichten Aluminium-Brückenrahmen, 7kW Spitzenleistung, voll einstellbarer Dämpfung und Motocross-Standardrädern. Unbändige Offroad-Performance für Trails und private Tracks. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Gefahrguttransport gemäß ADR Klasse 9.',
    badge: 'High Output',
    featured: true,
    isStVZO: false,
    legalNotice: 'Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO.',
    specs: {
      power: '7000 Watt Peak Output',
      torque: '250 Nm Drehmoment',
      battery: '72V 32Ah Samsung 50E Zellen (2304Wh)',
      topSpeed: 'ca. 80 km/h',
      frame: 'T6 Luftfahrt-Aluminium Brückenrahmen geschmiedet',
      weight: '56 kg Gesamtgewicht'
    },
    images: ['/images/products/strike-shadow-72v.webp', '/images/products/strike-shadow-detail.webp']
  },
  {
    slug: 'ultra-drive-3000w-motor-72v-batterie-bundle',
    name: 'ULTRA-DRIVE 3000W Motor & 72V Batterie Bundle',
    price: 1590.00,
    category: 'e-bike-umbausaetze',
    categoryName: 'E-Bike Umbausätze & Motoren',
    shortDescription: '3000W Hecknabenmotor kombiniert mit einem thermisch stabilen 72V High-Amp Akkupack, programmierbarem Controller und Zubehör.',
    description: 'Das ultimative Performance-Paket für eigene Umbauten. Beinhaltet einen robusten 3000W Hochleistungsmotor mit Temperaturüberwachung, massiven 72V Traktionsakku mit Hochstromzellen, programmierbaren 80A Sinus-Controller mit Rekuperation, Vollfarb-Display und lasergeschnittenen Drehmomentstützen. Reines Offroad-Setup. Gefahrguttransport gemäß ADR Klasse 9.',
    badge: 'Extreme Power',
    featured: true,
    isStVZO: false,
    legalNotice: 'Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO.',
    specs: {
      power: '3000 Watt Nennleistung / 5000W Peak',
      torque: '165 Nm Drehmoment',
      battery: '72V 28Ah (2016Wh) mit 80A Dauerentladung',
      controller: '72V 80A Sinuswelle Bluetooth-programmierbar',
      rim: 'Verstärkte 19 Zoll Moto- oder 26/27.5 Zoll MTB Hohlkammerfelge'
    },
    images: ['/images/products/ultra-drive-3000w-bundle.webp', '/images/products/ultra-drive-3000w-parts.webp']
  },
  {
    slug: 'genuine-fx-cnc-praezisions-gasgriff',
    name: 'Genuine FX CNC Präzisions-Gasgriff (Passend für Sur-Ron / Talaria / DIY)',
    price: 179.00,
    category: 'komponenten-drivetrain',
    categoryName: 'Komponenten, Drivetrain & Cockpit',
    shortDescription: 'Hochpräziser CNC-Aluminium Gasdrehgriff mit kugelgelagertem Lauf für lineare, ruckfreie Gasannahme ohne Totbereich.',
    description: 'Verhindert ruckartiges Anfahren und Schläge im Antriebsstrang. Aus dem Vollen gefrästes 6061-T6 Flugzeug-Aluminium, kontaktlose Hall-Sensoren und langlebige Doppelkugellager machen diesen Griff zum Maßstab für Sur-Ron, Talaria und leistungsstarke Umbauten. Plug-and-Play mit wasserdichtem HiGo-Steckverbinder.',
    badge: 'Sofort lieferbar',
    featured: false,
    isStVZO: false,
    legalNotice: 'Tuning- und Rennsport-Komponente für E-Motos und Offroad-Bikes.',
    specs: {
      material: 'CNC-gefrästes 6061-T6 Aluminium, eloxiert',
      bearing: 'Zweifach abgedichtete Edelstahl-Kugellager',
      connector: 'HiGo 3-Pin wasserdicht vergossen',
      compatibility: '22mm Standardlenker (Sur-Ron Light Bee, Talaria Sting, E-Ride, DIY)'
    },
    images: ['/images/products/cnc-throttle-grip.webp', '/images/products/cnc-throttle-grip-2.webp']
  },
  {
    slug: '250w-pedelec-umbausatz-en-15194',
    name: '250W Pedelec Umbausatz (EN 15194 konform)',
    price: 689.00,
    category: 'e-bike-umbausaetze',
    categoryName: 'E-Bike Umbausätze & Motoren',
    shortDescription: '250W Pedelec-Umbausatz nach EN 15194 mit Tretsensor und automatischer Abschaltung bei 25 km/h.',
    description: 'Rüsten Sie Ihr Fahrrad zum Pedelec um. Der Satz entspricht EN 15194:2017+A1:2024: 250W Nenndauerleistung, Motorunterstützung nur beim Treten bis max. 25 km/h. Inklusive 36V Rahmenakku, Drehmoment-Sensor-Tretlager und Display mit Schiebehilfe.',
    badge: 'Pedelec-konform EN 15194',
    featured: true,
    isStVZO: true,
    legalNotice: 'Pedelec-konform nach EN 15194:2017+A1:2024 (250W, 25 km/h). Die Zulässigkeit im Straßenverkehr hängt vom fertig umgebauten Fahrrad und der korrekten Montage ab und liegt in der Verantwortung des Betreibers. Akku: Gefahrguttransport gemäß ADR Klasse 9 (UN 3480).',
    specs: {
      power: '250 Watt Nenndauerleistung (EN 15194 zertifiziert)',
      torque: '55 Nm Drehmoment',
      cutoffSpeed: '25 km/h (gesetzliche Abschaltung)',
      battery: '36V 14Ah (504Wh) Marken-Lithiumzellen mit Schlüsselverriegelung',
      sensor: 'Präziser Tretlager-Drehmomentsensor (kein unzulässiges Daumengas)',
      display: 'Kompaktes OLED-Display mit Schiebehilfe bis 6 km/h'
    },
    images: ['/images/products/pedelec-250w-kit.webp', '/images/products/pedelec-250w-kit-2.webp']
  },
  {
    slug: '72v-42ah-traktionsakku-smart-bms-adr9',
    name: 'APEX High-Rate 72V 42Ah Traktionsakku (Smart Bluetooth BMS, 3024Wh)',
    price: 1390.00,
    category: 'akkus-ladetechnik',
    categoryName: 'Akkus & Ladetechnik',
    shortDescription: 'Hochstromfeste 72V Traktionsbatterie mit Molicel P42A Zellen und 150A Smart BMS für maximale Dauerbelastung.',
    description: 'Speziell konzipiert für anspruchsvolle 72V E-Motos und Renneinsätze. Ausgestattet mit Molicel INR-21700-P42A Hochstromzellen, reinem Nickelblech-Laserschweißverfahren und integriertem Bluetooth Smart BMS zur Überwachung jeder Einzelzelle per iOS/Android App. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480) im geprüften Stahl-Verbundgehäuse.',
    badge: 'Molicel High-Amp',
    featured: false,
    isStVZO: false,
    legalNotice: 'Gefahrguttransport gemäß ADR Klasse 9 (UN 3480). Nur für den Offroad- und Renneinsatz.',
    specs: {
      voltage: '72V Nennspannung (84V Ladeschluss)',
      capacity: '42Ah (3024 Wattstunden)',
      cells: 'Molicel INR-21700 P42A Grade A',
      bms: '150A Dauer / 300A Peak Bluetooth Smart BMS',
      weight: '14.8 kg'
    },
    images: ['/images/products/battery-72v-42ah.webp']
  },
  {
    slug: 'torp-tc500-controller-sur-ron-talaria',
    name: 'Torp TC500 Plug-and-Play Controller (bis 25kW Peak)',
    price: 799.00,
    category: 'akkus-ladetechnik',
    categoryName: 'Akkus & Ladetechnik',
    shortDescription: 'Der führende FOC Sinuswellen-Controller für Sur-Ron Light Bee und Talaria Sting mit original Display-Unterstützung.',
    description: 'Modernste Field-Oriented Control (FOC) Technologie. Ermöglicht extreme Leistungssteigerungen bei niedriger Motortemperatur und samtweicher Gasannahme. Erkennt automatisch Akkutyp und Motortemperatur. Smartphone-App zur Live-Abstimmung von Motorbremse, Leistungskurven und Rekuperation.',
    badge: 'Plug & Play',
    featured: false,
    isStVZO: false,
    legalNotice: 'Tuning-Komponente für Rennstrecken- und Offroad-Nutzung.',
    specs: {
      power: 'bis zu 25 kW Peak Output (mit 72V Batterie)',
      voltage: '48V – 84V Nennspannung',
      current: 'bis zu 500A Phasenstrom',
      connectivity: 'Bluetooth 5.0 mit Echtzeit-Telemetrie-App',
      weight: '1.1 kg'
    },
    images: ['/images/products/torp-tc500-controller.webp', '/images/products/torp-tc500-controller-2.webp']
  },
  {
    "slug": "sur-ron-light-bee-x",
    "name": "Sur-Ron Light Bee X",
    "price": 4048.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Sur-Ron Light Bee X – E-Offroad-Motorrad (Leistung 8 kW Peak / 4 kW, Akku 60 V / 2,4 kWh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Sur-Ron Light Bee X ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Leistung 8 kW Peak / 4 kW; Akku 60 V / 2,4 kWh; Reichweite 76 km; Höchstgeschwindigkeit 75 km/h; Gewicht 57 kg; Typ / Rahmen Aluminium geschmiedet; Fahrwerk USD-Gabel 198 mm / Multi-Link 210 mm; Bremsen Hydraulische Scheibenbremse, 4-Kolben; Räder 19\" / 18\". Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Sur-Ron Light Bee X mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Sur-Ron",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "8 kW Peak / 4 kW",
      "battery": "60 V / 2,4 kWh",
      "range": "76 km",
      "topSpeed": "75 km/h",
      "weight": "57 kg",
      "frame": "Aluminium geschmiedet",
      "suspension": "USD-Gabel 198 mm / Multi-Link 210 mm",
      "brakes": "Hydraulische Scheibenbremse, 4-Kolben",
      "rim": "19\" / 18\""
    },
    "images": [
      "/images/products/sur-ron-light-bee-x.webp",
      "/images/products/sur-ron-light-bee-x-2.webp"
    ]
  },
  {
    "slug": "sur-ron-ultra-bee",
    "name": "Sur-Ron Ultra Bee",
    "price": 5060.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Sur-Ron Ultra Bee – E-Offroad-Motorrad (Leistung 12,5 kW Peak / 6 kW, Akku 74 V / 4,07 kWh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Sur-Ron Ultra Bee ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Leistung 12,5 kW Peak / 6 kW; Akku 74 V / 4,07 kWh; Reichweite 100 km; Höchstgeschwindigkeit 90 km/h; Gewicht 85 kg; Typ / Rahmen Aluminium geschmiedet; Fahrwerk USD-Gabel 37 mm, 239 mm Federweg; Bremsen Hydraulische Scheibenbremse 240 mm; Räder 19\" / 19\". Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Sur-Ron Ultra Bee mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Sur-Ron",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "12,5 kW Peak / 6 kW",
      "battery": "74 V / 4,07 kWh",
      "range": "100 km",
      "topSpeed": "90 km/h",
      "weight": "85 kg",
      "frame": "Aluminium geschmiedet",
      "suspension": "USD-Gabel 37 mm, 239 mm Federweg",
      "brakes": "Hydraulische Scheibenbremse 240 mm",
      "rim": "19\" / 19\""
    },
    "images": [
      "/images/products/sur-ron-ultra-bee.webp",
      "/images/products/sur-ron-ultra-bee-2.webp"
    ]
  },
  {
    "slug": "sur-ron-storm-bee",
    "name": "Sur-Ron Storm Bee",
    "price": 7820.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Sur-Ron Storm Bee – E-Offroad-Motorrad (Leistung 22,5 kW Peak / 10 kW, Akku 104 V / 5,7 kWh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Sur-Ron Storm Bee ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Leistung 22,5 kW Peak / 10 kW; Akku 104 V / 5,7 kWh; Reichweite 120 km; Höchstgeschwindigkeit 110 km/h; Gewicht 127 kg; Typ / Rahmen Aluminium geschmiedet; Fahrwerk USD-Gabel 47 mm, 290 mm Federweg; Bremsen Hydraulische Scheibenbremse; Räder 21\" / 18\". Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Sur-Ron Storm Bee mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Sur-Ron",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "22,5 kW Peak / 10 kW",
      "battery": "104 V / 5,7 kWh",
      "range": "120 km",
      "topSpeed": "110 km/h",
      "weight": "127 kg",
      "frame": "Aluminium geschmiedet",
      "suspension": "USD-Gabel 47 mm, 290 mm Federweg",
      "brakes": "Hydraulische Scheibenbremse",
      "rim": "21\" / 18\""
    },
    "images": [
      "/images/products/sur-ron-storm-bee.webp",
      "/images/products/sur-ron-storm-bee-2.webp"
    ]
  },
  {
    "slug": "sur-ron-light-bee-s",
    "name": "Sur-Ron Light Bee S",
    "price": 4890.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Sur-Ron Light Bee S – E-Offroad-Motorrad (Akku 60 V / 32 Ah). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Sur-Ron Light Bee S ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Akku 60 V / 32 Ah. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Sur-Ron Light Bee S mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Sur-Ron",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "battery": "60 V / 32 Ah"
    },
    "images": [
      "/images/products/sur-ron-light-bee-s.webp",
      "/images/products/sur-ron-light-bee-s-2.webp"
    ]
  },
  {
    "slug": "sur-ron-hyper-bee-kids",
    "name": "Sur-Ron Hyper Bee (Kids)",
    "price": 3568.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Sur-Ron Hyper Bee (Kids) – E-Offroad-Motorrad (Leistung 8 kW Peak / 2 kW, Akku 58 V / 1,28 kWh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Sur-Ron Hyper Bee (Kids) ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Leistung 8 kW Peak / 2 kW; Akku 58 V / 1,28 kWh; Reichweite 56 km; Höchstgeschwindigkeit 64 km/h; Gewicht 39 kg; Typ / Rahmen Aluminium geschmiedet; Räder 14\" / 12\". Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Sur-Ron Hyper Bee (Kids) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Sur-Ron",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "8 kW Peak / 2 kW",
      "battery": "58 V / 1,28 kWh",
      "range": "56 km",
      "topSpeed": "64 km/h",
      "weight": "39 kg",
      "frame": "Aluminium geschmiedet",
      "rim": "14\" / 12\""
    },
    "images": [
      "/images/products/sur-ron-hyper-bee-kids.webp",
      "/images/products/sur-ron-hyper-bee-kids-2.webp"
    ]
  },
  {
    "slug": "talaria-komodo",
    "name": "Talaria Komodo",
    "price": 5243.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Talaria Komodo – E-Offroad-Motorrad (Leistung 32 kW Peak / 8,6 kW, Akku 97,2 V / 4,37 kWh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Talaria Komodo ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Leistung 32 kW Peak / 8,6 kW; Akku 97,2 V / 4,37 kWh; Reichweite 115 km; Höchstgeschwindigkeit 105 km/h; Gewicht 98 kg; Typ / Rahmen Aluminium 6061; Fahrwerk USD-Gabel 43 mm, 250 mm Federweg; Bremsen Hydraulische Scheibenbremse; Räder 21\" / 18\". Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Talaria Komodo mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Talaria",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "32 kW Peak / 8,6 kW",
      "battery": "97,2 V / 4,37 kWh",
      "range": "115 km",
      "topSpeed": "105 km/h",
      "weight": "98 kg",
      "frame": "Aluminium 6061",
      "suspension": "USD-Gabel 43 mm, 250 mm Federweg",
      "brakes": "Hydraulische Scheibenbremse",
      "rim": "21\" / 18\""
    },
    "images": [
      "/images/products/talaria-komodo.webp",
      "/images/products/talaria-komodo-2.webp"
    ]
  },
  {
    "slug": "talaria-x3",
    "name": "Talaria X3",
    "price": 3350.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Talaria X3 – E-Offroad-Motorrad (Akku 60 V / 40 Ah). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Talaria X3 ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Akku 60 V / 40 Ah. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Talaria X3 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Talaria",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "battery": "60 V / 40 Ah"
    },
    "images": [
      "/images/products/talaria-x3.webp",
      "/images/products/talaria-x3-2.webp"
    ]
  },
  {
    "slug": "talaria-mx5",
    "name": "Talaria MX5",
    "price": 5336.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Talaria MX5 – E-Offroad-Motorrad (Leistung 13,4 kW Peak / 5,5 kW, Akku 72 V / 2,88 kWh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Talaria MX5 ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Leistung 13,4 kW Peak / 5,5 kW; Akku 72 V / 2,88 kWh; Reichweite 120 km; Höchstgeschwindigkeit 95 km/h; Gewicht 72 kg; Typ / Rahmen Aluminium 6061; Fahrwerk Gabel, 200 mm Federweg; Bremsen Hydraulische Scheibenbremse; Räder 19\" / 19\". Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Talaria MX5 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Talaria",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "13,4 kW Peak / 5,5 kW",
      "battery": "72 V / 2,88 kWh",
      "range": "120 km",
      "topSpeed": "95 km/h",
      "weight": "72 kg",
      "frame": "Aluminium 6061",
      "suspension": "Gabel, 200 mm Federweg",
      "brakes": "Hydraulische Scheibenbremse",
      "rim": "19\" / 19\""
    },
    "images": [
      "/images/products/talaria-mx5.webp",
      "/images/products/talaria-mx5-2.webp"
    ]
  },
  {
    "slug": "talaria-sting-r-mx4",
    "name": "Talaria Sting R MX4",
    "price": 4784.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Talaria Sting R MX4 – E-Offroad-Motorrad (Akku 60 V / 38–45 Ah, Typ / Rahmen Aluminium 6061). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Talaria Sting R MX4 ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Akku 60 V / 38–45 Ah; Typ / Rahmen Aluminium 6061. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Talaria Sting R MX4 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Talaria",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "battery": "60 V / 38–45 Ah",
      "frame": "Aluminium 6061"
    },
    "images": [
      "/images/products/talaria-sting-r-mx4.webp",
      "/images/products/talaria-sting-r-mx4-2.webp"
    ]
  },
  {
    "slug": "talaria-xxx",
    "name": "Talaria XXX",
    "price": 4299.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Talaria XXX – E-Offroad-Motorrad (Akku 60 V, Gewicht 56 kg, Typ / Rahmen Aluminium 6061). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Talaria XXX ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Akku 60 V; Gewicht 56 kg; Typ / Rahmen Aluminium 6061; Bremsen Scheibenbremse 220 mm, 4-Kolben; Räder 19\" / 17\". Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Talaria XXX mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Talaria",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "battery": "60 V",
      "weight": "56 kg",
      "frame": "Aluminium 6061",
      "brakes": "Scheibenbremse 220 mm, 4-Kolben",
      "rim": "19\" / 17\""
    },
    "images": [
      "/images/products/talaria-xxx.webp",
      "/images/products/talaria-xxx-2.webp"
    ]
  },
  {
    "slug": "e-ride-pro-sr",
    "name": "E Ride Pro SR",
    "price": 5059.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "E Ride Pro SR – E-Offroad-Motorrad (Leistung 25 kW Peak / 10 kW, Akku 72 V / 3,6 kWh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "E Ride Pro SR ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Leistung 25 kW Peak / 10 kW; Akku 72 V / 3,6 kWh; Reichweite 100 km; Höchstgeschwindigkeit 112 km/h; Gewicht 83 kg; Bremsen Hydraulische Scheibenbremse 220 mm; Räder 19\" / 18\". Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie E Ride Pro SR mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "E Ride Pro",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "25 kW Peak / 10 kW",
      "battery": "72 V / 3,6 kWh",
      "range": "100 km",
      "topSpeed": "112 km/h",
      "weight": "83 kg",
      "brakes": "Hydraulische Scheibenbremse 220 mm",
      "rim": "19\" / 18\""
    },
    "images": [
      "/images/products/e-ride-pro-sr.webp",
      "/images/products/e-ride-pro-sr-2.webp"
    ]
  },
  {
    "slug": "e-ride-pro-ss-3-0",
    "name": "E Ride Pro SS 3.0",
    "price": 5399.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "E Ride Pro SS 3.0 – E-Offroad-Motorrad (Leistung 15,8 kW Peak / 6 kW, Akku 72 V / 3,6 kWh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "E Ride Pro SS 3.0 ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Leistung 15,8 kW Peak / 6 kW; Akku 72 V / 3,6 kWh; Reichweite 103 km; Höchstgeschwindigkeit 100 km/h; Gewicht 76 kg; Bremsen Hydraulische Scheibenbremse 220 mm; Räder 19\" / 18\". Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie E Ride Pro SS 3.0 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "E Ride Pro",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "15,8 kW Peak / 6 kW",
      "battery": "72 V / 3,6 kWh",
      "range": "103 km",
      "topSpeed": "100 km/h",
      "weight": "76 kg",
      "brakes": "Hydraulische Scheibenbremse 220 mm",
      "rim": "19\" / 18\""
    },
    "images": [
      "/images/products/e-ride-pro-ss-3-0.webp",
      "/images/products/e-ride-pro-ss-3-0-2.webp"
    ]
  },
  {
    "slug": "stark-varg-sm",
    "name": "Stark Varg SM",
    "price": 12990.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Stark Varg SM – E-Offroad-Motorrad (Leistung 60 kW Peak (80 PS), Akku 6 kWh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Stark Varg SM ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Leistung 60 kW Peak (80 PS); Akku 6 kWh; Gewicht 110 kg; Typ / Rahmen Chromoly-Stahl; Fahrwerk KYB 48 mm, 290 mm Federweg; Bremsen Brembo 320 mm (radial); Räder 17\" / 17\". Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Stark Varg SM mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Stark Future",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "60 kW Peak (80 PS)",
      "battery": "6 kWh",
      "weight": "110 kg",
      "frame": "Chromoly-Stahl",
      "suspension": "KYB 48 mm, 290 mm Federweg",
      "brakes": "Brembo 320 mm (radial)",
      "rim": "17\" / 17\""
    },
    "images": [
      "/images/products/stark-varg-sm-supermoto-white.webp",
      "/images/products/stark-varg-sm-supermoto-red.webp"
    ]
  },
  {
    "slug": "stark-varg-ex",
    "name": "Stark Varg EX",
    "price": 12420.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Stark Varg EX – E-Offroad-Motorrad (Leistung 60 kW Peak (80 PS), Akku 6 kWh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Stark Varg EX ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Leistung 60 kW Peak (80 PS); Akku 6 kWh; Gewicht 110 kg; Typ / Rahmen Chromoly-Stahl; Fahrwerk KYB Closed-Cartridge, 300 mm Federweg; Bremsen Brembo 260 mm; Räder 21\" / 18\". Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Stark Varg EX mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Stark Future",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "60 kW Peak (80 PS)",
      "battery": "6 kWh",
      "weight": "110 kg",
      "frame": "Chromoly-Stahl",
      "suspension": "KYB Closed-Cartridge, 300 mm Federweg",
      "brakes": "Brembo 260 mm",
      "rim": "21\" / 18\""
    },
    "images": [
      "/images/products/stark-varg-ex.webp",
      "/images/products/stark-varg-ex-2.webp"
    ]
  },
  {
    "slug": "stark-varg-mx",
    "name": "Stark Varg MX",
    "price": 12495.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Stark Varg MX – E-Offroad-Motorrad (Leistung 60 kW Peak (80 PS), Akku 6 kWh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Stark Varg MX ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Leistung 60 kW Peak (80 PS); Akku 6 kWh; Gewicht 110 kg; Typ / Rahmen Hochfester Stahl; Fahrwerk KYB 48 mm, 310 mm Federweg; Bremsen Brembo 260 mm; Räder 21\" / 19\". Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Stark Varg MX mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Stark Future",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "60 kW Peak (80 PS)",
      "battery": "6 kWh",
      "weight": "110 kg",
      "frame": "Hochfester Stahl",
      "suspension": "KYB 48 mm, 310 mm Federweg",
      "brakes": "Brembo 260 mm",
      "rim": "21\" / 19\""
    },
    "images": [
      "/images/products/stark-varg-mx.webp",
      "/images/products/stark-varg-mx-2.webp"
    ]
  },
  {
    "slug": "ktm-freeride-e",
    "name": "KTM Freeride E",
    "price": 9999.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "KTM Freeride E – E-Offroad-Motorrad (Leistung 18 kW Peak / 9 kW, Akku 3,9 kWh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "KTM Freeride E ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Leistung 18 kW Peak / 9 kW; Akku 3,9 kWh; Höchstgeschwindigkeit 80 km/h; Gewicht 111 kg; Typ / Rahmen Chrom-Molybdän-Stahl; Fahrwerk WP XACT USD, 250 mm Federweg; Bremsen Scheibenbremse 260 / 220 mm; Räder 21\" / 18\". Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie KTM Freeride E mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "KTM",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "18 kW Peak / 9 kW",
      "battery": "3,9 kWh",
      "topSpeed": "80 km/h",
      "weight": "111 kg",
      "frame": "Chrom-Molybdän-Stahl",
      "suspension": "WP XACT USD, 250 mm Federweg",
      "brakes": "Scheibenbremse 260 / 220 mm",
      "rim": "21\" / 18\""
    },
    "images": [
      "/images/products/ktm-freeride-e.webp",
      "/images/products/ktm-freeride-e-2.webp"
    ]
  },
  {
    "slug": "segway-x260-dirt-ebike",
    "name": "Segway X260 Dirt eBike",
    "price": 5200.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Segway X260 Dirt eBike – E-Offroad-Motorrad (Leistung 5 kW Peak, Akku 60 V / 1,92 kWh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Segway X260 Dirt eBike ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Leistung 5 kW Peak; Akku 60 V / 1,92 kWh; Reichweite 120 km; Höchstgeschwindigkeit 75 km/h; Gewicht 55 kg; Typ / Rahmen Aluminium geschmiedet; Fahrwerk USD-Gabel einstellbar / Multi-Link-Federbein; Bremsen Scheibenbremse; Räder 19\" / 19\". Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Segway X260 Dirt eBike mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Segway",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "5 kW Peak",
      "battery": "60 V / 1,92 kWh",
      "range": "120 km",
      "topSpeed": "75 km/h",
      "weight": "55 kg",
      "frame": "Aluminium geschmiedet",
      "suspension": "USD-Gabel einstellbar / Multi-Link-Federbein",
      "brakes": "Scheibenbremse",
      "rim": "19\" / 19\""
    },
    "images": [
      "/images/products/segway-x260-dirt-ebike.webp",
      "/images/products/segway-x260-dirt-ebike-2.webp"
    ]
  },
  {
    "slug": "segway-xyber",
    "name": "Segway Xyber",
    "price": 1850.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Segway Xyber – E-Bike im Moto-Style (Typ / Rahmen E-Moto Style). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Segway Xyber ist ein E-Bike im Moto-Style für Style, Komfort und Spaß abseits befestigter Wege. Technische Eckdaten: Typ / Rahmen E-Moto Style. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Segway Xyber mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Segway",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "frame": "E-Moto Style"
    },
    "images": [
      "/images/products/segway-xyber.webp",
      "/images/products/segway-xyber-2.webp"
    ]
  },
  {
    "slug": "engwe-m20",
    "name": "ENGWE M20",
    "price": 1199.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "ENGWE M20 – Fatbike mit Elektroantrieb (Leistung 250 W, Akku 624 Wh, Reichweite bis 150 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "ENGWE M20 ist ein Fatbike mit Elektroantrieb für Gelände, Sand, Schnee und Alltag. Technische Eckdaten: Leistung 250 W; Drehmoment 55 Nm; Akku 624 Wh; Reichweite bis 150 km; Höchstgeschwindigkeit 25 km/h; Gewicht 34,8 kg; Typ / Rahmen Fatbike. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ENGWE M20 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "ENGWE",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "55 Nm",
      "battery": "624 Wh",
      "range": "bis 150 km",
      "topSpeed": "25 km/h",
      "weight": "34,8 kg",
      "frame": "Fatbike"
    },
    "images": [
      "/images/products/engwe-m20.webp",
      "/images/products/engwe-m20-2.webp"
    ]
  },
  {
    "slug": "engwe-ep-2-pro",
    "name": "ENGWE EP-2 Pro",
    "price": 1049.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "ENGWE EP-2 Pro – Fatbike mit Elektroantrieb (Leistung 250 W, Akku 624 Wh, Reichweite bis 120 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "ENGWE EP-2 Pro ist ein Fatbike mit Elektroantrieb für Gelände, Sand, Schnee und Alltag. Technische Eckdaten: Leistung 250 W; Drehmoment 55 Nm; Akku 624 Wh; Reichweite bis 120 km; Höchstgeschwindigkeit 25 km/h; Gewicht 29,5 kg; Typ / Rahmen Fatbike Faltrad. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ENGWE EP-2 Pro mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "ENGWE",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "55 Nm",
      "battery": "624 Wh",
      "range": "bis 120 km",
      "topSpeed": "25 km/h",
      "weight": "29,5 kg",
      "frame": "Fatbike Faltrad"
    },
    "images": [
      "/images/products/engwe-ep-2-pro.webp",
      "/images/products/engwe-ep-2-pro-2.webp"
    ]
  },
  {
    "slug": "engwe-ep-2-boost",
    "name": "ENGWE EP-2 Boost",
    "price": 1079.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "ENGWE EP-2 Boost – Fatbike mit Elektroantrieb (Leistung 250 W, Akku 624 Wh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "ENGWE EP-2 Boost ist ein Fatbike mit Elektroantrieb für Gelände, Sand, Schnee und Alltag. Technische Eckdaten: Leistung 250 W; Drehmoment 55 Nm; Akku 624 Wh; Reichweite bis 120 km; Höchstgeschwindigkeit 25 km/h; Gewicht 30 kg; Typ / Rahmen Fatbike Faltrad. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ENGWE EP-2 Boost mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "ENGWE",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "55 Nm",
      "battery": "624 Wh",
      "range": "bis 120 km",
      "topSpeed": "25 km/h",
      "weight": "30 kg",
      "frame": "Fatbike Faltrad"
    },
    "images": [
      "/images/products/engwe-ep-2-boost.webp",
      "/images/products/engwe-ep-2-boost-2.webp"
    ]
  },
  {
    "slug": "engwe-l20",
    "name": "ENGWE L20",
    "price": 1306.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "ENGWE L20 – Fatbike mit Elektroantrieb (Leistung 250 W, Akku 624–720 Wh, Reichweite bis 140 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "ENGWE L20 ist ein Fatbike mit Elektroantrieb für Gelände, Sand, Schnee und Alltag. Technische Eckdaten: Leistung 250 W; Drehmoment 50 Nm; Akku 624–720 Wh; Reichweite bis 140 km; Höchstgeschwindigkeit 25 km/h; Gewicht 34 kg; Typ / Rahmen Fatbike. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ENGWE L20 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "ENGWE",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "50 Nm",
      "battery": "624–720 Wh",
      "range": "bis 140 km",
      "topSpeed": "25 km/h",
      "weight": "34 kg",
      "frame": "Fatbike"
    },
    "images": [
      "/images/products/engwe-l20.webp",
      "/images/products/engwe-l20-2.webp"
    ]
  },
  {
    "slug": "engwe-e26",
    "name": "ENGWE E26",
    "price": 1549.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "ENGWE E26 – Fatbike mit Elektroantrieb (Leistung 250 W, Akku 768 Wh, Reichweite bis 140 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "ENGWE E26 ist ein Fatbike mit Elektroantrieb für Gelände, Sand, Schnee und Alltag. Technische Eckdaten: Leistung 250 W; Drehmoment 70 Nm; Akku 768 Wh; Reichweite bis 140 km; Höchstgeschwindigkeit 25 km/h; Gewicht 34,5 kg; Typ / Rahmen Fatbike. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ENGWE E26 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "ENGWE",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "70 Nm",
      "battery": "768 Wh",
      "range": "bis 140 km",
      "topSpeed": "25 km/h",
      "weight": "34,5 kg",
      "frame": "Fatbike"
    },
    "images": [
      "/images/products/engwe-e26.webp",
      "/images/products/engwe-e26-2.webp"
    ]
  },
  {
    "slug": "engwe-x26",
    "name": "ENGWE X26",
    "price": 1799.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "ENGWE X26 – Fatbike mit Elektroantrieb (Leistung 1200 W, Akku 960 Wh, Reichweite bis 100 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "ENGWE X26 ist ein Fatbike mit Elektroantrieb für Gelände, Sand, Schnee und Alltag. Technische Eckdaten: Leistung 1200 W; Drehmoment 70 Nm; Akku 960 Wh; Reichweite bis 100 km; Typ / Rahmen Fatbike Fully. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Diese Leistungsklasse ist nicht als Pedelec eingestuft. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ENGWE X26 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "ENGWE",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "1200 W",
      "torque": "70 Nm",
      "battery": "960 Wh",
      "range": "bis 100 km",
      "frame": "Fatbike Fully"
    },
    "images": [
      "/images/products/engwe-x26.webp",
      "/images/products/engwe-x26-2.webp"
    ]
  },
  {
    "slug": "engwe-le20",
    "name": "ENGWE LE20",
    "price": 1306.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "ENGWE LE20 – Fatbike mit Elektroantrieb (Leistung 250 W, Akku 625–922 Wh, Reichweite bis 180 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "ENGWE LE20 ist ein Fatbike mit Elektroantrieb für Gelände, Sand, Schnee und Alltag. Technische Eckdaten: Leistung 250 W; Drehmoment 100 Nm; Akku 625–922 Wh; Reichweite bis 180 km; Höchstgeschwindigkeit 25 km/h; Gewicht 41,5 kg; Typ / Rahmen Fatbike. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ENGWE LE20 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "ENGWE",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "100 Nm",
      "battery": "625–922 Wh",
      "range": "bis 180 km",
      "topSpeed": "25 km/h",
      "weight": "41,5 kg",
      "frame": "Fatbike"
    },
    "images": [
      "/images/products/engwe-le20.webp",
      "/images/products/engwe-le20-2.webp"
    ]
  },
  {
    "slug": "engwe-t14",
    "name": "ENGWE T14",
    "price": 582.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "ENGWE T14 – Falt-E-Bike (Leistung 250 W, Akku 480 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "ENGWE T14 ist ein Falt-E-Bike für Pendler, Bahn, Auto und kleine Wohnungen. Technische Eckdaten: Leistung 250 W; Drehmoment 30 Nm; Akku 480 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 22,7 kg; Typ / Rahmen Faltrad. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ENGWE T14 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "ENGWE",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "30 Nm",
      "battery": "480 Wh",
      "topSpeed": "25 km/h",
      "weight": "22,7 kg",
      "frame": "Faltrad"
    },
    "images": [
      "/images/products/engwe-t14.webp",
      "/images/products/engwe-t14-2.webp"
    ]
  },
  {
    "slug": "engwe-engine-x",
    "name": "ENGWE Engine X",
    "price": 1299.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "ENGWE Engine X – Fatbike mit Elektroantrieb (Leistung 250 W, Akku 624 Wh, Reichweite bis 100 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "ENGWE Engine X ist ein Fatbike mit Elektroantrieb für Gelände, Sand, Schnee und Alltag. Technische Eckdaten: Leistung 250 W; Drehmoment 55 Nm; Akku 624 Wh; Reichweite bis 100 km; Höchstgeschwindigkeit 25 km/h; Gewicht 31,6 kg; Typ / Rahmen Fatbike Faltrad. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ENGWE Engine X mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "ENGWE",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "55 Nm",
      "battery": "624 Wh",
      "range": "bis 100 km",
      "topSpeed": "25 km/h",
      "weight": "31,6 kg",
      "frame": "Fatbike Faltrad"
    },
    "images": [
      "/images/products/engwe-engine-x.webp",
      "/images/products/engwe-engine-x-2.webp"
    ]
  },
  {
    "slug": "engwe-engine-pro",
    "name": "ENGWE Engine Pro",
    "price": 1699.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "ENGWE Engine Pro – Fatbike mit Elektroantrieb (Leistung 250 W, Akku 720–832 Wh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "ENGWE Engine Pro ist ein Fatbike mit Elektroantrieb für Gelände, Sand, Schnee und Alltag. Technische Eckdaten: Leistung 250 W; Drehmoment 75 Nm; Akku 720–832 Wh; Reichweite bis 130 km; Höchstgeschwindigkeit 25 km/h; Gewicht 31,6 kg; Typ / Rahmen Fatbike Faltrad. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ENGWE Engine Pro mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "ENGWE",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "75 Nm",
      "battery": "720–832 Wh",
      "range": "bis 130 km",
      "topSpeed": "25 km/h",
      "weight": "31,6 kg",
      "frame": "Fatbike Faltrad"
    },
    "images": [
      "/images/products/engwe-engine-pro.webp",
      "/images/products/engwe-engine-pro-2.webp"
    ]
  },
  {
    "slug": "engwe-p275",
    "name": "ENGWE P275",
    "price": 999.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "ENGWE P275 – Trekking-E-Bike (Leistung 250 W, Akku 468–691 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "ENGWE P275 ist ein Trekking-E-Bike für Alltag, Radreisen und lange Touren. Technische Eckdaten: Leistung 250 W; Drehmoment 65 Nm; Akku 468–691 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 25,3 kg; Typ / Rahmen Trekking. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ENGWE P275 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "ENGWE",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "65 Nm",
      "battery": "468–691 Wh",
      "topSpeed": "25 km/h",
      "weight": "25,3 kg",
      "frame": "Trekking"
    },
    "images": [
      "/images/products/engwe-p275.webp",
      "/images/products/engwe-p275-2.webp"
    ]
  },
  {
    "slug": "fiido-c21",
    "name": "Fiido C21",
    "price": 864.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Fiido C21 – City-E-Bike (Leistung 250 W, Akku 360 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Fiido C21 ist ein City-E-Bike für den täglichen Weg zur Arbeit und in der Stadt. Technische Eckdaten: Leistung 250 W; Drehmoment 40 Nm; Akku 360 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 17,5 kg; Typ / Rahmen City. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Fiido C21 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Fiido",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "40 Nm",
      "battery": "360 Wh",
      "topSpeed": "25 km/h",
      "weight": "17,5 kg",
      "frame": "City"
    },
    "images": [
      "/images/products/fiido-c21.webp",
      "/images/products/fiido-c21-2.webp"
    ]
  },
  {
    "slug": "fiido-c11",
    "name": "Fiido C11",
    "price": 969.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Fiido C11 – Falt-E-Bike (Leistung 250 W, Akku 499–500 Wh, Reichweite bis 104 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Fiido C11 ist ein Falt-E-Bike für Pendler, Bahn, Auto und kleine Wohnungen. Technische Eckdaten: Leistung 250 W; Drehmoment 55 Nm; Akku 499–500 Wh; Reichweite bis 104 km; Höchstgeschwindigkeit 25 km/h; Gewicht 24,5 kg; Typ / Rahmen Faltrad. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Fiido C11 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Fiido",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "55 Nm",
      "battery": "499–500 Wh",
      "range": "bis 104 km",
      "topSpeed": "25 km/h",
      "weight": "24,5 kg",
      "frame": "Faltrad"
    },
    "images": [
      "/images/products/fiido-c11.webp",
      "/images/products/fiido-c11-2.webp"
    ]
  },
  {
    "slug": "fiido-m1-pro",
    "name": "Fiido M1 Pro",
    "price": 1199.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Fiido M1 Pro – Fatbike mit Elektroantrieb (Leistung 250 W, Akku 500–624 Wh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Fiido M1 Pro ist ein Fatbike mit Elektroantrieb für Gelände, Sand, Schnee und Alltag. Technische Eckdaten: Leistung 250 W; Drehmoment 50 Nm; Akku 500–624 Wh; Reichweite bis 68 km; Höchstgeschwindigkeit 25 km/h; Gewicht 26,8 kg; Typ / Rahmen Fatbike. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Fiido M1 Pro mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Fiido",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "50 Nm",
      "battery": "500–624 Wh",
      "range": "bis 68 km",
      "topSpeed": "25 km/h",
      "weight": "26,8 kg",
      "frame": "Fatbike"
    },
    "images": [
      "/images/products/fiido-m1-pro.webp",
      "/images/products/fiido-m1-pro-2.webp"
    ]
  },
  {
    "slug": "fiido-titan",
    "name": "Fiido Titan",
    "price": 1699.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Fiido Titan – Fatbike mit Elektroantrieb (Leistung 250 W, Akku 696 Wh, Reichweite bis 80 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Fiido Titan ist ein Fatbike mit Elektroantrieb für Gelände, Sand, Schnee und Alltag. Technische Eckdaten: Leistung 250 W; Drehmoment 55 Nm; Akku 696 Wh; Reichweite bis 80 km; Höchstgeschwindigkeit 25 km/h; Gewicht 38 kg; Typ / Rahmen Fatbike Cargo. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Fiido Titan mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Fiido",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "55 Nm",
      "battery": "696 Wh",
      "range": "bis 80 km",
      "topSpeed": "25 km/h",
      "weight": "38 kg",
      "frame": "Fatbike Cargo"
    },
    "images": [
      "/images/products/fiido-titan.webp",
      "/images/products/fiido-titan-2.webp"
    ]
  },
  {
    "slug": "fiido-d11",
    "name": "Fiido D11",
    "price": 969.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Fiido D11 – Falt-E-Bike (Leistung 250 W, Akku 417–614 Wh, Reichweite bis 86 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Fiido D11 ist ein Falt-E-Bike für Pendler, Bahn, Auto und kleine Wohnungen. Technische Eckdaten: Leistung 250 W; Drehmoment 32 Nm; Akku 417–614 Wh; Reichweite bis 86 km; Höchstgeschwindigkeit 25 km/h; Gewicht 19,5 kg; Typ / Rahmen Faltrad. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Fiido D11 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Fiido",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "32 Nm",
      "battery": "417–614 Wh",
      "range": "bis 86 km",
      "topSpeed": "25 km/h",
      "weight": "19,5 kg",
      "frame": "Faltrad"
    },
    "images": [
      "/images/products/fiido-d11.webp",
      "/images/products/fiido-d11-2.webp"
    ]
  },
  {
    "slug": "fiido-x",
    "name": "Fiido X",
    "price": 1499.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Fiido X – Falt-E-Bike (Leistung 250 W, Akku 370–614 Wh, Reichweite bis 130 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Fiido X ist ein Falt-E-Bike für Pendler, Bahn, Auto und kleine Wohnungen. Technische Eckdaten: Leistung 250 W; Drehmoment 32 Nm; Akku 370–614 Wh; Reichweite bis 130 km; Höchstgeschwindigkeit 25 km/h; Gewicht 19,8 kg; Typ / Rahmen Faltrad. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Fiido X mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Fiido",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "32 Nm",
      "battery": "370–614 Wh",
      "range": "bis 130 km",
      "topSpeed": "25 km/h",
      "weight": "19,8 kg",
      "frame": "Faltrad"
    },
    "images": [
      "/images/products/fiido-x.webp",
      "/images/products/fiido-x-2.webp"
    ]
  },
  {
    "slug": "fiido-air",
    "name": "Fiido Air",
    "price": 1799.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Fiido Air – City-E-Bike (Leistung 250 W, Akku 370 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Fiido Air ist ein City-E-Bike für den täglichen Weg zur Arbeit und in der Stadt. Technische Eckdaten: Leistung 250 W; Drehmoment 35 Nm; Akku 370 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 13,75 kg; Typ / Rahmen City (Leichtbau). Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Fiido Air mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Fiido",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "35 Nm",
      "battery": "370 Wh",
      "topSpeed": "25 km/h",
      "weight": "13,75 kg",
      "frame": "City (Leichtbau)"
    },
    "images": [
      "/images/products/fiido-air.webp",
      "/images/products/fiido-air-2.webp"
    ]
  },
  {
    "slug": "ado-air-20",
    "name": "ADO Air 20",
    "price": 1249.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "ADO Air 20 – Falt-E-Bike (Leistung 250 W, Akku 346 Wh, Reichweite bis 100 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "ADO Air 20 ist ein Falt-E-Bike für Pendler, Bahn, Auto und kleine Wohnungen. Technische Eckdaten: Leistung 250 W; Drehmoment 50 Nm; Akku 346 Wh; Reichweite bis 100 km; Höchstgeschwindigkeit 25 km/h; Gewicht 18 kg; Typ / Rahmen Faltrad. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ADO Air 20 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "ADO",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "50 Nm",
      "battery": "346 Wh",
      "range": "bis 100 km",
      "topSpeed": "25 km/h",
      "weight": "18 kg",
      "frame": "Faltrad"
    },
    "images": [
      "/images/products/ado-air-20.webp",
      "/images/products/ado-air-20-2.webp"
    ]
  },
  {
    "slug": "ado-air-28",
    "name": "ADO Air 28",
    "price": 1699.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "ADO Air 28 – City-E-Bike (Leistung 250 W, Akku 346–370 Wh, Reichweite bis 100 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "ADO Air 28 ist ein City-E-Bike für den täglichen Weg zur Arbeit und in der Stadt. Technische Eckdaten: Leistung 250 W; Drehmoment 42 Nm; Akku 346–370 Wh; Reichweite bis 100 km; Höchstgeschwindigkeit 25 km/h; Gewicht 23 kg; Typ / Rahmen City. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ADO Air 28 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "ADO",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "42 Nm",
      "battery": "346–370 Wh",
      "range": "bis 100 km",
      "topSpeed": "25 km/h",
      "weight": "23 kg",
      "frame": "City"
    },
    "images": [
      "/images/products/ado-air-28.webp",
      "/images/products/ado-air-28-2.webp"
    ]
  },
  {
    "slug": "ado-a20",
    "name": "ADO A20",
    "price": 829.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "ADO A20 – Falt-E-Bike (Leistung 250 W, Akku 36 V / 10,4 Ah, Reichweite bis 100 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "ADO A20 ist ein Falt-E-Bike für Pendler, Bahn, Auto und kleine Wohnungen. Technische Eckdaten: Leistung 250 W; Akku 36 V / 10,4 Ah; Reichweite bis 100 km; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen Faltrad. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ADO A20 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "ADO",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "battery": "36 V / 10,4 Ah",
      "range": "bis 100 km",
      "topSpeed": "25 km/h",
      "frame": "Faltrad"
    },
    "images": [
      "/images/products/ado-a20.webp",
      "/images/products/ado-a20-2.webp"
    ]
  },
  {
    "slug": "eleglide-m1-plus",
    "name": "Eleglide M1 Plus",
    "price": 643.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Eleglide M1 Plus – E-Mountainbike (Leistung 250 W, Akku 450 Wh, Reichweite bis 100 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Eleglide M1 Plus ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Akku 450 Wh; Reichweite bis 100 km; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen E-MTB Hardtail. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Eleglide M1 Plus mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Eleglide",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "battery": "450 Wh",
      "range": "bis 100 km",
      "topSpeed": "25 km/h",
      "frame": "E-MTB Hardtail"
    },
    "images": [
      "/images/products/eleglide-m1-plus.webp",
      "/images/products/eleglide-m1-plus-2.webp"
    ]
  },
  {
    "slug": "eleglide-t1",
    "name": "Eleglide T1",
    "price": 849.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Eleglide T1 – Trekking-E-Bike (Leistung 250 W, Akku 468 Wh, Reichweite bis 100 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Eleglide T1 ist ein Trekking-E-Bike für Alltag, Radreisen und lange Touren. Technische Eckdaten: Leistung 250 W; Drehmoment 45 Nm; Akku 468 Wh; Reichweite bis 100 km; Höchstgeschwindigkeit 25 km/h; Gewicht 29 kg; Typ / Rahmen Trekking. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Eleglide T1 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Eleglide",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "45 Nm",
      "battery": "468 Wh",
      "range": "bis 100 km",
      "topSpeed": "25 km/h",
      "weight": "29 kg",
      "frame": "Trekking"
    },
    "images": [
      "/images/products/eleglide-t1.webp",
      "/images/products/eleglide-t1-2.webp"
    ]
  },
  {
    "slug": "eleglide-c1",
    "name": "Eleglide C1",
    "price": 990.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Eleglide C1 – Falt-E-Bike (Leistung 250 W, Akku 522 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Eleglide C1 ist ein Falt-E-Bike für Pendler, Bahn, Auto und kleine Wohnungen. Technische Eckdaten: Leistung 250 W; Akku 522 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen Faltrad. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Eleglide C1 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Eleglide",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "battery": "522 Wh",
      "topSpeed": "25 km/h",
      "frame": "Faltrad"
    },
    "images": [
      "/images/products/eleglide-c1.webp",
      "/images/products/eleglide-c1-2.webp"
    ]
  },
  {
    "slug": "lankeleisi-mg740-plus",
    "name": "Lankeleisi MG740 Plus",
    "price": 1699.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Lankeleisi MG740 Plus – Fatbike mit Elektroantrieb (Leistung 2000 W, Akku 960 Wh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Lankeleisi MG740 Plus ist ein Fatbike mit Elektroantrieb für Gelände, Sand, Schnee und Alltag. Technische Eckdaten: Leistung 2000 W; Akku 960 Wh; Reichweite bis 150 km; Typ / Rahmen Fatbike. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Diese Leistungsklasse ist nicht als Pedelec eingestuft. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Lankeleisi MG740 Plus mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Lankeleisi",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "2000 W",
      "battery": "960 Wh",
      "range": "bis 150 km",
      "frame": "Fatbike"
    },
    "images": [
      "/images/products/lankeleisi-mg740-plus.webp",
      "/images/products/lankeleisi-mg740-plus-2.webp"
    ]
  },
  {
    "slug": "lankeleisi-rv800-plus",
    "name": "Lankeleisi RV800 Plus",
    "price": 2449.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Lankeleisi RV800 Plus – Fatbike mit Elektroantrieb (Leistung 1130 W, Reichweite bis 70 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Lankeleisi RV800 Plus ist ein Fatbike mit Elektroantrieb für Gelände, Sand, Schnee und Alltag. Technische Eckdaten: Leistung 1130 W; Reichweite bis 70 km; Typ / Rahmen Fatbike. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Diese Leistungsklasse ist nicht als Pedelec eingestuft. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Lankeleisi RV800 Plus mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Lankeleisi",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "1130 W",
      "range": "bis 70 km",
      "frame": "Fatbike"
    },
    "images": [
      "/images/products/lankeleisi-rv800-plus.webp",
      "/images/products/lankeleisi-rv800-plus-2.webp"
    ]
  },
  {
    "slug": "lankeleisi-x3000-plus",
    "name": "Lankeleisi X3000 Plus",
    "price": 1699.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Lankeleisi X3000 Plus – Fatbike mit Elektroantrieb (Akku 840–960 Wh, Typ / Rahmen Fatbike). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Lankeleisi X3000 Plus ist ein Fatbike mit Elektroantrieb für Gelände, Sand, Schnee und Alltag. Technische Eckdaten: Akku 840–960 Wh; Typ / Rahmen Fatbike. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Diese Leistungsklasse ist nicht als Pedelec eingestuft. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Lankeleisi X3000 Plus mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Lankeleisi",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "battery": "840–960 Wh",
      "frame": "Fatbike"
    },
    "images": [
      "/images/products/lankeleisi-x3000-plus.webp",
      "/images/products/lankeleisi-x3000-plus-2.webp"
    ]
  },
  {
    "slug": "himiway-zebra",
    "name": "Himiway Zebra",
    "price": 2099.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Himiway Zebra – Fatbike mit Elektroantrieb (Leistung 250 W, Akku 960 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Himiway Zebra ist ein Fatbike mit Elektroantrieb für Gelände, Sand, Schnee und Alltag. Technische Eckdaten: Leistung 250 W; Drehmoment 86 Nm; Akku 960 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen Fatbike. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Himiway Zebra mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Himiway",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "86 Nm",
      "battery": "960 Wh",
      "topSpeed": "25 km/h",
      "frame": "Fatbike"
    },
    "images": [
      "/images/products/himiway-zebra.webp",
      "/images/products/himiway-zebra-2.webp"
    ]
  },
  {
    "slug": "himiway-cruiser",
    "name": "Himiway Cruiser",
    "price": 1799.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Himiway Cruiser – Fatbike mit Elektroantrieb (Leistung 250 W, Akku 840 Wh, Reichweite 56–96 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Himiway Cruiser ist ein Fatbike mit Elektroantrieb für Gelände, Sand, Schnee und Alltag. Technische Eckdaten: Leistung 250 W; Drehmoment 80 Nm; Akku 840 Wh; Reichweite 56–96 km; Höchstgeschwindigkeit 25 km/h; Gewicht 32 kg; Typ / Rahmen Fatbike. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Himiway Cruiser mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Himiway",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "80 Nm",
      "battery": "840 Wh",
      "range": "56–96 km",
      "topSpeed": "25 km/h",
      "weight": "32 kg",
      "frame": "Fatbike"
    },
    "images": [
      "/images/products/himiway-cruiser.webp",
      "/images/products/himiway-cruiser-2.webp"
    ]
  },
  {
    "slug": "himiway-d5",
    "name": "Himiway D5",
    "price": 2099.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Himiway D5 – Fatbike mit Elektroantrieb (Leistung 250 W, Akku 960 Wh, Reichweite bis 81 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Himiway D5 ist ein Fatbike mit Elektroantrieb für Gelände, Sand, Schnee und Alltag. Technische Eckdaten: Leistung 250 W; Drehmoment 86 Nm; Akku 960 Wh; Reichweite bis 81 km; Höchstgeschwindigkeit 25 km/h; Gewicht 36 kg; Typ / Rahmen Fatbike. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Himiway D5 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Himiway",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "86 Nm",
      "battery": "960 Wh",
      "range": "bis 81 km",
      "topSpeed": "25 km/h",
      "weight": "36 kg",
      "frame": "Fatbike"
    },
    "images": [
      "/images/products/himiway-d5.webp",
      "/images/products/himiway-d5-2.webp"
    ]
  },
  {
    "slug": "cube-reaction-hybrid",
    "name": "Cube Reaction Hybrid",
    "price": 3300.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Cube Reaction Hybrid – E-Mountainbike (Leistung 250 W, Akku 600–800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Cube Reaction Hybrid ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line CX; Drehmoment 85 Nm; Akku 600–800 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 26,9 kg; Typ / Rahmen E-MTB Hardtail. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Cube Reaction Hybrid mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Cube",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line CX",
      "torque": "85 Nm",
      "battery": "600–800 Wh",
      "topSpeed": "25 km/h",
      "weight": "26,9 kg",
      "frame": "E-MTB Hardtail"
    },
    "images": [
      "/images/products/cube-reaction-hybrid.webp",
      "/images/products/cube-reaction-hybrid-2.webp"
    ]
  },
  {
    "slug": "cube-stereo-hybrid",
    "name": "Cube Stereo Hybrid",
    "price": 3099.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Cube Stereo Hybrid – E-Mountainbike (Leistung 250 W, Akku 625–750 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Cube Stereo Hybrid ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line CX; Drehmoment 85 Nm; Akku 625–750 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen E-MTB Fully. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Cube Stereo Hybrid mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Cube",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line CX",
      "torque": "85 Nm",
      "battery": "625–750 Wh",
      "topSpeed": "25 km/h",
      "frame": "E-MTB Fully"
    },
    "images": [
      "/images/products/cube-stereo-hybrid.webp",
      "/images/products/cube-stereo-hybrid-2.webp"
    ]
  },
  {
    "slug": "cube-stereo-hybrid-160",
    "name": "Cube Stereo Hybrid 160",
    "price": 4200.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Cube Stereo Hybrid 160 – E-Mountainbike (Leistung 250 W, Akku 750 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Cube Stereo Hybrid 160 ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line CX; Drehmoment 85 Nm; Akku 750 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 23,9 kg; Typ / Rahmen E-MTB Fully 160 mm. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Cube Stereo Hybrid 160 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Cube",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line CX",
      "torque": "85 Nm",
      "battery": "750 Wh",
      "topSpeed": "25 km/h",
      "weight": "23,9 kg",
      "frame": "E-MTB Fully 160 mm"
    },
    "images": [
      "/images/products/cube-stereo-hybrid-160.webp",
      "/images/products/cube-stereo-hybrid-160-2.webp"
    ]
  },
  {
    "slug": "cube-kathmandu-hybrid",
    "name": "Cube Kathmandu Hybrid",
    "price": 3599.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Cube Kathmandu Hybrid – Trekking-E-Bike (Leistung 250 W, Akku 800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Cube Kathmandu Hybrid ist ein Trekking-E-Bike für Alltag, Radreisen und lange Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line CX; Drehmoment 85 Nm; Akku 800 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 27,5 kg; Typ / Rahmen Trekking. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Cube Kathmandu Hybrid mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Cube",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line CX",
      "torque": "85 Nm",
      "battery": "800 Wh",
      "topSpeed": "25 km/h",
      "weight": "27,5 kg",
      "frame": "Trekking"
    },
    "images": [
      "/images/products/cube-kathmandu-hybrid.webp",
      "/images/products/cube-kathmandu-hybrid-2.webp"
    ]
  },
  {
    "slug": "cube-touring-hybrid",
    "name": "Cube Touring Hybrid",
    "price": 2399.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Cube Touring Hybrid – Trekking-E-Bike (Leistung 250 W, Akku 800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Cube Touring Hybrid ist ein Trekking-E-Bike für Alltag, Radreisen und lange Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line; Drehmoment 90 Nm; Akku 800 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 26,1 kg; Typ / Rahmen Trekking. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Cube Touring Hybrid mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Cube",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line",
      "torque": "90 Nm",
      "battery": "800 Wh",
      "topSpeed": "25 km/h",
      "weight": "26,1 kg",
      "frame": "Trekking"
    },
    "images": [
      "/images/products/cube-touring-hybrid.webp",
      "/images/products/cube-touring-hybrid-2.webp"
    ]
  },
  {
    "slug": "cube-nuride-hybrid",
    "name": "Cube Nuride Hybrid",
    "price": 2729.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Cube Nuride Hybrid – Trekking-E-Bike (Leistung 250 W, Akku 600–800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Cube Nuride Hybrid ist ein Trekking-E-Bike für Alltag, Radreisen und lange Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line; Drehmoment 85 Nm; Akku 600–800 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen Trekking / Fitness. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Cube Nuride Hybrid mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Cube",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line",
      "torque": "85 Nm",
      "battery": "600–800 Wh",
      "topSpeed": "25 km/h",
      "frame": "Trekking / Fitness"
    },
    "images": [
      "/images/products/cube-nuride-hybrid.webp",
      "/images/products/cube-nuride-hybrid-2.webp"
    ]
  },
  {
    "slug": "cube-supreme-hybrid",
    "name": "Cube Supreme Hybrid",
    "price": 2509.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Cube Supreme Hybrid – Trekking-E-Bike (Leistung 250 W, Akku 500–625 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Cube Supreme Hybrid ist ein Trekking-E-Bike für Alltag, Radreisen und lange Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line; Drehmoment 75 Nm; Akku 500–625 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 27,9 kg; Typ / Rahmen City / Trekking. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Cube Supreme Hybrid mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Cube",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line",
      "torque": "75 Nm",
      "battery": "500–625 Wh",
      "topSpeed": "25 km/h",
      "weight": "27,9 kg",
      "frame": "City / Trekking"
    },
    "images": [
      "/images/products/cube-supreme-hybrid.webp",
      "/images/products/cube-supreme-hybrid-2.webp"
    ]
  },
  {
    "slug": "haibike-trekking",
    "name": "Haibike Trekking",
    "price": 3539.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Haibike Trekking – Trekking-E-Bike (Leistung 250 W, Akku 630–800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Haibike Trekking ist ein Trekking-E-Bike für Alltag, Radreisen und lange Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line CX; Drehmoment 85 Nm; Akku 630–800 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 27,4 kg; Typ / Rahmen Trekking. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Haibike Trekking mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Haibike",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line CX",
      "torque": "85 Nm",
      "battery": "630–800 Wh",
      "topSpeed": "25 km/h",
      "weight": "27,4 kg",
      "frame": "Trekking"
    },
    "images": [
      "/images/products/haibike-trekking.webp",
      "/images/products/haibike-trekking-2.webp"
    ]
  },
  {
    "slug": "haibike-allmtn",
    "name": "Haibike AllMtn",
    "price": 3349.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Haibike AllMtn – E-Mountainbike (Leistung 250 W, Akku 800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Haibike AllMtn ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Yamaha PW-X3; Drehmoment 85 Nm; Akku 800 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen E-MTB Fully. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Haibike AllMtn mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Haibike",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Yamaha PW-X3",
      "torque": "85 Nm",
      "battery": "800 Wh",
      "topSpeed": "25 km/h",
      "frame": "E-MTB Fully"
    },
    "images": [
      "/images/products/haibike-allmtn.webp",
      "/images/products/haibike-allmtn-2.webp"
    ]
  },
  {
    "slug": "haibike-sduro",
    "name": "Haibike Sduro",
    "price": 3499.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Haibike Sduro – E-Bike (Leistung 250 W, Akku 500 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Haibike Sduro ist ein E-Bike für Alltag und Freizeit. Technische Eckdaten: Leistung 250 W; Motor Yamaha PW-SE; Drehmoment 70 Nm; Akku 500 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 23,5 kg; Typ / Rahmen E-Bike. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Haibike Sduro mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Haibike",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Yamaha PW-SE",
      "torque": "70 Nm",
      "battery": "500 Wh",
      "topSpeed": "25 km/h",
      "weight": "23,5 kg",
      "frame": "E-Bike"
    },
    "images": [
      "/images/products/haibike-sduro.webp",
      "/images/products/haibike-sduro-2.webp"
    ]
  },
  {
    "slug": "haibike-hardseven",
    "name": "Haibike Hardseven",
    "price": 1800.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Haibike Hardseven – E-Mountainbike (Leistung 250 W, Akku 630–750 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Haibike Hardseven ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Yamaha PW-ST; Drehmoment 70 Nm; Akku 630–750 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen E-MTB Hardtail. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Haibike Hardseven mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Haibike",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Yamaha PW-ST",
      "torque": "70 Nm",
      "battery": "630–750 Wh",
      "topSpeed": "25 km/h",
      "frame": "E-MTB Hardtail"
    },
    "images": [
      "/images/products/haibike-hardseven.webp",
      "/images/products/haibike-hardseven-2.webp"
    ]
  },
  {
    "slug": "haibike-nduro",
    "name": "Haibike Nduro",
    "price": 4500.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Haibike Nduro – E-Mountainbike (Leistung 250 W, Akku 720 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Haibike Nduro ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Yamaha PW-X3; Drehmoment 85 Nm; Akku 720 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen E-MTB Enduro Fully. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Haibike Nduro mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Haibike",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Yamaha PW-X3",
      "torque": "85 Nm",
      "battery": "720 Wh",
      "topSpeed": "25 km/h",
      "frame": "E-MTB Enduro Fully"
    },
    "images": [
      "/images/products/haibike-nduro.webp",
      "/images/products/haibike-nduro-2.webp"
    ]
  },
  {
    "slug": "haibike-alltrack",
    "name": "Haibike AllTrack",
    "price": 2300.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Haibike AllTrack – E-Mountainbike (Leistung 250 W, Akku 720–800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Haibike AllTrack ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line CX; Drehmoment 85 Nm; Akku 720–800 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen E-MTB Fully. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Haibike AllTrack mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Haibike",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line CX",
      "torque": "85 Nm",
      "battery": "720–800 Wh",
      "topSpeed": "25 km/h",
      "frame": "E-MTB Fully"
    },
    "images": [
      "/images/products/haibike-alltrack.webp",
      "/images/products/haibike-alltrack-2.webp"
    ]
  },
  {
    "slug": "bafang-bbs02-mid-drive-kit",
    "name": "Bafang BBS02 Mid-Drive Kit",
    "price": 659.0,
    "category": "e-bike-umbausaetze",
    "categoryName": "E-Bike Umbausätze & Motoren",
    "shortDescription": "Bafang BBS02 Mid-Drive Kit – E-Bike Umbau- und Antriebskomponente (Leistung 750 W). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Bafang BBS02 ist der Allrounder unter den Bafang-Tretlagermotoren: 750 W und 120 Nm reichen für Tourenräder, Lastenräder und lange Anstiege. Er ersetzt das vorhandene Tretlager, die hinteren Gänge bleiben nutzbar. Technische Eckdaten: Leistung 750 W; Drehmoment 120 Nm; Spannung 48 V; Typ / Rahmen Mittelmotor. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Eine Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) hängt von der gewählten Konfiguration ab. Bei E-MOTO Europe bestellen Sie Bafang BBS02 Mid-Drive Kit mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Bafang",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur bei entsprechender Konfiguration. Leistungsstärkere Konfigurationen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "750 W",
      "torque": "120 Nm",
      "voltage": "48 V",
      "frame": "Mittelmotor"
    },
    "images": [
      "/images/products/bafang-bbs02-mid-drive-kit.webp",
      "/images/products/bafang-bbs02-mid-drive-kit-2.webp"
    ]
  },
  {
    "slug": "bafang-bbshd-mid-drive-kit",
    "name": "Bafang BBSHD Mid-Drive Kit",
    "price": 601.0,
    "category": "e-bike-umbausaetze",
    "categoryName": "E-Bike Umbausätze & Motoren",
    "shortDescription": "Bafang BBSHD Mid-Drive Kit – E-Bike Umbau- und Antriebskomponente (Leistung 1000 W). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Bafang BBSHD ist der stärkste Nachrüstmotor der BBS-Reihe: 1000 W und 160 Nm für schwere Räder und steile Wege auf Privatgelände. Er ist größer und schwerer als der BBS02, hält Dauerlast dafür besser aus. Technische Eckdaten: Leistung 1000 W; Drehmoment 160 Nm; Spannung 48 V; Typ / Rahmen Mittelmotor. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Eine Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) hängt von der gewählten Konfiguration ab. Bei E-MOTO Europe bestellen Sie Bafang BBSHD Mid-Drive Kit mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Bafang",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur bei entsprechender Konfiguration. Leistungsstärkere Konfigurationen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "1000 W",
      "torque": "160 Nm",
      "voltage": "48 V",
      "frame": "Mittelmotor"
    },
    "images": [
      "/images/products/bafang-bbshd-mid-drive-kit.webp",
      "/images/products/bafang-bbshd-mid-drive-kit-2.webp"
    ]
  },
  {
    "slug": "bafang-bbs01-mid-drive-kit",
    "name": "Bafang BBS01 Mid-Drive Kit",
    "price": 549.0,
    "category": "e-bike-umbausaetze",
    "categoryName": "E-Bike Umbausätze & Motoren",
    "shortDescription": "Bafang BBS01 Mid-Drive Kit – E-Bike Umbau- und Antriebskomponente (Leistung 250 W). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Bafang BBS01 ist der kleinste Mittelmotor der BBS-Reihe und in dieser Ausführung auf 250 W Nennleistung ausgelegt. Er passt zu Alltags- und Trekkingrädern, bei denen gleichmäßige Unterstützung wichtiger ist als maximale Kraft. Technische Eckdaten: Leistung 250 W; Drehmoment 80 Nm; Spannung 36 / 48 V; Typ / Rahmen Mittelmotor. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Eine Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) hängt von der gewählten Konfiguration ab. Bei E-MOTO Europe bestellen Sie Bafang BBS01 Mid-Drive Kit mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Bafang",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur bei entsprechender Konfiguration. Leistungsstärkere Konfigurationen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "80 Nm",
      "voltage": "36 / 48 V",
      "frame": "Mittelmotor"
    },
    "images": [
      "/images/products/bafang-bbs01-mid-drive-kit.webp",
      "/images/products/bafang-bbs01-mid-drive-kit-2.webp"
    ]
  },
  {
    "slug": "bafang-m620-ultra-mid-drive-motor",
    "name": "Bafang M620 (Ultra) Mid-Drive Motor",
    "price": 989.0,
    "category": "e-bike-umbausaetze",
    "categoryName": "E-Bike Umbausätze & Motoren",
    "shortDescription": "Bafang M620 (Ultra) Mid-Drive Motor – E-Bike Umbau- und Antriebskomponente (Leistung 1000 W). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Bafang M620 (Ultra) ist kein Nachrüstsatz für ein normales Tretlager, sondern ein Motor für Rahmen mit passender M620-Aufnahme. Mit 1000 W und 160 Nm treibt er kräftige E-MTBs und Lastenräder an. Prüfen Sie vor der Bestellung die Motoraufnahme Ihres Rahmens. Technische Eckdaten: Leistung 1000 W; Drehmoment 160 Nm; Typ / Rahmen Mittelmotor. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Eine Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) hängt von der gewählten Konfiguration ab. Bei E-MOTO Europe bestellen Sie Bafang M620 (Ultra) Mid-Drive Motor mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Bafang",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur bei entsprechender Konfiguration. Leistungsstärkere Konfigurationen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "1000 W",
      "torque": "160 Nm",
      "frame": "Mittelmotor"
    },
    "images": [
      "/images/products/bafang-m620-ultra-mid-drive-motor.webp",
      "/images/products/bafang-m620-ultra-mid-drive-motor-2.webp"
    ]
  },
  {
    "slug": "bafang-hub-motor-kit",
    "name": "Bafang Hub Motor Kit",
    "price": 482.0,
    "category": "e-bike-umbausaetze",
    "categoryName": "E-Bike Umbausätze & Motoren",
    "shortDescription": "Bafang Hub Motor Kit – E-Bike Umbau- und Antriebskomponente (Leistung 250 W). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das Bafang Nabenmotor-Kit sitzt im Laufrad statt am Tretlager: Kette und Schaltung werden nicht zusätzlich belastet, und der Umbau ist einfacher als bei einem Mittelmotor. Mit 250 W an 36 oder 48 V eignet es sich für flache bis hügelige Strecken. Technische Eckdaten: Leistung 250 W; Spannung 36 / 48 V; Typ / Rahmen Nabenmotor. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Eine Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) hängt von der gewählten Konfiguration ab. Bei E-MOTO Europe bestellen Sie Bafang Hub Motor Kit mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Bafang",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur bei entsprechender Konfiguration. Leistungsstärkere Konfigurationen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "voltage": "36 / 48 V",
      "frame": "Nabenmotor"
    },
    "images": [
      "/images/products/bafang-hub-motor-kit.webp",
      "/images/products/bafang-hub-motor-kit-2.webp"
    ]
  },
  {
    "slug": "bafang-e-bike-display",
    "name": "Bafang E-Bike Display",
    "price": 111.0,
    "category": "e-bike-umbausaetze",
    "categoryName": "E-Bike Umbausätze & Motoren",
    "shortDescription": "Bafang E-Bike Display – E-Bike Umbau- und Antriebskomponente (Ausstattung Speed / Battery / Assist level). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Bafang E-Bike Display ist eine Antriebskomponente zum Umbau und zur Aufrüstung von Elektrofahrrädern – bewährte Technik. Technische Eckdaten: Kompatibilität Bafang Mittel- & Nabenmotoren; Ausstattung Speed / Battery / Assist level. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Eine Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) hängt von der gewählten Konfiguration ab. Bei E-MOTO Europe bestellen Sie Bafang E-Bike Display mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Bafang",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur bei entsprechender Konfiguration. Leistungsstärkere Konfigurationen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "compatibility": "Bafang Mittel- & Nabenmotoren",
      "features": "Speed / Battery / Assist level"
    },
    "images": [
      "/images/products/bafang-e-bike-display.webp",
      "/images/products/bafang-e-bike-display-2.webp"
    ]
  },
  {
    "slug": "sur-ron-battery-oem",
    "name": "Sur-Ron Battery (OEM)",
    "price": 2420.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Sur-Ron Battery (OEM) – Lithium-Traktionsakku (ADR 9). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Sur-Ron Battery (OEM) ist ein Lithium-Traktionsakku als Ersatz und Upgrade für Sur-Ron Modelle. Technische Eckdaten: Spannung 60 V / 72 V; Kompatibilität Sur-Ron Light Bee. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Sur-Ron Battery (OEM) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Sur-Ron",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "60 V / 72 V",
      "compatibility": "Sur-Ron Light Bee"
    },
    "images": [
      "/images/products/sur-ron-battery-oem.webp",
      "/images/products/sur-ron-battery-oem-2.webp"
    ]
  },
  {
    "slug": "sur-ron-controller",
    "name": "Sur-Ron Controller",
    "price": 949.0,
    "category": "komponenten-drivetrain",
    "categoryName": "Komponenten, Drivetrain & Cockpit",
    "shortDescription": "Sur-Ron Controller – Ersatz- und Tuningteil. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Sur-Ron Controller regelt, wie viel Strom vom Akku zum Motor der Light Bee fließt, und bestimmt damit Ansprechverhalten und Leistungsabgabe. Er ersetzt ein defektes Steuergerät oder dient als Basis für ein abgestimmtes Offroad-Setup. Technische Eckdaten: Kompatibilität Sur-Ron Light Bee. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Kompatibilität mit Ihrem Modell prüfen wir vor dem Versand gern mit Ihnen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Bei E-MOTO Europe bestellen Sie Sur-Ron Controller mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Sur-Ron",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Offroad- und Tuning-Ersatzteil. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only).",
    "specs": {
      "compatibility": "Sur-Ron Light Bee"
    },
    "images": [
      "/images/products/sur-ron-controller.webp",
      "/images/products/sur-ron-controller-2.webp"
    ]
  },
  {
    "slug": "sur-ron-throttle",
    "name": "Sur-Ron Throttle",
    "price": 63.0,
    "category": "komponenten-drivetrain",
    "categoryName": "Komponenten, Drivetrain & Cockpit",
    "shortDescription": "Sur-Ron Throttle – Ersatz- und Tuningteil. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Sur-Ron Gasgriff gibt Ihre Handbewegung als elektrisches Signal an den Controller der Light Bee weiter. Typische Anzeichen für einen verschlissenen Griff sind verzögertes Ansprechen, Ruckeln oder ein Griff, der nicht sauber zurückdreht. Technische Eckdaten: Kompatibilität Sur-Ron Light Bee. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Kompatibilität mit Ihrem Modell prüfen wir vor dem Versand gern mit Ihnen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Bei E-MOTO Europe bestellen Sie Sur-Ron Throttle mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Sur-Ron",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Offroad- und Tuning-Ersatzteil. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only).",
    "specs": {
      "compatibility": "Sur-Ron Light Bee"
    },
    "images": [
      "/images/products/sur-ron-throttle.webp",
      "/images/products/sur-ron-throttle-2.webp"
    ]
  },
  {
    "slug": "alpinestars-tech-7-mx-boots",
    "name": "Alpinestars Tech 7 MX Boots",
    "price": 384.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Alpinestars Tech 7 MX Boots – Motocross-Stiefel (Ausstattung Schnallen-Verschluss). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Alpinestars Tech 7 MX Boots sind Motocross-Stiefel für sicheren Halt, Knöchel- und Schienbeinschutz beim Offroad-Fahren. Technische Eckdaten: Ausstattung Schnallen-Verschluss; Material Mikrofaser. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Alpinestars Tech 7 MX Boots mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Alpinestars",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "features": "Schnallen-Verschluss",
      "material": "Mikrofaser"
    },
    "images": [
      "/images/products/alpinestars-tech-7-motocross-boots.webp",
      "/images/products/alpinestars-tech-7-mx-boots-2.webp"
    ]
  },
  {
    "slug": "alpinestars-tech-10-mx-boots",
    "name": "Alpinestars Tech 10 MX Boots",
    "price": 430.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Alpinestars Tech 10 MX Boots – Motocross-Stiefel (Zertifizierung EN 13634). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Alpinestars Tech 10 MX Boots sind Motocross-Stiefel für sicheren Halt, Knöchel- und Schienbeinschutz beim Offroad-Fahren. Technische Eckdaten: Zertifizierung EN 13634; Material Mikrofaser / Fiberglas. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Alpinestars Tech 10 MX Boots mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Alpinestars",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "certification": "EN 13634",
      "material": "Mikrofaser / Fiberglas"
    },
    "images": [
      "/images/products/alpinestars-tech-10-mx-boots.webp",
      "/images/products/alpinestars-tech-10-mx-boots-2.webp"
    ]
  },
  {
    "slug": "alpinestars-tech-3-mx-boots",
    "name": "Alpinestars Tech 3 MX Boots",
    "price": 191.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Alpinestars Tech 3 MX Boots – Motocross-Stiefel (Ausstattung Schnallen-Verschluss). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Alpinestars Tech 3 MX Boots sind Motocross-Stiefel für sicheren Halt, Knöchel- und Schienbeinschutz beim Offroad-Fahren. Technische Eckdaten: Ausstattung Schnallen-Verschluss; Material Mikrofaser / Leder. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Alpinestars Tech 3 MX Boots mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Alpinestars",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "features": "Schnallen-Verschluss",
      "material": "Mikrofaser / Leder"
    },
    "images": [
      "/images/products/alpinestars-tech-3-mx-boots.webp",
      "/images/products/alpinestars-tech-3-mx-boots-2.webp"
    ]
  },
  {
    "slug": "alpinestars-bionic-protector",
    "name": "Alpinestars Bionic Protector",
    "price": 187.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Alpinestars Bionic Protector – Schutzausrüstung (Zertifizierung EN 1621-1 / 1621-2 / 1621-3). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Alpinestars Bionic Protector ist Schutzausrüstung für Offroad-, Enduro- und Downhill-Einsätze. Technische Eckdaten: Zertifizierung EN 1621-1 / 1621-2 / 1621-3. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Alpinestars Bionic Protector mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Alpinestars",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "certification": "EN 1621-1 / 1621-2 / 1621-3"
    },
    "images": [
      "/images/products/alpinestars-bionic-protector.webp",
      "/images/products/alpinestars-bionic-protector-2.webp"
    ]
  },
  {
    "slug": "fox-v1-mx-helmet",
    "name": "Fox V1 MX Helmet",
    "price": 139.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Fox V1 MX Helmet – Motocross-Helm (Zertifizierung ECE 22.06 / DOT). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Fox V1 MX Helmet ist ein Motocross-Helm für Offroad-, Enduro- und E-Dirt-Bike-Fahrer. Technische Eckdaten: Zertifizierung ECE 22.06 / DOT; Material Polycarbonat. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Fox V1 MX Helmet mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Fox Racing",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "certification": "ECE 22.06 / DOT",
      "material": "Polycarbonat"
    },
    "images": [
      "/images/products/fox-v1-mx-helmet.webp",
      "/images/products/fox-v1-mx-helmet-2.webp"
    ]
  },
  {
    "slug": "fox-v3-mx-helmet",
    "name": "Fox V3 MX Helmet",
    "price": 314.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Fox V3 MX Helmet – Motocross-Helm (Zertifizierung ECE 22.06 / DOT, Ausstattung MIPS). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Fox V3 MX Helmet ist ein Motocross-Helm für Offroad-, Enduro- und E-Dirt-Bike-Fahrer. Technische Eckdaten: Ausstattung MIPS; Zertifizierung ECE 22.06 / DOT; Material Composite. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Fox V3 MX Helmet mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Fox Racing",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "features": "MIPS",
      "certification": "ECE 22.06 / DOT",
      "material": "Composite"
    },
    "images": [
      "/images/products/fox-v3-mx-helmet.webp",
      "/images/products/fox-v3-mx-helmet-2.webp"
    ]
  },
  {
    "slug": "fox-v3-rs-mx-helmet",
    "name": "Fox V3 RS MX Helmet",
    "price": 382.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Fox V3 RS MX Helmet – Motocross-Helm (Zertifizierung ECE 22.06 / DOT, Ausstattung MIPS). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Fox V3 RS ist die Carbon-Version des Fox V3 für Motocross und Enduro. Die Carbonschale unterscheidet ihn vom V3 mit Composite-Schale; das MIPS-System soll Rotationskräfte bei einem schrägen Aufprall mindern. Technische Eckdaten: Ausstattung MIPS; Zertifizierung ECE 22.06 / DOT; Material Carbon. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Fox V3 RS MX Helmet mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Fox Racing",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "features": "MIPS",
      "certification": "ECE 22.06 / DOT",
      "material": "Carbon"
    },
    "images": [
      "/images/products/fox-v3-rs-mx-helmet.webp",
      "/images/products/fox-v3-rs-mx-helmet-2.webp"
    ]
  },
  {
    "slug": "fox-instinct-mx-boots",
    "name": "Fox Instinct MX Boots",
    "price": 367.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Fox Instinct MX Boots – Motocross-Stiefel (Ausstattung Schnallen-Verschluss). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Fox Instinct MX Boots sind Motocross-Stiefel für sicheren Halt, Knöchel- und Schienbeinschutz beim Offroad-Fahren. Technische Eckdaten: Ausstattung Schnallen-Verschluss; Material Mikrofaser / Fiberglas. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Fox Instinct MX Boots mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Fox Racing",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "features": "Schnallen-Verschluss",
      "material": "Mikrofaser / Fiberglas"
    },
    "images": [
      "/images/products/fox-instinct-mx-boots.webp",
      "/images/products/fox-instinct-mx-boots-2.webp"
    ]
  },
  {
    "slug": "fox-comp-mx-boots",
    "name": "Fox Comp MX Boots",
    "price": 176.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Fox Comp MX Boots – Motocross-Stiefel (Ausstattung Schnallen-Verschluss). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Die Fox Comp MX Boots sind der Einstieg in die Motocross-Stiefel von Fox: robuste Mikrofaser, Schnallen zum schnellen An- und Ausziehen und Schutz für Knöchel und Schienbein. Sie passen zu Fahrern, die regelmäßig trainieren, aber keinen Rennstiefel brauchen. Technische Eckdaten: Ausstattung Schnallen-Verschluss; Material Mikrofaser. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Fox Comp MX Boots mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Fox Racing",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "features": "Schnallen-Verschluss",
      "material": "Mikrofaser"
    },
    "images": [
      "/images/products/fox-comp-mx-boots.webp",
      "/images/products/fox-comp-mx-boots-2.webp"
    ]
  },
  {
    "slug": "fox-titan-sport-protection",
    "name": "Fox Titan Sport Protection",
    "price": 84.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Fox Titan Sport Protection – Schutzausrüstung (Zertifizierung EN 1621-1 / 1621-2 / 1621-3). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Fox Titan Sport schützt Brust, Rücken, Schultern und Ellenbogen in einem Teil und wird unter dem Trikot getragen. Die Protektoren sind nach EN 1621-1 (Gelenke), EN 1621-2 (Rücken) und EN 1621-3 (Brust) zertifiziert. Technische Eckdaten: Zertifizierung EN 1621-1 / 1621-2 / 1621-3. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Fox Titan Sport Protection mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Fox Racing",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "certification": "EN 1621-1 / 1621-2 / 1621-3"
    },
    "images": [
      "/images/products/fox-titan-sport-protection.webp",
      "/images/products/fox-titan-sport-protection-2.webp"
    ]
  },
  {
    "slug": "fox-racing-mx-gloves",
    "name": "Fox Racing MX Gloves",
    "price": 33.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Fox Racing MX Gloves – Motocross-Handschuhe. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Die Fox Racing MX Gloves sind Motocross-Handschuhe für sicheren Griff an Gas und Hebeln. Sie schützen die Handflächen vor Blasen und die Finger vor Schlamm und Ästen. Detaillierte technische Daten und Ausstattungsvarianten senden wir Ihnen auf Anfrage zu. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Fox Racing MX Gloves mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Fox Racing",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {},
    "images": [
      "/images/products/fox-racing-mx-gloves.webp",
      "/images/products/fox-racing-mx-gloves-2.webp"
    ]
  },
  {
    "slug": "leatt-neck-brace",
    "name": "Leatt Neck Brace",
    "price": 417.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Leatt Neck Brace – Schutzausrüstung. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Leatt Neck Brace ist Schutzausrüstung für Offroad-, Enduro- und Downhill-Einsätze. Detaillierte technische Daten und Ausstattungsvarianten senden wir Ihnen auf Anfrage zu. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Leatt Neck Brace mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Leatt",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {},
    "images": [
      "/images/products/leatt-neck-brace.webp",
      "/images/products/leatt-neck-brace-2.webp"
    ]
  },
  {
    "slug": "leatt-body-protector",
    "name": "Leatt Body Protector",
    "price": 303.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Leatt Body Protector – Schutzausrüstung (Zertifizierung EN 1621-2 / 1621-3). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Leatt Body Protector ist Schutzausrüstung für Offroad-, Enduro- und Downhill-Einsätze. Technische Eckdaten: Zertifizierung EN 1621-2 / 1621-3. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Leatt Body Protector mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Leatt",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "certification": "EN 1621-2 / 1621-3"
    },
    "images": [
      "/images/products/leatt-body-protector.webp",
      "/images/products/leatt-body-protector-2.webp"
    ]
  },
  {
    "slug": "leatt-moto-3-5-helmet",
    "name": "Leatt Moto 3.5 Helmet",
    "price": 187.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Leatt Moto 3.5 Helmet – Motocross-Helm (Zertifizierung ECE 22.06 / DOT). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Leatt Moto 3.5 Helmet ist ein Motocross-Helm für Offroad-, Enduro- und E-Dirt-Bike-Fahrer. Technische Eckdaten: Zertifizierung ECE 22.06 / DOT. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Leatt Moto 3.5 Helmet mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Leatt",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "certification": "ECE 22.06 / DOT"
    },
    "images": [
      "/images/products/leatt-moto-3-5-helmet.webp",
      "/images/products/leatt-moto-3-5-helmet-2.webp"
    ]
  },
  {
    "slug": "leatt-moto-7-5-helmet",
    "name": "Leatt Moto 7.5 Helmet",
    "price": 272.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Leatt Moto 7.5 Helmet – Motocross-Helm (Zertifizierung ECE 22.06 / DOT). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Leatt Moto 7.5 Helmet ist ein Motocross-Helm für Offroad-, Enduro- und E-Dirt-Bike-Fahrer. Technische Eckdaten: Zertifizierung ECE 22.06 / DOT; Material Carbon-Composite. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Leatt Moto 7.5 Helmet mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Leatt",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "certification": "ECE 22.06 / DOT",
      "material": "Carbon-Composite"
    },
    "images": [
      "/images/products/leatt-moto-7-5-helmet.webp",
      "/images/products/leatt-moto-7-5-helmet-2.webp"
    ]
  },
  {
    "slug": "troy-lee-designs-se5-helmet",
    "name": "Troy Lee Designs SE5 Helmet",
    "price": 304.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Troy Lee Designs SE5 Helmet – Motocross-Helm (Zertifizierung ECE 22.06 / DOT, Ausstattung MIPS). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Troy Lee Designs SE5 Helmet ist ein Motocross-Helm für Offroad-, Enduro- und E-Dirt-Bike-Fahrer. Technische Eckdaten: Ausstattung MIPS; Zertifizierung ECE 22.06 / DOT. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Troy Lee Designs SE5 Helmet mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Troy Lee Designs",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "features": "MIPS",
      "certification": "ECE 22.06 / DOT"
    },
    "images": [
      "/images/products/troy-lee-designs-se5-helmet.webp",
      "/images/products/troy-lee-designs-se5-helmet-2.webp"
    ]
  },
  {
    "slug": "ixs-trigger-helmet",
    "name": "iXS Trigger Helmet",
    "price": 175.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "iXS Trigger Helmet – Motocross-Helm (Zertifizierung EN 1078, Ausstattung MIPS). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "iXS Trigger Helmet ist ein Motocross-Helm für Offroad-, Enduro- und E-Dirt-Bike-Fahrer. Technische Eckdaten: Ausstattung MIPS; Zertifizierung EN 1078. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie iXS Trigger Helmet mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "iXS",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "features": "MIPS",
      "certification": "EN 1078"
    },
    "images": [
      "/images/products/ixs-trigger-helmet.webp",
      "/images/products/ixs-trigger-helmet-2.webp"
    ]
  },
  {
    "slug": "specialized-turbo-levo",
    "name": "Specialized Turbo Levo",
    "price": 4500.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Specialized Turbo Levo – E-Mountainbike (Leistung 250 W, Akku 700–840 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Specialized Turbo Levo ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Specialized Full-Power; Drehmoment bis 111 Nm; Akku 700–840 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 24,72 kg; Typ / Rahmen E-MTB Fully. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Specialized Turbo Levo mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Specialized",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Specialized Full-Power",
      "torque": "bis 111 Nm",
      "battery": "700–840 Wh",
      "topSpeed": "25 km/h",
      "weight": "24,72 kg",
      "frame": "E-MTB Fully"
    },
    "images": [
      "/images/products/specialized-turbo-levo.webp",
      "/images/products/specialized-turbo-levo-2.webp"
    ]
  },
  {
    "slug": "orbea-wild",
    "name": "Orbea Wild",
    "price": 5999.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Orbea Wild – E-Mountainbike (Leistung 250 W, Akku 625–800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Orbea Wild ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line CX; Drehmoment 85 Nm; Akku 625–800 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen E-MTB Enduro Fully. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Orbea Wild mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Orbea",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line CX",
      "torque": "85 Nm",
      "battery": "625–800 Wh",
      "topSpeed": "25 km/h",
      "frame": "E-MTB Enduro Fully"
    },
    "images": [
      "/images/products/orbea-wild.webp",
      "/images/products/orbea-wild-2.webp"
    ]
  },
  {
    "slug": "orbea-rise",
    "name": "Orbea Rise",
    "price": 3520.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Orbea Rise – E-Mountainbike (Leistung 250 W, Akku 420 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Orbea Rise ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Shimano EP8 RS; Drehmoment 60 Nm; Akku 420 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 16,3 kg; Typ / Rahmen E-MTB Fully (Light). Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Orbea Rise mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Orbea",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Shimano EP8 RS",
      "torque": "60 Nm",
      "battery": "420 Wh",
      "topSpeed": "25 km/h",
      "weight": "16,3 kg",
      "frame": "E-MTB Fully (Light)"
    },
    "images": [
      "/images/products/orbea-rise.webp",
      "/images/products/orbea-rise-2.webp"
    ]
  },
  {
    "slug": "ktm-macina",
    "name": "KTM Macina",
    "price": 4599.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "KTM Macina – E-Bike (Leistung 250 W, Akku 500–800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "KTM Macina ist ein E-Bike für Alltag und Freizeit. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line CX; Akku 500–800 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 23,4 kg; Typ / Rahmen E-Bike. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie KTM Macina mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "KTM Fahrrad",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line CX",
      "battery": "500–800 Wh",
      "topSpeed": "25 km/h",
      "weight": "23,4 kg",
      "frame": "E-Bike"
    },
    "images": [
      "/images/products/ktm-macina.webp",
      "/images/products/ktm-macina-2.webp"
    ]
  },
  {
    "slug": "tenways-cgo600",
    "name": "Tenways CGO600",
    "price": 1799.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Tenways CGO600 – City-E-Bike (Leistung 250 W, Akku 252–360 Wh, Reichweite bis 70 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Tenways CGO600 ist ein City-E-Bike für den täglichen Weg zur Arbeit und in der Stadt. Technische Eckdaten: Leistung 250 W; Drehmoment 40 Nm; Akku 252–360 Wh; Reichweite bis 70 km; Höchstgeschwindigkeit 25 km/h; Gewicht 16 kg; Typ / Rahmen City (Riemenantrieb). Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Tenways CGO600 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Tenways",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "40 Nm",
      "battery": "252–360 Wh",
      "range": "bis 70 km",
      "topSpeed": "25 km/h",
      "weight": "16 kg",
      "frame": "City (Riemenantrieb)"
    },
    "images": [
      "/images/products/tenways-cgo600.webp",
      "/images/products/tenways-cgo600-2.webp"
    ]
  },
  {
    "slug": "vanmoof-s3",
    "name": "VanMoof S3",
    "price": 1699.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "VanMoof S3 – City-E-Bike (Leistung 250 W, Akku 504 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "VanMoof S3 ist ein City-E-Bike für den täglichen Weg zur Arbeit und in der Stadt. Technische Eckdaten: Leistung 250 W; Drehmoment 59 Nm; Akku 504 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen City. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie VanMoof S3 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "VanMoof",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "59 Nm",
      "battery": "504 Wh",
      "topSpeed": "25 km/h",
      "frame": "City"
    },
    "images": [
      "/images/products/vanmoof-s3.webp",
      "/images/products/vanmoof-s3-2.webp"
    ]
  },
  {
    "slug": "kalkhoff-endeavour",
    "name": "Kalkhoff Endeavour",
    "price": 2810.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Kalkhoff Endeavour – Trekking-E-Bike (Leistung 250 W, Akku 540–600 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Kalkhoff Endeavour ist ein Trekking-E-Bike für Alltag, Radreisen und lange Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line CX; Drehmoment 45 Nm; Akku 540–600 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 26,7 kg; Typ / Rahmen Trekking. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Kalkhoff Endeavour mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Kalkhoff",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line CX",
      "torque": "45 Nm",
      "battery": "540–600 Wh",
      "topSpeed": "25 km/h",
      "weight": "26,7 kg",
      "frame": "Trekking"
    },
    "images": [
      "/images/products/kalkhoff-endeavour.webp",
      "/images/products/kalkhoff-endeavour-2.webp"
    ]
  },
  {
    "slug": "cannondale-moterra",
    "name": "Cannondale Moterra",
    "price": 4799.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Cannondale Moterra – E-Mountainbike (Leistung 250 W, Akku 800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Cannondale Moterra ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line CX; Drehmoment 85 Nm; Akku 800 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen E-MTB Fully. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Cannondale Moterra mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Cannondale",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line CX",
      "torque": "85 Nm",
      "battery": "800 Wh",
      "topSpeed": "25 km/h",
      "frame": "E-MTB Fully"
    },
    "images": [
      "/images/products/cannondale-moterra.webp",
      "/images/products/cannondale-moterra-2.webp"
    ]
  },
  {
    "slug": "gazelle-grenoble-c",
    "name": "Gazelle Grenoble C",
    "price": 4108.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Gazelle Grenoble C – City-E-Bike (Leistung 250 W, Akku 600 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Gazelle Grenoble C ist ein City-E-Bike für den täglichen Weg zur Arbeit und in der Stadt. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line; Drehmoment 75 Nm; Akku 600 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 27,6 kg; Typ / Rahmen Trekking. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Gazelle Grenoble C mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Gazelle",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line",
      "torque": "75 Nm",
      "battery": "600 Wh",
      "topSpeed": "25 km/h",
      "weight": "27,6 kg",
      "frame": "Trekking"
    },
    "images": [
      "/images/products/gazelle-grenoble-c.webp",
      "/images/products/gazelle-grenoble-c-2.webp"
    ]
  },
  {
    "slug": "tern-gsd",
    "name": "Tern GSD",
    "price": 4900.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Tern GSD – Lasten-E-Bike (Leistung 250 W, Akku 400–800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Tern GSD ist ein Lasten-E-Bike für Kinder, Einkäufe und schwere Transporte. Technische Eckdaten: Leistung 250 W; Motor Bosch Cargo Line; Drehmoment 85 Nm; Akku 400–800 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 34,6 kg; Typ / Rahmen Cargo kompakt. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Tern GSD mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Tern",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Cargo Line",
      "torque": "85 Nm",
      "battery": "400–800 Wh",
      "topSpeed": "25 km/h",
      "weight": "34,6 kg",
      "frame": "Cargo kompakt"
    },
    "images": [
      "/images/products/tern-gsd.webp",
      "/images/products/tern-gsd-2.webp"
    ]
  },
  {
    "slug": "gazelle-paris-c7",
    "name": "Gazelle Paris C7",
    "price": 2349.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Gazelle Paris C7 – City-E-Bike (Leistung 250 W, Akku 400–500 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Gazelle Paris C7 ist ein City-E-Bike für den täglichen Weg zur Arbeit und in der Stadt. Technische Eckdaten: Leistung 250 W; Motor Bosch Active Line; Drehmoment 40 Nm; Akku 400–500 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 24,7 kg; Typ / Rahmen City. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Gazelle Paris C7 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Gazelle",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Active Line",
      "torque": "40 Nm",
      "battery": "400–500 Wh",
      "topSpeed": "25 km/h",
      "weight": "24,7 kg",
      "frame": "City"
    },
    "images": [
      "/images/products/gazelle-paris-c7.webp",
      "/images/products/gazelle-paris-c7-2.webp"
    ]
  },
  {
    "slug": "trek-rail",
    "name": "Trek Rail",
    "price": 5499.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Trek Rail – E-Mountainbike (Leistung 250 W, Akku 625–800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Trek Rail ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line CX; Drehmoment 85 Nm; Akku 625–800 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 24,3 kg; Typ / Rahmen E-MTB Fully. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Trek Rail mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Trek",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line CX",
      "torque": "85 Nm",
      "battery": "625–800 Wh",
      "topSpeed": "25 km/h",
      "weight": "24,3 kg",
      "frame": "E-MTB Fully"
    },
    "images": [
      "/images/products/trek-rail.webp",
      "/images/products/trek-rail-2.webp"
    ]
  },
  {
    "slug": "tenways-ago-x",
    "name": "Tenways AGO X",
    "price": 1666.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Tenways AGO X – Trekking-E-Bike (Leistung 250 W, Akku 504–560 Wh, Reichweite bis 103 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Tenways AGO X ist ein Trekking-E-Bike für Alltag, Radreisen und lange Touren. Technische Eckdaten: Leistung 250 W; Drehmoment 80 Nm; Akku 504–560 Wh; Reichweite bis 103 km; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen City / Trekking. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Tenways AGO X mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Tenways",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "80 Nm",
      "battery": "504–560 Wh",
      "range": "bis 103 km",
      "topSpeed": "25 km/h",
      "frame": "City / Trekking"
    },
    "images": [
      "/images/products/tenways-ago-x.webp",
      "/images/products/tenways-ago-x-2.webp"
    ]
  },
  {
    "slug": "mondraker-crafty",
    "name": "Mondraker Crafty",
    "price": 5974.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Mondraker Crafty – E-Mountainbike (Leistung 250 W, Akku 750–800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Mondraker Crafty ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line CX; Drehmoment 85 Nm; Akku 750–800 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen E-MTB Fully. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Mondraker Crafty mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Mondraker",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line CX",
      "torque": "85 Nm",
      "battery": "750–800 Wh",
      "topSpeed": "25 km/h",
      "frame": "E-MTB Fully"
    },
    "images": [
      "/images/products/mondraker-crafty.webp",
      "/images/products/mondraker-crafty-2.webp"
    ]
  },
  {
    "slug": "focus-jam",
    "name": "Focus JAM²",
    "price": 3499.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Focus JAM² – E-Mountainbike (Leistung 250 W, Akku 600–800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Focus JAM² ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line CX; Drehmoment 85 Nm; Akku 600–800 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 24,4 kg; Typ / Rahmen E-MTB Fully. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Focus JAM² mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Focus",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line CX",
      "torque": "85 Nm",
      "battery": "600–800 Wh",
      "topSpeed": "25 km/h",
      "weight": "24,4 kg",
      "frame": "E-MTB Fully"
    },
    "images": [
      "/images/products/focus-jam.webp",
      "/images/products/focus-jam-2.webp"
    ]
  },
  {
    "slug": "trek-powerfly",
    "name": "Trek Powerfly",
    "price": 3295.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Trek Powerfly – E-Mountainbike (Leistung 250 W, Akku 500–800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Trek Powerfly ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line CX; Drehmoment 85 Nm; Akku 500–800 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 24,7 kg; Typ / Rahmen E-MTB. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Trek Powerfly mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Trek",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line CX",
      "torque": "85 Nm",
      "battery": "500–800 Wh",
      "topSpeed": "25 km/h",
      "weight": "24,7 kg",
      "frame": "E-MTB"
    },
    "images": [
      "/images/products/trek-powerfly.webp",
      "/images/products/trek-powerfly-2.webp"
    ]
  },
  {
    "slug": "vanmoof-s5",
    "name": "VanMoof S5",
    "price": 2300.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "VanMoof S5 – City-E-Bike (Leistung 250 W, Akku 487 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "VanMoof S5 ist ein City-E-Bike für den täglichen Weg zur Arbeit und in der Stadt. Technische Eckdaten: Leistung 250 W; Drehmoment 68 Nm; Akku 487 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen City. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie VanMoof S5 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "VanMoof",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "68 Nm",
      "battery": "487 Wh",
      "topSpeed": "25 km/h",
      "frame": "City"
    },
    "images": [
      "/images/products/vanmoof-s5.webp",
      "/images/products/vanmoof-s5-2.webp"
    ]
  },
  {
    "slug": "brompton-electric",
    "name": "Brompton Electric",
    "price": 4249.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Brompton Electric – Falt-E-Bike (Leistung 250 W, Akku 345 Wh, Reichweite 30–70 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Brompton Electric ist ein Falt-E-Bike für Pendler, Bahn, Auto und kleine Wohnungen. Technische Eckdaten: Leistung 250 W; Akku 345 Wh; Reichweite 30–70 km; Höchstgeschwindigkeit 25 km/h; Gewicht 17,6 kg; Typ / Rahmen Faltrad. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Brompton Electric mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Brompton",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "battery": "345 Wh",
      "range": "30–70 km",
      "topSpeed": "25 km/h",
      "weight": "17,6 kg",
      "frame": "Faltrad"
    },
    "images": [
      "/images/products/brompton-electric.webp",
      "/images/products/brompton-electric-2.webp"
    ]
  },
  {
    "slug": "urban-arrow-family",
    "name": "Urban Arrow Family",
    "price": 4974.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Urban Arrow Family – Lasten-E-Bike (Leistung 250 W, Akku 500–750 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Urban Arrow Family ist ein Lasten-E-Bike für Kinder, Einkäufe und schwere Transporte. Technische Eckdaten: Leistung 250 W; Motor Bosch Cargo Line; Drehmoment 85 Nm; Akku 500–750 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen Cargo. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Urban Arrow Family mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Urban Arrow",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Cargo Line",
      "torque": "85 Nm",
      "battery": "500–750 Wh",
      "topSpeed": "25 km/h",
      "frame": "Cargo"
    },
    "images": [
      "/images/products/urban-arrow-family.webp",
      "/images/products/urban-arrow-family-2.webp"
    ]
  },
  {
    "slug": "talaria-mx4",
    "name": "Talaria MX4",
    "price": 4784.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Talaria MX4 – E-Offroad-Motorrad (Akku 60 V / 38–45 Ah, Typ / Rahmen Aluminium 6061). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Unter dem Namen MX4 führt Talaria die Sting R, den Nachfolger der Sting MX3. Das 60-V-Modell ist leicht und handlich und für Trails, Enduro- und Motocross-Strecken auf Privatgelände gebaut. Technische Eckdaten: Akku 60 V / 38–45 Ah; Typ / Rahmen Aluminium 6061. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Talaria MX4 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Talaria",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "battery": "60 V / 38–45 Ah",
      "frame": "Aluminium 6061"
    },
    "images": [
      "/images/products/talaria-mx4.webp",
      "/images/products/talaria-mx4-2.webp"
    ]
  },
  {
    "slug": "lapierre-overvolt",
    "name": "Lapierre Overvolt",
    "price": 3540.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Lapierre Overvolt – E-Mountainbike (Leistung 250 W, Akku 600–800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Lapierre Overvolt ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line CX; Drehmoment 85 Nm; Akku 600–800 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen E-MTB. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Lapierre Overvolt mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Lapierre",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line CX",
      "torque": "85 Nm",
      "battery": "600–800 Wh",
      "topSpeed": "25 km/h",
      "frame": "E-MTB"
    },
    "images": [
      "/images/products/lapierre-overvolt.webp",
      "/images/products/lapierre-overvolt-2.webp"
    ]
  },
  {
    "slug": "cube-reaction-hybrid-pro",
    "name": "Cube Reaction Hybrid Pro",
    "price": 2379.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Cube Reaction Hybrid Pro – E-Mountainbike (Leistung 250 W, Akku 800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Cube Reaction Hybrid Pro ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line CX; Drehmoment 85 Nm; Akku 800 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 26,9 kg; Typ / Rahmen E-MTB Hardtail. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Cube Reaction Hybrid Pro mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Cube",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line CX",
      "torque": "85 Nm",
      "battery": "800 Wh",
      "topSpeed": "25 km/h",
      "weight": "26,9 kg",
      "frame": "E-MTB Hardtail"
    },
    "images": [
      "/images/products/cube-reaction-hybrid-pro.webp",
      "/images/products/cube-reaction-hybrid-pro-2.webp"
    ]
  },
  {
    "slug": "gazelle-ultimate-c380",
    "name": "Gazelle Ultimate C380",
    "price": 3900.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Gazelle Ultimate C380 – City-E-Bike (Leistung 250 W, Akku 540–800 Wh, Reichweite bis 99 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Gazelle Ultimate C380 ist ein City-E-Bike für den täglichen Weg zur Arbeit und in der Stadt. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line; Drehmoment 85 Nm; Akku 540–800 Wh; Reichweite bis 99 km; Höchstgeschwindigkeit 25 km/h; Gewicht 27 kg; Typ / Rahmen Trekking. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Gazelle Ultimate C380 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Gazelle",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line",
      "torque": "85 Nm",
      "battery": "540–800 Wh",
      "range": "bis 99 km",
      "topSpeed": "25 km/h",
      "weight": "27 kg",
      "frame": "Trekking"
    },
    "images": [
      "/images/products/gazelle-ultimate-c380.webp",
      "/images/products/gazelle-ultimate-c380-2.webp"
    ]
  },
  {
    "slug": "specialized-turbo-vado",
    "name": "Specialized Turbo Vado",
    "price": 2745.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Specialized Turbo Vado – Trekking-E-Bike (Leistung 250 W, Akku 320–710 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Specialized Turbo Vado ist ein Trekking-E-Bike für Alltag, Radreisen und lange Touren. Technische Eckdaten: Leistung 250 W; Drehmoment 70 Nm; Akku 320–710 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 28,6 kg; Typ / Rahmen Trekking. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Specialized Turbo Vado mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Specialized",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "70 Nm",
      "battery": "320–710 Wh",
      "topSpeed": "25 km/h",
      "weight": "28,6 kg",
      "frame": "Trekking"
    },
    "images": [
      "/images/products/specialized-turbo-vado.webp",
      "/images/products/specialized-turbo-vado-2.webp"
    ]
  },
  {
    "slug": "specialized-turbo-levo-sl",
    "name": "Specialized Turbo Levo SL",
    "price": 5919.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Specialized Turbo Levo SL – E-Mountainbike (Leistung 250 W, Akku 320–360 Wh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Specialized Turbo Levo SL ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Specialized SL 1.2; Drehmoment 50 Nm; Akku 320–360 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 18,9 kg; Typ / Rahmen E-MTB Fully (Light). Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Specialized Turbo Levo SL mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Specialized",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Specialized SL 1.2",
      "torque": "50 Nm",
      "battery": "320–360 Wh",
      "topSpeed": "25 km/h",
      "weight": "18,9 kg",
      "frame": "E-MTB Fully (Light)"
    },
    "images": [
      "/images/products/specialized-turbo-levo-sl.webp",
      "/images/products/specialized-turbo-levo-sl-2.webp"
    ]
  },
  {
    "slug": "giant-talon-e",
    "name": "Giant Talon E+",
    "price": 2599.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Giant Talon E+ – E-Mountainbike (Leistung 250 W, Akku 430 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Giant Talon E+ ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Drehmoment 75 Nm; Akku 430 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen E-MTB Hardtail. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Giant Talon E+ mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Giant",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "75 Nm",
      "battery": "430 Wh",
      "topSpeed": "25 km/h",
      "frame": "E-MTB Hardtail"
    },
    "images": [
      "/images/products/giant-talon-e.webp",
      "/images/products/giant-talon-e-2.webp"
    ]
  },
  {
    "slug": "scott-patron",
    "name": "Scott Patron",
    "price": 4121.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Scott Patron – E-Mountainbike (Leistung 250 W, Akku 800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Scott Patron ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line CX; Drehmoment 85 Nm; Akku 800 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 25,3 kg; Typ / Rahmen E-MTB Fully. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Scott Patron mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Scott",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line CX",
      "torque": "85 Nm",
      "battery": "800 Wh",
      "topSpeed": "25 km/h",
      "weight": "25,3 kg",
      "frame": "E-MTB Fully"
    },
    "images": [
      "/images/products/scott-patron.webp",
      "/images/products/scott-patron-2.webp"
    ]
  },
  {
    "slug": "talaria-mx3",
    "name": "Talaria MX3",
    "price": 4508.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Talaria MX3 – E-Offroad-Motorrad (Akku 60 V / 38,4 Ah, Reichweite 80 km, Gewicht 63 kg). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Talaria MX3 ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Drehmoment 34 Nm (Motor); Akku 60 V / 38,4 Ah; Reichweite 80 km; Gewicht 63 kg; Typ / Rahmen Aluminium 6061. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Talaria MX3 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Talaria",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "torque": "34 Nm (Motor)",
      "battery": "60 V / 38,4 Ah",
      "range": "80 km",
      "weight": "63 kg",
      "frame": "Aluminium 6061"
    },
    "images": [
      "/images/products/talaria-mx3.webp",
      "/images/products/talaria-mx3-2.webp"
    ]
  },
  {
    "slug": "canyon-spectral-on",
    "name": "Canyon Spectral:ON",
    "price": 3449.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Canyon Spectral:ON – E-Mountainbike (Leistung 250 W, Akku 800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Canyon Spectral:ON ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Shimano EP801; Drehmoment 85 Nm; Akku 800 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen E-MTB Fully. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Canyon Spectral:ON mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Canyon",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Shimano EP801",
      "torque": "85 Nm",
      "battery": "800 Wh",
      "topSpeed": "25 km/h",
      "frame": "E-MTB Fully"
    },
    "images": [
      "/images/products/canyon-spectral-on.webp",
      "/images/products/canyon-spectral-on-2.webp"
    ]
  },
  {
    "slug": "giant-explore-e",
    "name": "Giant Explore E+",
    "price": 4000.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Giant Explore E+ – Trekking-E-Bike (Leistung 250 W, Akku 625–800 Wh, Reichweite bis 200 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Giant Explore E+ ist ein Trekking-E-Bike für Alltag, Radreisen und lange Touren. Technische Eckdaten: Leistung 250 W; Drehmoment 85 Nm; Akku 625–800 Wh; Reichweite bis 200 km; Höchstgeschwindigkeit 25 km/h; Gewicht 29,1 kg; Typ / Rahmen Trekking. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Giant Explore E+ mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Giant",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "85 Nm",
      "battery": "625–800 Wh",
      "range": "bis 200 km",
      "topSpeed": "25 km/h",
      "weight": "29,1 kg",
      "frame": "Trekking"
    },
    "images": [
      "/images/products/giant-explore-e.webp",
      "/images/products/giant-explore-e-2.webp"
    ]
  },
  {
    "slug": "tern-hsd",
    "name": "Tern HSD",
    "price": 3450.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Tern HSD – Lasten-E-Bike (Leistung 250 W, Akku 545 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Tern HSD ist ein Lasten-E-Bike für Kinder, Einkäufe und schwere Transporte. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line; Drehmoment 75 Nm; Akku 545 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 28,9 kg; Typ / Rahmen Cargo kompakt. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Tern HSD mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Tern",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line",
      "torque": "75 Nm",
      "battery": "545 Wh",
      "topSpeed": "25 km/h",
      "weight": "28,9 kg",
      "frame": "Cargo kompakt"
    },
    "images": [
      "/images/products/tern-hsd.webp",
      "/images/products/tern-hsd-2.webp"
    ]
  },
  {
    "slug": "babboe-curve",
    "name": "Babboe Curve",
    "price": 3700.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Babboe Curve – Lasten-E-Bike (Leistung 250 W, Akku 500 Wh, Reichweite 40–60 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Babboe Curve ist ein Lasten-E-Bike für Kinder, Einkäufe und schwere Transporte. Technische Eckdaten: Leistung 250 W; Motor Yamaha PW-ST; Drehmoment 70 Nm; Akku 500 Wh; Reichweite 40–60 km; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen Cargo. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Babboe Curve mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Babboe",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Yamaha PW-ST",
      "torque": "70 Nm",
      "battery": "500 Wh",
      "range": "40–60 km",
      "topSpeed": "25 km/h",
      "frame": "Cargo"
    },
    "images": [
      "/images/products/babboe-curve.webp",
      "/images/products/babboe-curve-2.webp"
    ]
  },
  {
    "slug": "zero-fx",
    "name": "Zero FX",
    "price": 10115.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Zero FX – E-Offroad-Motorrad (Leistung 33 kW Peak / 15 kW, Akku 7,2 kWh, Reichweite 164 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Zero FX ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Leistung 33 kW Peak / 15 kW; Drehmoment 106 Nm; Akku 7,2 kWh; Reichweite 164 km; Höchstgeschwindigkeit 137 km/h; Gewicht 131 kg. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Zero FX mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Zero Motorcycles",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "33 kW Peak / 15 kW",
      "torque": "106 Nm",
      "battery": "7,2 kWh",
      "range": "164 km",
      "topSpeed": "137 km/h",
      "weight": "131 kg"
    },
    "images": [
      "/images/products/zero-fx.webp",
      "/images/products/zero-fx-2.webp"
    ]
  },
  {
    "slug": "super73-rx",
    "name": "Super73-RX",
    "price": 4174.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Super73-RX – E-Bike im Moto-Style (Akku 960 Wh, Typ / Rahmen E-Moto Style). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das Super73-RX ist das vollgefederte E-Bike der Marke: Federung vorn und hinten und ein 960-Wh-Akku für lange Ausfahrten. Dazu kommt der typische Moto-Look mit langer Sitzbank. Technische Eckdaten: Akku 960 Wh; Typ / Rahmen E-Moto Style. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Diese Leistungsklasse ist nicht als Pedelec eingestuft. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Super73-RX mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Super73",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "battery": "960 Wh",
      "frame": "E-Moto Style"
    },
    "images": [
      "/images/products/super73-rx.webp",
      "/images/products/super73-rx-2.webp"
    ]
  },
  {
    "slug": "sur-ron-light-bee-l1e",
    "name": "Sur-Ron Light Bee L1e",
    "price": 4970.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Sur-Ron Light Bee L1e – E-Offroad-Motorrad (Akku 72 V / 35 Ah, Höchstgeschwindigkeit 45 km/h (L1e-B)). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Sur-Ron Light Bee L1e ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Akku 72 V / 35 Ah; Höchstgeschwindigkeit 45 km/h (L1e-B). Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Sur-Ron Light Bee L1e mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Sur-Ron",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "battery": "72 V / 35 Ah",
      "topSpeed": "45 km/h (L1e-B)"
    },
    "images": [
      "/images/products/sur-ron-light-bee-l1e.webp",
      "/images/products/sur-ron-light-bee-l1e-2.webp"
    ]
  },
  {
    "slug": "cowboy-cruiser",
    "name": "Cowboy Cruiser",
    "price": 3299.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Cowboy Cruiser – City-E-Bike (Leistung 250 W, Akku 360 Wh, Reichweite 40–90 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Cowboy Cruiser ist ein City-E-Bike für den täglichen Weg zur Arbeit und in der Stadt. Technische Eckdaten: Leistung 250 W; Drehmoment 45 Nm; Akku 360 Wh; Reichweite 40–90 km; Höchstgeschwindigkeit 25 km/h; Gewicht 19,3 kg; Typ / Rahmen City. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Cowboy Cruiser mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Cowboy",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "45 Nm",
      "battery": "360 Wh",
      "range": "40–90 km",
      "topSpeed": "25 km/h",
      "weight": "19,3 kg",
      "frame": "City"
    },
    "images": [
      "/images/products/cowboy-cruiser.webp",
      "/images/products/cowboy-cruiser-2.webp"
    ]
  },
  {
    "slug": "orbea-kemen",
    "name": "Orbea Kemen",
    "price": 3350.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Orbea Kemen – Trekking-E-Bike (Leistung 250 W, Akku 630 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Orbea Kemen ist ein Trekking-E-Bike für Alltag, Radreisen und lange Touren. Technische Eckdaten: Leistung 250 W; Motor Shimano EP600; Drehmoment 85 Nm; Akku 630 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen Trekking. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Orbea Kemen mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Orbea",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Shimano EP600",
      "torque": "85 Nm",
      "battery": "630 Wh",
      "topSpeed": "25 km/h",
      "frame": "Trekking"
    },
    "images": [
      "/images/products/orbea-kemen.webp",
      "/images/products/orbea-kemen-2.webp"
    ]
  },
  {
    "slug": "gazelle-arroyo",
    "name": "Gazelle Arroyo",
    "price": 2299.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Gazelle Arroyo – City-E-Bike (Leistung 250 W, Akku 500–600 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Gazelle Arroyo ist ein City-E-Bike für den täglichen Weg zur Arbeit und in der Stadt. Technische Eckdaten: Leistung 250 W; Motor Bosch Active Line Plus; Drehmoment 50 Nm; Akku 500–600 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 27,6 kg; Typ / Rahmen City. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Gazelle Arroyo mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Gazelle",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Active Line Plus",
      "torque": "50 Nm",
      "battery": "500–600 Wh",
      "topSpeed": "25 km/h",
      "weight": "27,6 kg",
      "frame": "City"
    },
    "images": [
      "/images/products/gazelle-arroyo.webp",
      "/images/products/gazelle-arroyo-2.webp"
    ]
  },
  {
    "slug": "79bike-falcon-pro",
    "name": "79Bike Falcon Pro",
    "price": 4416.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "79Bike Falcon Pro – E-Offroad-Motorrad (Leistung 10 kW Peak, Akku 72 V / 2,52 kWh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "79Bike Falcon Pro ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Technische Eckdaten: Leistung 10 kW Peak; Akku 72 V / 2,52 kWh; Reichweite 120 km; Höchstgeschwindigkeit 90 km/h; Gewicht 59 kg; Typ / Rahmen Aluminium geschmiedet; Fahrwerk Fastace 2.0 USD, 200 mm Federweg; Bremsen Scheibenbremse 203 mm; Räder 19\" / 19\". Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie 79Bike Falcon Pro mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "79Bike",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "10 kW Peak",
      "battery": "72 V / 2,52 kWh",
      "range": "120 km",
      "topSpeed": "90 km/h",
      "weight": "59 kg",
      "frame": "Aluminium geschmiedet",
      "suspension": "Fastace 2.0 USD, 200 mm Federweg",
      "brakes": "Scheibenbremse 203 mm",
      "rim": "19\" / 19\""
    },
    "images": [
      "/images/products/79bike-falcon-pro.webp",
      "/images/products/79bike-falcon-pro-2.webp"
    ]
  },
  {
    "slug": "vanmoof-a5",
    "name": "VanMoof A5",
    "price": 2798.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "VanMoof A5 – City-E-Bike (Leistung 250 W, Akku 463–625 Wh, Reichweite bis 140 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "VanMoof A5 ist ein City-E-Bike für den täglichen Weg zur Arbeit und in der Stadt. Technische Eckdaten: Leistung 250 W; Akku 463–625 Wh; Reichweite bis 140 km; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen City. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie VanMoof A5 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "VanMoof",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "battery": "463–625 Wh",
      "range": "bis 140 km",
      "topSpeed": "25 km/h",
      "frame": "City"
    },
    "images": [
      "/images/products/vanmoof-a5.webp",
      "/images/products/vanmoof-a5-2.webp"
    ]
  },
  {
    "slug": "merida-eone-sixty",
    "name": "Merida eOne-Sixty",
    "price": 3651.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Merida eOne-Sixty – E-Mountainbike (Leistung 250 W, Akku 630 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Merida eOne-Sixty ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Shimano EP801; Drehmoment 85 Nm; Akku 630 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen E-MTB Fully. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Merida eOne-Sixty mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Merida",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Shimano EP801",
      "torque": "85 Nm",
      "battery": "630 Wh",
      "topSpeed": "25 km/h",
      "frame": "E-MTB Fully"
    },
    "images": [
      "/images/products/merida-eone-sixty.webp",
      "/images/products/merida-eone-sixty-2.webp"
    ]
  },
  {
    "slug": "cube-kathmandu-hybrid-one",
    "name": "Cube Kathmandu Hybrid One",
    "price": 2729.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Cube Kathmandu Hybrid One – Trekking-E-Bike (Leistung 250 W, Akku 600–800 Wh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Cube Kathmandu Hybrid One ist ein Trekking-E-Bike für Alltag, Radreisen und lange Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line CX; Drehmoment 85 Nm; Akku 600–800 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 27,5 kg; Typ / Rahmen Trekking. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Cube Kathmandu Hybrid One mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Cube",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line CX",
      "torque": "85 Nm",
      "battery": "600–800 Wh",
      "topSpeed": "25 km/h",
      "weight": "27,5 kg",
      "frame": "Trekking"
    },
    "images": [
      "/images/products/cube-kathmandu-hybrid-one.webp",
      "/images/products/cube-kathmandu-hybrid-one-2.webp"
    ]
  },
  {
    "slug": "super73-s2",
    "name": "Super73-S2",
    "price": 3600.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Super73-S2 – E-Bike im Moto-Style (Akku 480–720 Wh, Typ / Rahmen E-Moto Style). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das Super73-S2 ist einfacher aufgebaut als das RX und verzichtet auf die Hinterradfederung. Moto-Look, breite Reifen und Akkus von 480 bis 720 Wh machen dieses E-Bike zum Cruiser für Wege auf Privatgelände. Technische Eckdaten: Akku 480–720 Wh; Typ / Rahmen E-Moto Style. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Diese Leistungsklasse ist nicht als Pedelec eingestuft. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Super73-S2 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Super73",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "battery": "480–720 Wh",
      "frame": "E-Moto Style"
    },
    "images": [
      "/images/products/super73-s2.webp",
      "/images/products/super73-s2-2.webp"
    ]
  },
  {
    "slug": "riese-m-ller-charger4",
    "name": "Riese & Müller Charger4",
    "price": 2899.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Riese & Müller Charger4 – Trekking-E-Bike (Leistung 250 W, Akku 750 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Riese & Müller Charger4 ist ein Trekking-E-Bike für Alltag, Radreisen und lange Touren. Technische Eckdaten: Leistung 250 W; Motor Bosch Performance Line CX; Drehmoment 85 Nm; Akku 750 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 30,1 kg. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Riese & Müller Charger4 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Riese & MÃ¼ller",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Bosch Performance Line CX",
      "torque": "85 Nm",
      "battery": "750 Wh",
      "topSpeed": "25 km/h",
      "weight": "30,1 kg"
    },
    "images": [
      "/images/products/riese-m-ller-charger4.webp",
      "/images/products/riese-m-ller-charger4-2.webp"
    ]
  },
  {
    "slug": "rose-backroad",
    "name": "Rose Backroad+",
    "price": 1699.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Rose Backroad+ – Gravel-E-Bike (Leistung 250 W, Akku 360 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Rose Backroad+ ist ein Gravel-E-Bike für Schotter, Asphalt und Bikepacking. Technische Eckdaten: Leistung 250 W; Motor Shimano EP8; Drehmoment 85 Nm; Akku 360 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 15,7 kg; Typ / Rahmen Gravel. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Rose Backroad+ mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Rose",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Shimano EP8",
      "torque": "85 Nm",
      "battery": "360 Wh",
      "topSpeed": "25 km/h",
      "weight": "15,7 kg",
      "frame": "Gravel"
    },
    "images": [
      "/images/products/rose-backroad.webp",
      "/images/products/rose-backroad-2.webp"
    ]
  },
  {
    "slug": "canyon-neuron-on",
    "name": "Canyon Neuron:ON",
    "price": 3999.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Canyon Neuron:ON – E-Mountainbike (Leistung 250 W, Akku 600–800 Wh, Höchstgeschwindigkeit 25 km/h). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Canyon Neuron:ON ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Shimano EP600 / EP801; Drehmoment 60–85 Nm; Akku 600–800 Wh; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen E-MTB Fully. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Canyon Neuron:ON mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Canyon",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Shimano EP600 / EP801",
      "torque": "60–85 Nm",
      "battery": "600–800 Wh",
      "topSpeed": "25 km/h",
      "frame": "E-MTB Fully"
    },
    "images": [
      "/images/products/canyon-neuron-on.webp",
      "/images/products/canyon-neuron-on-2.webp"
    ]
  },
  {
    "slug": "gocycle-g4",
    "name": "Gocycle G4",
    "price": 3799.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Gocycle G4 – Falt-E-Bike (Leistung 250 W, Akku 292–502 Wh, Reichweite bis 65 km). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Gocycle G4 ist ein Falt-E-Bike für Pendler, Bahn, Auto und kleine Wohnungen. Technische Eckdaten: Leistung 250 W; Akku 292–502 Wh; Reichweite bis 65 km; Höchstgeschwindigkeit 25 km/h; Gewicht 23 kg; Typ / Rahmen Faltrad. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Gocycle G4 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Gocycle",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "battery": "292–502 Wh",
      "range": "bis 65 km",
      "topSpeed": "25 km/h",
      "weight": "23 kg",
      "frame": "Faltrad"
    },
    "images": [
      "/images/products/gocycle-g4.webp",
      "/images/products/gocycle-g4-2.webp"
    ]
  },
  {
    "slug": "giant-trance-e",
    "name": "Giant Trance E+",
    "price": 3439.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Giant Trance E+ – E-Mountainbike (Leistung 250 W, Höchstgeschwindigkeit 25 km/h, Typ / Rahmen E-MTB Fully). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Giant Trance E+ ist ein E-Mountainbike für Trails, Anstiege und Bikepark-Touren. Technische Eckdaten: Leistung 250 W; Motor Yamaha SyncDrive Pro; Drehmoment 85 Nm; Höchstgeschwindigkeit 25 km/h; Typ / Rahmen E-MTB Fully. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Giant Trance E+ mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Giant",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "motor": "Yamaha SyncDrive Pro",
      "torque": "85 Nm",
      "topSpeed": "25 km/h",
      "frame": "E-MTB Fully"
    },
    "images": [
      "/images/products/giant-trance-e.webp",
      "/images/products/giant-trance-e-2.webp"
    ]
  },
  {
    "slug": "sur-ron-ultra-bee-road-version",
    "name": "Sur-Ron Ultra Bee (road version)",
    "price": 7199.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Sur-Ron Ultra Bee (road version) – E-Offroad-Motorrad (Leistung 12,5 kW Peak / 6 kW, Akku 74 V / 4,07 kWh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Die Sur-Ron Ultra Bee (road version) ist die Straßenausführung der Ultra Bee mit gleichem Antrieb, Akku und Fahrwerk wie das Offroad-Modell. Auf öffentlichen Straßen darf sie nur mit gültigem CoC und Zulassung bewegt werden; fragen Sie die Papiere vor der Bestellung bei uns an. Ohne diese Papiere ist sie ein reines Offroad-Motorrad. Technische Eckdaten: Leistung 12,5 kW Peak / 6 kW; Akku 74 V / 4,07 kWh; Reichweite 100 km; Höchstgeschwindigkeit 90 km/h; Gewicht 85 kg; Typ / Rahmen Aluminium geschmiedet; Fahrwerk USD-Gabel 37 mm, 239 mm Federweg; Bremsen Hydraulische Scheibenbremse 240 mm; Räder 19\" / 19\". Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Sur-Ron Ultra Bee (road version) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Sur-Ron",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "12,5 kW Peak / 6 kW",
      "battery": "74 V / 4,07 kWh",
      "range": "100 km",
      "topSpeed": "90 km/h",
      "weight": "85 kg",
      "frame": "Aluminium geschmiedet",
      "suspension": "USD-Gabel 37 mm, 239 mm Federweg",
      "brakes": "Hydraulische Scheibenbremse 240 mm",
      "rim": "19\" / 19\""
    },
    "images": [
      "/images/products/sur-ron-ultra-bee-road-version.webp",
      "/images/products/sur-ron-ultra-bee-road-version-2.webp"
    ]
  },
  {
    "slug": "kuberg-freerider",
    "name": "Kuberg Freerider",
    "price": 5299.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Kuberg Freerider – E-Offroad-Motorrad. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Kuberg Freerider ist ein elektrisches Offroad-Motorrad für Trails, Enduro- und Motocross-Strecken auf Privatgelände – ohne Kupplung, ohne Benzin, mit sofort anliegendem Drehmoment. Detaillierte technische Daten und Ausstattungsvarianten senden wir Ihnen auf Anfrage zu. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Kuberg Freerider mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Kuberg",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {},
    "images": [
      "/images/products/kuberg-freerider.webp",
      "/images/products/kuberg-freerider-2.webp"
    ]
  },
  {
    "slug": "sur-ron-light-bee-ladegeraet-60v-12a",
    "name": "Sur-Ron Light Bee Ladegerät 60V 12A (Original)",
    "price": 229.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "60V Ladegerät: Original-Ladegerät 60 V / 12 A für die Sur-Ron Light Bee. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das originale Sur-Ron Ladegerät mit 12 A Ladestrom ist für den 60-V-Akku der Light Bee ausgelegt und eignet sich als Ersatz- oder Zweitlader für Garage, Werkstatt und Transporter. Technische Eckdaten: Spannung 60 V; Strom 12 A; Kompatibilität Sur-Ron Light Bee · 60 V. Das Versandgewicht beträgt rund 2 kg; laden Sie nur bei Raumtemperatur und mit dem originalen Ladestecker. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Bei E-MOTO Europe bestellen Sie Sur-Ron Light Bee Ladegerät 60V 12A (Original) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Versandkostenfrei ab 199 € Bestellwert (Kleinteile & Zubehör).",
    "badge": "Sur-Ron Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Netzladegerät ohne Akku, kein Gefahrgut. Nur für Lithium-Ionen-Akkus mit passender Nennspannung verwenden und nicht unbeaufsichtigt laden.",
    "specs": {
      "voltage": "60 V",
      "current": "12 A",
      "compatibility": "Sur-Ron Light Bee · 60 V"
    },
    "images": [
      "/images/products/sur-ron-light-bee-ladegeraet-60v-12a.webp",
      "/images/products/sur-ron-light-bee-ladegeraet-60v-12a-2.webp"
    ]
  },
  {
    "slug": "sur-ron-ultra-bee-ladegeraet",
    "name": "Sur-Ron Ultra Bee Ladegerät (Original)",
    "price": 369.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Sur-Ron Ultra Bee Ladegerät Preis: originales Ladegerät für den 74-V-Akku der Sur-Ron Ultra Bee. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das originale Ladegerät der Sur-Ron Ultra Bee mit Lüfter und Kühlrippen-Gehäuse lädt den 74-V-Akku direkt am Fahrzeug oder ausgebaut auf der Werkbank. Technische Eckdaten: Spannung 74 V; Kompatibilität Sur-Ron Ultra Bee · 74 V. Sie hat einen EU-Netzstecker; verwenden Sie sie nur mit dem Ultra-Bee-Akku, nie mit 60-V-Akkus der Light Bee. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Bei E-MOTO Europe bestellen Sie Sur-Ron Ultra Bee Ladegerät (Original) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Versandkostenfrei ab 199 € Bestellwert (Kleinteile & Zubehör).",
    "badge": "Sur-Ron Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Netzladegerät ohne Akku, kein Gefahrgut. Nur für Lithium-Ionen-Akkus mit passender Nennspannung verwenden und nicht unbeaufsichtigt laden.",
    "specs": {
      "voltage": "74 V",
      "compatibility": "Sur-Ron Ultra Bee · 74 V"
    },
    "images": [
      "/images/products/sur-ron-ultra-bee-ladegeraet.webp",
      "/images/products/sur-ron-ultra-bee-ladegeraet-2.webp"
    ]
  },
  {
    "slug": "sur-ron-ultra-bee-akku-74v-55ah",
    "name": "Sur-Ron Ultra Bee Akku 74V 55Ah (Original)",
    "price": 2790.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Sur-Ron Ultra Bee Akku: originaler 74-V-Wechselakku mit 55 Ah und 4,07 kWh für die Sur-Ron Ultra Bee. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der originale Sur-Ron Ultra Bee Akku mit 74 V und 55 Ah speichert 4,07 kWh und ersetzt den Serienakku ohne Umbau; der Tragegriff oben erleichtert den Wechsel. Technische Eckdaten: Spannung 74 V; Kapazität 55 Ah · 4,07 kWh; Kompatibilität Sur-Ron Ultra Bee · 55 Ah. Dieser Akku entspricht der 55-Ah-Serienausstattung; prüfen Sie vor der Bestellung die in Ihrer Ultra Bee verbaute Variante. Das Versandgewicht beträgt rund 20 kg. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Sur-Ron Ultra Bee Akku 74V 55Ah (Original) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Sur-Ron Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "74 V",
      "capacity": "55 Ah · 4,07 kWh",
      "compatibility": "Sur-Ron Ultra Bee · 55 Ah"
    },
    "images": [
      "/images/products/sur-ron-ultra-bee-akku-74v-55ah.webp",
      "/images/products/sur-ron-ultra-bee-akku-74v-55ah-2.webp"
    ]
  },
  {
    "slug": "sur-ron-hyper-bee-akku-50v-25ah",
    "name": "Sur-Ron Hyper Bee Akku 50,4V 25Ah (Original, MY2025)",
    "price": 1169.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Sur-Ron Hyper Bee Akku kaufen: Original-Ersatzakku 50,4 V / 25 Ah für die Hyper Bee MY2025. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der originale Sur-Ron Akku mit 50,4 V und 25 Ah versorgt die Hyper Bee, das Kinder- und Einsteiger-E-Moto von Sur-Ron, und eignet sich als Ersatz- oder Wechselakku für längere Trainingstage. Technische Eckdaten: Spannung 50,4 V; Kapazität 25 Ah; Kompatibilität Sur-Ron Hyper Bee · MY2025. Der Akku ist für das Modelljahr 2025 bestimmt und nicht mit der Hyper Bee 2026 kompatibel; das Versandgewicht beträgt rund 13 kg. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Sur-Ron Hyper Bee Akku 50,4V 25Ah (Original, MY2025) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Sur-Ron Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "50,4 V",
      "capacity": "25 Ah",
      "compatibility": "Sur-Ron Hyper Bee · MY2025"
    },
    "images": [
      "/images/products/sur-ron-hyper-bee-akku-50v-25ah.webp",
      "/images/products/sur-ron-hyper-bee-akku-50v-25ah-2.webp"
    ]
  },
  {
    "slug": "torp-tc1000-controller-sur-ron-talaria",
    "name": "Torp TC1000 2.0 Controller für Sur-Ron & Talaria",
    "price": 1099.0,
    "category": "komponenten-drivetrain",
    "categoryName": "Komponenten, Drivetrain & Cockpit",
    "shortDescription": "Torp TC1000 Preis: FOC-Controller mit bis zu 50 kW und Bluetooth-App für Sur-Ron und Talaria. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Torp TC1000 2.0 ist ein feldorientierter Sinus-Controller (FOC) für 60- bis 80-V-Systeme, der bis zu 700 A Akku- und 1.000 A Phasenstrom verarbeitet und per Bluetooth-App für iOS und Android eingestellt wird. Technische Eckdaten: Spannungsbereich 60–80 V · 22S · 92,4 V; Strom 700 A Akku / 1000 A Phase; Spitzenleistung 50 kW; Konnektivität Bluetooth · iOS / Android; Gewicht 1,3 kg. Im Lieferumfang sind Kabelbaum und Abdeckung enthalten; Launch- und Lift-Assist-Funktionen benötigen zusätzlich das Torp Farbdisplay. Nicht für die Light Bee 2026 geeignet. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Kompatibilität mit Ihrem Modell prüfen wir vor dem Versand gern mit Ihnen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Bei E-MOTO Europe bestellen Sie Torp TC1000 2.0 Controller für Sur-Ron & Talaria mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Versandkostenfrei ab 199 € Bestellwert (Kleinteile & Zubehör).",
    "badge": "Torp",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Offroad- und Tuning-Ersatzteil. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "voltageRange": "60–80 V · 22S · 92,4 V",
      "current": "700 A Akku / 1000 A Phase",
      "peakPower": "50 kW",
      "connectivity": "Bluetooth · iOS / Android",
      "weight": "1,3 kg",
      "compatibility": "Sur-Ron Light Bee (≤ MY2025), Ultra Bee · Talaria MX3, MX4, MX5",
      "features": "FOC-Regelung, Rekuperation, Schutzschaltungen, BMS-Kommunikation, IP67, −15 bis 75 °C"
    },
    "images": [
      "/images/products/torp-tc1000-controller-sur-ron-talaria.webp",
      "/images/products/torp-tc1000-controller-sur-ron-talaria-2.webp"
    ]
  },
  {
    "slug": "torp-farbdisplay-tc500-tc1000",
    "name": "Torp Farbdisplay für TC500 & TC1000",
    "price": 159.0,
    "category": "komponenten-drivetrain",
    "categoryName": "Komponenten, Drivetrain & Cockpit",
    "shortDescription": "Torp Display kaufen: Farbdisplay mit Fahrmodi und Live-Daten für Torp TC500 und TC1000. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das Torp Farbdisplay wird direkt an den Torp Controller angeschlossen und zeigt Geschwindigkeit, Akkustand und Controller-Daten live an; die Fahrmodi wechseln Sie per Taster am Lenker. Technische Eckdaten: Kompatibilität Torp TC500 · Torp TC1000; Display Vollfarb-Display, hohe Helligkeit; Ausstattung Fahrmodi, Live-Daten (Geschwindigkeit, Akku, Controller), Rückwärtsgang an der Light Bee. Es lässt sich links, mittig oder rechts am Lenker montieren, bleibt dank hoher Helligkeit auch bei Sonne ablesbar und ermöglicht an der Sur-Ron Light Bee den Rückwärtsgang. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Kompatibilität mit Ihrem Modell prüfen wir vor dem Versand gern mit Ihnen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Bei E-MOTO Europe bestellen Sie Torp Farbdisplay für TC500 & TC1000 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Versandkostenfrei ab 199 € Bestellwert (Kleinteile & Zubehör).",
    "badge": "Torp",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Offroad- und Tuning-Ersatzteil. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "compatibility": "Torp TC500 · Torp TC1000",
      "display": "Vollfarb-Display, hohe Helligkeit",
      "features": "Fahrmodi, Live-Daten (Geschwindigkeit, Akku, Controller), Rückwärtsgang an der Light Bee"
    },
    "images": [
      "/images/products/torp-farbdisplay-tc500-tc1000.webp",
      "/images/products/torp-farbdisplay-tc500-tc1000-2.webp"
    ]
  },
  {
    "slug": "talaria-ladegeraet-60v-12a",
    "name": "Talaria Ladegerät 60V 12A (Original, EU-Stecker)",
    "price": 229.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Talaria Ladegerät 60V Preis: originales 60-V-Ladegerät mit 12 A und EU-Stecker für Talaria Sting und X3. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das originale Talaria Ladegerät mit 60 V und 12 A steckt im belüfteten Aluminiumgehäuse und lädt die Akkus der Sting- und X3-Baureihe an jeder 230-V-Steckdose. Technische Eckdaten: Spannung 60 V; Strom 12 A; Eingang 230 V AC · EU 2-Pin; Kompatibilität Talaria Sting R MX4, Sting R L1e / L3e, X3 MX, X3 Mini, X3 Pro; Zertifizierung CE. Es ist die EU-Ausführung mit zweipoligem Stecker (Teilenummer 154902026) und trägt die CE-Kennzeichnung. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Bei E-MOTO Europe bestellen Sie Talaria Ladegerät 60V 12A (Original, EU-Stecker) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Versandkostenfrei ab 199 € Bestellwert (Kleinteile & Zubehör).",
    "badge": "Talaria Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Netzladegerät ohne Akku, kein Gefahrgut. Nur für Lithium-Ionen-Akkus mit passender Nennspannung verwenden und nicht unbeaufsichtigt laden.",
    "specs": {
      "voltage": "60 V",
      "current": "12 A",
      "input": "230 V AC · EU 2-Pin",
      "compatibility": "Talaria Sting R MX4, Sting R L1e / L3e, X3 MX, X3 Mini, X3 Pro",
      "certification": "CE"
    },
    "images": [
      "/images/products/talaria-ladegeraet-60v-12a.webp",
      "/images/products/talaria-ladegeraet-60v-12a-2.webp"
    ]
  },
  {
    "slug": "talaria-sting-r-mx4-akku-60v-43ah",
    "name": "Talaria Sting R MX4 Akku 60V 43,2Ah (Original)",
    "price": 1849.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Talaria Batterie Preis: originaler 60-V-Wechselakku mit 43,2 Ah für Talaria Sting R MX4 und Sting R L1e. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der originale Talaria Akku mit 60 V und 43,2 Ah ist der herausnehmbare Lithium-Ionen-Akku der Sting R MX4 und lässt sich zum Laden mit wenigen Handgriffen entnehmen. Technische Eckdaten: Spannung 60 V; Kapazität 43,2 Ah; Kompatibilität Talaria Sting R MX4 (TL4000) · Sting R L1e (TL50). Er passt in die Sting R MX4 (TL4000) und die Sting R L1e (TL50); die Teilenummer lautet 115200222, im Ersatzteilkatalog als 60V 45Ah geführt. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Talaria Sting R MX4 Akku 60V 43,2Ah (Original) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Talaria Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "60 V",
      "capacity": "43,2 Ah",
      "compatibility": "Talaria Sting R MX4 (TL4000) · Sting R L1e (TL50)"
    },
    "images": [
      "/images/products/talaria-sting-r-mx4-akku-60v-43ah.webp",
      "/images/products/talaria-sting-r-mx4-akku-60v-43ah-2.webp"
    ]
  },
  {
    "slug": "talaria-mx5-akku-72v",
    "name": "Talaria MX5 (Sting Pro) Akku 72V (Original)",
    "price": 2490.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Talaria MX5 Akku: originaler 72-V-Akku mit 2,88 kWh für Talaria MX5 und Sting Pro. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der originale Talaria Akku mit 72 V und 2,88 kWh gehört zur MX5, die auch als Sting Pro bekannt ist, und ersetzt den Serienakku ohne Anpassungen. Technische Eckdaten: Spannung 72 V; Kapazität 2,88 kWh; Kompatibilität Talaria MX5 / Sting Pro (TL5500) · Sting Pro L1e (TL55). Er passt in die MX5/Sting Pro (TL5500) und die Sting Pro L1e (TL55), Teilenummer 115200262; zum Laden ist das 72-V-Ladegerät der MX5 erforderlich, nicht der 60-V-Lader der Sting R. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Talaria MX5 (Sting Pro) Akku 72V (Original) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Talaria Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "72 V",
      "capacity": "2,88 kWh",
      "compatibility": "Talaria MX5 / Sting Pro (TL5500) · Sting Pro L1e (TL55)"
    },
    "images": [
      "/images/products/talaria-mx5-akku-72v.webp",
      "/images/products/talaria-mx5-akku-72v-2.webp"
    ]
  },
  {
    "slug": "talaria-x3-akku-60v-40ah",
    "name": "Talaria X3 Akku 60V 40Ah (Original)",
    "price": 1869.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Talaria X3 Akku: originaler 60-V-Akku mit 40 Ah für alle Talaria X3 Varianten. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der originale Talaria X3 Akku mit 60 V und 40 Ah steckt im schlanken Aluminiumgehäuse und wiegt 13,5 kg. Technische Eckdaten: Spannung 60 V; Kapazität 40 Ah; Gewicht 13,5 kg; Kompatibilität Talaria X3 MX (TL2500), X3 Mini, X3 Pro MX, X3 Pro RL, X3 RL. Er passt in X3 MX (TL2500), X3 Mini, X3 Pro MX, X3 Pro RL und X3 RL (Teilenummer 115200233); ein Sicherheitsdatenblatt (MSDS) ist auf Anfrage erhältlich. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Talaria X3 Akku 60V 40Ah (Original) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Talaria Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "60 V",
      "capacity": "40 Ah",
      "weight": "13,5 kg",
      "compatibility": "Talaria X3 MX (TL2500), X3 Mini, X3 Pro MX, X3 Pro RL, X3 RL"
    },
    "images": [
      "/images/products/talaria-x3-akku-60v-40ah.webp",
      "/images/products/talaria-x3-akku-60v-40ah-2.webp"
    ]
  },
  {
    "slug": "ewatt-akku-60v-65ah-sur-ron-light-bee",
    "name": "EWATT L6065 Akku 60V 65Ah für Sur-Ron Light Bee",
    "price": 2299.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Sur-Ron Akku 60V: Upgrade-Akku 60 V / 65 Ah mit 3.900 Wh für die Sur-Ron Light Bee. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der EWATT L6065 erweitert die Light Bee auf 60 V und 65 Ah: 3.900 Wh Energie und bis zu 19 kW Spitzenleistung, ohne dass der Serien-Controller getauscht werden muss. Technische Eckdaten: Spannung 60 V; Kapazität 65 Ah · 3900 Wh; Spitzenleistung 19 kW; Gewicht 19,5 kg; Abmessungen 197 × 145 × 390 mm. Im Lieferumfang enthalten sind ein 20-A-Schnellladegerät, das Controller-Kabel und eine 50-mm-Sitzerhöhung; die Akkuanzeige des Serien-Displays funktioniert danach nicht mehr und zeigt einen Fehlercode, ohne die Funktion zu beeinträchtigen. 2 Jahre Herstellergarantie. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie EWATT L6065 Akku 60V 65Ah für Sur-Ron Light Bee mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "EWATT",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "voltage": "60 V",
      "capacity": "65 Ah · 3900 Wh",
      "peakPower": "19 kW",
      "weight": "19,5 kg",
      "dimensions": "197 × 145 × 390 mm",
      "compatibility": "Sur-Ron Light Bee",
      "certification": "CE",
      "included": "20-A-Schnellladegerät, Controller-Kabel, 50-mm-Sitzerhöhung"
    },
    "images": [
      "/images/products/ewatt-akku-60v-65ah-sur-ron-light-bee.webp",
      "/images/products/ewatt-akku-60v-65ah-sur-ron-light-bee-2.webp"
    ]
  },
  {
    "slug": "e-bike-akku-36v-20ah-lg-m50l",
    "name": "E-Bike Akku 36V 20Ah Unterrohr (LG M50L, 720 Wh)",
    "price": 349.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "E-Bike Akku 36V 20Ah Preis: Unterrohr-Akku 36 V / 20 Ah mit LG-M50L-Zellen und Ladegerät für E-Bike-Umbauten. Versand EU, CH & UK.",
    "description": "Der Unterrohr-Akku im Hailong-Gehäuse liefert 36 V und 20 Ah aus LG-M50L-Zellen (10S4P) und damit 720 Wh für Mittel- und Nabenmotor-Umbauten bis 500 W. Technische Eckdaten: Spannung 36 V (Ladeschluss 42 V, Abschaltung 28 V); Kapazität 20 Ah · 720 Wh; Zellen LG M50L · 10S4P; BMS 25 A Dauer / 50 A Spitze; Anschluss XT60. Das 25-A-BMS (50 A Spitze) schützt die Zellen, der XT60-Stecker passt an gängige Controller, und ein Ladegerät 42 V / 3 A liegt bei; ausgelegt ist der Akku auf mindestens 1.000 Ladezyklen. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Eine Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) hängt von der gewählten Konfiguration ab. Bei E-MOTO Europe bestellen Sie E-Bike Akku 36V 20Ah Unterrohr (LG M50L, 720 Wh) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "LG M50L",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung. Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur bei entsprechender Konfiguration. Leistungsstärkere Konfigurationen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "voltage": "36 V (Ladeschluss 42 V, Abschaltung 28 V)",
      "capacity": "20 Ah · 720 Wh",
      "cells": "LG M50L · 10S4P",
      "bms": "25 A Dauer / 50 A Spitze",
      "connector": "XT60",
      "weight": "3,8 kg",
      "dimensions": "368 × 90 × 110 mm",
      "compatibility": "36-V-Antriebe bis 500 W (z. B. Bafang BBS01, 250-W-Pedelec-Kit)",
      "included": "Ladegerät 42 V / 3 A, Halteschiene mit XT60-Kabel"
    },
    "images": [
      "/images/products/e-bike-akku-36v-20ah-lg-m50l.webp",
      "/images/products/e-bike-akku-36v-20ah-lg-m50l-2.webp"
    ]
  },
  {
    "slug": "e-bike-akku-48v-20ah-lg-m50l",
    "name": "E-Bike Akku 48V 20Ah Unterrohr (LG M50L, 960 Wh)",
    "price": 449.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Bafang Akku kaufen: Unterrohr-Akku 48 V / 20 Ah mit LG-M50L-Zellen und Ladegerät für Bafang-Umbauten. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der 48-V-Unterrohr-Akku mit 20 Ah aus LG-M50L-Zellen (13S4P) speichert 960 Wh und passt zu den Bafang-Antrieben BBS02, BBSHD und M620 sowie zu 48-V-Nabenmotor-Kits bis 1.500 W. Technische Eckdaten: Spannung 48 V (Ladeschluss 54,6 V, Abschaltung 36,4 V); Kapazität 20 Ah · 960 Wh; Zellen LG M50L · 13S4P; BMS 50 A Dauer / 100 A Spitze; Anschluss XT60. Das BMS liefert 50 A Dauer- und 100 A Spitzenstrom, geladen wird mit maximal 3 A bei 0 bis 45 °C, entladen bei −10 bis 60 °C; ein Ladegerät 54,6 V / 3 A und der XT60-Anschluss gehören dazu. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Eine Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) hängt von der gewählten Konfiguration ab. Bei E-MOTO Europe bestellen Sie E-Bike Akku 48V 20Ah Unterrohr (LG M50L, 960 Wh) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "LG M50L",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung. Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur bei entsprechender Konfiguration. Leistungsstärkere Konfigurationen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "voltage": "48 V (Ladeschluss 54,6 V, Abschaltung 36,4 V)",
      "capacity": "20 Ah · 960 Wh",
      "cells": "LG M50L · 13S4P",
      "bms": "50 A Dauer / 100 A Spitze",
      "connector": "XT60",
      "weight": "4,7 kg",
      "dimensions": "368 × 90 × 127 mm",
      "compatibility": "48-V-Antriebe bis 1500 W (Bafang BBS02, BBSHD, M620, Nabenmotor-Kit)",
      "included": "Ladegerät 54,6 V / 3 A, Halteschiene mit XT60-Kabel"
    },
    "images": [
      "/images/products/e-bike-akku-48v-20ah-lg-m50l.webp",
      "/images/products/e-bike-akku-48v-20ah-lg-m50l-2.webp"
    ]
  },
  {
    "slug": "e-bike-akku-52v-17-5ah",
    "name": "E-Bike Akku 52V 17,5Ah Unterrohr (Sanyo, 910 Wh)",
    "price": 479.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "E-Bike Akku Rahmen: Unterrohr-Akku 52 V / 17,5 Ah mit Sanyo-Zellen und Ladegerät. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der 52-V-Unterrohr-Akku mit 17,5 Ah aus Sanyo-Zellen (3.500 mAh) liefert rund 910 Wh und eignet sich für leistungsstarke Umbauten bis 1.500 W wie den Bafang BBSHD oder das HYPER-DRIVE Kit. Technische Eckdaten: Spannung 52 V (Ladeschluss 58,8 V, Abschaltung 39,2 V); Kapazität 17,5 Ah · 910 Wh; Zellen Sanyo 3500 mAh; BMS 40 A; Anschluss Anderson. Das 40-A-BMS erlaubt Ladeströme bis 5 A, der Anderson-Stecker verbindet den Akku mit dem Controller, und ein Ladegerät 58,8 V / 3 A liegt bei; Gewicht rund 6,5 kg. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Eine Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) hängt von der gewählten Konfiguration ab. Bei E-MOTO Europe bestellen Sie E-Bike Akku 52V 17,5Ah Unterrohr (Sanyo, 910 Wh) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Sanyo",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung. Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur bei entsprechender Konfiguration. Leistungsstärkere Konfigurationen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "voltage": "52 V (Ladeschluss 58,8 V, Abschaltung 39,2 V)",
      "capacity": "17,5 Ah · 910 Wh",
      "cells": "Sanyo 3500 mAh",
      "bms": "40 A",
      "connector": "Anderson",
      "weight": "6,5 kg",
      "dimensions": "370 × 110 × 90 mm",
      "compatibility": "52-V-Antriebe bis 1500 W (z. B. HYPER-DRIVE 52 V, Bafang BBSHD)",
      "included": "Ladegerät 58,8 V / 3 A, Halteschiene mit Anderson-Kabel"
    },
    "images": [
      "/images/products/e-bike-akku-52v-17-5ah.webp",
      "/images/products/e-bike-akku-52v-17-5ah-2.webp"
    ]
  },
  {
    "slug": "akku-60v-28ah-lg-mj1",
    "name": "Akku 60V 28Ah (LG MJ1, 16S8P) inkl. Ladegerät",
    "price": 649.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Akku 60V 28Ah Preis: 60-V-Akkupack mit 28 Ah aus LG-MJ1-Zellen samt Ladegerät für Offroad-Umbauten. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der 60-V-Akkupack im robusten PVC-Schrumpfschlauch besteht aus 128 LG-MJ1-Zellen (16S8P) und versorgt Eigenbauten und Offroad-Umbauten bis 2.000 W mit 28 Ah. Technische Eckdaten: Spannung 60 V (Ladeschluss 67,2 V, Abschaltung 44,8 V); Kapazität 28 Ah · ~1660 Wh; Zellen LG MJ1 · 16S8P; BMS 50 A Dauer / 100 A Spitze; Anschluss XT60. Das BMS liefert 50 A Dauer- und 100 A Spitzenstrom und lädt mit bis zu 5 A; im Paket liegt ein Ladegerät 67,2 V / 3 A mit DC-5521-Stecker, der Akku wiegt 7 kg und misst 343 × 170 × 74 mm. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Akku 60V 28Ah (LG MJ1, 16S8P) inkl. Ladegerät mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "LG MJ1",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "voltage": "60 V (Ladeschluss 67,2 V, Abschaltung 44,8 V)",
      "capacity": "28 Ah · ~1660 Wh",
      "cells": "LG MJ1 · 16S8P",
      "bms": "50 A Dauer / 100 A Spitze",
      "connector": "XT60",
      "weight": "7 kg",
      "dimensions": "343 × 170 × 74 mm",
      "compatibility": "60-V-Antriebe bis 2000 W",
      "included": "Ladegerät 67,2 V / 3 A (DC 5521)"
    },
    "images": [
      "/images/products/akku-60v-28ah-lg-mj1.webp",
      "/images/products/akku-60v-28ah-lg-mj1-2.webp"
    ]
  },
  {
    "slug": "e-bike-ladegeraet-42v-36v",
    "name": "E-Bike Ladegerät 42V 3A für 36V Akkus (DC 5521)",
    "price": 49.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "E-Bike Ladegerät 36V: Ladegerät 42 V / 3 A mit DC-5521-Stecker für 36-V-E-Bike-Akkus. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das Ladegerät mit 42 V Ladeschlussspannung und 3 A Ladestrom ist für 36-V-Lithium-Ionen-Akkus mit zehn Zellen in Reihe (10S) ausgelegt und dient als Ersatz- oder Zweitlader. Technische Eckdaten: Ausgang 42 V · 3 A; Anschluss DC 5521; Kompatibilität Li-ion 36 V (10S). Der Rundstecker DC 5521 passt an viele Akkugehäuse, darunter die Bauformen S039 (Hailong), R049, R006, R007, R009, U005 und S220; prüfen Sie vor dem Kauf Stecker und Polung Ihres Akkus. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Bei E-MOTO Europe bestellen Sie E-Bike Ladegerät 42V 3A für 36V Akkus (DC 5521) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Versandkostenfrei ab 199 € Bestellwert (Kleinteile & Zubehör).",
    "badge": "36V",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Netzladegerät ohne Akku, kein Gefahrgut. Nur für Lithium-Ionen-Akkus mit passender Nennspannung verwenden und nicht unbeaufsichtigt laden.",
    "specs": {
      "output": "42 V · 3 A",
      "connector": "DC 5521",
      "compatibility": "Li-ion 36 V (10S)"
    },
    "images": [
      "/images/products/e-bike-ladegeraet-42v-36v.webp",
      "/images/products/e-bike-ladegeraet-42v-36v-2.webp"
    ]
  },
  {
    "slug": "e-bike-ladegeraet-54-6v-48v",
    "name": "E-Bike Ladegerät 54,6V 5A für 48V Akkus (Aluminium)",
    "price": 89.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Ladegerät 48V 5A: Schnellladegerät 54,6 V / 5 A im Aluminiumgehäuse für 48-V-E-Bike-Akkus. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das Ladegerät C300 im Aluminiumgehäuse lädt 48-V-Lithium-Ionen-Akkus mit 13 Zellen in Reihe (13S) mit 5 A bis zur Ladeschlussspannung von 54,6 V. Technische Eckdaten: Ausgang 54,6 V · 5 A; Eingang 200–240 V AC · 50/60 Hz; Anschluss Mini-3-Pin (andere Stecker auf Anfrage); Kompatibilität Li-ion 48 V (13S); Material Aluminiumgehäuse. Sie arbeitet an 200–240 V Wechselstrom (50/60 Hz) und wird mit Mini-3-Pin-Stecker geliefert; achten Sie darauf, dass Ihr Akku einen Ladestrom von 5 A zulässt – bei 3-A-Akkus wie unserem 48V 20Ah Unterrohr-Akku nutzen Sie den beiliegenden 3-A-Lader. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Bei E-MOTO Europe bestellen Sie E-Bike Ladegerät 54,6V 5A für 48V Akkus (Aluminium) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Versandkostenfrei ab 199 € Bestellwert (Kleinteile & Zubehör).",
    "badge": "48V · 5A",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Netzladegerät ohne Akku, kein Gefahrgut. Nur für Lithium-Ionen-Akkus mit passender Nennspannung verwenden und nicht unbeaufsichtigt laden.",
    "specs": {
      "output": "54,6 V · 5 A",
      "input": "200–240 V AC · 50/60 Hz",
      "connector": "Mini-3-Pin (andere Stecker auf Anfrage)",
      "compatibility": "Li-ion 48 V (13S)",
      "material": "Aluminiumgehäuse"
    },
    "images": [
      "/images/products/e-bike-ladegeraet-54-6v-48v.webp",
      "/images/products/e-bike-ladegeraet-54-6v-48v-2.webp"
    ]
  },
  {
    "slug": "ladegeraet-84v-72v-xlr",
    "name": "Ladegerät 84V 4A für 72V Akkus (XLR 3-Pin)",
    "price": 79.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "84V Ladegerät Preis: Ladegerät 84 V / 4 A mit XLR-Stecker für 72-V-Akkus. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das Ladegerät mit 84 V Ladeschlussspannung und 4 A Ladestrom ist für 72-V-Lithium-Ionen-Akkus mit 20 Zellen in Reihe (20S) bestimmt und passt von der Spannung her zum APEX 72V Traktionsakku und zum Akku des ULTRA-DRIVE Kits. Technische Eckdaten: Ausgang 84 V · 4 A; Anschluss XLR 3-Pin; Kompatibilität Li-ion 72 V (20S). Der dreipolige XLR-Stecker ist bei vielen Akkugehäusen Standard (u. a. S004, D034, S039, U010, P101, A149); prüfen Sie vor der Bestellung Stecker und Pinbelegung Ihres Akkus. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Bei E-MOTO Europe bestellen Sie Ladegerät 84V 4A für 72V Akkus (XLR 3-Pin) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Versandkostenfrei ab 199 € Bestellwert (Kleinteile & Zubehör).",
    "badge": "72V",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Netzladegerät ohne Akku, kein Gefahrgut. Nur für Lithium-Ionen-Akkus mit passender Nennspannung verwenden und nicht unbeaufsichtigt laden.",
    "specs": {
      "output": "84 V · 4 A",
      "connector": "XLR 3-Pin",
      "compatibility": "Li-ion 72 V (20S)"
    },
    "images": [
      "/images/products/ladegeraet-84v-72v-xlr.webp",
      "/images/products/ladegeraet-84v-72v-xlr-2.webp"
    ]
  },
  {
    "slug": "bafang-daumengas",
    "name": "Bafang Daumengas für BBS01, BBS02, BBSHD & M620",
    "price": 29.0,
    "category": "e-bike-umbausaetze",
    "categoryName": "E-Bike Umbausätze & Motoren",
    "shortDescription": "Bafang Daumengas Preis: Daumengas mit Plug-and-Play-Stecker für Bafang Mittelmotoren. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das Bafang Daumengas wird am Lenker links oder rechts montiert und per Stecker direkt an den Hauptkabelbaum der Bafang Mittelmotoren BBS01, BBS02, BBSHD und M620 angeschlossen. Technische Eckdaten: Kompatibilität Bafang BBS01, BBS02, BBSHD, M620; Anschluss Plug-and-Play an den Bafang-Hauptkabelbaum; Ausstattung Montage links oder rechts. Es eignet sich als Ersatzteil oder zur Nachrüstung eines Bafang Umbausatzes, etwa unseres BBS02- oder BBSHD-Kits. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Kompatibilität mit Ihrem Modell prüfen wir vor dem Versand gern mit Ihnen. Ein Gasgriff, der das Rad über die Schiebehilfe (6 km/h) hinaus ohne Treten antreibt, hebt die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) auf. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Bei E-MOTO Europe bestellen Sie Bafang Daumengas für BBS01, BBS02, BBSHD & M620 mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Versandkostenfrei ab 199 € Bestellwert (Kleinteile & Zubehör).",
    "badge": "Bafang",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ein Gasgriff, der das Rad über die Schiebehilfe (6 km/h) hinaus ohne Treten antreibt, hebt die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) auf. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "compatibility": "Bafang BBS01, BBS02, BBSHD, M620",
      "connector": "Plug-and-Play an den Bafang-Hauptkabelbaum",
      "features": "Montage links oder rechts"
    },
    "images": [
      "/images/products/bafang-daumengas.webp",
      "/images/products/bafang-daumengas-2.webp"
    ]
  },
  {
    "slug": "e-bike-halbgriff-gas-ft378x",
    "name": "FT378X Halbgriff-Gas mit Griffen (Bafang-kompatibel)",
    "price": 49.0,
    "category": "e-bike-umbausaetze",
    "categoryName": "E-Bike Umbausätze & Motoren",
    "shortDescription": "Halbgriff Gas E-Bike kaufen: Halbgriff-Drehgas mit Ergo-Griffen und Higo-Stecker für Bafang. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das FT378X Halbgriff-Drehgas wird am rechten Lenkerende montiert, mit der Hand gedreht und kommt mit ergonomischen Griffen mit Handballenauflage. Technische Eckdaten: Anschluss Higo 3-Pin (Buchse); Kompatibilität Bafang (Higo). Der dreipolige Higo-Stecker (Buchse) passt an Bafang-Kabelbäume mit Higo-Anschluss; prüfen Sie vor dem Kauf den Gasgriff-Anschluss Ihres Motors. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Kompatibilität mit Ihrem Modell prüfen wir vor dem Versand gern mit Ihnen. Ein Gasgriff, der das Rad über die Schiebehilfe (6 km/h) hinaus ohne Treten antreibt, hebt die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) auf. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Bei E-MOTO Europe bestellen Sie FT378X Halbgriff-Gas mit Griffen (Bafang-kompatibel) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Versandkostenfrei ab 199 € Bestellwert (Kleinteile & Zubehör).",
    "badge": "Higo 3-Pin",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ein Gasgriff, der das Rad über die Schiebehilfe (6 km/h) hinaus ohne Treten antreibt, hebt die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) auf. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "connector": "Higo 3-Pin (Buchse)",
      "compatibility": "Bafang (Higo)",
      "included": "Halbgriff-Drehgas mit ergonomischem Griffpaar"
    },
    "images": [
      "/images/products/e-bike-halbgriff-gas-ft378x.webp",
      "/images/products/e-bike-halbgriff-gas-ft378x-2.webp"
    ]
  },
  {
    "slug": "ewatt-akku-81v-45ah-sur-ron-light-bee",
    "name": "EWATT Akku 81V 45Ah für Sur-Ron Light Bee",
    "price": 3499.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "EWATT 81V Akku Preis: Ersatzakku 81 V / 45 Ah für Sur-Ron Light Bee. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der EWATT Upgrade-Akku hebt die Sur-Ron Light Bee auf 81 V und speichert 3645 Wh, deutlich mehr als der 60-V-Serienakku. Technische Eckdaten: Spannung 81 V; Kapazität 45 Ah · 3645 Wh; Spitzenleistung 32 kW; Kompatibilität Sur-Ron Light Bee mit 72-V-Controller; Gewicht 18 kg. Er liefert bis zu 32 kW und braucht einen 72-V-Controller wie den Torp TC1000; mit dem Serien-Controller läuft er nicht. Ein 20-A-Schnellladegerät liegt bei, der Hersteller gibt 2 Jahre Garantie. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie EWATT Akku 81V 45Ah für Sur-Ron Light Bee mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "EWATT",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "81 V",
      "capacity": "45 Ah · 3645 Wh",
      "peakPower": "32 kW",
      "compatibility": "Sur-Ron Light Bee mit 72-V-Controller",
      "weight": "18 kg",
      "dimensions": "42,2 × 14 × 16 cm",
      "included": "Schnellladegerät 20 A, Stromkabel"
    },
    "images": [
      "/images/products/ewatt-akku-81v-45ah-sur-ron-light-bee.webp",
      "/images/products/ewatt-akku-81v-45ah-sur-ron-light-bee-2.webp"
    ]
  },
  {
    "slug": "e-ride-pro-ss-akku-72v-50ah",
    "name": "E Ride Pro SS Akku 72V 50Ah",
    "price": 2249.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "E Ride Pro SS Akku Preis: Ersatzakku 72 V / 50 Ah für E Ride Pro SS 3.0. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Dieser OEM-Akku vom Typ A mit 72 V und 50 Ah ist der Serienakku der E Ride Pro SS 3.0 und speichert 3600 Wh. Technische Eckdaten: Spannung 72 V; Kapazität 50 Ah · 3600 Wh; Kompatibilität E Ride Pro SS 3.0; Ausstattung Type A. Er dient als Ersatz für einen gealterten Akku oder als Zweitakku für lange Trainingstage; geladen wird er mit dem 72-V-Ladegerät der E Ride Pro. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie E Ride Pro SS Akku 72V 50Ah mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "E Ride Pro Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "72 V",
      "capacity": "50 Ah · 3600 Wh",
      "compatibility": "E Ride Pro SS 3.0",
      "features": "Type A"
    },
    "images": [
      "/images/products/e-ride-pro-ss-akku-72v-50ah.webp",
      "/images/products/e-ride-pro-ss-akku-72v-50ah-2.webp"
    ]
  },
  {
    "slug": "e-ride-pro-ladegeraet-72v",
    "name": "E Ride Pro SS Ladegerät 72V",
    "price": 349.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "E Ride Pro Ladegerät Preis: Ladegerät 72 V für E Ride Pro SS 3.0 & SR. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das 72-V-Ladegerät im Aluminiumgehäuse mit Lüfter lädt den Akku der E Ride Pro SS und der weiteren 72-V-Modelle der Marke. Technische Eckdaten: Spannung 72 V; Kompatibilität E Ride Pro SS 3.0 · 72 V. Es eignet sich als Ersatz oder als Zweitlader für Werkstatt und Transporter. Die passende Steckerausführung stimmen wir vor dem Versand mit Ihnen ab. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Bei E-MOTO Europe bestellen Sie E Ride Pro SS Ladegerät 72V mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Versandkostenfrei ab 199 € Bestellwert (Kleinteile & Zubehör).",
    "badge": "E Ride Pro Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Netzladegerät ohne Akku, kein Gefahrgut. Nur für Lithium-Ionen-Akkus mit passender Nennspannung verwenden und nicht unbeaufsichtigt laden.",
    "specs": {
      "voltage": "72 V",
      "compatibility": "E Ride Pro SS 3.0 · 72 V"
    },
    "images": [
      "/images/products/e-ride-pro-ladegeraet-72v.webp",
      "/images/products/e-ride-pro-ladegeraet-72v-2.webp"
    ]
  },
  {
    "slug": "segway-x260-akku-60v-32ah",
    "name": "Segway X260 Akku 60V 32Ah",
    "price": 1499.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Segway X260 Akku Preis: Ersatzakku 60 V / 32 Ah (1,92 kWh) für Segway X260. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der originale Segway Akku mit 60 V und 32 Ah versorgt die X260 mit 1,92 kWh und lässt sich für das Laden herausnehmen. Technische Eckdaten: Spannung 60 V; Kapazität 32 Ah · 1920 Wh; Kompatibilität Segway X260; BMS Überstromschutz 100 A; Ausstattung Ladezeit ca. 3–4 Std.. Ein Überstromschutz bei 100 A sichert den Akku ab, eine volle Ladung dauert 3 bis 4 Stunden (Teilenummer BB.00.0005.10). Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Segway X260 Akku 60V 32Ah mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Segway Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "60 V",
      "capacity": "32 Ah · 1920 Wh",
      "compatibility": "Segway X260",
      "bms": "Überstromschutz 100 A",
      "features": "Ladezeit ca. 3–4 Std."
    },
    "images": [
      "/images/products/segway-x260-akku-60v-32ah.webp",
      "/images/products/segway-x260-akku-60v-32ah-2.webp"
    ]
  },
  {
    "slug": "segway-x260-ladegeraet-67v-10a",
    "name": "Segway X260 Ladegerät 67,2V 10A",
    "price": 219.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Segway Dirt Bike Ladegerät Preis: Ladegerät 67,2 V / 10 A für Segway X260. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das Segway Ladegerät liefert 67,2 V bei 10 A und lädt den 60-V-Akku der X260 mit rund 700 W. Technische Eckdaten: Ausgang 67,2 V · 10 A; Leistung 700 W; Eingang 100–240 V; Kompatibilität Segway X260. Der Weitbereichseingang von 100 bis 240 V passt in ganz Europa; die Ausführung des Netzsteckers klären wir vor dem Versand mit Ihnen. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Bei E-MOTO Europe bestellen Sie Segway X260 Ladegerät 67,2V 10A mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Versandkostenfrei ab 199 € Bestellwert (Kleinteile & Zubehör).",
    "badge": "Segway Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Netzladegerät ohne Akku, kein Gefahrgut. Nur für Lithium-Ionen-Akkus mit passender Nennspannung verwenden und nicht unbeaufsichtigt laden.",
    "specs": {
      "output": "67,2 V · 10 A",
      "power": "700 W",
      "input": "100–240 V",
      "compatibility": "Segway X260"
    },
    "images": [
      "/images/products/segway-x260-ladegeraet-67v-10a.webp",
      "/images/products/segway-x260-ladegeraet-67v-10a-2.webp"
    ]
  },
  {
    "slug": "talaria-mx5-ladegeraet-72v-15a",
    "name": "Talaria MX5 / Sting Pro Ladegerät 72V 15A",
    "price": 319.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Talaria Sting Pro Ladegerät Preis: Ladegerät 72 V / 15 A für Talaria MX5 / Sting Pro. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das originale Talaria Ladegerät mit 72 V und 15 A ist das passende Gegenstück zum 72-V-Akku der MX5, die auch als Sting Pro verkauft wird. Technische Eckdaten: Spannung 72 V; Strom 15 A; Anschluss EU-Stecker; Kompatibilität Talaria MX5 / Sting Pro (TL5500) · Sting Pro L1e. Es kommt mit zweipoligem EU-Stecker und passt an die MX5/Sting Pro (TL5500) und die Sting Pro L1e; für die 60-V-Modelle Sting R und X3 ist es nicht geeignet. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Bei E-MOTO Europe bestellen Sie Talaria MX5 / Sting Pro Ladegerät 72V 15A mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Versandkostenfrei ab 199 € Bestellwert (Kleinteile & Zubehör).",
    "badge": "Talaria Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Netzladegerät ohne Akku, kein Gefahrgut. Nur für Lithium-Ionen-Akkus mit passender Nennspannung verwenden und nicht unbeaufsichtigt laden.",
    "specs": {
      "voltage": "72 V",
      "current": "15 A",
      "connector": "EU-Stecker",
      "compatibility": "Talaria MX5 / Sting Pro (TL5500) · Sting Pro L1e"
    },
    "images": [
      "/images/products/talaria-mx5-ladegeraet-72v-15a.webp",
      "/images/products/talaria-mx5-ladegeraet-72v-15a-2.webp"
    ]
  },
  {
    "slug": "talaria-komodo-akku-97v-45ah",
    "name": "Talaria Komodo Akku 97V 45Ah",
    "price": 2790.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Talaria Komodo Akku kaufen: Ersatzakku 97,2 V / 45 Ah für Talaria Komodo. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Mit 97,2 V, 45 Ah und Samsung-50S-Zellen ist dieser originale Akku der größte Energiespeicher im Talaria Programm. Technische Eckdaten: Spannung 97,2 V; Kapazität 45 Ah · 4,37 kWh; Zellen Samsung 50S; Gewicht 24,5 kg; Kompatibilität Talaria Komodo. Er speichert 4,37 kWh, wiegt 24,5 kg und wird bei der Komodo als Ersatz- oder Wechselakku eingesetzt (Teilenummer 115200295). Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Talaria Komodo Akku 97V 45Ah mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Talaria Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "97,2 V",
      "capacity": "45 Ah · 4,37 kWh",
      "cells": "Samsung 50S",
      "weight": "24,5 kg",
      "compatibility": "Talaria Komodo"
    },
    "images": [
      "/images/products/talaria-komodo-akku-97v-45ah.webp",
      "/images/products/talaria-komodo-akku-97v-45ah-2.webp"
    ]
  },
  {
    "slug": "stark-varg-ladegeraet-3-3kw",
    "name": "Stark Varg Ladegerät 3,3 kW",
    "price": 599.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Stark Varg Ladegerät: Ladegerät 3,3 kW für Stark Varg EX, MX & SM. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das 3,3-kW-Ladegerät von Stark Future ist die EU-Version (STD-CH-8000-EU) und lädt den Akku der Stark Varg an 240 V in rund 2 Stunden. Technische Eckdaten: Leistung 3,3 kW; Kompatibilität Stark Varg EX · MX 1.2 · MX 1.0 · SM; Ausstattung Ladezeit ca. 2 Std. an 240 V. Es passt zu EX, MX 1.2, MX 1.0 und SM und lässt sich im passenden Montageständer befestigen, der nicht zum Lieferumfang gehört. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Bei E-MOTO Europe bestellen Sie Stark Varg Ladegerät 3,3 kW mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Versandkostenfrei ab 199 € Bestellwert (Kleinteile & Zubehör).",
    "badge": "Stark Future Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Netzladegerät ohne Akku, kein Gefahrgut. Nur für Lithium-Ionen-Akkus mit passender Nennspannung verwenden und nicht unbeaufsichtigt laden.",
    "specs": {
      "power": "3,3 kW",
      "compatibility": "Stark Varg EX · MX 1.2 · MX 1.0 · SM",
      "features": "Ladezeit ca. 2 Std. an 240 V",
      "included": "Netzkabel und Ladekabel zum Motorrad (ohne Ständer)"
    },
    "images": [
      "/images/products/stark-varg-ladegeraet-3-3kw.webp",
      "/images/products/stark-varg-ladegeraet-3-3kw-2.webp"
    ]
  },
  {
    "slug": "zero-fx-power-pack-3-6kwh",
    "name": "Zero FX / FXS Akku Power Pack 3,6 kWh",
    "price": 3190.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Zero FX Akku Preis: Ersatzakku 3,6 kWh (Z-Force) für Zero FX & FXS. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das Z-Force Power Pack ist das wechselbare 3,6-kWh-Akkumodul für die Zero FX und FXS mit modularem Akkufach. Technische Eckdaten: Kapazität 3,6 kWh; Kompatibilität Zero FX / FXS mit modularem Akkufach; Ausstattung Z-Force Power Pack. Zwei Module zusammen verdoppeln die Kapazität auf 7,2 kWh; das zweite Modul lässt sich außerhalb des Motorrads aufbewahren und tauschen. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Zero FX / FXS Akku Power Pack 3,6 kWh mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Zero Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "capacity": "3,6 kWh",
      "compatibility": "Zero FX / FXS mit modularem Akkufach",
      "features": "Z-Force Power Pack"
    },
    "images": [
      "/images/products/zero-fx-power-pack-3-6kwh.webp",
      "/images/products/zero-fx-power-pack-3-6kwh-2.webp"
    ]
  },
  {
    "slug": "bosch-powertube-625-horizontal",
    "name": "Bosch PowerTube 625 Akku horizontal (BBP3760)",
    "price": 499.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Bosch Akku E-Bike: Ersatzakku 36 V / 625 Wh für Bosch smart system. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Bosch PowerTube 625 in horizontaler Bauform (BBP3760, EB12100011) sitzt im Unterrohr und passt zu E-Bikes mit dem Bosch smart System. Technische Eckdaten: Spannung 36 V; Kapazität 16,7 Ah · 625 Wh; Kompatibilität Bosch smart system; Abmessungen 415 × 84 × 65 mm; Gewicht 3,6 kg. Mit 415 mm Länge ist er kürzer als der PowerTube 750; prüfen Sie vor dem Kauf Einbaulage und Bauform Ihres alten Akkus. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Bosch PowerTube 625 Akku horizontal (BBP3760) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Bosch Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "36 V",
      "capacity": "16,7 Ah · 625 Wh",
      "compatibility": "Bosch smart system",
      "dimensions": "415 × 84 × 65 mm",
      "weight": "3,6 kg"
    },
    "images": [
      "/images/products/bosch-powertube-625-horizontal.webp",
      "/images/products/bosch-powertube-625-horizontal-2.webp"
    ]
  },
  {
    "slug": "bosch-powertube-750-horizontal",
    "name": "Bosch PowerTube 750 Akku horizontal (BBP3770)",
    "price": 569.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Bosch Akku für E Bikes: Ersatzakku 36 V / 750 Wh für Bosch smart system. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Bosch PowerTube 750 (BBP3770, EB1210000X) ist mit 750 Wh die große Unterrohr-Lösung für lange Touren mit dem Bosch smart System. Technische Eckdaten: Spannung 36 V; Kapazität 20,1 Ah · 750 Wh; Kompatibilität Bosch smart system; Abmessungen 484 × 84 × 65 mm; Ausstattung Montagesatz separat. Er ist 484 mm lang und für den horizontalen Einbau gedacht; mit dem Bosch 4A Charger dauert eine volle Ladung rund 6 Stunden. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Bosch PowerTube 750 Akku horizontal (BBP3770) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Bosch Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "36 V",
      "capacity": "20,1 Ah · 750 Wh",
      "compatibility": "Bosch smart system",
      "dimensions": "484 × 84 × 65 mm",
      "features": "Montagesatz separat"
    },
    "images": [
      "/images/products/bosch-powertube-750-horizontal.webp",
      "/images/products/bosch-powertube-750-horizontal-2.webp"
    ]
  },
  {
    "slug": "bosch-powerpack-545-frame",
    "name": "Bosch PowerPack 545 Frame Akku (BBP3551)",
    "price": 519.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Bosch PowerPack 545 Akku Preis: Ersatzakku 36 V / 545 Wh für Bosch smart system. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Bosch PowerPack 545 Frame (BBP3551, EB1210004M) wird außen am Rahmen eingesetzt und ist mit 3,0 kg der leichte Rahmenakku im smart System. Technische Eckdaten: Spannung 36 V; Kapazität 14,4 Ah · 545 Wh; Kompatibilität Bosch smart system; Abmessungen 338 × 93 × 81 mm; Gewicht 3,0 kg. Er lässt sich zum Laden mit einem Griff abnehmen und ist die richtige Wahl, wenn Ihr Rad bereits eine Rahmenhalterung für PowerPack-Akkus hat. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Bosch PowerPack 545 Frame Akku (BBP3551) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Bosch Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "36 V",
      "capacity": "14,4 Ah · 545 Wh",
      "compatibility": "Bosch smart system",
      "dimensions": "338 × 93 × 81 mm",
      "weight": "3,0 kg"
    },
    "images": [
      "/images/products/bosch-powerpack-545-frame.webp",
      "/images/products/bosch-powerpack-545-frame-2.webp"
    ]
  },
  {
    "slug": "bosch-powerpack-800-frame",
    "name": "Bosch PowerPack 800 Frame Akku (BBP3583)",
    "price": 735.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Bosch PowerPack 800 Akku kaufen: Ersatzakku 36 V / 800 Wh für Bosch smart system. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Bosch PowerPack 800 Frame (BBP3583, EB12100067) bringt 800 Wh in den Rahmenhalter und bietet damit am meisten Energie unter den PowerPack-Rahmenakkus im Shop. Technische Eckdaten: Spannung 36 V; Kapazität 22,2 Ah · 800 Wh; Kompatibilität Bosch smart system; Abmessungen 345 × 95 × 100 mm; Gewicht 3,99 kg. Bei 345 × 95 × 100 mm wiegt er 3,99 kg; er ist für E-Bikes mit smart System bestimmt und nicht mit dem älteren Bosch eBike-System 2 kombinierbar. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Bosch PowerPack 800 Frame Akku (BBP3583) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Bosch Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "36 V",
      "capacity": "22,2 Ah · 800 Wh",
      "compatibility": "Bosch smart system",
      "dimensions": "345 × 95 × 100 mm",
      "weight": "3,99 kg"
    },
    "images": [
      "/images/products/bosch-powerpack-800-frame.webp",
      "/images/products/bosch-powerpack-800-frame-2.webp"
    ]
  },
  {
    "slug": "bosch-powerpack-500-frame",
    "name": "Bosch PowerPack 500 Frame Akku (BBS275)",
    "price": 539.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Bosch PowerPack 500 günstig kaufen: Ersatzakku 36 V / 500 Wh für Bosch eBike system 2. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Bosch PowerPack 500 Frame (BBS275, 0275007530) versorgt ältere E-Bikes mit Bosch eBike-System 2, also Active und Performance Line ab Modelljahr 2014. Technische Eckdaten: Spannung 36 V; Kapazität 500 Wh; Kompatibilität Bosch eBike-System 2 · Active & Performance Line ab 2014. Er ersetzt einen schwachen PowerPack 300, 400 oder 500 am Rahmen; für Räder mit smart System ist stattdessen der PowerPack 545 oder 800 vorgesehen. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Bosch PowerPack 500 Frame Akku (BBS275) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Bosch Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "36 V",
      "capacity": "500 Wh",
      "compatibility": "Bosch eBike-System 2 · Active & Performance Line ab 2014"
    },
    "images": [
      "/images/products/bosch-powerpack-500-frame.webp",
      "/images/products/bosch-powerpack-500-frame-2.webp"
    ]
  },
  {
    "slug": "bosch-powermore-250",
    "name": "Bosch PowerMore 250 Akku Range Extender",
    "price": 372.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "E-Bike Range Extender kaufen: Ersatzakku Range Extender 250 Wh für Bosch smart system. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Bosch PowerMore 250 ist ein Zusatzakku für den Flaschenhalterplatz und verlängert die Reichweite kompatibler E-Bikes mit smart System um 250 Wh. Technische Eckdaten: Kapazität 250 Wh; Kompatibilität Bosch smart system; Ausstattung Range Extender. Fragen Sie vor dem Kauf nach der Freigabe für Ihr Modell, denn der Range Extender braucht einen passenden Anschluss am Rahmen und die Freigabe des Fahrradherstellers. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Bosch PowerMore 250 Akku Range Extender mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Bosch Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "capacity": "250 Wh",
      "compatibility": "Bosch smart system",
      "features": "Range Extender"
    },
    "images": [
      "/images/products/bosch-powermore-250.webp",
      "/images/products/bosch-powermore-250-2.webp"
    ]
  },
  {
    "slug": "bosch-4a-charger",
    "name": "Bosch 4A Ladegerät (BPC3400)",
    "price": 89.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Bosch E-Bike Ladegerät: Ladegerät 36 V / 4 A für Bosch smart system. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das Bosch 4A Ladegerät (BPC3400, EB12900000) ist das Standardladegerät für PowerTube-, PowerPack- und PowerMore-Akkus im smart System. Technische Eckdaten: Ausgang 36 V · 4 A; Eingang 220–240 V; Kompatibilität Bosch smart system; Gewicht 700 g. Einen PowerTube 750 lädt es in rund 6 Stunden; für Akkus des älteren Bosch eBike-Systems 2 ist es nicht geeignet, weil Stecker und System abweichen. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Bei E-MOTO Europe bestellen Sie Bosch 4A Ladegerät (BPC3400) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Versandkostenfrei ab 199 € Bestellwert (Kleinteile & Zubehör).",
    "badge": "Bosch Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Netzladegerät ohne Akku, kein Gefahrgut. Nur für Lithium-Ionen-Akkus mit passender Nennspannung verwenden und nicht unbeaufsichtigt laden.",
    "specs": {
      "output": "36 V · 4 A",
      "input": "220–240 V",
      "compatibility": "Bosch smart system",
      "weight": "700 g"
    },
    "images": [
      "/images/products/bosch-4a-charger.webp",
      "/images/products/bosch-4a-charger-2.webp"
    ]
  },
  {
    "slug": "shimano-bt-e8036-akku-630wh",
    "name": "Shimano STEPS BT-E8036 Akku 630 Wh",
    "price": 689.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Shimano 630Wh Akku Preis: Ersatzakku 36 V / 630 Wh für Shimano STEPS. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Shimano BT-E8036 ist der große Unterrohr-Akku der STEPS-Reihe und speichert 630 Wh bei 36 V und 17,5 Ah. Technische Eckdaten: Spannung 36 V; Kapazität 17,5 Ah · 630 Wh; Kompatibilität Shimano STEPS · BM-E8030 / BM-E8031; Zertifizierung IPX5; Gewicht 3,7 kg. Er sitzt in den Halterungen BM-E8030 oder BM-E8031, ist nach IPX5 gegen Strahlwasser geschützt und lädt in rund 6 Stunden, passend sind die Ladegeräte EC-E6000, EC-E6002 und EC-E8004. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Shimano STEPS BT-E8036 Akku 630 Wh mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Shimano Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "36 V",
      "capacity": "17,5 Ah · 630 Wh",
      "compatibility": "Shimano STEPS · BM-E8030 / BM-E8031",
      "certification": "IPX5",
      "weight": "3,7 kg"
    },
    "images": [
      "/images/products/shimano-bt-e8036-akku-630wh.webp",
      "/images/products/shimano-bt-e8036-akku-630wh-2.webp"
    ]
  },
  {
    "slug": "shimano-bt-e8020-akku-504wh",
    "name": "Shimano STEPS BT-E8020 Akku 504 Wh",
    "price": 429.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Shimano STEPS Akku: Ersatzakku 36 V / 504 Wh für Shimano STEPS. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Shimano BT-E8020 ist ein Unterrohr-Akku für STEPS-Räder mit der Halterung BM-E8020 und liefert 504 Wh bei 36 V und 14 Ah. Technische Eckdaten: Spannung 36 V; Kapazität 14 Ah · 504 Wh; Kompatibilität Shimano STEPS · BM-E8020; Gewicht 3,05 kg. Mit 3,05 kg ist er gut 600 g leichter als der BT-E8036; die Halterungen sind nicht untereinander tauschbar, schauen Sie deshalb auf die Nummer Ihrer Akkuhalterung. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Shimano STEPS BT-E8020 Akku 504 Wh mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Shimano Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "36 V",
      "capacity": "14 Ah · 504 Wh",
      "compatibility": "Shimano STEPS · BM-E8020",
      "weight": "3,05 kg"
    },
    "images": [
      "/images/products/shimano-bt-e8020-akku-504wh.webp",
      "/images/products/shimano-bt-e8020-akku-504wh-2.webp"
    ]
  },
  {
    "slug": "shimano-ec-e6002-ladegeraet",
    "name": "Shimano STEPS EC-E6002 Ladegerät",
    "price": 47.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Shimano STEPS Ladegerät kaufen: Ladegerät EC-E6002 für Shimano STEPS. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das kompakte Shimano EC-E6002 lädt fast die gesamte STEPS-Akkufamilie und wiegt nur 530 g, ideal für Rucksack, Büro oder Ferienwohnung. Technische Eckdaten: Kompatibilität BT-E6000 · E6001 · E6010 · E8010 · E8014 · E8016 · E8020 · E8035 · E8036; Gewicht 530 g; Ausstattung 504 Wh in ca. 7,5 Std.. Für den Akku mit 504 Wh braucht es rund 7,5 Stunden. Das Netzkabel (SM-BCC1) ist nicht enthalten und wird separat benötigt. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Bei E-MOTO Europe bestellen Sie Shimano STEPS EC-E6002 Ladegerät mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Versandkostenfrei ab 199 € Bestellwert (Kleinteile & Zubehör).",
    "badge": "Shimano Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Netzladegerät ohne Akku, kein Gefahrgut. Nur für Lithium-Ionen-Akkus mit passender Nennspannung verwenden und nicht unbeaufsichtigt laden.",
    "specs": {
      "compatibility": "BT-E6000 · E6001 · E6010 · E8010 · E8014 · E8016 · E8020 · E8035 · E8036",
      "weight": "530 g",
      "features": "504 Wh in ca. 7,5 Std."
    },
    "images": [
      "/images/products/shimano-ec-e6002-ladegeraet.webp",
      "/images/products/shimano-ec-e6002-ladegeraet-2.webp"
    ]
  },
  {
    "slug": "engwe-akku-48v-16ah-ep-2-pro-engine",
    "name": "ENGWE EP-2 Pro / Engine X / Engine Pro Akku 48V 16Ah",
    "price": 359.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "ENGWE EP-2 Pro Akku kaufen: Ersatzakku 48 V / 16 Ah für ENGWE EP-2 Pro, Engine X & Engine Pro. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Dieser ENGWE Akku mit 48 V und 16 Ah passt in drei Modelle der Marke: EP-2 Pro, Engine X und Engine Pro. Technische Eckdaten: Spannung 48 V; Kapazität 16 Ah · 768 Wh; Kompatibilität ENGWE EP-2 Pro · Engine X · Engine Pro (16 Ah); Ausstattung Ladezeit ca. 6–6,5 Std.. Gegenüber der 13-Ah-Version bietet er 768 statt 624 Wh. Geben Sie bei der Bestellung Ihr Modell und die bisherige Kapazität an, dann prüfen wir die Passform (SKU LTNNZ16A). Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ENGWE EP-2 Pro / Engine X / Engine Pro Akku 48V 16Ah mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "ENGWE Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "48 V",
      "capacity": "16 Ah · 768 Wh",
      "compatibility": "ENGWE EP-2 Pro · Engine X · Engine Pro (16 Ah)",
      "features": "Ladezeit ca. 6–6,5 Std."
    },
    "images": [
      "/images/products/engwe-akku-48v-16ah-ep-2-pro-engine.webp",
      "/images/products/engwe-akku-48v-16ah-ep-2-pro-engine-2.webp"
    ]
  },
  {
    "slug": "engwe-l20-akku-48v-13ah",
    "name": "ENGWE L20 Akku 48V 13Ah",
    "price": 299.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "ENGWE L20 Akku Preis: Ersatzakku 48 V / 13 Ah (624 Wh) für ENGWE L20. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Akku DCL20L48V13A ist der originale Energiespeicher des Kompaktrads ENGWE L20 mit 48 V, 13 Ah und 624 Wh. Technische Eckdaten: Spannung 48 V; Kapazität 13 Ah · 624 Wh; Kompatibilität ENGWE L20. Er bringt ein L20 mit nachlassender Reichweite wieder auf Werksniveau und eignet sich auch als geladene Reserve für lange Wochen im Alltag. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ENGWE L20 Akku 48V 13Ah mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "ENGWE Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "48 V",
      "capacity": "13 Ah · 624 Wh",
      "compatibility": "ENGWE L20"
    },
    "images": [
      "/images/products/engwe-l20-akku-48v-13ah.webp",
      "/images/products/engwe-l20-akku-48v-13ah-2.webp"
    ]
  },
  {
    "slug": "engwe-m20-akku-48v-13ah",
    "name": "ENGWE M20 Akku 48V 13Ah",
    "price": 269.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "ENGWE M20 Akku: Ersatzakku 48 V / 13 Ah (624 Wh) für ENGWE M20. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Akku PJM200003 für das ENGWE M20 kommt mit Equalizer, damit das Rad zwei Akkus gleichzeitig nutzen kann. Technische Eckdaten: Spannung 48 V; Kapazität 13 Ah · 624 Wh; Kompatibilität ENGWE M20; Ausstattung Ladezeit ca. 5 Std.. Mit einem zweiten 13-Ah-Pack verdoppelt sich die Kapazität des M20 auf 1248 Wh; der Equalizer gleicht dabei die Spannung beider Akkus aus. Geladen ist er in rund 5 Stunden. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ENGWE M20 Akku 48V 13Ah mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "ENGWE Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "48 V",
      "capacity": "13 Ah · 624 Wh",
      "compatibility": "ENGWE M20",
      "features": "Ladezeit ca. 5 Std.",
      "included": "Equalizer für den Zwei-Akku-Betrieb"
    },
    "images": [
      "/images/products/engwe-m20-akku-48v-13ah.webp",
      "/images/products/engwe-m20-akku-48v-13ah-2.webp"
    ]
  },
  {
    "slug": "engwe-e26-akku-48v-16ah",
    "name": "ENGWE E26 Akku 48V 16Ah",
    "price": 359.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "ENGWE E26 Akku Preis: Ersatzakku 48 V / 16 Ah (768 Wh) für ENGWE E26. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der ENGWE E26 fährt mit diesem 48-V-Akku (DCE26TC48V16A), der 16 Ah und 768 Wh für das 26-Zoll-Fatbike bereitstellt. Technische Eckdaten: Spannung 48 V; Kapazität 16 Ah · 768 Wh; Kompatibilität ENGWE E26; Ausstattung Ladezeit ca. 6–6,5 Std.. Eine volle Ladung dauert 6 bis 6,5 Stunden. Das Ladegerät gehört nicht zum Lieferumfang; nutzen Sie das vorhandene 48-V-Gerät Ihres E26. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ENGWE E26 Akku 48V 16Ah mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "ENGWE Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "48 V",
      "capacity": "16 Ah · 768 Wh",
      "compatibility": "ENGWE E26",
      "features": "Ladezeit ca. 6–6,5 Std."
    },
    "images": [
      "/images/products/engwe-e26-akku-48v-16ah.webp",
      "/images/products/engwe-e26-akku-48v-16ah-2.webp"
    ]
  },
  {
    "slug": "engwe-t14-akku-48v-10ah",
    "name": "ENGWE T14 Akku 48V 10Ah",
    "price": 199.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "ENGWE T14 Akku kaufen: Ersatzakku 48 V / 10 Ah (480 Wh) für ENGWE T14. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Klein und leicht zu wechseln: Dieser 48-V-Akku mit 10 Ah und 480 Wh ist für das 14-Zoll-Faltrad ENGWE T14 gebaut. Technische Eckdaten: Spannung 48 V; Kapazität 10 Ah · 480 Wh; Kompatibilität ENGWE T14. Ein zweiter Akku im Rucksack verlängert den Pendelweg, ohne dass das Faltrad mehr Platz braucht. Er passt nur in das T14, nicht in L20 oder M20. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ENGWE T14 Akku 48V 10Ah mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "ENGWE Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "48 V",
      "capacity": "10 Ah · 480 Wh",
      "compatibility": "ENGWE T14"
    },
    "images": [
      "/images/products/engwe-t14-akku-48v-10ah.webp",
      "/images/products/engwe-t14-akku-48v-10ah-2.webp"
    ]
  },
  {
    "slug": "engwe-ladegeraet-48v-2a",
    "name": "ENGWE Ladegerät 48V 2A",
    "price": 55.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "ENGWE 48V Ladegerät Preis: Ladegerät 48 V / 2 A für ENGWE EP-2 Pro, Engine X, M20 & L20. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das ENGWE Ladegerät mit 2 A Ladestrom und EU-Stecker gibt es passend für EP-2 Pro und Engine X oder für M20 und L20. Technische Eckdaten: Spannung 48 V; Strom 2 A; Anschluss EU-Stecker; Kompatibilität ENGWE EP-2 Pro · Engine X · M20 · L20. Die beiden Ausführungen unterscheiden sich am Ladestecker, nennen Sie uns bei der Bestellung daher Ihr ENGWE Modell. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Bei E-MOTO Europe bestellen Sie ENGWE Ladegerät 48V 2A mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Versandkostenfrei ab 199 € Bestellwert (Kleinteile & Zubehör).",
    "badge": "ENGWE Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Netzladegerät ohne Akku, kein Gefahrgut. Nur für Lithium-Ionen-Akkus mit passender Nennspannung verwenden und nicht unbeaufsichtigt laden.",
    "specs": {
      "voltage": "48 V",
      "current": "2 A",
      "connector": "EU-Stecker",
      "compatibility": "ENGWE EP-2 Pro · Engine X · M20 · L20"
    },
    "images": [
      "/images/products/engwe-ladegeraet-48v-2a.webp",
      "/images/products/engwe-ladegeraet-48v-2a-2.webp"
    ]
  },
  {
    "slug": "fiido-c11-akku-499wh",
    "name": "Fiido C11 / C11 Pro Akku 48V 499 Wh",
    "price": 267.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Fiido C11 Akku kaufen: Ersatzakku 48 V / 499,2 Wh für Fiido C11 & C11 Pro. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der 48-V-Akku mit 499,2 Wh gehört in das Citybike Fiido C11 und in das C11 Pro. Technische Eckdaten: Spannung 48 V; Kapazität 499,2 Wh; Kompatibilität Fiido C11 · C11 Pro; Anschluss DC- oder 3-Pin-Ladebuchse, je nach Baujahr. Je nach Baujahr hat das Rad eine DC-Buchse oder einen 3-Pin-Anschluss zum Laden. Nennen Sie uns bei der Bestellung Ihre Ladebuchse, damit die richtige Version kommt. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Fiido C11 / C11 Pro Akku 48V 499 Wh mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Fiido Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "48 V",
      "capacity": "499,2 Wh",
      "compatibility": "Fiido C11 · C11 Pro",
      "connector": "DC- oder 3-Pin-Ladebuchse, je nach Baujahr"
    },
    "images": [
      "/images/products/fiido-c11-akku-499wh.webp",
      "/images/products/fiido-c11-akku-499wh-2.webp"
    ]
  },
  {
    "slug": "fiido-m1-pro-akku-48v",
    "name": "Fiido M1 Pro Akku 48V",
    "price": 282.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Fiido M1 Akku Preis: Ersatzakku 48 V (MY2024 / MY2025) für Fiido M1 Pro. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Für das Fiido M1 Pro gibt es zwei Akkuversionen: eine für Räder bis Modelljahr 2024 und eine für die Version ab 2025. Technische Eckdaten: Spannung 48 V; Kompatibilität Fiido M1 Pro · Version bis 2024 oder ab 2025. Nennen Sie uns das Modelljahr oder Kaufdatum Ihres M1 Pro, dann liefern wir den passenden 48-V-Akku samt Schlüsselsatz. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Fiido M1 Pro Akku 48V mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Fiido Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "48 V",
      "compatibility": "Fiido M1 Pro · Version bis 2024 oder ab 2025"
    },
    "images": [
      "/images/products/fiido-m1-pro-akku-48v.webp",
      "/images/products/fiido-m1-pro-akku-48v-2.webp"
    ]
  },
  {
    "slug": "fiido-titan-akku-48v",
    "name": "Fiido Titan Akku 48V 14,5Ah",
    "price": 349.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Fiido Titan Akku: Ersatzakku 48 V / 14,5 Ah (696 Wh) für Fiido Titan. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Fiido Titan kann mehrere Akkus gleichzeitig tragen, und dieses Pack mit 48 V, 14,5 Ah und 696 Wh ist der Baustein dafür. Technische Eckdaten: Spannung 48 V; Kapazität 14,5 Ah · 696 Wh; Kompatibilität Fiido Titan. Nutzen Sie es als Ersatz für den Hauptakku oder als Zusatzakku für lange Touren mit Gepäck auf dem Fatbike. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Fiido Titan Akku 48V 14,5Ah mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Fiido Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "48 V",
      "capacity": "14,5 Ah · 696 Wh",
      "compatibility": "Fiido Titan"
    },
    "images": [
      "/images/products/fiido-titan-akku-48v.webp",
      "/images/products/fiido-titan-akku-48v-2.webp"
    ]
  },
  {
    "slug": "fiido-c21-air-range-extender-akku",
    "name": "Fiido C21 / C22 / Air Akku Range Extender 208,8 Wh",
    "price": 242.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Fiido C21 Akku kaufen: Ersatzakku Range Extender 208,8 Wh für Fiido C21, C22 & Air. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Range Extender von Fiido ergänzt den fest verbauten Akku von C21, C22 und Air um 208,8 Wh. Technische Eckdaten: Kapazität 208,8 Wh; Kompatibilität Fiido C21 · C22 · Air; Ausstattung Range Extender. Er sitzt am Flaschenhalterplatz und wird mit Halterung, Kabel, Schlüsseln und Schrauben geliefert, wie auf dem Produktbild zu sehen. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Fiido C21 / C22 / Air Akku Range Extender 208,8 Wh mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Fiido Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "capacity": "208,8 Wh",
      "compatibility": "Fiido C21 · C22 · Air",
      "features": "Range Extender"
    },
    "images": [
      "/images/products/fiido-c21-air-range-extender-akku.webp",
      "/images/products/fiido-c21-air-range-extender-akku-2.webp"
    ]
  },
  {
    "slug": "ado-air-akku-36v-9-6ah",
    "name": "ADO Air Akku 36V 9,6Ah",
    "price": 399.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "ADO Air 20 Akku kaufen: Ersatzakku 36 V / 9,6 Ah für ADO Air 20, Air 28 & Air Carbon. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Bei der ADO Air Serie steckt der Akku in der Sattelstütze: 36 V und 9,6 Ah aus Blueway-Zellen, erhältlich in Schwarz oder Silber. Technische Eckdaten: Spannung 36 V; Kapazität 9,6 Ah; Zellen Blueway · 10S2P · 4800 mAh; Kompatibilität ADO Air 20s · 20 Lite · 20 Pro · 28 · A28 Lite · 28 Pro · Air Carbon; Material Sattelstützen-Akku in Schwarz oder Silber. Er passt in Air 20s, 20 Lite, 20 Pro, 28, A28 Lite, 28 Pro und Air Carbon (Teilenummer 3-1102-A20A-07 schwarz, -08 silber) und wird zum Laden mitsamt der Stütze herausgezogen. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ADO Air Akku 36V 9,6Ah mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "ADO Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "36 V",
      "capacity": "9,6 Ah",
      "cells": "Blueway · 10S2P · 4800 mAh",
      "compatibility": "ADO Air 20s · 20 Lite · 20 Pro · 28 · A28 Lite · 28 Pro · Air Carbon",
      "material": "Sattelstützen-Akku in Schwarz oder Silber"
    },
    "images": [
      "/images/products/ado-air-akku-36v-9-6ah.webp",
      "/images/products/ado-air-akku-36v-9-6ah-2.webp"
    ]
  },
  {
    "slug": "himiway-zebra-d5-akku-48v-20ah",
    "name": "Himiway Zebra / D5 Akku 48V 20Ah",
    "price": 599.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Himiway D5 Akku kaufen: Ersatzakku 48 V / 20 Ah (960 Wh) für Himiway Zebra & D5. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Mit 960 Wh ist der Akku des Himiway Zebra (D5) einer der größten Fatbike-Akkus im Shop, bestückt mit Zellen von Samsung oder LG. Technische Eckdaten: Spannung 48 V; Kapazität 20 Ah · 960 Wh; Kompatibilität Himiway D5 · D5 ST · Zebra · Zebra ST; Zellen Samsung / LG; Gewicht ca. 5,4 kg. Er passt in D5, D5 ST, Zebra und Zebra ST, wiegt rund 5,4 kg und ist in 6 bis 7 Stunden geladen. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Himiway Zebra / D5 Akku 48V 20Ah mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Himiway Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "48 V",
      "capacity": "20 Ah · 960 Wh",
      "compatibility": "Himiway D5 · D5 ST · Zebra · Zebra ST",
      "cells": "Samsung / LG",
      "weight": "ca. 5,4 kg",
      "features": "Ladezeit ca. 6–7 Std."
    },
    "images": [
      "/images/products/himiway-zebra-d5-akku-48v-20ah.webp",
      "/images/products/himiway-zebra-d5-akku-48v-20ah-2.webp"
    ]
  },
  {
    "slug": "himiway-cruiser-akku-48v-17-5ah",
    "name": "Himiway Cruiser / D3 Akku 48V 17,5Ah",
    "price": 569.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "Himiway D3 Akku kaufen: Ersatzakku 48 V / 17,5 Ah (840 Wh) für Himiway Cruiser & D3. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Himiway Cruiser, auch als D3 geführt, nutzt diesen Akku mit 48 V, 17,5 Ah und 840 Wh in beiden Rahmenformen. Technische Eckdaten: Spannung 48 V; Kapazität 17,5 Ah · 840 Wh; Kompatibilität Himiway D3 · D3 ST · Cruiser · Cruiser ST; Gewicht ca. 5,2 kg. Er passt in Cruiser, Cruiser ST, D3 und D3 ST, wiegt rund 5,2 kg und lässt sich abschließen und herausnehmen; mit dem Zebra-Akku ist er nicht austauschbar. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Himiway Cruiser / D3 Akku 48V 17,5Ah mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Himiway Original",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung.",
    "specs": {
      "voltage": "48 V",
      "capacity": "17,5 Ah · 840 Wh",
      "compatibility": "Himiway D3 · D3 ST · Cruiser · Cruiser ST",
      "weight": "ca. 5,2 kg"
    },
    "images": [
      "/images/products/himiway-cruiser-akku-48v-17-5ah.webp",
      "/images/products/himiway-cruiser-akku-48v-17-5ah-2.webp"
    ]
  },
  {
    "slug": "e-bike-ladegeraet-58-8v-52v-akku",
    "name": "E-Bike Ladegerät 58,8V für 52V Akkus (DC 5521)",
    "price": 59.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "52V Ladegerät Preis: Ladegerät 58,8 V für Li-ion 52 V (14S). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das Ladegerät mit 58,8 V Ladeschlussspannung ist für 52-V-Akkus mit 14 Zellen in Reihe gemacht und hat einen DC-5521-Rundstecker. Technische Eckdaten: Ausgang 58,8 V; Anschluss DC 5521; Kompatibilität Li-ion 52 V (14S). Es dient als Ersatz- oder Zweitgerät, zum Beispiel für den 52-V-Akku aus unserem Shop; ein Lader für 48-V-Akkus lädt ein 52-V-Pack nicht voll. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Bei E-MOTO Europe bestellen Sie E-Bike Ladegerät 58,8V für 52V Akkus (DC 5521) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Versandkostenfrei ab 199 € Bestellwert (Kleinteile & Zubehör).",
    "badge": "DC 5521",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Netzladegerät ohne Akku, kein Gefahrgut. Nur für Lithium-Ionen-Akkus mit passender Nennspannung verwenden und nicht unbeaufsichtigt laden.",
    "specs": {
      "output": "58,8 V",
      "connector": "DC 5521",
      "compatibility": "Li-ion 52 V (14S)"
    },
    "images": [
      "/images/products/e-bike-ladegeraet-58-8v-52v-akku.webp",
      "/images/products/e-bike-ladegeraet-58-8v-52v-akku-2.webp"
    ]
  },
  {
    "slug": "ladegeraet-67-2v-3a-60v-akku",
    "name": "Ladegerät 67,2V 3A für 60V Akkus (DC 5521)",
    "price": 59.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "60V 3A Ladegerät Preis: Ladegerät 67,2 V / 3 A für Li-ion 60 V (16S). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "67,2 V Ladeschlussspannung und 3 A Ladestrom machen dieses Gerät zum passenden Lader für 60-V-Akkus mit 16 Zellen in Reihe. Technische Eckdaten: Ausgang 67,2 V · 3 A; Anschluss DC 5521; Kompatibilität Li-ion 60 V (16S). Einen 60-V-Akku mit 28 Ah lädt es rechnerisch in gut 9 Stunden; vergleichen Sie vor dem Kauf Spannung und Stecker mit dem Typenschild Ihres alten Geräts. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Bei E-MOTO Europe bestellen Sie Ladegerät 67,2V 3A für 60V Akkus (DC 5521) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Versandkostenfrei ab 199 € Bestellwert (Kleinteile & Zubehör).",
    "badge": "DC 5521",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Netzladegerät ohne Akku, kein Gefahrgut. Nur für Lithium-Ionen-Akkus mit passender Nennspannung verwenden und nicht unbeaufsichtigt laden.",
    "specs": {
      "output": "67,2 V · 3 A",
      "connector": "DC 5521",
      "compatibility": "Li-ion 60 V (16S)"
    },
    "images": [
      "/images/products/ladegeraet-67-2v-3a-60v-akku.webp",
      "/images/products/ladegeraet-67-2v-3a-60v-akku-2.webp"
    ]
  },
  {
    "slug": "e-bike-akku-48v-13ah-unterrohr",
    "name": "E-Bike Akku 48V 13Ah Unterrohr (624 Wh)",
    "price": 249.0,
    "category": "akkus-ladetechnik",
    "categoryName": "Akkus & Ladetechnik (ADR 9)",
    "shortDescription": "48V 13Ah Akku kaufen: Unterrohr-Akku 624 Wh für 48-V-Antriebe bis 1000 W. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der günstige Einstieg in den Selbstumbau: ein Unterrohr-Akku mit 48 V, 13 Ah und 624 Wh für Antriebe von 250 bis 1000 W. Technische Eckdaten: Spannung 48 V (Ladeschluss 54,6 V, Abschaltung 36,4 V); Kapazität 13 Ah · 624 Wh; Zellen 18650 · 13S5P · 2500 mAh; BMS 25 A Dauer; Anschluss Anderson. Das BMS liefert 25 A Dauerstrom, das Gehäuse ist nach IP65 geschützt und geladen wird mit maximal 3 A; für stärkere 1500-W-Antriebe ist unser 48-V-Akku mit 20 Ah die bessere Wahl. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Eine Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) hängt von der gewählten Konfiguration ab. Bei E-MOTO Europe bestellen Sie E-Bike Akku 48V 13Ah Unterrohr (624 Wh) mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "48V · 624 Wh",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung. Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur bei entsprechender Konfiguration. Leistungsstärkere Konfigurationen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "voltage": "48 V (Ladeschluss 54,6 V, Abschaltung 36,4 V)",
      "capacity": "13 Ah · 624 Wh",
      "cells": "18650 · 13S5P · 2500 mAh",
      "bms": "25 A Dauer",
      "connector": "Anderson",
      "dimensions": "458 × 65 × 104 mm",
      "weight": "4,25 kg",
      "included": "Ladegerät 54,6 V / 2 A"
    },
    "images": [
      "/images/products/e-bike-akku-48v-13ah-unterrohr.webp",
      "/images/products/e-bike-akku-48v-13ah-unterrohr-2.webp"
    ]
  },
  {
    "slug": "alpinestars-sm5-solid-helmet",
    "name": "Alpinestars SM5 Solid Helmet",
    "price": 249.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Alpinestars SM5 Helm kaufen: Motocross-Helm mit ECE 22.06 & 5-D EPS. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Alpinestars SM5 Solid ist der Einstieg in die Motocross-Helme der Marke: einfarbig mattschwarz, mit dem Schnitt der größeren Modelle. Technische Eckdaten: Zertifizierung ECE 22.06; Material Thermogespritztes Polymer; Ausstattung EPS mit 5 Dichten, Größen XS–2XL. Fünf EPS-Dichten nehmen leichte und harte Stöße unterschiedlich auf, die Schale besteht aus thermogespritztem Polymer. So eignet er sich für erste Runden auf der Strecke ebenso wie für den Trail. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Alpinestars SM5 Solid Helmet mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Alpinestars",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "certification": "ECE 22.06",
      "material": "Thermogespritztes Polymer",
      "features": "EPS mit 5 Dichten, Größen XS–2XL"
    },
    "images": [
      "/images/products/alpinestars-sm5-solid-helmet.webp",
      "/images/products/alpinestars-sm5-solid-helmet-2.webp"
    ]
  },
  {
    "slug": "airoh-twist-3-helmet",
    "name": "Airoh Twist 3 Helmet",
    "price": 209.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Airoh Twist 3 Helm Preis: Motocross-Helm mit ECE 22.06, 1380 g & DD. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Airoh Twist 3 wiegt nur rund 1380 g und bleibt damit auch bei langen Stints angenehm im Nacken. Technische Eckdaten: Zertifizierung ECE 22.06; Material HRT-Thermoplast, 2 Schalengrößen; Gewicht 1380 g ± 50 g; Ausstattung Doppel-D-Verschluss, Notfall-Polsterentnahme (AEFR). Zwei Schalengrößen halten ihn kompakt, die Wangenpolster lassen sich nach einem Sturz von Helfern herausziehen, und im Innenraum ist Platz für ein Bluetooth-Gerät vorbereitet. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Airoh Twist 3 Helmet mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Airoh",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "certification": "ECE 22.06",
      "material": "HRT-Thermoplast, 2 Schalengrößen",
      "weight": "1380 g ± 50 g",
      "features": "Doppel-D-Verschluss, Notfall-Polsterentnahme (AEFR)"
    },
    "images": [
      "/images/products/airoh-twist-3-helmet.webp",
      "/images/products/airoh-twist-3-helmet-2.webp"
    ]
  },
  {
    "slug": "bell-mx-10-mips-helmet",
    "name": "Bell MX-10 MIPS Helmet",
    "price": 199.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Bell Helm: Motocross-Helm mit MIPS, ECE 22.06 & 1300 g. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Bell MX-10 MIPS verbindet eine Polycarbonatschale mit dem MIPS-System, das Drehkräfte bei schrägen Stößen verringern soll. Technische Eckdaten: Zertifizierung ECE 22.06; Material Polycarbonat; Gewicht 1300 g; Ausstattung MIPS, Flying-Bridge-Visier, Größen XS–XXL. Das Flying-Bridge-Visier und die Belüftungskanäle führen Luft über den Kopf; das ausziehbare Innenfutter hält den Helm nach staubigen Tagen frisch. Mit rund 1300 g zählt er zu den leichten Helmen dieser Preisklasse. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Bell MX-10 MIPS Helmet mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Bell",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "certification": "ECE 22.06",
      "material": "Polycarbonat",
      "weight": "1300 g",
      "features": "MIPS, Flying-Bridge-Visier, Größen XS–XXL"
    },
    "images": [
      "/images/products/bell-mx-10-mips-helmet.webp",
      "/images/products/bell-mx-10-mips-helmet-2.webp"
    ]
  },
  {
    "slug": "oneal-3srs-solid-helmet",
    "name": "O'Neal 3SRS Solid Helmet",
    "price": 149.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "O'Neal Helm: Motocross-Helm mit ECE 22.06 & 1320 g. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der O'Neal 3SRS Solid ist ein preiswerter Erwachsenenhelm mit aktueller ECE-22.06-Zulassung in schlichtem Mattschwarz. Technische Eckdaten: Zertifizierung ECE 22.06; Material ABS, 2 Schalen- und 2 EPS-Größen; Gewicht 1320 g ± 50 g; Ausstattung Doppel-D-Verschluss, Airflaps-kompatibel. Zwei Schalen- und zwei EPS-Größen sorgen für guten Sitz, der Doppel-D-Verschluss ist renntauglich und die O'Neal Airflaps gegen Brillenbeschlag lassen sich nachrüsten. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie O'Neal 3SRS Solid Helmet mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "O'Neal",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "certification": "ECE 22.06",
      "material": "ABS, 2 Schalen- und 2 EPS-Größen",
      "weight": "1320 g ± 50 g",
      "features": "Doppel-D-Verschluss, Airflaps-kompatibel"
    },
    "images": [
      "/images/products/oneal-3srs-solid-helmet.webp",
      "/images/products/oneal-3srs-solid-helmet-2.webp"
    ]
  },
  {
    "slug": "fox-v1-youth-helmet",
    "name": "Fox V1 Youth Helmet",
    "price": 199.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Kinder Crosshelm: Motocross-Helm für Kinder mit MIPS & ECE 22.06. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Der Fox V1 Youth ist die Kinderversion des V1 und damit der passende Helm für junge Fahrer auf Kinder-E-Motos und kleinen Dirt Bikes. Technische Eckdaten: Zertifizierung ECE 22.06 / DOT; Material Polycarbonat; Ausstattung MIPS, Visier mit Sollbruchstelle. MIPS ist ab Werk verbaut und das Visier löst sich bei einem Sturz, um Drehkräfte zu begrenzen. Messen Sie den Kopfumfang, bevor Sie bestellen, und kaufen Sie nicht auf Zuwachs. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Fox V1 Youth Helmet mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Fox Racing",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "certification": "ECE 22.06 / DOT",
      "material": "Polycarbonat",
      "features": "MIPS, Visier mit Sollbruchstelle"
    },
    "images": [
      "/images/products/fox-v1-youth-helmet.webp",
      "/images/products/fox-v1-youth-helmet-2.webp"
    ]
  },
  {
    "slug": "leatt-moto-3-5-junior-helmet-kit",
    "name": "Leatt Moto 3.5 Junior Helmet Kit",
    "price": 229.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Leatt Helm: Motocross-Helm für Kinder mit Vizion 3.5 & ECE 22.06. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Im Leatt Moto 3.5 Junior Kit stecken Helm und Brille Vizion 3.5 in einem Karton, farblich aufeinander abgestimmt in Rot. Technische Eckdaten: Zertifizierung ECE 22.06 / DOT; Ausstattung 360°-Turbine-Technologie, Größen S / M / L. Kleine Turbinen aus Leatts 360°-Turbine-Technologie sitzen in der Schale und sollen Stoß- und Drehkräfte verringern. Für Eltern heißt das: ein Kauf, eine Passform, kein Rätseln über die passende Brille. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Leatt Moto 3.5 Junior Helmet Kit mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Leatt",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "certification": "ECE 22.06 / DOT",
      "features": "360°-Turbine-Technologie, Größen S / M / L",
      "included": "Helm und Brille Vizion 3.5"
    },
    "images": [
      "/images/products/leatt-moto-3-5-junior-helmet-kit.webp",
      "/images/products/leatt-moto-3-5-junior-helmet-kit-2.webp"
    ]
  },
  {
    "slug": "fox-main-core-goggle",
    "name": "Fox Main Core Goggle",
    "price": 34.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Crossbrille kaufen: Motocross-Brille mit Lexan & EN 1938:2010. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Die Fox Main Core ist die unkomplizierte Alltagsbrille für Training und Trail, hier in Schwarz mit klarer Scheibe. Technische Eckdaten: Zertifizierung EN 1938:2010; Material Lexan; Ausstattung VLS-Wechselscheibe, dreilagiger Gesichtsschaum. Die Lexan-Scheibe lässt sich über das VLS-System wechseln und der dreilagige Schaum nimmt Schweiß auf. Sie erfüllt EN 1938:2010 und passt in übliche Motocross-Helme. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Fox Main Core Goggle mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Fox Racing",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "certification": "EN 1938:2010",
      "material": "Lexan",
      "features": "VLS-Wechselscheibe, dreilagiger Gesichtsschaum"
    },
    "images": [
      "/images/products/fox-main-core-goggle.webp",
      "/images/products/fox-main-core-goggle-2.webp"
    ]
  },
  {
    "slug": "fox-youth-main-goggle",
    "name": "Fox Youth Main Goggle",
    "price": 29.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Kinder Crossbrille kaufen: Motocross-Brille für Kinder von 4 bis 14 Jahren, EN 1938:2010. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Leuchtend gelb und kleiner geschnitten: Die Fox Youth Main ist für schmalere Kindergesichter gemacht und passt zum Fox V1 Youth Helm. Technische Eckdaten: Zertifizierung EN 1938:2010; Einsatz Kinder von 4 bis 14 Jahren. Das Band ist verstellbar und die klare Scheibe lässt sich ersetzen, wenn sie nach vielen Runden verkratzt ist. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Fox Youth Main Goggle mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Fox Racing",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "certification": "EN 1938:2010",
      "usage": "Kinder von 4 bis 14 Jahren"
    },
    "images": [
      "/images/products/fox-youth-main-goggle.webp",
      "/images/products/fox-youth-main-goggle-2.webp"
    ]
  },
  {
    "slug": "leatt-velocity-4-5-iriz-goggle",
    "name": "Leatt Velocity 4.5 Iriz Goggle",
    "price": 79.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Leatt Brille: Motocross-Brille mit Iriz, 170° & EN 1938:2010. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Die Leatt Velocity 4.5 Iriz bringt eine verspiegelte Doppelscheibe mit Anti-Fog-Innenseite und 170° Sichtfeld auf die Strecke. Technische Eckdaten: Zertifizierung EN 1938:2010 · ANSI Z87.1; Ausstattung Doppelscheibe mit Anti-Fog, 170° Sichtfeld, Band 40 mm. Leatt prüft die Scheibe nach dem ballistischen Standard für Schutzbrillen (ANSI Z87.1), dazu kommt die EN 1938:2010. Das 40-mm-Band mit Silikon hält am Helm. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Leatt Velocity 4.5 Iriz Goggle mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Leatt",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "certification": "EN 1938:2010 · ANSI Z87.1",
      "features": "Doppelscheibe mit Anti-Fog, 170° Sichtfeld, Band 40 mm"
    },
    "images": [
      "/images/products/leatt-velocity-4-5-iriz-goggle.webp",
      "/images/products/leatt-velocity-4-5-iriz-goggle-2.webp"
    ]
  },
  {
    "slug": "leatt-velocity-6-5-iriz-goggle",
    "name": "Leatt Velocity 6.5 Iriz Goggle",
    "price": 129.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Leatt Velocity 6.5 Brille Preis: Motocross-Brille mit Iriz, Roll-Off & EN 1938. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Die Leatt Velocity 6.5 Iriz ist die Rennbrille der Serie: Doppelscheibe, dreilagiger Schaum und vorbereitete Aufnahme für ein Roll-Off-System. Technische Eckdaten: Zertifizierung EN 1938 · ANSI Z87.1-2015; Ausstattung Doppelscheibe, dreilagiger Schaum, Roll-Off-fähig. Wer im Schlamm fährt, rüstet das Roll-Off-Set nach und zieht einfach eine frische Folie vor. Gegenüber der 4.5 ist sie die Version für Fahrer, die Rennen fahren. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Leatt Velocity 6.5 Iriz Goggle mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Leatt",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "certification": "EN 1938 · ANSI Z87.1-2015",
      "features": "Doppelscheibe, dreilagiger Schaum, Roll-Off-fähig"
    },
    "images": [
      "/images/products/leatt-velocity-6-5-iriz-goggle.webp",
      "/images/products/leatt-velocity-6-5-iriz-goggle-2.webp"
    ]
  },
  {
    "slug": "alpinestars-vision-5-goggle",
    "name": "Alpinestars Vision 5 Goggle",
    "price": 54.0,
    "category": "sicherheitsausruestung",
    "categoryName": "Sicherheitsausrüstung & Zubehör",
    "shortDescription": "Alpinestars Vision 5 Brille kaufen: Motocross-Brille mit Anti-Fog & 100 % UVA. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Die Alpinestars Vision 5 in der Farbe Hone Rot/Weiß sitzt dank flexiblem Polyflex-Rahmen auch in engen Helmöffnungen. Technische Eckdaten: Material Polyflex-Rahmen; Ausstattung Anti-Fog-Scheibe mit 100 % UVA-Schutz, 17-mm-Schaum, Band 45 mm. 17 mm Schaum dichten gegen Staub ab, das 45-mm-Band trägt innen Silikon. Farblich passt sie zu roten Protektoren und zum SM5 Helm. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Größen und Farbvarianten stimmen wir vor dem Versand mit Ihnen ab. Schutzausrüstung ersetzt keine sichere Fahrweise. Bei E-MOTO Europe bestellen Sie Alpinestars Vision 5 Goggle mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Alpinestars",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Schutzausrüstung – Größenauswahl und Eignung vor dem Kauf prüfen.",
    "specs": {
      "material": "Polyflex-Rahmen",
      "features": "Anti-Fog-Scheibe mit 100 % UVA-Schutz, 17-mm-Schaum, Band 45 mm"
    },
    "images": [
      "/images/products/alpinestars-vision-5-goggle.webp",
      "/images/products/alpinestars-vision-5-goggle-2.webp"
    ]
  },
  {
    "slug": "revvi-16-plus-kids-e-bike",
    "name": "Revvi 16\" Plus Kids E-Bike",
    "price": 799.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Elektro Kinder Motorrad: leichtes 16-Zoll-E-Bike für Kinder bis 50 kg, nur für Privatgelände. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das Revvi 16 Plus ist ein leichtes Kinder-E-Bike mit Drehgriff und drei einstellbaren Geschwindigkeitsstufen für die ersten Runden auf Hof, Wiese und privater Strecke. Technische Eckdaten: Akku 36 V, herausnehmbar; Typ / Rahmen Aluminium; Bremsen Scheibenbremse hinten; Räder 16\"; Einsatz Fahrergewicht bis 50 kg. Eltern wählen die Stufe passend zum Können, der Akku reicht für bis zu eine Stunde Fahrzeit und lässt sich zum Laden herausnehmen. Der Sattel ist höhenverstellbar. Fahren Sie nur mit Helm, Handschuhen und Aufsicht. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Revvi 16\" Plus Kids E-Bike mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Revvi",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "battery": "36 V, herausnehmbar",
      "frame": "Aluminium",
      "brakes": "Scheibenbremse hinten",
      "rim": "16\"",
      "usage": "Fahrergewicht bis 50 kg"
    },
    "images": [
      "/images/products/revvi-16-plus-kids-e-bike.webp",
      "/images/products/revvi-16-plus-kids-e-bike-2.webp"
    ]
  },
  {
    "slug": "revvi-18-kids-e-bike",
    "name": "Revvi 18\" Kids E-Bike",
    "price": 1249.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Revvi: vollgefedertes 18-Zoll-E-Bike für Kinder von 8 bis 12 Jahren, Off-Road only. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Für Kinder von 8 bis 12 Jahren, denen das 16-Zoll-Rad zu klein wird, bringt das Revvi 18 einen bürstenlosen 500-W-Motor und Federung vorn und hinten mit. Technische Eckdaten: Leistung 500 W; Akku 36 V; Höchstgeschwindigkeit 15 / 21,5 / 32 km/h (3 Stufen); Bremsen Hydraulische Scheibenbremsen; Räder 18\". Je nach Stufe fährt es bis zu 1 Stunde 20 Minuten und ist nach etwa 1 Stunde 50 Minuten geladen. Klappbare Fußrasten im MX-Stil und verstellbare Bremshebel erleichtern den Umstieg auf ein größeres Bike. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Revvi 18\" Kids E-Bike mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Revvi",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "500 W",
      "battery": "36 V",
      "topSpeed": "15 / 21,5 / 32 km/h (3 Stufen)",
      "brakes": "Hydraulische Scheibenbremsen",
      "rim": "18\"",
      "usage": "Kinder von 8 bis 12 Jahren"
    },
    "images": [
      "/images/products/revvi-18-kids-e-bike.webp",
      "/images/products/revvi-18-kids-e-bike-2.webp"
    ]
  },
  {
    "slug": "revvi-20-plus-kids-e-bike",
    "name": "Revvi 20\" Plus Kids E-Bike",
    "price": 1699.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Elektro Motorrad Kinder ab 12 Jahre: 48-V-Offroad-Bike für junge Fahrer bis 75 kg, nur für Privatgelände. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das Revvi 20 Plus ist mit 48 V, 1500 W Spitzenleistung und 132 Nm das stärkste 20-Zoll-Rad der Marke für fortgeschrittene junge Fahrer. Technische Eckdaten: Leistung 1000 W / 1500 W Peak; Drehmoment 132 Nm; Akku 48 V / 15 Ah; Höchstgeschwindigkeit 22 / 32 / 43 km/h; Gewicht 28 kg. Vorn arbeitet eine einstellbare EXHO-Luftgabel, hinten ein Fastace-Federbein mit Zug- und Druckstufe. Der Akku sitzt geschützt im Rahmen und ist in etwa einer Minute getauscht; geladen wird er auf Wunsch direkt am Rad. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Revvi 20\" Plus Kids E-Bike mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Revvi",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "1000 W / 1500 W Peak",
      "torque": "132 Nm",
      "battery": "48 V / 15 Ah",
      "topSpeed": "22 / 32 / 43 km/h",
      "weight": "28 kg",
      "brakes": "Hydraulische Scheibenbremsen",
      "rim": "20\"",
      "usage": "Fahrergewicht bis 75 kg"
    },
    "images": [
      "/images/products/revvi-20-plus-kids-e-bike.webp",
      "/images/products/revvi-20-plus-kids-e-bike-2.webp"
    ]
  },
  {
    "slug": "strike-shadow-48v-kids-dirt-bike",
    "name": "Strike Shadow 48V Kids Dirt Bike",
    "price": 2190.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Elektro Dirt Bike Kinder kaufen: 3000-W-Dirt-Bike für Jugendliche und kleinere Fahrer, Off-Road only. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Die Strike Shadow 48V ist die Einstiegsversion der Shadow Baureihe: niedriger Sitz, kleine Räder und 3000 W Spitzenleistung für Jugendliche und kleinere Erwachsene. Technische Eckdaten: Leistung 3000 W Peak; Akku 48 V / 23,4 Ah; Höchstgeschwindigkeit 53–56 km/h; Controller 48 V / 70 A; Fahrwerk Hydraulische Gabel und Federbein. Die Höchstgeschwindigkeit lässt sich für weniger geübte Fahrer herunterregeln. Kraft überträgt eine robuste 420er-Kette, das EM06-Display zeigt Tempo und Akkustand. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Strike Shadow 48V Kids Dirt Bike mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Strike Cycles",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "3000 W Peak",
      "battery": "48 V / 23,4 Ah",
      "topSpeed": "53–56 km/h",
      "controller": "48 V / 70 A",
      "suspension": "Hydraulische Gabel und Federbein",
      "rim": "14\" / 12\"",
      "included": "Ladegerät 48 V / 6 A"
    },
    "images": [
      "/images/products/strike-shadow-48v-kids-dirt-bike.webp",
      "/images/products/strike-shadow-48v-kids-dirt-bike-2.webp"
    ]
  },
  {
    "slug": "strike-shadow-sx-60v-pit-bike",
    "name": "Strike Shadow SX 60V Pit Bike",
    "price": 2690.0,
    "category": "komplette-e-motos",
    "categoryName": "Komplette E-Motos & Dirt Bikes",
    "shortDescription": "Strike Shadow SX Preis: 60-V-Pit-Bike mit 5000 W für Strecke und Privatgelände, Off-Road only. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Die Strike Shadow SX füllt die Lücke zwischen Kinder-Dirt-Bike und ausgewachsener E-Cross: 60 V, 5000 W Spitze und größere 17/14-Zoll-Räder. Technische Eckdaten: Leistung 5000 W Peak; Akku 60 V / 27 Ah; Höchstgeschwindigkeit bis 80 km/h; Controller 60 V / 70 A; Fahrwerk Hydraulische Gabel und Federbein. Wer mehr will, findet bei uns auch die Shadow mit 72 V und 7 kW. Die SX bleibt leichter zu beherrschen und eignet sich für Pit-Bike-Strecken, Trainingsgelände und den eigenen Hof. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Strike Shadow SX 60V Pit Bike mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Strike Cycles",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "5000 W Peak",
      "battery": "60 V / 27 Ah",
      "topSpeed": "bis 80 km/h",
      "controller": "60 V / 70 A",
      "suspension": "Hydraulische Gabel und Federbein",
      "rim": "70/100-17 · 90/100-14",
      "included": "Ladegerät 60 V / 6 A"
    },
    "images": [
      "/images/products/strike-shadow-sx-60v-pit-bike.webp",
      "/images/products/strike-shadow-sx-60v-pit-bike-2.webp"
    ]
  },
  {
    "slug": "cube-nuroad-hybrid",
    "name": "Cube Nuroad Hybrid C:62 SLX 400X FE",
    "price": 5049.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Gravel Bike E-Bike: Carbon-Gravel-E-Bike mit Bosch SX Motor und nur 14,9 kg. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das Cube Nuroad Hybrid ist ein Gravel-E-Bike mit C:62-SLX-Carbonrahmen, das mit 14,9 kg fast wie ein unmotorisiertes Rennrad fährt. Technische Eckdaten: Motor Bosch Performance SX; Drehmoment 60 Nm; Akku 400 Wh; Höchstgeschwindigkeit 25 km/h; Gewicht 14,9 kg. Der Bosch Performance SX unterstützt mit 60 Nm bis 25 km/h und schaltet darüber leise ab. Die Ausstattung FE bringt Schutzbleche und Licht für den Weg zur Arbeit mit, geschaltet wird elektronisch mit Shimano GRX Di2. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Cube Nuroad Hybrid C:62 SLX 400X FE mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Cube",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "motor": "Bosch Performance SX",
      "torque": "60 Nm",
      "battery": "400 Wh",
      "topSpeed": "25 km/h",
      "weight": "14,9 kg",
      "frame": "Carbon",
      "features": "Shimano GRX Di2"
    },
    "images": [
      "/images/products/cube-nuroad-hybrid.webp",
      "/images/products/cube-nuroad-hybrid-2.webp"
    ]
  },
  {
    "slug": "engwe-n1-pro",
    "name": "ENGWE N1 Pro",
    "price": 1599.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Carbon E-Bike kaufen: Carbon-Citybike mit 250-W-Mittelmotor, 80 Nm und 19 kg. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das ENGWE N1 Pro kombiniert Carbonrahmen und Ananda Mittelmotor mit 250 W und 80 Nm in einem Citybike, das nur 19 kg wiegt. Technische Eckdaten: Leistung 250 W; Drehmoment 80 Nm; Akku 36 V · 10 Ah · 360 Wh; Reichweite bis 100 km; Höchstgeschwindigkeit 25 km/h. Der Akku mit 36 V und 360 Wh ist in 1,5 bis 2 Stunden wieder voll. Der Hersteller nennt eine Körpergröße von 165 bis 189 cm und 120 kg Zuladung; geschaltet wird mit sieben Shimano-Gängen. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie ENGWE N1 Pro mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "ENGWE",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "80 Nm",
      "battery": "36 V · 10 Ah · 360 Wh",
      "range": "bis 100 km",
      "topSpeed": "25 km/h",
      "weight": "19 kg",
      "frame": "Carbon",
      "brakes": "Hydraulische Scheibenbremsen",
      "rim": "700 × 42C"
    },
    "images": [
      "/images/products/engwe-n1-pro.webp",
      "/images/products/engwe-n1-pro-2.webp"
    ]
  },
  {
    "slug": "fiido-c11-pro",
    "name": "Fiido C11 Pro",
    "price": 1099.0,
    "category": "e-bikes-pedelecs",
    "categoryName": "E-Bikes & Pedelecs",
    "shortDescription": "Fiido C11 Pro E-Bike: Citybike mit tiefem Einstieg, 250 W und bis zu 104 km Reichweite. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Das Fiido C11 Pro ist ein Citybike mit tiefem Einstieg, dessen Mivice Drehmomentsensor die Unterstützung an den Tretdruck anpasst. Technische Eckdaten: Leistung 250 W; Drehmoment 55 Nm; Akku 48 V · 499,2 Wh; Reichweite bis 104 km; Höchstgeschwindigkeit 25 km/h. Gegenüber dem C11 kommt das Pro mit hydraulischen Scheibenbremsen und Drehmomentsensor. Es ist nach IP54 geschützt, trägt 120 kg und passt laut Hersteller Fahrern von 155 bis 195 cm. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Fiido C11 Pro mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT).",
    "badge": "Fiido",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur für die entsprechende EU-Ausführung. Leistungsstärkere Ausführungen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "55 Nm",
      "battery": "48 V · 499,2 Wh",
      "range": "bis 104 km",
      "topSpeed": "25 km/h",
      "weight": "24,5 kg",
      "frame": "City",
      "brakes": "Hydraulische Scheibenbremsen",
      "sensor": "Drehmomentsensor"
    },
    "images": [
      "/images/products/fiido-c11-pro.webp",
      "/images/products/fiido-c11-pro-2.webp"
    ]
  },
  {
    "slug": "bafang-bbs01-36v-kit-mit-akku",
    "name": "Bafang BBS01 Umbausatz 36V mit Akku 20Ah",
    "price": 898.0,
    "category": "e-bike-umbausaetze",
    "categoryName": "E-Bike Umbausätze & Motoren",
    "shortDescription": "E-Bike Umbausatz 250W kaufen: Mittelmotor-Umbausatz 250 W mit passendem 36-V-Akku (720 Wh). Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Dieses Paket bringt alles für den Umbau eines normalen Fahrrads mit: den Bafang BBS01 Mittelmotor und unseren 36-V-Unterrohr-Akku mit 20 Ah und LG-M50L-Zellen. Technische Eckdaten: Leistung 250 W; Drehmoment 80 Nm; Spannung 36 V; Akku LG M50L · 20 Ah · 720 Wh; Motor Mittelmotor. Motor und Akku sind aufeinander abgestimmt, das 42-V-Ladegerät und die Halteschiene mit XT60-Kabel gehören dazu. Prüfen Sie vor dem Kauf Tretlagerbreite und Platz im Rahmendreieck; bei der Auswahl helfen wir Ihnen gern. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Eine Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) hängt von der gewählten Konfiguration ab. Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Bafang BBS01 Umbausatz 36V mit Akku 20Ah mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Bafang + 720 Wh",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung. Pedelec-Einstufung nach EN 15194:2017+A1:2024 (250W, 25 km/h) nur bei entsprechender Konfiguration. Leistungsstärkere Konfigurationen: Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "250 W",
      "torque": "80 Nm",
      "voltage": "36 V",
      "battery": "LG M50L · 20 Ah · 720 Wh",
      "motor": "Mittelmotor"
    },
    "images": [
      "/images/products/bafang-bbs01-36v-kit-mit-akku.webp",
      "/images/products/bafang-bbs01-36v-kit-mit-akku-2.webp"
    ]
  },
  {
    "slug": "bafang-bbs02-48v-kit-mit-akku",
    "name": "Bafang BBS02 Umbausatz 48V mit Akku 20Ah",
    "price": 1108.0,
    "category": "e-bike-umbausaetze",
    "categoryName": "E-Bike Umbausätze & Motoren",
    "shortDescription": "Mittelmotor Umbausatz mit Akku kaufen: 750-W-Mittelmotor-Umbausatz mit 48-V-Akku (960 Wh), Off-Road only. Kaufen bei E-MOTO Europe – Versand EU, Schweiz & UK.",
    "description": "Für Umbauten mit deutlich mehr Schub kombiniert dieses Paket den Bafang BBS02 mit 750 W und 120 Nm mit unserem 48-V-Akku mit 20 Ah. Technische Eckdaten: Leistung 750 W; Drehmoment 120 Nm; Spannung 48 V; Akku LG M50L · 20 Ah · 960 Wh; Motor Mittelmotor. Der Akku liefert 50 A Dauerstrom und damit mehr, als der BBS02 abruft; Ladegerät 54,6 V und Halteschiene mit XT60-Kabel liegen bei. Mit 750 W ist ein so umgebautes Rad kein Pedelec. Angaben nach Herstellerangabe; je nach Ausführung und Baujahr können Werte abweichen. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Bei E-MOTO Europe bestellen Sie Bafang BBS02 Umbausatz 48V mit Akku 20Ah mit Versand nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlung per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto (5 % Rabatt bei BTC und USDT). Der Versand erfolgt per Spedition mit Hebebühne.",
    "badge": "Bafang + 960 Wh",
    "featured": false,
    "isStVZO": false,
    "legalNotice": "ADR Klasse 9 Gefahrgut (UN 3480 / UN 3481) – Speditionsversand mit Gefahrgutkennzeichnung. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).",
    "specs": {
      "power": "750 W",
      "torque": "120 Nm",
      "voltage": "48 V",
      "battery": "LG M50L · 20 Ah · 960 Wh",
      "motor": "Mittelmotor"
    },
    "images": [
      "/images/products/bafang-bbs02-48v-kit-mit-akku.webp",
      "/images/products/bafang-bbs02-48v-kit-mit-akku-2.webp"
    ]
  }
];

export const POSTS: Post[] = [
  {
    slug: 'best-ebike-conversion-kit',
    title: 'Best Ebike Conversion Kit: Umbausatz richtig wählen',
    excerpt: 'Best Ebike Conversion Kit finden: Nabenmotor oder Mittelmotor, 250 W oder Offroad, Kits ab 482 €, Regeln in EU und UK und Lieferumfang im Vergleich.',
    category: 'Kaufberatung',
    date: '2026-12-16',
    updated: '2026-12-22',
    readTime: '10 Min. Lesezeit',
    image: '/images/blog/blog-best-ebike-conversion-kit.webp',
    imageAlt: 'Grafik zum Best Ebike Conversion Kit: Nabenmotor 482 €, BBS01 549 €, 250W-Kit 689 € laut Katalog',
    author: 'E-MOTO Europe Redaktion',
    related: ['bafang-bbs01-mid-drive-kit','bafang-hub-motor-kit','bafang-bbs02-mid-drive-kit','bafang-e-bike-display'],
    content: `Das **Best Ebike Conversion Kit**, also der beste Umbausatz, ist der, der zu deinem Rahmen, deinem Einsatz und dem Recht an deinem Fahrort passt. Im Katalog reichen die Kits von 482 € (Bafang-Nabenmotor) bis 1.590 € (3.000-W-Bundle). Für die Straße kommt nur eine Ausführung mit 250 W und Abschaltung bei 25 km/h infrage, im Vereinigten Königreich 15,5 mph. Dieser Ratgeber vergleicht die Kits, den Lieferumfang und die Prüfpunkte vor der Bestellung.

> **Hinweis:** Die Modelle in diesem Beitrag sind Pedelecs. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt). Preise sind Shop-Preise inklusive 19 % deutscher MwSt; technische Daten stammen vom Hersteller und können je nach Ausführung und Modelljahr abweichen.

## Best Ebike Conversion Kit: So wählst du richtig {#choose}

Wähle das Best Ebike Conversion Kit in vier Schritten: Einsatzort festlegen, Passform zu Rahmen und Rad prüfen, zwischen Nabe und Mittelmotor entscheiden und den Lieferumfang bestätigen. Ein Kit, das nicht passt oder die gesetzliche Grenze überschreitet, ist nie das beste, egal wie stark es ist.

- **Einsatzort:** Straße oder Privatgrund bestimmt, welche Kits passen.
- **Rahmen:** Tretlagertyp beim Mittelmotor, Einbaubreite beim Nabenmotor.
- **Akku:** Spannung und Kapazität müssen zum Controller passen.
- **Bremsen:** Mehr Tempo und Gewicht brauchen mehr Bremsleistung.
- **Umfang:** Motor, Controller, Display, Sensoren und Akku sind nicht immer alle dabei.

| Modell | Preis | Leistung | Drehmoment | Bauart |
|---|---|---|---|---|
| [Bafang Hub Motor Kit](/shop/e-bike-umbausaetze/bafang-hub-motor-kit/) | 482 € | 250 W | k. A. | Nabenmotor |
| [Bafang BBS01](/shop/e-bike-umbausaetze/bafang-bbs01-mid-drive-kit/) | 549 € | 250 W | 80 Nm | Mittelmotor |
| [250W Pedelec Kit (EN 15194)](/shop/e-bike-umbausaetze/250w-pedelec-umbausatz-en-15194/) | 689 € | 250 W | 55 Nm | Bundle |

„k. A.“ heißt: Der Katalog nennt den Wert nicht. Nur der 250W-Pedelec-Umbausatz wird mit EN 15194, Abschaltung bei 25 km/h und Drehmomentsensor geführt. Ob beim Bafang BBS01 oder beim Nabenmotor-Kit ein Akku dabei ist, sagt der Katalog nicht; frag vor der Bestellung. Die Preise sind Shop-Preise inklusive deutscher MwSt.

## Nabenmotor oder Mittelmotor-Kit? {#hub-mid}

Ein Nabenmotor-Kit ersetzt ein Laufrad und ist einfacher zu montieren, ein Mittelmotor-Kit sitzt am Tretlager und nutzt deine Gänge. Nabenmotoren passen zu flachen Pendelstrecken und wenig Bastelaufwand. Mittelmotoren klettern besser und halten das Gewicht mittig, belasten aber die Kette stärker.

Wer einen [Bafang Nabenmotor kaufen](/shop/e-bike-umbausaetze/bafang-hub-motor-kit/) will, zahlt 482 € für 250 W bei 36 oder 48 V. Das [Bafang BBS01 Kit](/shop/e-bike-umbausaetze/bafang-bbs01-mid-drive-kit/) ist der 250-W-Mittelmotor für 549 € mit 80 Nm. Wie Mittelmotoren im Vergleich zu fertigen Rädern abschneiden, steht im Ratgeber [E-Bike Motor kaufen](/magazin/e-bike-motor-kaufen-mittelmotor/).

Wie ein Mittelmotor-Kit aufgebaut ist und montiert wird, zeigt das Video [Bafang 1,000W & 250W eBike conversion kit review II BBS01, BBSHD](https://www.youtube.com/watch?v=pYwigfka7_M) vom Kanal Schematix (auf Englisch). Der BBS01 aus dem Video ist die 250-W-Ausführung, die auch im Katalog steht.

## 250-W-Pedelec-Kit oder Offroad-Kit: der rechtliche Unterschied {#legal}

In der EU und in Deutschland liegt die Pedelec-Klasse bei 250 W Nenndauerleistung und 25 km/h nach EN 15194. Ein Rad, das diese Grenzen überschreitet, ist kein Pedelec mehr. Das gilt für das fertige Rad, egal welches Kit du verbaust.

Im Vereinigten Königreich darf ein Elektrorad höchstens 250 Watt Dauerleistung haben, und die Unterstützung muss bei 15,5 mph enden; sonst gilt es als Motorrad oder Moped mit Genehmigung, Versicherung und Führerschein. GOV.UK erklärt das: [Electric bikes: licensing, tax and insurance](https://www.gov.uk/electric-bike-rules) (englisch). Die stärkeren Kits sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt). Den deutschen Wortlaut zur 250-W-Grenze findest du in [§ 1 StVG](https://www.gesetze-im-internet.de/stvg/__1.html).

| Modell | Preis | Leistung | Drehmoment | Bauart |
|---|---|---|---|---|
| [Bafang BBSHD](/shop/e-bike-umbausaetze/bafang-bbshd-mid-drive-kit/) | 601 € | 1000 W | 160 Nm | Mittelmotor |
| [Bafang BBS02](/shop/e-bike-umbausaetze/bafang-bbs02-mid-drive-kit/) | 659 € | 750 W | 120 Nm | Mittelmotor |
| [Bafang M620 Ultra](/shop/e-bike-umbausaetze/bafang-m620-ultra-mid-drive-motor/) | 989 € | 1000 W | 160 Nm | Mittelmotor |
| [Hyper Drive 2000W](/shop/e-bike-umbausaetze/hyper-drive-2000w-motor-52v-akku-bundle/) | 995 € | 2000 W | 125 Nm | Bundle |
| [Ultra Drive 3000W](/shop/e-bike-umbausaetze/ultra-drive-3000w-motor-72v-batterie-bundle/) | 1.590 € | 3000 W | 165 Nm | Bundle |

Wer das [Bafang BBS02 kaufen](/shop/e-bike-umbausaetze/bafang-bbs02-mid-drive-kit/) will, zahlt 659 € für 750 W und 120 Nm; das liegt weit über 250 W, also ist es ein Offroad-Kit.

In der EU regelt das die [Verordnung (EU) Nr. 168/2013](https://eur-lex.europa.eu/legal-content/DE/TXT/HTML/?uri=CELEX:32013R0168): Fahrräder mit Tretunterstützung bis 250 W Nenndauerleistung, deren Unterstützung spätestens bei 25 km/h endet, fallen nicht unter die Verordnung. Ein stärkeres Kit wie der BBS02 mit 750 W macht das Rad dagegen zu einem Fahrzeug der Klasse L, das ohne Typgenehmigung nicht auf öffentliche Straßen darf.

## Lieferumfang und Kosten {#cost}

Die Kit-Preise beginnen bei 482 € und steigen mit Leistung und Akku. Der 250W-Pedelec-Umbausatz für 689 € nennt 504 Wh Akku, Drehmomentsensor und OLED-Display. Die reinen Bafang-Motorkits nennen im Katalog keinen Akku, plane also einen passenden Akku samt Ladegerät ein.

Ein separates [Bafang Display](/shop/e-bike-umbausaetze/bafang-e-bike-display/) kostet 111 € und zeigt an Bafang-Mittel- und Nabenmotoren Tempo, Akku und Unterstützungsstufe. Prüfe vorher, ob dein Kit nicht schon eines enthält. Traktionsakkus über 100 Wh sind Gefahrgut: Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481) per Spedition.

Zahlst du mit Bitcoin oder USDT, erhältst du 5 % Rabatt direkt im Warenkorb. Die Tabelle zeigt die Ersparnis auf den Produktpreis, ohne Versand. Alle Zahlungswege erklärt unser Ratgeber [E-Bike auf Raten kaufen](/magazin/e-bike-auf-raten-kaufen/); eine eigene Ratenzahlung bieten wir nicht an.

| Modell | Preis | Ersparnis bei 5 % | Preis mit Krypto-Rabatt |
|---|---|---|---|
| Bafang Hub Motor Kit | 482 € | 24,10 € | 457,90 € |
| Bafang BBS01 | 549 € | 27,45 € | 521,55 € |
| Bafang BBS02 | 659 € | 32,95 € | 626,05 € |
| 250W Pedelec Kit | 689 € | 34,45 € | 654,55 € |
| Bafang Display | 111 € | 5,55 € | 105,45 € |

![Balkendiagramm: Preise von Bafang-Nabenmotor, BBS01, BBS02 und 250W-Umbausatz in Euro](/images/blog/blog-best-ebike-conversion-kit-preisvergleich.webp "Kit-Preise in € laut Katalog")

## Einbau und häufige Fehler {#install}

Montiere das Kit an einem sauberen, intakten Rahmen und arbeite in dieser Reihenfolge: alte Teile entfernen, Motor montieren, Kabel verlegen, Akku befestigen, dann Bremsen und Unterstützung testen. Ohne Erfahrung fragst du eine Werkstatt. Lockere Motoren und gequetschte Kabel verursachen viele frühe Probleme.

- **Falsche Passform:** Bestellen ohne Tretlager oder Ausfallenden zu messen.
- **Schwache Bremsen:** alte Felgenbremsen am schwereren, schnelleren Rad.
- **Kabelführung:** gequetschte oder scheuernde Kabel an der Lenkung.
- **Wasser:** offene Stecker im Regen.
- **Grenzen:** Controller so einstellen, dass das Rad auf der Straße mehr als 250 W oder 25 km/h erreicht.

Mehr zu den Bauarten steht im Ratgeber [E-Bike Umbausätze](/magazin/e-bike-motor-kaufen-mittelmotor/), zum Akku im Ratgeber [E-Bike Akkus kaufen](/magazin/e-bike-akkus-kaufen/). Alle Kits stehen unter [E-Bike Umbausatz kaufen](/shop/e-bike-umbausaetze/).

## Umbausatz oder neues E-Bike? {#kit-or-new}

Ein Kit lohnt sich, wenn dein Rad gut ist und du gern daran arbeitest. Ein neues E-Bike lohnt sich, wenn du eine Garantie, einen Servicepartner und eine fertige Pedelec-Einstufung willst. Vergleiche die Gesamtkosten aus Kit, Akku, Ladegerät, Bremsen und Montagezeit mit dem Preis eines Komplettrads.

## Versand, Gewährleistung und Rückgabe {#service}

Wir liefern nach Deutschland, in alle EU-27-Staaten und in die Schweiz; in Deutschland per Express oder per Spedition mit Hebebühne. Lithium-Akkus über 100 Wh sind Gefahrgut: Der Transport erfolgt gemäß ADR Klasse 9 (UN 3480 / UN 3481) per Spedition. Der kostenlose Versand ab 199 € gilt nur für Kleinteile und Zubehör, nicht für komplette E-Bikes oder E-Motos.

Worauf du bei der Spedition achten musst, erklärt unser Beitrag zum [Versand von Lithium-Akkus als Gefahrgut ADR Klasse 9](/magazin/lithium-akku-kaufen/). Es gilt die gesetzliche Gewährleistung von zwei Jahren nach deutschem BGB. Die Rückgabe regelt unsere [Widerrufsseite](/widerruf/): Die Frist beträgt dort vierzehn Tage ab dem Tag, an dem du die Ware in Besitz genommen hast. Wir antworten gern per WhatsApp.

## Fazit: So findest du das Best Ebike Conversion Kit

Wer das Best Ebike Conversion Kit sucht, beginnt beim Einsatzort. Für die Straße eine 250-W-Ausführung wählen und die Regeln prüfen, für Privatgrund sind stärkere Kits möglich. Danach Passform, Akku und Lieferumfang bestätigen.

## Häufige Fragen: Best Ebike Conversion Kit {#faq}

### Was ist das Best Ebike Conversion Kit?

Ein pauschales Best Ebike Conversion Kit gibt es nicht. Für die Pedelec-Klasse ist der 250W-Umbausatz mit EN 15194 für 689 € die geführte Option; Nabenmotor und BBS01 haben ebenfalls 250 W, frag nach der Konformität.

### Passt ein Kit an jedes Fahrrad?

Nein. Mittelmotoren brauchen ein passendes Tretlager, Nabenmotoren die passende Einbaubreite und Radgröße. Miss zuerst oder frag eine Werkstatt.

### Ist ein 250-W-Kit straßenzugelassen?

Nur wenn das fertige Rad die Pedelec-Regeln erfüllt: 250 W Nenndauerleistung und Abschaltung bei 25 km/h. Die Motorangabe allein garantiert das nicht.

### Ist ein Akku dabei?

Der 250W-Pedelec-Umbausatz nennt einen. Bei den reinen Bafang-Kits nennt der Katalog keinen, also frag nach.

### Ist das Modell pedelec-konform nach EN 15194?

Die Modelle in diesem Beitrag nennen 250 W und 25 km/h. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt).`,
  },
  {
    slug: 'electric-dirt-bikes-for-sale',
    title: 'Electric Dirt Bikes for sale: Modelle & Preise',
    excerpt: 'Electric Dirt Bikes for sale: elektrische Dirtbikes von 3.350 € bis 7.820 €, Leistung, Akku und Gewicht im Vergleich. Nur für Privatgelände.',
    category: 'Kaufberatung',
    date: '2026-12-16',
    updated: '2026-12-22',
    readTime: '10 Min. Lesezeit',
    image: '/images/blog/blog-electric-dirt-bikes-for-sale.webp',
    imageAlt: 'Grafik zu Electric Dirt Bikes for sale: Preise 3.350 € bis 7.820 €, bis 32 kW Spitzenleistung, 39 bis 127 kg, nur Off-Road',
    author: 'E-MOTO Europe Redaktion',
    related: ['talaria-komodo','sur-ron-ultra-bee','talaria-mx5','e-ride-pro-sr'],
    content: `Wer **Electric Dirt Bikes for sale** sucht, also elektrische Dirtbikes zum Kauf, findet im Katalog Modelle von 3.350 € (Talaria X3) bis 7.820 € (Sur-Ron Storm Bee). Sie sind für Privatgelände und Rennstrecken gebaut, nicht für öffentliche Straßen. Dieser Ratgeber vergleicht Leistung, Akku, Fahrwerk und Gewicht, erklärt, was Käufer im Vereinigten Königreich wissen sollten, und zeigt, welches Modell zu wem passt.

> **Hinweis:** Die Fahrzeuge in diesem Beitrag sind Elektro-Motorräder, keine Pedelecs. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Preise sind Shop-Preise inklusive 19 % deutscher MwSt; technische Daten stammen vom Hersteller und können je nach Ausführung abweichen.

## Electric Dirt Bikes for sale: Worauf du achten solltest {#look}

Prüfe vor dem Kauf fünf Dinge: Spitzen- und Dauerleistung, Akkukapazität, Gewicht, Federweg und Radgröße. Ein Dirtbike, das für den Fahrer zu schwer oder zu stark ist, lässt sich schlechter kontrollieren als ein kleineres. Wo der Katalog keinen Wert nennt, frag ihn vor der Zahlung schriftlich ab.

- **Leistung:** Die Spitzenleistung ist kurzzeitig, die Dauerleistung hält der Motor.
- **Akku:** Die Kapazität in kWh bestimmt, wie lange eine Session dauert.
- **Gewicht:** 39 kg und 127 kg sind zwei verschiedene Sportarten.
- **Federung:** Auf rauem Boden zählt der Federweg mehr als die Höchstgeschwindigkeit.
- **Radgröße:** Größere Felgen rollen leichter über Hindernisse, kleine passen zu jungen Fahrern.

## Bestes elektrisches Dirtbike: Leistung, Akku, Fahrwerk {#best}

Das beste elektrische Dirtbike ist das, das zu Fahrer und Gelände passt, nicht das mit der größten Zahl. Einsteiger kommen meist mit einem leichten Rad und mäßiger Leistung besser zurecht; erfahrene Fahrer können im offenen Gelände eine schwerere Maschine mit größerem Akku nutzen.

| Modell | Preis | Spitzenleistung | Akku | Höchsttempo | Gewicht |
|---|---|---|---|---|---|
| [Talaria MX5](/shop/komplette-e-motos/talaria-mx5/) | 5.336 € | 13,4 kW | 2,88 kWh | 95 km/h | 72 kg |
| [E Ride Pro SR](/shop/komplette-e-motos/e-ride-pro-sr/) | 5.059 € | 25 kW | 3,6 kWh | 112 km/h | 83 kg |
| [Sur-Ron Ultra Bee](/shop/komplette-e-motos/sur-ron-ultra-bee/) | 5.060 € | 12,5 kW | 4,07 kWh | 90 km/h | 85 kg |
| [Talaria Komodo](/shop/komplette-e-motos/talaria-komodo/) | 5.243 € | 32 kW | 4,37 kWh | 105 km/h | 98 kg |
| [Sur-Ron Storm Bee](/shop/komplette-e-motos/sur-ron-storm-bee/) | 7.820 € | 22,5 kW | 5,7 kWh | 110 km/h | 127 kg |

„k. A.“ heißt: Der Katalog nennt den Wert nicht. Angegebene Reichweiten sind Höchstwerte, nicht das, was du auf steilem oder schlammigem Boden erreichst. Der [Talaria Komodo Preis](/shop/komplette-e-motos/talaria-komodo/) liegt bei 5.243 € mit 32 kW Spitze und 4,37 kWh, der [Sur-Ron Ultra Bee Preis](/shop/komplette-e-motos/sur-ron-ultra-bee/) bei 5.060 € mit 12,5 kW Spitze und 4,07 kWh.

## Elektrische Dirtbikes im Vergleich {#compared}

Wir testen die Modelle nicht selbst und veröffentlichen keine Bewertungen, deshalb vergleichen wir nach Katalogdaten. Schau, was jedes Rad für dein Gelände bietet: Die schwereren Modelle tragen größere Akkus, die leichteren lassen sich nach einem Sturz leichter aufrichten.

Wer das [Talaria MX5 kaufen](/shop/komplette-e-motos/talaria-mx5/) will, findet im Katalog 5.336 €, 13,4 kW Spitze, 72 kg und 19-Zoll-Räder. Wer das [E Ride Pro SR kaufen](/shop/komplette-e-motos/e-ride-pro-sr/) will, zahlt 5.059 € bei 25 kW Spitze, 83 kg und 100 km angegebener Reichweite. Frag nach aktuellen Datenblättern, weil Modelljahre wechseln.

![Balkendiagramm: Gewicht von Sur-Ron Hyper Bee, Light Bee X, Talaria MX5, Talaria Komodo und Sur-Ron Storm Bee in Kilogramm](/images/blog/blog-electric-dirt-bikes-for-sale-gewichtsvergleich.webp "Gewicht in kg laut Katalog")

Wie sich ein großes Elektro-Dirtbike im Gelände fährt, zeigt der Test [Surron Storm Bee ELECTRIC BIKE TEST](https://www.youtube.com/watch?v=eFP8_fPbH_0) vom Kanal Dirtbike Magazine (auf Englisch).

## Günstige elektrische Dirtbikes für Erwachsene: Was du wirklich bekommst {#cheap}

Am unteren Ende steht die Talaria X3 für 3.350 €; die Sur-Ron Hyper Bee für 3.568 € ist ein Kindermodell mit 14- und 12-Zoll-Rädern und damit kein Rad für Erwachsene. Für Erwachsene ist die Sur-Ron Light Bee X mit 4.048 € die günstigste Option mit vollständigen Daten in diesem Vergleich.

| Modell | Preis | Spitzenleistung | Akku | Höchsttempo | Gewicht |
|---|---|---|---|---|---|
| [Talaria X3](/shop/komplette-e-motos/talaria-x3/) | 3.350 € | k. A. | 60 V / 40 Ah | k. A. | k. A. |
| [Sur-Ron Hyper Bee (Kids)](/shop/komplette-e-motos/sur-ron-hyper-bee-kids/) | 3.568 € | 8 kW | 1,28 kWh | 64 km/h | 39 kg |
| [Sur-Ron Light Bee X](/shop/komplette-e-motos/sur-ron-light-bee-x/) | 4.048 € | 8 kW | 2,4 kWh | 75 km/h | 57 kg |

Günstiger heißt nicht schlechter, aber weniger veröffentlichte Werte bedeuten mehr Fragen an den Verkäufer. Bei der Talaria X3 nennt der Katalog nur den Akku; frag nach Leistung, Gewicht und Bremsen, bevor du bestellst.

## Regeln für Privatgelände und Rennstrecken {#rules}

Diese Maschinen werden ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) verkauft. Sie sind nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Auf Privatgrund brauchst du trotzdem die Erlaubnis des Eigentümers, und Strecken setzen eigene Regeln zu Alter, Helm und Lautstärke.

Für das Vereinigte Königreich gilt: Ein Elektrorad, das die EAPC-Regeln (250 Watt Dauerleistung, 15,5 mph) nicht erfüllt, wird als Motorrad oder Moped eingestuft; für die Straße braucht es Genehmigung, Zulassung, Versicherung und Führerschein. Die Regeln erklärt GOV.UK: [Electric bikes: licensing, tax and insurance](https://www.gov.uk/electric-bike-rules) (englisch). Zu Führerschein und Mindestalter siehe [GOV.UK: Motorrad oder Moped fahren](https://www.gov.uk/ride-motorcycle-moped) (englisch).

## Welcher Fahrer, welches Bike? {#rider}

Passe das Rad zuerst an den Menschen an und dann ans Budget. Ein junger Fahrer braucht eine kleine Maschine und Aufsicht, ein erwachsener Einsteiger ein beherrschbares Gewicht, ein Könner kann ein schweres Rad mit mehr Federweg wählen. Sitzhöhe und Reichweite zum Lenker zählen, frag nach den Maßen.

- **Junge Fahrer:** Sur-Ron Hyper Bee (39 kg, 56 km angegeben), nur unter Aufsicht.
- **Erwachsene Einsteiger:** Sur-Ron Light Bee X (57 kg, 76 km angegeben).
- **Trail und Strecke:** Talaria MX5 oder Sur-Ron Ultra Bee.
- **Könner, offenes Gelände:** Talaria Komodo oder Sur-Ron Storm Bee (bis 127 kg).

Zu Aufsicht und Größen liest du den Ratgeber [Kinder-Elektromotorrad kaufen](/magazin/kinder-elektro-motorrad-kaufen/), zur straßenzugelassenen Klasse den Ratgeber [Elektro-Motorrad 125 ccm kaufen](/magazin/elektro-motorrad-125-ccm-kaufen/). Alle Modelle stehen unter [E-Dirt-Bike kaufen](/shop/komplette-e-motos/).

## Versand und Akkus als Gefahrgut ADR Klasse 9 {#shipping}

Traktionsakkus über 100 Wh sind Gefahrgut: Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481) mit den passenden Gefahrzetteln per Spedition. Wir liefern nach Deutschland, in alle EU-27-Staaten, die Schweiz und das Vereinigte Königreich. Plane jemanden für die Annahme ein und prüfe die Verpackung, bevor du unterschreibst.

Zahlst du mit Bitcoin oder USDT, erhältst du 5 % Rabatt direkt im Warenkorb. Die Tabelle zeigt die Ersparnis auf den Produktpreis, ohne Versand. Alle Zahlungswege erklärt unser Ratgeber [E-Bike auf Raten kaufen](/magazin/e-bike-auf-raten-kaufen/); eine eigene Ratenzahlung bieten wir nicht an.

| Modell | Preis | Ersparnis bei 5 % | Preis mit Krypto-Rabatt |
|---|---|---|---|
| Talaria X3 | 3.350 € | 167,50 € | 3.182,50 € |
| Sur-Ron Light Bee X | 4.048 € | 202,40 € | 3.845,60 € |
| E Ride Pro SR | 5.059 € | 252,95 € | 4.806,05 € |
| Talaria MX5 | 5.336 € | 266,80 € | 5.069,20 € |
| Sur-Ron Storm Bee | 7.820 € | 391 € | 7.429 € |

Die [Kurzinfo der BAM zu UN 3480](https://www.dgg.bam.de/dgginfo/shortinfo/adr/2jk48rcn) fasst die Einstufung von Lithium-Ionen-Akkus als Gefahrgut zusammen.

## Laden, Lagern und Pflege {#care}

Nutze nur das mitgelieferte oder für den Akku freigegebene Ladegerät, lade auf hartem, trockenem, nicht brennbarem Untergrund und lade keinen beschädigten Akku. Nach einem Sturz prüfst du Gehäuse, Kabel und Bremsen, bevor du weiterfährst. Bei längerer Pause lagerst du den Akku teilgeladen kühl und trocken, wie es der Hersteller vorgibt.

Kontrolliere Reifen, Kette und Bremsbeläge regelmäßig. Ein Ersatzakku ist schwer und ebenfalls Gefahrgut; verschicke ihn nicht mit der normalen Post.

## Versand, Gewährleistung und Rückgabe {#service}

Wir liefern nach Deutschland, in alle EU-27-Staaten und in die Schweiz; in Deutschland per Express oder per Spedition mit Hebebühne. Lithium-Akkus über 100 Wh sind Gefahrgut: Der Transport erfolgt gemäß ADR Klasse 9 (UN 3480 / UN 3481) per Spedition. Der kostenlose Versand ab 199 € gilt nur für Kleinteile und Zubehör, nicht für komplette E-Bikes oder E-Motos.

Worauf du bei der Spedition achten musst, erklärt unser Beitrag zum [Versand von Lithium-Akkus als Gefahrgut ADR Klasse 9](/magazin/lithium-akku-kaufen/). Es gilt die gesetzliche Gewährleistung von zwei Jahren nach deutschem BGB. Die Rückgabe regelt unsere [Widerrufsseite](/widerruf/): Die Frist beträgt dort vierzehn Tage ab dem Tag, an dem du die Ware in Besitz genommen hast. Wir antworten gern per WhatsApp.

## Fazit: Electric Dirt Bikes for sale richtig vergleichen

Wer Electric Dirt Bikes for sale vergleicht, klärt zuerst, wer fährt, wo und wie lange, und vergleicht dann Leistung, Gewicht und Akku. Prüfe die Regeln für Gelände und Straße vor der Bestellung.

## Häufige Fragen: Electric Dirt Bikes for sale {#faq}

### Welches elektrische Dirtbike ist das beste für Erwachsene?

Ein pauschal bestes gibt es nicht. Einsteiger bevorzugen oft ein leichtes Rad wie die Sur-Ron Light Bee X; Geübte wählen die Talaria MX5, die Sur-Ron Ultra Bee oder eine schwerere Maschine.

### Sind sie im Vereinigten Königreich straßenzugelassen?

So, wie sie hier verkauft werden, nicht. Ein Rad außerhalb der EAPC-Regeln gilt als Motorrad oder Moped und braucht Genehmigung, Zulassung, Versicherung und Führerschein, bevor es auf die Straße darf.

### Wie werden die Akkus verschickt?

Akkus über 100 Wh reisen als Gefahrgut ADR Klasse 9 per Spedition mit den vorgeschriebenen Gefahrzetteln.

### Was kosten elektrische Dirtbikes?

Im Katalog ab 3.350 € bis 7.820 €. Das sind Shop-Preise inklusive deutscher MwSt; frag vor der Bestellung nach den Kosten für dein Zielland.

### Darf ich das Fahrzeug auf öffentlichen Straßen fahren?

Nein. Die Fahrzeuge sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt). Fahren darfst du nur auf Gelände, auf dem der Eigentümer es erlaubt.`,
  },
  {
    slug: 'e-bikes-online-kaufen',
    title: 'E-Bikes online kaufen: Günstig & sicher bestellen',
    excerpt: 'E-Bikes online kaufen: Preise ab 582 €, Akku, Lieferung per Spedition, Widerruf und Zahlarten erklärt, mit 5 % Krypto-Rabatt und Kaufcheck.',
    category: 'Kaufberatung',
    date: '2026-12-16',
    updated: '2026-12-22',
    readTime: '10 Min. Lesezeit',
    image: '/images/blog/blog-e-bikes-online-kaufen.webp',
    imageAlt: 'Grafik zu E-Bikes online kaufen: Preise von 582 € bis 4.599 €, 14 Tage Widerruf und Lieferung in EU, Schweiz und Vereinigtes Königreich',
    author: 'E-MOTO Europe Redaktion',
    related: ['cube-kathmandu-hybrid','cube-reaction-hybrid','cube-stereo-hybrid','ktm-macina'],
    content: `Wer **E-Bikes online kaufen** will, sollte vor dem Klick auf „Bestellen“ Preis, Akku, Lieferung und Widerruf prüfen. Im Katalog beginnen Pedelecs bei 582 € (ENGWE T14) und reichen bis über 4.500 € (KTM Macina). Dieser Ratgeber zeigt, woran du ein gutes Angebot erkennst, welche Modelle zu welchem Einsatz passen und wie Lieferung, Rückgabe und Zahlung bei uns laufen.

> **Hinweis:** Die Modelle in diesem Beitrag sind Pedelecs. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt). Preise sind Shop-Preise inklusive 19 % deutscher MwSt; technische Daten stammen vom Hersteller und können je nach Ausführung und Modelljahr abweichen.

## E-Bikes online kaufen: Worauf musst du achten? {#worauf}

Beim Online-Kauf eines E-Bikes zählen fünf Angaben: Motorleistung und Abschaltung, Akkugröße, Gewicht, Lieferweg und Widerrufsrecht. Fehlt eine davon im Angebot, frag nach, bevor du zahlst. Ein günstiger Preis ohne diese Angaben ist kein gutes Angebot, sondern ein Risiko, das du erst nach der Lieferung bemerkst.

Im Bereich Fahrräder: E-Bike kaufen heißt hier Pedelec mit 250 W. Sind E-Bikes günstiger online? Nicht automatisch; vergleiche Lieferung, Widerruf und Service mit.

- **Leistung:** 250 W und Abschaltung bei 25 km/h für die Pedelec-Klasse.
- **Akku:** Kapazität in Wh, abnehmbar oder fest, Ladegerät dabei.
- **Gewicht:** Wichtig, wenn du das Rad tragen oder in den Zug heben musst.
- **Lieferung:** Paketdienst oder Spedition, wer trägt das Paket ins Haus?
- **Widerruf:** Frist, Rücksendeweg und Kosten vor dem Kauf lesen.

Einen kurzen Überblick über die wichtigsten Punkte vor dem Kauf gibt das Video [ADAC Tipps für den Kauf eines Pedelec/E-Bike](https://www.youtube.com/watch?v=h7qTRIp3jFA) vom Kanal ADAC Mittelrhein e.V.

## Günstige gute E-Bikes: Wo liegen die Mindeststandards? {#guenstig}

Ein günstiges gutes E-Bike hat eine 250-W-Ausführung mit 25 km/h, einen Akku, dessen Größe zu deiner Strecke passt, und Bremsen, die du selbst geprüft hast. Günstiger ist nicht automatisch schlechter, aber bei niedrigen Preisen fehlen oft Angaben wie Drehmoment oder Gewicht. Vergleiche die Datenblätter Zeile für Zeile.

Wer günstig gute E-Bikes sucht, vergleicht Daten statt Rabatte.

| Modell | Preis | Drehmoment | Akku | Gewicht |
|---|---|---|---|---|
| [ENGWE T14](/shop/e-bikes-pedelecs/engwe-t14/) | 582 € | 30 Nm | 480 Wh | 22,7 kg |
| [Eleglide M1 Plus](/shop/e-bikes-pedelecs/eleglide-m1-plus/) | 643 € | k. A. | 450 Wh | k. A. |
| [ADO A20](/shop/e-bikes-pedelecs/ado-a20/) | 829 € | k. A. | 36 V / 10,4 Ah | k. A. |
| [Eleglide T1](/shop/e-bikes-pedelecs/eleglide-t1/) | 849 € | 45 Nm | 468 Wh | 29 kg |
| [Fiido C21](/shop/e-bikes-pedelecs/fiido-c21/) | 864 € | 40 Nm | 360 Wh | 17,5 kg |

„k. A.“ bedeutet: Der Katalog nennt den Wert nicht. Beim ENGWE T14 (582 €) stehen 30 Nm, 480 Wh und 22,7 kg in den Daten, beim Eleglide M1 Plus (643 €) 450 Wh. Wer einen günstigen Einstieg sucht, vergleicht also nicht nur den Preis. Ein günstiger E-Bike-Kauf lohnt sich erst, wenn Reichweite und Gewicht zu deinem Alltag passen.

![Balkendiagramm: Preise von ENGWE T14, Eleglide M1 Plus, ADO A20, Eleglide T1 und Fiido C21 in Euro laut Katalog](/images/blog/blog-e-bikes-online-kaufen-preisvergleich.webp "Günstige Einstiege: Preise in € laut Katalog")

## 28 Zoll, Fully oder Mountainbike: Die richtige Wahl {#typ}

Für Asphalt und Alltag passt ein Trekking- oder City-E-Bike, für Wald und Trails ein E-MTB, als Hardtail oder Fully. Ein E-Bike in 28 Zoll ist typisch für Touren auf der Straße. Der Katalog nennt die Radgröße bei vielen Modellen nicht, deshalb solltest du sie vor der Bestellung schriftlich bestätigen lassen.

Beim E-Bike kaufen: 28 Zoll ist bei Trekking- und Cityrädern verbreitet. Ein E-Bike Fully günstig im unteren Preisbereich führt der Katalog nicht; ein E-Bike Mountainbike günstig gibt es als Hardtail.

| Modell | Preis | Drehmoment | Akku | Gewicht |
|---|---|---|---|---|
| [Eleglide M1 Plus](/shop/e-bikes-pedelecs/eleglide-m1-plus/) | 643 € | k. A. | 450 Wh | k. A. |
| [Cube Stereo Hybrid](/shop/e-bikes-pedelecs/cube-stereo-hybrid/) | 3.099 € | 85 Nm | 625–750 Wh | k. A. |
| [Cube Reaction Hybrid](/shop/e-bikes-pedelecs/cube-reaction-hybrid/) | 3.300 € | 85 Nm | 600–800 Wh | 26,9 kg |
| [Cube Kathmandu Hybrid](/shop/e-bikes-pedelecs/cube-kathmandu-hybrid/) | 3.599 € | 85 Nm | 800 Wh | 27,5 kg |
| [KTM Macina](/shop/e-bikes-pedelecs/ktm-macina/) | 4.599 € | k. A. | 500–800 Wh | 23,4 kg |

Für Straße und Touren eignet sich das [Cube Kathmandu Hybrid kaufen](/shop/e-bikes-pedelecs/cube-kathmandu-hybrid/) (3.599 €, Bosch Performance Line CX, 800 Wh). Fürs Gelände gibt es das [Cube Reaction Hybrid kaufen](/shop/e-bikes-pedelecs/cube-reaction-hybrid/) als Hardtail (3.300 €) und das [Cube Stereo Hybrid kaufen](/shop/e-bikes-pedelecs/cube-stereo-hybrid/) als Fully (3.099 €). Ein günstiges E-Bike Fully im unteren Preisbereich führt der Katalog nicht; wer ein günstiges E-Mountainbike sucht, sieht sich das Eleglide M1 Plus als Hardtail an.

Die Unterschiede der Bauarten erklären die Ratgeber [E-Bike Fully kaufen](/magazin/e-bike-fully-kaufen/) und [Trekking-E-Bike kaufen](/magazin/trekking-e-bike-kaufen/).

## Günstige E-Bikes im Test: Was Tests wirklich aussagen {#test}

Tests zeigen, wie ein geprüftes Modell unter bestimmten Bedingungen abschneidet; sie gelten nicht automatisch für andere Ausführungen oder Modelljahre. Wir testen die Räder nicht selbst und nennen keine Testnoten. Lies bei einem Test, welche Ausführung geprüft wurde, wann er erschien und ob Bremsen und Akku bewertet wurden.

Günstige E-Bikes: Test-Ergebnisse sagen nur etwas über das geprüfte Modell aus.

Der ADFC beschreibt, worauf Käufer bei Elektrorädern achten sollten, und empfiehlt eine Probefahrt: [ADFC-Ratgeber zum Elektrorad-Kauf](https://www.adfc.de/artikel/elektrorad-kaufberatung). Beim Online-Kauf ersetzt du die Probefahrt im Laden durch eine gründliche Prüfung nach der Lieferung.

## Bestes günstiges E-Bike: Entscheidung nach Einsatz {#entscheidung}

Das beste günstige E-Bike gibt es nicht pauschal, sondern je nach Einsatz. Für kurze Wege mit Zugfahrt zählt Gewicht und Faltbarkeit, für lange Touren der Akku, für das Gelände Motor und Bremsen. Lege zuerst den Einsatz fest und vergleiche dann nur Modelle, die dafür gebaut sind.

- **Pendeln mit Bahn:** Faltrad, geringes Gewicht.
- **Lange Touren:** großer Akku, bequeme Sitzposition.
- **Gelände:** E-MTB mit kräftigem Motor und Federung.
- **Last und Familie:** Lastenrad, Zuladung beachten.

Mehr zu Falträdern steht im Ratgeber [Klapp-E-Bike kaufen](/magazin/klapp-e-bike-kaufen/). Alle Modelle findest du in unserem [E-Bike Online Shop](/shop/e-bikes-pedelecs/). Wer ein Rad mit starkem Mittelmotor sucht, schaut auf den [KTM Macina Preis](/shop/e-bikes-pedelecs/ktm-macina/) von 4.599 €.

## Lieferung, Rückgabe und Garantie beim Online-Kauf {#lieferung}

Wir liefern per Express oder Dachser-Spedition mit Hebebühne nach Deutschland, in alle EU-27-Staaten, die Schweiz und das Vereinigte Königreich. Für den Widerruf gilt eine Frist von vierzehn Tagen ab dem Tag, an dem du die Ware in Besitz genommen hast. Die Details stehen in unserer [Widerrufsbelehrung](/widerruf/).

Unabhängig vom Widerruf besteht die gesetzliche Gewährleistung. Was beim Widerruf, beim Umtausch und bei Mängeln gilt, erklärt die Verbraucherzentrale: [Von Widerruf bis Umtausch](https://www.verbraucherzentrale.de/wissen/vertraege-reklamation/kundenrechte/von-widerruf-bis-umtausch-wenn-sie-mit-der-ware-nicht-zufrieden-sind-5117). Bei der Anlieferung solltest du die Verpackung prüfen und Schäden direkt dokumentieren.

## Nach der Lieferung: Was prüfst du zuerst? {#nach-lieferung}

Prüfe nach der Lieferung zuerst Verpackung, Rahmen, Akku, Bremsen und Licht, bevor du losfährst. Wer E-Bikes online kaufen will, plant diese Kontrolle fest ein, weil sie die Probefahrt im Laden ersetzt. Fotografiere Schäden, solange die Verpackung noch da ist, und melde sie direkt.

Zieh Lenker, Sattel und Pedale nach Anleitung fest und lade den Akku nur mit dem mitgelieferten Ladegerät. Kontrolliere, ob das Rad die bestellte Ausführung ist: Modell, Akkugröße und Rahmen. Wenn etwas abweicht, schreib uns, bevor du das Rad im Alltag nutzt.

## Sicher bezahlen beim Online-Kauf {#zahlen}

Zahlen kannst du per SEPA-Vorkasse, Klarna, iDEAL, BLIK, Kryptowährung (BTC, USDT) oder WhatsApp. Bei Kryptozahlung erhältst du 5 % Rabatt. Prüfe vor der Zahlung Modell, Ausführung und Gesamtpreis in der Bestellbestätigung. Wie Kauf auf Raten funktioniert, steht im Ratgeber [E-Bike auf Raten kaufen](/magazin/e-bike-auf-raten-kaufen/).

Zahlst du mit Bitcoin oder USDT, erhältst du 5 % Rabatt direkt im Warenkorb. Die Tabelle zeigt die Ersparnis auf den Produktpreis, ohne Versand. Alle Zahlungswege erklärt unser Ratgeber E-Bike auf Raten kaufen; eine eigene Ratenzahlung bieten wir nicht an.

| Modell | Preis | Ersparnis bei 5 % | Preis mit Krypto-Rabatt |
|---|---|---|---|
| ENGWE T14 | 582 € | 29,10 € | 552,90 € |
| Cube Stereo Hybrid | 3.099 € | 154,95 € | 2.944,05 € |
| Cube Reaction Hybrid | 3.300 € | 165 € | 3.135 € |
| Cube Kathmandu Hybrid | 3.599 € | 179,95 € | 3.419,05 € |
| KTM Macina | 4.599 € | 229,95 € | 4.369,05 € |

## Versand, Gewährleistung und Rückgabe {#service}

Wir liefern nach Deutschland, in alle EU-27-Staaten und in die Schweiz; in Deutschland per Express oder per Spedition mit Hebebühne. Lithium-Akkus über 100 Wh sind Gefahrgut: Der Transport erfolgt gemäß ADR Klasse 9 (UN 3480 / UN 3481) per Spedition. Der kostenlose Versand ab 199 € gilt nur für Kleinteile und Zubehör, nicht für komplette E-Bikes oder E-Motos.

Worauf du bei der Spedition achten musst, erklärt unser Beitrag zum [Versand von Lithium-Akkus als Gefahrgut ADR Klasse 9](/magazin/lithium-akku-kaufen/). Es gilt die gesetzliche Gewährleistung von zwei Jahren nach deutschem BGB. Die Rückgabe regelt unsere [Widerrufsseite](/widerruf/): Die Frist beträgt dort vierzehn Tage ab dem Tag, an dem du die Ware in Besitz genommen hast. Wir antworten gern per WhatsApp.

## Fazit: So bestellst du sicher

Wer E-Bikes online kaufen will, prüft zuerst Einsatz und Daten, dann Lieferung und Widerruf und erst zuletzt den Preis. Ein klarer Kaufcheck spart dir Rücksendungen, Ärger bei der Annahme und ein Rad, das nicht zu deiner Strecke passt. So wird aus dem günstigen Angebot ein Rad, das zu dir passt.

## Häufige Fragen: E-Bikes online kaufen {#faq}

### Ist es sicher, E-Bikes online zu kaufen?

Ja, E-Bikes online kaufen ist sicher, wenn Anbieter, Daten, Zahlungsweg und Widerrufsrecht klar sind. Prüfe Leistung, Akku und Lieferweg vorab und lies die Widerrufsbelehrung, bevor du bestellst.


### Woran erkenne ich günstige gute E-Bikes?

Günstige gute E-Bikes erkennst du an vollständigen Daten: 250 W, Akku in Wh, Gewicht und Bremsen. Wer E-Bikes online kaufen will, vergleicht diese Werte in den Tabellen dieses Ratgebers.
### Wie funktioniert die Lieferung?

Je nach Größe per Express oder Dachser-Spedition mit Hebebühne. Prüfe bei der Annahme die Verpackung und dokumentiere Schäden sofort.

### Welche Zahlarten gibt es?

Wer bei uns E-Bikes online kaufen will, zahlt per SEPA-Vorkasse, Klarna, iDEAL, BLIK, Kryptowährung mit 5 % Rabatt oder WhatsApp. PayPal und Kreditkarte bieten wir nicht an.

### Kann ich das E-Bike zurückgeben?

Ja, im Rahmen des Widerrufs: vierzehn Tage ab dem Tag, an dem du die Ware in Besitz genommen hast. Die Bedingungen stehen in der Widerrufsbelehrung.

### Ist das Modell pedelec-konform nach EN 15194?

Die Modelle in diesem Beitrag nennen 250 W und 25 km/h. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt).`,
  },
  {
    slug: 'e-bike-motor-kaufen-mittelmotor',
    title: 'E-Bike Motor kaufen: Mittelmotor-Guide mit Preisen',
    excerpt: 'E-Bike Motor kaufen: Mittelmotor, Nabenmotor oder Umbausatz? Bafang-Kits ab 482 €, Pedelec-Regeln und fertige E-Bikes mit Bosch CX im Vergleich.',
    category: 'Kaufberatung',
    date: '2026-12-16',
    updated: '2026-12-17',
    readTime: '10 Min. Lesezeit',
    image: '/images/blog/blog-e-bike-motor-kaufen-mittelmotor.webp',
    imageAlt: 'Grafik zu E-Bike Motor kaufen: Nabenmotor 482 €, Bafang BBS01 549 € und BBS02 659 € laut Katalog',
    author: 'E-MOTO Europe Redaktion',
    related: ['bafang-bbs01-mid-drive-kit','250w-pedelec-umbausatz-en-15194','cube-reaction-hybrid','cube-stereo-hybrid'],
    tags: ['damen e bike mittelmotor','e bike mit mittelmotor und rücktrittbremse','e bike mittelmotor testsieger','damen die besten e bikes mit mittelmotor und rücktrittbremse','e bike mit mittelmotor günstig','die besten e-bikes mit mittelmotor und rücktrittbremse','e bikes mit mittelmotor und rücktrittbremse','günstige e bike mit mittelmotor','e-bikes mit mittelmotor und rücktrittbremse','e bike mittelmotor günstig'],
    content: `Wer einen **E-Bike Motor kaufen** will, entscheidet zuerst zwischen Mittelmotor, Nabenmotor und Umbausatz. Im Katalog stehen Bafang-Kits ab 482 €: der Nabenmotor für 482 €, der Mittelmotor BBS01 mit 250 W und 80 Nm für 549 € und der BBS02 mit 750 W und 120 Nm für 659 €. Dieser Ratgeber zeigt, was jede Bauart kann, welche Kits Pedelec-Leistung haben und wann ein fertiges E-Bike mit Mittelmotor die bessere Wahl ist.

> **Hinweis:** Die Modelle in diesem Beitrag sind Pedelecs. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt). Preise sind Shop-Preise inklusive 19 % deutscher MwSt; technische Daten stammen vom Hersteller und können je nach Ausführung und Modelljahr abweichen.

## E-Bike Motor kaufen: Mittelmotor, Nabenmotor oder Umbausatz? {#bauarten}

Ein Mittelmotor sitzt am Tretlager und treibt die Kette an, ein Nabenmotor sitzt in der Radnabe, ein Umbausatz rüstet ein vorhandenes Fahrrad nach. Mittelmotoren nutzen die Gänge des Rads; Nabenmotoren sind einfacher aufgebaut und im Katalog günstiger. Für welche Bauart du dich entscheidest, hängt von Strecke, Budget und Ausgangsrad ab.

Beim E-Bike kaufen: Mittelmotor oder Nabe? Beim E-Bike Mittelmotor kaufen zählt vor allem, ob der Antrieb zu Strecke und Rahmen passt.

| Modell | Preis | Leistung | Drehmoment | Bauart |
|---|---|---|---|---|
| [Bafang BBS01](/shop/e-bike-umbausaetze/bafang-bbs01-mid-drive-kit/) | 549 € | 250 W | 80 Nm | Mittelmotor |
| [Bafang BBS02](/shop/e-bike-umbausaetze/bafang-bbs02-mid-drive-kit/) | 659 € | 750 W | 120 Nm | Mittelmotor |
| [Bafang BBSHD](/shop/e-bike-umbausaetze/bafang-bbshd-mid-drive-kit/) | 601 € | 1000 W | 160 Nm | Mittelmotor |
| [Bafang M620 Ultra](/shop/e-bike-umbausaetze/bafang-m620-ultra-mid-drive-motor/) | 989 € | 1000 W | 160 Nm | Mittelmotor |
| [Bafang Nabenmotor-Kit](/shop/e-bike-umbausaetze/bafang-hub-motor-kit/) | 482 € | 250 W | k. A. | Nabenmotor |
| [250W Pedelec Umbausatz](/shop/e-bike-umbausaetze/250w-pedelec-umbausatz-en-15194/) | 689 € | 250 W | 55 Nm | Nabenmotor |

Laut Katalog nennt nur der 250W-Pedelec-Umbausatz EN 15194 und die Abschaltung bei 25 km/h. Beim Bafang BBS01 (250 W) und dem Nabenmotor-Kit (250 W) fehlt eine solche Angabe im Katalog; frag vor dem Kauf nach der Konformität. Die Kits mit 750 bis 1.000 W liegen weit über der Pedelec-Grenze von 250 W. Sie sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) gedacht und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt).

> **Hinweis:** Die Fahrzeuge in diesem Beitrag sind Elektro-Motorräder, keine Pedelecs. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Preise sind Shop-Preise inklusive 19 % deutscher MwSt; technische Daten stammen vom Hersteller und können je nach Ausführung abweichen.

## E-Bike mit Mittelmotor kaufen: Vorteile gegenüber dem Nabenmotor {#vorteile}

Ein E-Bike mit Mittelmotor nutzt die Gangschaltung als Übersetzung und liegt mit dem Gewicht mittig im Rad. Das hilft am Berg und auf Trails. Ein Nabenmotor ist einfacher aufgebaut und nutzt die Gänge nicht. Für flache Strecken reicht er oft aus.

Bei fertigen Rädern ist der Mittelmotor im Katalog Standard bei den teureren Modellen: Das [Cube Reaction Hybrid kaufen](/shop/e-bikes-pedelecs/cube-reaction-hybrid/) bringt Bosch Performance Line CX mit 85 Nm bei 3.300 €, das [Cube Stereo Hybrid kaufen](/shop/e-bikes-pedelecs/cube-stereo-hybrid/) kostet 3.099 €. Mehr zur Bosch-Technik erklärt der Hersteller: [Bosch Performance Line CX](https://www.bosch-ebike.com/en/products/performance-line-cx) (Herstellerseite, englisch), und als Video [Performance Line CX | Power meets Control](https://www.youtube.com/watch?v=oZDiPHsHXMY) vom Kanal Bosch eBike Systems.

| Modell | Preis | Motor | Drehmoment | Akku | Gewicht |
|---|---|---|---|---|---|
| [Cube Stereo Hybrid](/shop/e-bikes-pedelecs/cube-stereo-hybrid/) | 3.099 € | Bosch Performance Line CX | 85 Nm | 625–750 Wh | k. A. |
| [Cube Reaction Hybrid](/shop/e-bikes-pedelecs/cube-reaction-hybrid/) | 3.300 € | Bosch Performance Line CX | 85 Nm | 600–800 Wh | 26,9 kg |
| [Cube Kathmandu Hybrid](/shop/e-bikes-pedelecs/cube-kathmandu-hybrid/) | 3.599 € | Bosch Performance Line CX | 85 Nm | 800 Wh | 27,5 kg |
| [KTM Macina](/shop/e-bikes-pedelecs/ktm-macina/) | 4.599 € | Bosch Performance Line CX | k. A. | 500–800 Wh | 23,4 kg |

## 120 Nm Drehmoment: Wann ist das sinnvoll? {#drehmoment}

120 Nm Drehmoment sind für steile, lose Anstiege im Gelände sinnvoll, im Alltag meist mehr als nötig. Im Katalog liefert der Bafang BBS02 120 Nm bei 750 W, die Bosch-Räder im Katalog 85 Nm bei 250 W. Mehr Drehmoment bedeutet mehr Kettenbelastung und Verschleiß.

Wer „E-Bike 120 Nm Drehmoment kaufen“ sucht, findet im Katalog kein fertiges Pedelec mit 120 Nm; die 120 Nm liefert hier das BBS02-Kit mit 750 W.

Wer 120 Nm Drehmoment kaufen will, sollte zwei Dinge klären: Dürfen die 750 W auf der geplanten Strecke gefahren werden, und hält die Kette das aus? Auf öffentlichen Straßen gilt die Pedelec-Grenze. Unter den 250-W-Modellen im Katalog zeigt das ENGWE LE20 100 Nm (1.306 €); das ist die Pedelec-Antwort auf den Wunsch nach viel Drehmoment.

![Balkendiagramm: Drehmoment von Bafang BBS01, 250W-Umbausatz, Bosch CX, ENGWE LE20, BBS02 und BBSHD in Newtonmetern](/images/blog/blog-e-bike-motor-kaufen-drehmomentvergleich.webp "Drehmoment in Nm laut Katalog")

## E-Bike mit Rücktrittbremse und Mittelmotor {#ruecktritt}

Ein E-Bike mit Rücktrittbremse und Mittelmotor führt der Katalog nicht als Merkmal. Bei keinem Modell steht Rücktrittbremse in den Daten. Wer diese Kombination sucht, fragt vorab nach, ob ein Modell sie bietet, statt sie anzunehmen.

Ein E-Bike mit Rücktrittbremse kaufen kannst du bei uns derzeit nur auf Anfrage; nenne die Bremse als Muss-Kriterium.

Wer Wert auf eine Rücktrittbremse legt, nennt das bei der Anfrage als Muss-Kriterium und lässt sich die Ausstattung schriftlich bestätigen.

## Pinion-Getriebe und Mittelmotor: Kombination und Kosten {#pinion}

Ein Pinion-Getriebe führt der Katalog bei keinem E-Bike. Wir nennen deshalb weder Preis noch Aufpreis. Pinion ist ein Getriebe im Tretlagerbereich; wer ein Rad mit Pinion und Mittelmotor sucht, fragt das Modell beim Hersteller ab. In unserem Sortiment ist die Kombination nicht belegt.

Ein E-Bike mit Pinion-Getriebe kaufen kannst du bei uns derzeit nicht.

## Was kostet ein E-Bike mit Mittelmotor? Günstig bis Premium {#kosten}

Ein günstiger Einstieg ist ein Bafang-Kit ab 549 € (BBS01), ein 250W-Pedelec-Umbausatz mit Akku kostet 689 €, ein fertiges E-Bike mit Bosch CX liegt im Katalog zwischen 3.099 € und 4.599 €. Der Unterschied liegt in Akku, Rahmen, Garantie und Einbauaufwand.

Zahlst du mit Bitcoin oder USDT, erhältst du 5 % Rabatt direkt im Warenkorb. Die Tabelle zeigt die Ersparnis auf den Produktpreis, ohne Versand. Alle Zahlungswege erklärt unser Ratgeber [E-Bike auf Raten kaufen](/magazin/e-bike-auf-raten-kaufen/); eine eigene Ratenzahlung bieten wir nicht an.

| Modell | Preis | Ersparnis bei 5 % | Preis mit Krypto-Rabatt |
|---|---|---|---|
| Bafang BBS01 | 549 € | 27,45 € | 521,55 € |
| Bafang BBS02 | 659 € | 32,95 € | 626,05 € |
| 250W Pedelec Umbausatz | 689 € | 34,45 € | 654,55 € |
| Cube Stereo Hybrid | 3.099 € | 154,95 € | 2.944,05 € |
| Cube Reaction Hybrid | 3.300 € | 165 € | 3.135 € |

## Umbausatz oder neues E-Bike? Entscheidungshilfe {#umbau}

Ein Umbausatz lohnt sich, wenn dein Rahmen gut ist und du selbst schrauben kannst. Ein neues E-Bike lohnt sich, wenn du Garantie, Service und eine fertige Pedelec-Einstufung willst. Vor dem E-Bike Motor kaufen hilft die Frage, wie viel du selbst montieren möchtest.

Damen E-Bike mit Mittelmotor: Wer nach „E-Bike Damen mit Mittelmotor“ oder „E-Bikes Damen Mittelmotor“ sucht, wählt zuerst die Rahmenform und dann den Antrieb. Ein Mittelmotor passt in Tiefeinsteiger wie in Diamantrahmen. Wer ein fertiges Rad will: Der KTM Macina Preis liegt bei 4.599 €, oder du kannst das Cube Kathmandu Hybrid kaufen (3.599 €).

Der Einstieg ist das [Bafang BBS01 kaufen](/shop/e-bike-umbausaetze/bafang-bbs01-mid-drive-kit/) für 549 €; wer die Pedelec-Klasse mit Akku will, nimmt den [250W Pedelec Umbausatz kaufen](/shop/e-bike-umbausaetze/250w-pedelec-umbausatz-en-15194/) für 689 €. Der Umbau ist günstiger, bringt aber Arbeit, Kompatibilitätsfragen und die Pflicht, 250 W und 25 km/h selbst einzuhalten. Mehr zum Thema steht im Ratgeber [E-Bike Umbausätze](/magazin/best-ebike-conversion-kit/).

- **Rahmen:** Passt das Tretlager zum Kit? Frag nach den Maßen.
- **Akku:** Nennt der Katalog bei den Bafang-Kits keinen Akku, ist er nicht automatisch enthalten. Das klärst du schriftlich.
- **Leistung:** Nur 250 W und 25 km/h bleiben im Pedelec-Bereich.
- **Bremsen:** Plane stärkere Bremsen, wenn du mehr Drehmoment nutzt.
- **Garantie:** Ein Umbau kann Herstellergarantie des Rads berühren; frag den Rahmenhersteller.

Der Ratgeber zum passenden Akku steht unter [E-Bike Akkus kaufen](/magazin/e-bike-akkus-kaufen/). Wer ein Damenrad umbauen oder neu kaufen möchte, liest [Damen E-Bike kaufen](/magazin/damen-e-bike-kaufen/). Alle Kits findest du unter [E-Bike Umbausatz kaufen](/shop/e-bike-umbausaetze/).

## Versand, Gewährleistung und Rückgabe {#service}

Wir liefern nach Deutschland, in alle EU-27-Staaten und in die Schweiz; in Deutschland per Express oder per Spedition mit Hebebühne. Lithium-Akkus über 100 Wh sind Gefahrgut: Der Transport erfolgt gemäß ADR Klasse 9 (UN 3480 / UN 3481) per Spedition. Der kostenlose Versand ab 199 € gilt nur für Kleinteile und Zubehör, nicht für komplette E-Bikes oder E-Motos.

Worauf du bei der Spedition achten musst, erklärt unser Beitrag zum [Versand von Lithium-Akkus als Gefahrgut ADR Klasse 9](/magazin/lithium-akku-kaufen/). Es gilt die gesetzliche Gewährleistung von zwei Jahren nach deutschem BGB. Die Rückgabe regelt unsere [Widerrufsseite](/widerruf/): Die Frist beträgt dort vierzehn Tage ab dem Tag, an dem du die Ware in Besitz genommen hast. Wir antworten gern per WhatsApp.

## Fazit: Welcher Motor passt zu dir?

Für Alltag und Pedelec-Klasse passen der 250W-Pedelec-Umbausatz oder ein fertiges Rad mit Bosch CX. Für Gelände auf Privatgrund passen die starken Bafang-Kits. Wer einen E-Bike Motor kaufen will, prüft immer Leistung, Akku und Konformität, bevor die Bestellung rausgeht.

## Häufige Fragen zum E-Bike Motor kaufen {#faq}

### Welcher Motor ist besser: Mittelmotor oder Nabenmotor?

Beim E-Bike Motor kaufen gilt: Der Mittelmotor nutzt die Gänge und hilft am Berg, der Nabenmotor ist einfacher und günstiger. Für Trails und Steigungen ist der Mittelmotor meist besser, für flache Strecken reicht ein Nabenmotor.

### Gibt es günstige E-Bikes mit Mittelmotor?

Ja. Wer günstig einen E-Bike Motor kaufen will, findet im Katalog den Mittelmotor ab 549 € als Bafang-Kit; fertige Räder mit Bosch CX liegen ab 3.099 €. Günstiger ist der Umbau, teurer das fertige Rad.

### Kann ich ein Fahrrad mit Mittelmotor nachrüsten?

Ja, mit einem Umbausatz, wenn das Tretlager passt. Für den Straßenverkehr musst du bei 250 W und 25 km/h bleiben; die starken Kits sind nur für Privatgelände.

### Ist das Pedelec-konform nach EN 15194?

Nur Modelle mit 250 W und Abschaltung bei 25 km/h. Im Katalog nennt der 250W-Pedelec-Umbausatz EN 15194; bei anderen Kits frag nach der Konformität.

### Ist das Modell pedelec-konform nach EN 15194?

Die Modelle in diesem Beitrag nennen 250 W und 25 km/h. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt).`,
  },
  {
    slug: 'pedelec-s-kaufen-s-pedelec-45-kmh',
    title: 'Pedelec S kaufen: S-Pedelec 45 km/h Regeln & Tipps',
    excerpt: 'Pedelec S kaufen: Was für ein S-Pedelec mit 45 km/h gilt, welche Kosten dazukommen und welche kräftigen 25-km/h-Pedelecs im Katalog die Alternative sind.',
    category: 'Kaufberatung',
    date: '2026-12-16',
    updated: '2026-12-23',
    readTime: '10 Min. Lesezeit',
    image: '/images/blog/blog-pedelec-s-kaufen-s-pedelec-45-kmh.webp',
    imageAlt: 'Grafik zu Pedelec S kaufen: S-Pedelec 45 km/h mit Klasse AM und Versicherungskennzeichen, Pedelec 25 km/h mit 250 W im Vergleich',
    author: 'E-MOTO Europe Redaktion',
    related: ['cube-reaction-hybrid','cube-stereo-hybrid','ktm-macina','cube-kathmandu-hybrid'],
    content: `Wer ein **Pedelec S kaufen** will, kauft kein Fahrrad, sondern ein Kraftfahrzeug: S-Pedelecs mit Tretunterstützung bis 45 km/h brauchen ein Versicherungskennzeichen und mindestens die Fahrerlaubnisklasse AM. Unser Katalog führt aktuell kein S-Pedelec. Dieser Ratgeber erklärt, wie sich S-Pedelec, Pedelec und E-Motorrad unterscheiden, welche Kosten dazukommen und welche kräftigen 25-km/h-Pedelecs im Katalog die Alternative sind.

> **Hinweis:** Die Modelle in diesem Beitrag sind Pedelecs. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt). Preise sind Shop-Preise inklusive 19 % deutscher MwSt; technische Daten stammen vom Hersteller und können je nach Ausführung und Modelljahr abweichen.

## Pedelec S kaufen: Was ist ein S-Pedelec? {#was-ist}

Ein S-Pedelec ist ein schnelles Pedelec, dessen Motor beim Treten bis 45 km/h unterstützt. Rechtlich ist es ein Kraftfahrzeug, kein Fahrrad. Ein normales Pedelec endet dagegen bei 25 km/h und 250 W Nenndauerleistung und ist nach § 1 Abs. 3 StVG kein Kraftfahrzeug ([StVG § 1 im Wortlaut](https://www.gesetze-im-internet.de/stvg/__1.html)).

Wer ein S-Pedelec kaufen oder ein E-Bike 45 km/h kaufen möchte, kauft also rechtlich ein Kraftfahrzeug. Wer S-Pedelecs kaufen will, findet sie derzeit nicht in unserem Katalog.

Der Unterschied liegt also nicht im Aussehen, sondern in der Einstufung. Ein S-Pedelec ist nur mit L1e-B-Typgenehmigung (CoC) für den Straßenverkehr zulässig. Ohne L1e-B CoC ist ein Rad mit 45 km/h im Geltungsbereich der StVZO nicht zulässig. Wer ein Rad mit angeblich „abschaltbarer Drossel“ angeboten bekommt, lässt die Finger davon.

## S-Pedelec 45 km/h kaufen: Führerschein, Kennzeichen, Helm {#regeln}

Für ein S-Pedelec brauchst du mindestens die Fahrerlaubnisklasse AM und ein Versicherungskennzeichen. Fahren darfst du grundsätzlich nur auf der Fahrbahn, Radwege sind tabu, außer ein Bundesland gibt sie frei. Ein geeigneter Helm ist wie beim Motorradfahren vorgeschrieben. So fasst es der ADAC zusammen: [ADAC zu Pedelec, E-Bike und S-Pedelec](https://www.adac.de/rund-ums-fahrzeug/zweirad/fahrrad-ebike-pedelec/vorschriften-verhalten/pedelec-ebike).

- **Fahrerlaubnis:** mindestens Klasse AM, kein Fahrrad-Status.
- **Kennzeichen:** eigenes Versicherungskennzeichen, die Haftpflicht läuft darüber.
- **Wege:** Fahrbahn; Radwege nur, wo das Bundesland sie freigibt. Laut ADAC ist das in Baden-Württemberg und Nordrhein-Westfalen möglich.
- **Helm:** geeigneter Helm wie beim Motorrad.

Die Angaben zu Mindestalter und Einzelheiten wechseln je nach Quelle. Prüfe sie vor dem Kauf bei der Straßenverkehrsbehörde.

Die Frage nach dem Führerschein erklärt der ADAC auch im Video [E-Bike, Fahrrad, S-Pedelec: Brauche ich einen Führerschein?](https://www.youtube.com/watch?v=teq0HXS4akI).

## S-Pedelec, Pedelec oder E-Motorrad: Welche Klasse passt? {#vergleich}

Das normale Pedelec bis 25 km/h ist die einfachste Wahl: kein Kennzeichen, kein Führerschein. Das S-Pedelec ist schneller, bringt aber Kennzeichen, Führerschein und Helm mit. Das E-Motorrad ist keine Radklasse mehr und ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) gedacht.

Pedelec, S-Pedelec, E-Bike: Im Alltag heißt fast alles E-Bike. Rechtlich ist ein S-Pedelec-E-Bike aber ein Kraftfahrzeug. Wer die Klassen E-Bike, Pedelec, S-Pedelec vergleicht, achtet deshalb auf Tempo und Papiere.

- **Pedelec (25 km/h):** 250 W, Fahrradvorschriften, größte Auswahl im Katalog.
- **S-Pedelec (45 km/h):** Kraftfahrzeug, nur mit L1e-B CoC, Versicherungskennzeichen, Klasse AM, Helm.
- **E-Motorrad:** Beispiel im Katalog ist das Sur-Ron Light Bee X (4.048 €, 4 kW Dauerleistung, 75 km/h). Es ist nicht für den Straßenverkehr bestimmt.

> **Hinweis:** Die Fahrzeuge in diesem Beitrag sind Elektro-Motorräder, keine Pedelecs. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Preise sind Shop-Preise inklusive 19 % deutscher MwSt; technische Daten stammen vom Hersteller und können je nach Ausführung abweichen.

Wer mehr Tempo will, sollte also nicht ein 250-W-Pedelec „freischalten“. Das gehört zu den Eingriffen, die ein Rad aus der Fahrradklasse nehmen. Wer schnell fahren will, wählt bewusst ein genehmigtes S-Pedelec oder bleibt bei 25 km/h.

EU-weit ordnet die [Verordnung (EU) Nr. 168/2013](https://eur-lex.europa.eu/legal-content/DE/TXT/HTML/?uri=CELEX:32013R0168) die Fahrzeuge ein: Pedelecs bis 250 W, deren Unterstützung bei 25 km/h endet, fallen nicht unter die Verordnung; S-Pedelecs mit Unterstützung bis 45 km/h sind Kleinkrafträder der Klasse L1e-B und brauchen eine Typgenehmigung.

## Für wen lohnt es sich, ein Pedelec S zu kaufen? {#fuer-wen}

Ein Pedelec S lohnt sich für Pendler, die lange Strecken auf der Fahrbahn fahren und dabei Tempo brauchen. Wer überwiegend auf Radwegen, in der Stadt oder im Gelände fährt, ist mit einem 25-km/h-Pedelec besser bedient. Rechne ehrlich: Je kürzer die Strecke, desto weniger bringen zusätzliche 20 km/h.

Dazu kommt der Alltag. Ein S-Pedelec fährst du nicht wie ein Fahrrad: Du brauchst Kennzeichen und Versicherung, und du trägst einen Helm. Wer das akzeptiert, bekommt ein schnelles Fahrzeug mit Tretunterstützung; wer es nicht will, bleibt beim Pedelec.

## Was kostet ein S-Pedelec inklusive Versicherung? {#kosten}

Zum Kaufpreis kommen beim S-Pedelec drei Posten: das Versicherungskennzeichen mit Haftpflicht, ein geeigneter Helm und gegebenenfalls die Fahrerlaubnis Klasse AM. Beitragshöhen nennen wir nicht, weil sie vom Versicherer abhängen. Rechne also nicht nur den Rahmenpreis, sondern die Summe aller laufenden Kosten.

Wer ein Pedelec S kaufen möchte, rechnet Kennzeichen und Helm von Anfang an mit.

Zum Vergleich der Rahmenpreise: Die kräftigen 25-km/h-Pedelecs im Katalog liegen zwischen 3.099 € und 4.599 €.

| Modell | Preis | Motor | Drehmoment | Akku | Gewicht |
|---|---|---|---|---|---|
| [Cube Stereo Hybrid](/shop/e-bikes-pedelecs/cube-stereo-hybrid/) | 3.099 € | Bosch Performance Line CX | 85 Nm | 625–750 Wh | k. A. |
| [Cube Reaction Hybrid](/shop/e-bikes-pedelecs/cube-reaction-hybrid/) | 3.300 € | Bosch Performance Line CX | 85 Nm | 600–800 Wh | 26,9 kg |
| [Cube Kathmandu Hybrid](/shop/e-bikes-pedelecs/cube-kathmandu-hybrid/) | 3.599 € | Bosch Performance Line CX | 85 Nm | 800 Wh | 27,5 kg |
| [KTM Macina](/shop/e-bikes-pedelecs/ktm-macina/) | 4.599 € | Bosch Performance Line CX | k. A. | 500–800 Wh | 23,4 kg |

Wer die Leistung eines starken Mittelmotors will, aber kein Kennzeichen, schaut hier. Das [Cube Reaction Hybrid kaufen](/shop/e-bikes-pedelecs/cube-reaction-hybrid/) bringt 85 Nm und bis 800 Wh bei 26,9 kg, das [Cube Stereo Hybrid kaufen](/shop/e-bikes-pedelecs/cube-stereo-hybrid/) ist als Fully ausgelegt. Alle vier sind laut Katalog 25-km/h-Pedelecs mit 250 W.

## S-Pedelec 45 km/h Test: Worauf es ankommt {#test}

Bei einem S-Pedelec-Test zählen Bremsen, Reifen, Beleuchtung und die Typgenehmigung mehr als der Spitzenwert. Ein höheres Tempo verlängert den Bremsweg. Achte darauf, dass das Rad die L1e-B-Papiere hat, dass der Händler Service anbietet und dass der Akku zur Reichweite passt.

Wer ein Pedelec S kaufen will, sollte die Probefahrt nicht auslassen.

Wer ein bestimmtes Modell testen will, vereinbart eine Probefahrt. Ein Datenblatt allein reicht nicht. Auch die Reichweitenangabe ist ein Höchstwert: Bei 45 km/h verbraucht der Motor mehr Energie als bei 25 km/h, und der Akku leert sich schneller. Mehr zur Akkuwahl steht im Ratgeber [E-Bike Akkus kaufen](/magazin/e-bike-akkus-kaufen/).

![Balkendiagramm: Preise von Cube Stereo Hybrid, Cube Reaction Hybrid, Cube Kathmandu Hybrid und KTM Macina in Euro laut Katalog](/images/blog/blog-pedelec-s-kaufen-preisvergleich.webp "Preise in € laut Katalog: kräftige 25-km/h-Pedelecs")

## Alternativen im Katalog: Starke Pedelecs ohne Kennzeichen {#alternativen}

Wer einen kräftigen Antrieb sucht, findet in unserem [E-Bike Online Shop](/shop/e-bikes-pedelecs/) Modelle mit Bosch Performance Line CX. Das [KTM Macina Preis](/shop/e-bikes-pedelecs/ktm-macina/) liegt bei 4.599 €, das Cube Kathmandu Hybrid kostet 3.599 € bei 85 Nm und 800 Wh. Beide sind 25-km/h-Pedelecs und brauchen kein Kennzeichen.

Wer das Cube Kathmandu Hybrid kaufen will, zahlt 3.599 € für ein Trekking-Pedelec mit 85 Nm und 800 Wh.

Für lange Strecken zählt die Gesamtlösung: Rahmen, Akku, Service. Der Vergleich der Trekking-Klasse steht im Ratgeber [Trekking-E-Bike kaufen](/magazin/trekking-e-bike-kaufen/), und wer ein Mountainbike sucht, liest [E-Bike Fully kaufen](/magazin/e-bike-fully-kaufen/).

Zahlst du mit Bitcoin oder USDT, erhältst du 5 % Rabatt direkt im Warenkorb. Die Tabelle zeigt die Ersparnis auf den Produktpreis, ohne Versand. Alle Zahlungswege erklärt unser Ratgeber [E-Bike auf Raten kaufen](/magazin/e-bike-auf-raten-kaufen/); eine eigene Ratenzahlung bieten wir nicht an.

| Modell | Preis | Ersparnis bei 5 % | Preis mit Krypto-Rabatt |
|---|---|---|---|
| Cube Stereo Hybrid | 3.099 € | 154,95 € | 2.944,05 € |
| Cube Reaction Hybrid | 3.300 € | 165 € | 3.135 € |
| Cube Kathmandu Hybrid | 3.599 € | 179,95 € | 3.419,05 € |
| KTM Macina | 4.599 € | 229,95 € | 4.369,05 € |
| Sur-Ron Light Bee X | 4.048 € | 202,40 € | 3.845,60 € |

## Fehlkäufe vermeiden: Fünf Prüfpunkte {#fehlkaeufe}

Die meisten Fehlkäufe entstehen, weil Käufer die Rechtsklasse nicht prüfen und erst nach dem Kauf merken, dass Kennzeichen, Führerschein und Helm fehlen. Wer ein Pedelec S kaufen will, sollte deshalb vor der Bestellung vor dem Kauf fünf Punkte schriftlich:

- **Klasse:** Pedelec (25 km/h) oder S-Pedelec (45 km/h)? Beim S-Pedelec L1e-B CoC verlangen.
- **Papiere:** Typgenehmigung und Versicherungskennzeichen vor der ersten Fahrt.
- **Fahrerlaubnis:** mindestens Klasse AM.
- **Helm:** geeigneter Helm, nicht nur ein Fahrradhelm ohne Prüfung.
- **Service:** Wer wartet das Rad in deiner Nähe?

## Versand, Gewährleistung und Rückgabe {#service}

Wir liefern nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich; in Deutschland per Express oder per Spedition mit Hebebühne. Lithium-Akkus über 100 Wh sind Gefahrgut: Der Transport erfolgt gemäß ADR Klasse 9 (UN 3480 / UN 3481) per Spedition. Der kostenlose Versand ab 199 € gilt nur für Kleinteile und Zubehör, nicht für komplette E-Bikes oder E-Motos.

Worauf du bei der Spedition achten musst, erklärt unser Beitrag zum [Versand von Lithium-Akkus als Gefahrgut ADR Klasse 9](/magazin/lithium-akku-kaufen/). Es gilt die gesetzliche Gewährleistung von zwei Jahren nach deutschem BGB. Die Rückgabe regelt unsere [Widerrufsseite](/widerruf/): Die Frist beträgt dort vierzehn Tage ab dem Tag, an dem du die Ware in Besitz genommen hast. Wir antworten gern per WhatsApp.

## Fazit: Pedelec S kaufen oder beim Pedelec bleiben?

Ein S-Pedelec lohnt nur, wenn du die Fahrerlaubnis, das Kennzeichen und die Fahrbahnpflicht bewusst in Kauf nimmst. Wer ein Pedelec S kaufen möchte, weil er täglich lange Strecken auf der Fahrbahn fährt, ist richtig. Wer das nicht will, fährt mit einem kräftigen 25-km/h-Pedelec einfacher.

## Häufige Fragen zum Pedelec S kaufen {#faq}

### Brauche ich einen Führerschein für ein S-Pedelec?

Ja, wenn du ein Pedelec S kaufen willst. Laut ADAC brauchst du mindestens die Fahrerlaubnisklasse AM und ein Versicherungskennzeichen. Für ein normales Pedelec bis 25 km/h und 250 W brauchst du weder Führerschein noch Kennzeichen.


### Wo kann ich ein S-Pedelec kaufen?

Ein S-Pedelec kaufen kannst du bei Händlern, die Räder mit L1e-B-Typgenehmigung führen. Wir führen derzeit keine S-Pedelecs. Wer ein Pedelec S kaufen will, prüft Typgenehmigung, Fahrerlaubnis AM und Versicherungskennzeichen.
### Darf ich mit dem S-Pedelec Radwege nutzen?

Grundsätzlich nicht. Der ADAC nennt die Fahrbahn als Regel; einzelne Bundesländer können Radwege freigeben, bisher Baden-Württemberg und Nordrhein-Westfalen unter Bedingungen.

### Was kostet die Versicherung?

Das hängt vom Versicherer ab, deshalb nennen wir keinen Betrag. Rechne Kennzeichen, Haftpflicht und Helm zum Kaufpreis dazu.

### Ist ein S-Pedelec ein Pedelec nach EN 15194?

Nein. Die Pedelec-Klasse nach EN 15194:2017+A1:2024 endet bei 250 W und 25 km/h. Ein S-Pedelec mit 45 km/h ist ein Kraftfahrzeug und braucht die L1e-B-Typgenehmigung.

### Ist das Modell pedelec-konform nach EN 15194?

Die Modelle in diesem Beitrag nennen 250 W und 25 km/h. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt).`,
  },
  {
    slug: 'fiido-c11-strassenzulassung',
    title: 'Fiido C11 Straßenzulassung: Fakten vor dem Kauf',
    excerpt: 'Fiido C11 Straßenzulassung: Was das Pedelec-Recht verlangt, wie du 250 W und 25 km/h prüfst und wo Fiido und ENGWE im Katalog stehen.',
    category: 'Kaufberatung',
    date: '2026-12-16',
    updated: '2026-12-22',
    readTime: '10 Min. Lesezeit',
    image: '/images/blog/blog-fiido-c11-strassenzulassung.webp',
    imageAlt: 'Grafik zur Fiido C11 Straßenzulassung: Fiido C11 für 969 €, 250 W, 25 km/h, 55 Nm und 24,5 kg laut Katalog',
    author: 'E-MOTO Europe Redaktion',
    related: ['fiido-c11', 'fiido-c21', 'engwe-ep-2-pro', 'vanmoof-s3'],
    content: `Die **Fiido C11 Straßenzulassung** hängt nicht vom Modellnamen ab, sondern von den Daten des gelieferten Rads: Das Fiido C11 steht im Katalog für 969 € als Falt-Pedelec mit 250 W, 25 km/h, 55 Nm und 499 bis 500 Wh. Ein Rad mit diesen Werten ist nach dem Straßenverkehrsgesetz kein Kraftfahrzeug, und es gelten die Vorschriften für Fahrräder. Dieser Ratgeber zeigt, was du dafür prüfst, wo Fiido und ENGWE im Katalog stehen und welche Modelle nicht in diese Klasse fallen.

> **Hinweis:** Die Modelle in diesem Beitrag sind Pedelecs. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt). Preise sind Shop-Preise inklusive 19 % deutscher MwSt; technische Daten stammen vom Hersteller und können je nach Ausführung und Modelljahr abweichen.

## Fiido C11 Straßenzulassung: Was gilt in Deutschland? {#recht}

Ein Elektrorad ist in Deutschland kein Kraftfahrzeug, wenn der Motor höchstens 0,25 kW Nenndauerleistung hat und die Unterstützung bei 25 km/h oder beim Aufhören des Tretens endet. Dann gelten die Vorschriften für Fahrräder. So steht es in § 1 Abs. 3 des Straßenverkehrsgesetzes ([StVG § 1 im Wortlaut](https://www.gesetze-im-internet.de/stvg/__1.html)).

Für das Fiido C11 nennt der Katalog 250 W und 25 km/h. Das ist die Pedelec-Klasse nach EN 15194:2017+A1:2024 (250 W, 25 km/h), und zwar für die EU-Ausführung. Eine Zusage „Straßenzulassung für jedes Fiido“ geben wir nicht, weil Ausführung und Modelljahr abweichen können. Verlange vor dem Kauf die Daten der Ausführung, die du bekommst.

## Pedelec nach EN 15194 oder Offroad-Gerät: So prüfst du es {#pedelec-pruefen}

Für die Fiido C11 Straßenzulassung und jedes ähnliche Rad prüfst du vier Punkte: Nenndauerleistung höchstens 250 W, Unterstützung nur beim Treten, Abregelung bei 25 km/h und eine Anfahr- oder Schiebehilfe nur bis 6 km/h. Steht eine dieser Angaben nicht im Datenblatt, frag den Händler schriftlich nach.

- **Leistung:** Das Typenschild am Motor nennt die Nenndauerleistung. Spitzenleistungen in Prospekten sagen darüber nichts.
- **Abregelung:** Die Unterstützung endet bei 25 km/h. Wer sie per Tuning umgeht, verlässt die Fahrradklasse.
- **Dokumente:** Frag nach der Konformitätserklärung für die EU-Ausführung.
- **Eingriffe:** Ein Leistungs- oder Geschwindigkeits-Tuning kann das Rad aus der Fahrradklasse nehmen, mit Folgen für Kennzeichen, Versicherung und Fahrerlaubnis.

| Modell | Preis | Motor | Drehmoment | Akku | Gewicht |
|---|---|---|---|---|---|
| [Fiido C11](/shop/e-bikes-pedelecs/fiido-c11/) | 969 € | 250 W | 55 Nm | 499–500 Wh | 24,5 kg |
| [Fiido C21](/shop/e-bikes-pedelecs/fiido-c21/) | 864 € | 250 W | 40 Nm | 360 Wh | 17,5 kg |
| [Fiido D11](/shop/e-bikes-pedelecs/fiido-d11/) | 969 € | 250 W | 32 Nm | 417–614 Wh | 19,5 kg |
| [Fiido X](/shop/e-bikes-pedelecs/fiido-x/) | 1.499 € | 250 W | 32 Nm | 370–614 Wh | 19,8 kg |

Im Katalog haben alle vier Fiido-Modelle dieselben Eckdaten: 250 W und 25 km/h. Das [Fiido C11 kaufen](/shop/e-bikes-pedelecs/fiido-c11/) liegt mit 969 € gleichauf mit dem Fiido D11, ist aber mit 24,5 kg schwerer und hat mehr Drehmoment (55 Nm gegenüber 32 Nm). Wer es leichter will, schaut zum [Fiido C21 kaufen](/shop/e-bikes-pedelecs/fiido-c21/): 864 €, 17,5 kg, 40 Nm, aber nur 360 Wh.

Wie die C11 aufgebaut und bedient wird, zeigt Fiido im offiziellen Video [How to Assemble & Use the Fiido C11](https://www.youtube.com/watch?v=esAtHckuNXw) vom Kanal FIIDO E-bike Official (auf Englisch). Die Einstufung als Pedelec prüfst du trotzdem anhand der Daten deiner EU-Ausführung.

## Fiido X 2025 und ENGWE EP-2 Pro: Was unterscheidet die Modelle? {#vergleich}

Das ENGWE EP-2 Pro (1.049 €) ist ein Fatbike-Faltrad mit 55 Nm und 624 Wh, das Fiido X (1.499 €) ein leichtes Faltrad mit 19,8 kg und 32 Nm. Ein Modell „Fiido X 2025“ führt der Katalog nicht; nur das Fiido X ohne Jahresangabe. Frag nach dem Modelljahr, bevor du bestellst.

Das ENGWE EP-2 Pro wird oft auch als „ENGWE EP2 Pro“ gesucht; gemeint ist dasselbe Fatbike-Faltrad.

| Modell | Preis | Motor | Drehmoment | Akku | Gewicht |
|---|---|---|---|---|---|
| [ENGWE T14](/shop/e-bikes-pedelecs/engwe-t14/) | 582 € | 250 W | 30 Nm | 480 Wh | 22,7 kg |
| [ENGWE EP-2 Pro](/shop/e-bikes-pedelecs/engwe-ep-2-pro/) | 1.049 € | 250 W | 55 Nm | 624 Wh | 29,5 kg |
| [ENGWE EP-2 Boost](/shop/e-bikes-pedelecs/engwe-ep-2-boost/) | 1.079 € | 250 W | 55 Nm | 624 Wh | 30 kg |
| [ENGWE X26](/shop/e-bikes-pedelecs/engwe-x26/) | 1.799 € | 1200 W | 70 Nm | 960 Wh | k. A. |

Eine Ausnahme sticht heraus: Das ENGWE X26 nennt im Katalog 1.200 W und keine Höchstgeschwindigkeit. Mit 1.200 W liegt es weit über 250 W und fällt nicht in die Pedelec-Klasse; ein solches Rad ist ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) gedacht. Prüfe also nicht nur den Markennamen, sondern die Leistungsangabe jedes einzelnen Modells.

Wer das [ENGWE EP-2 Pro kaufen](/shop/e-bikes-pedelecs/engwe-ep-2-pro/) will, bekommt laut Katalog 29,5 kg Gewicht und bis 120 km Reichweite. Das ENGWE EP-2 Boost (1.079 €) hat dieselben Eckdaten bei 30 kg. Der Vergleich der Klapprad-Klasse steht im Ratgeber [Klapp-E-Bike kaufen](/magazin/klapp-e-bike-kaufen/).

## ENGWE Zip kaufen: Warum es im Katalog fehlt {#zip}

Ein ENGWE Zip führt der Katalog nicht, deshalb nennen wir weder Preis noch Daten. Aus der ENGWE-Reihe stehen unter anderem EP-2 Pro, EP-2 Boost, T14, L20 und E26 im Katalog. Wer ein bestimmtes ENGWE-Modell sucht, fragt vorab per Anfrage, ob es lieferbar ist, statt auf ein ähnliches Rad auszuweichen.

Das günstigste ENGWE im Katalog ist das T14 für 582 €: 250 W, 30 Nm, 480 Wh, 22,7 kg, ein Faltrad. Preis und Gewicht wirken verlockend; bei 30 Nm solltest du aber Steigungen im Blick haben. Wer unsicher ist, wählt das [VanMoof S3 kaufen](/shop/e-bikes-pedelecs/vanmoof-s3/) als City-Alternative: 1.699 €, 59 Nm, 504 Wh.

![Balkendiagramm: Preise von ENGWE T14, Fiido C21, Fiido C11, ENGWE EP-2 Pro und VanMoof S3 in Euro laut Katalog](/images/blog/blog-fiido-c11-strassenzulassung-preisvergleich.webp "Preise in € laut Katalog: Falträder und City-Pedelecs im Vergleich")

## ENGWE Shop Deutschland: Lieferung, Garantie, Service {#shop}

Wir liefern nach Deutschland per Express oder Dachser-Spedition mit Hebebühne, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Zahlen kannst du per SEPA-Vorkasse, Klarna, Kryptowährung (BTC, USDT mit 5 % Rabatt), iDEAL, BLIK oder WhatsApp. Ersatzteile und Garantiefälle klärst du vor dem Kauf schriftlich.

Die Fiido C11 Straßenzulassung gilt nur für die gelieferte EU-Ausführung; das bestätigen wir schriftlich.

Zum Widerruf stehen die Bedingungen unter [Widerrufsbelehrung](/widerruf/). Bei schweren Rädern wie dem Fiido Titan (38 kg) oder dem ENGWE LE20 (41,5 kg) planst du beim Auspacken eine zweite Person ein. Ersatzakkus anderer Hersteller passen nicht ohne Freigabe; mehr dazu im Ratgeber [E-Bike Akkus kaufen](/magazin/e-bike-akkus-kaufen/).

Zahlst du mit Bitcoin oder USDT, erhältst du 5 % Rabatt direkt im Warenkorb. Die Tabelle zeigt die Ersparnis auf den Produktpreis, ohne Versand. Alle Zahlungswege erklärt unser Ratgeber [E-Bike auf Raten kaufen](/magazin/e-bike-auf-raten-kaufen/); eine eigene Ratenzahlung bieten wir nicht an.

| Modell | Preis | Ersparnis bei 5 % | Preis mit Krypto-Rabatt |
|---|---|---|---|
| Fiido C11 | 969 € | 48,45 € | 920,55 € |
| Fiido C21 | 864 € | 43,20 € | 820,80 € |
| ENGWE EP-2 Pro | 1.049 € | 52,45 € | 996,55 € |
| ENGWE T14 | 582 € | 29,10 € | 552,90 € |
| VanMoof S3 | 1.699 € | 84,95 € | 1.614,05 € |

## Kaufcheck für asiatische E-Bike-Marken {#kaufcheck}

Die Fiido C11 Straßenzulassung ist nur ein Punkt im Kaufcheck. Bei Marken wie Fiido und ENGWE lohnt ein fester Ablauf: Daten der Ausführung, Konformität, Lieferweg, Widerruf, Ersatzteile. Ein günstiger Preis ersetzt keine dieser Angaben. Der ADFC beschreibt, worauf Käufer bei Elektrorädern achten sollten: [ADFC-Ratgeber zum Elektrorad-Kauf](https://www.adfc.de/artikel/elektrorad-kaufberatung).

Prüfe die Fiido C11 Straßenzulassung anhand von Typenschild und Konformitätserklärung.

Wer statt eines Falt-Pedelecs ein Trekkingrad sucht, kann das Kalkhoff Endeavour kaufen (2.810 €, Bosch Performance Line CX).

- **Ausführung:** Modellname, Modelljahr und Akkugröße schriftlich bestätigen lassen.
- **Leistung:** 250 W Nenndauerleistung und Abregelung bei 25 km/h für die EU-Ausführung.
- **Gewicht:** Der Katalog nennt 24,5 kg für das Fiido C11; Aufstieg in die Wohnung oder in den Zug einplanen.
- **Reichweite:** „bis 104 km“ ist ein Höchstwert unter Idealbedingungen, kein Alltagswert.
- **Rückgabe:** Widerrufsfrist und Rücksendeweg vor dem Kauf lesen.

## Versand, Gewährleistung und Rückgabe {#service}

Wir liefern nach Deutschland, in alle EU-27-Staaten und in die Schweiz; in Deutschland per Express oder per Spedition mit Hebebühne. Lithium-Akkus über 100 Wh sind Gefahrgut: Der Transport erfolgt gemäß ADR Klasse 9 (UN 3480 / UN 3481) per Spedition. Der kostenlose Versand ab 199 € gilt nur für Kleinteile und Zubehör, nicht für komplette E-Bikes oder E-Motos.

Worauf du bei der Spedition achten musst, erklärt unser Beitrag zum [Versand von Lithium-Akkus als Gefahrgut ADR Klasse 9](/magazin/lithium-akku-kaufen/). Es gilt die gesetzliche Gewährleistung von zwei Jahren nach deutschem BGB. Die Rückgabe regelt unsere [Widerrufsseite](/widerruf/): Die Frist beträgt dort vierzehn Tage ab dem Tag, an dem du die Ware in Besitz genommen hast. Wir antworten gern per WhatsApp.

## Fazit: Welches Falt-Pedelec passt zu dir?

Das Fiido C11 (969 €) passt, wenn du ein Falt-Pedelec mit 55 Nm und gut 24 kg suchst; das Fiido C21 (864 €), wenn Gewicht zählt. Die Fiido C11 Straßenzulassung belegst du mit den Daten der gelieferten Ausführung, nie nur mit dem Namen.

## Häufige Fragen zur Fiido C11 Straßenzulassung {#faq}

### Ist das Fiido C11 straßenzugelassen?

Der Katalog nennt für das Fiido C11 250 W und 25 km/h, also die Pedelec-Klasse nach EN 15194. Ein Pedelec dieser Klasse ist nach § 1 Abs. 3 StVG kein Kraftfahrzeug und braucht keine Zulassung. Für die Fiido C11 Straßenzulassung zählt nur die gelieferte EU-Ausführung; frag nach der Konformitätserklärung.


### Gibt es einen ENGWE Shop Deutschland für das EP2 Pro?

Das ENGWE EP2 Pro führen wir im Katalog und liefern es nach Deutschland. Einen eigenen ENGWE Shop Deutschland betreiben wir nicht; Preise und Daten stehen auf der Produktseite. Für die Fiido C11 Straßenzulassung gilt dieselbe Regel: Entscheidend ist die gelieferte EU-Ausführung.
### Brauche ich ein Versicherungskennzeichen?

Für ein Pedelec mit höchstens 250 W Nenndauerleistung und 25 km/h Abregelung nicht. Für schnellere oder stärkere Modelle schon, sofern sie als Kraftfahrzeug gelten. Das ENGWE X26 mit 1.200 W gehört nicht zur Pedelec-Klasse.

### Was bedeutet 250 W Nenndauerleistung?

Es ist die Leistung, die der Motor dauerhaft abgeben darf, nicht die kurzzeitige Spitze. Das Typenschild am Motor nennt den Wert. Prospektangaben zur Spitzenleistung sind kein Beleg für die Klasse.

### Wie läuft Garantie und Ersatzteilversorgung?

Garantie und Ersatzteile klärst du vor dem Kauf schriftlich mit uns. Wir nennen keine pauschalen Fristen, weil sie je Modell und Hersteller verschieden sein können. Die Widerrufsbedingungen stehen in der Widerrufsbelehrung des Shops.

### Ist das Modell pedelec-konform nach EN 15194?

Die Modelle in diesem Beitrag nennen 250 W und 25 km/h. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt).`,
  },
  {
    slug: 'specialized-turbo-levo-alloy-kaufen',
    title: 'Specialized Turbo Levo Alloy kaufen: Preise & Tipps',
    excerpt: 'Specialized Turbo Levo Alloy kaufen: Turbo Levo und Levo SL im Katalog mit Preisen, Gewicht und Akku, dazu Alternativen von Trek, Canyon und Cube und 5 % Krypto-Rabatt.',
    category: 'Kaufberatung',
    date: '2026-12-16',
    updated: '2026-12-22',
    readTime: '10 Min. Lesezeit',
    image: '/images/blog/blog-specialized-turbo-levo-alloy-kaufen.webp',
    imageAlt: 'Grafik zum Specialized Turbo Levo Alloy kaufen: Turbo Levo für 4.500 €, bis 111 Nm, 700 bis 840 Wh und 24,72 kg im Katalog',
    author: 'E-MOTO Europe Redaktion',
    related: ['specialized-turbo-levo', 'specialized-turbo-levo-sl', 'cube-stereo-hybrid', 'cube-reaction-hybrid'],
    content: `Wer ein **Specialized Turbo Levo Alloy kaufen** will, findet im Katalog das Specialized Turbo Levo für 4.500 €: E-MTB Fully, bis 111 Nm, 700 bis 840 Wh, 24,72 kg. Der Katalog nennt das Rahmenmaterial nicht. Auf der Herstellerseite führt Specialized dagegen eine Turbo Levo 4 Alloy mit M5-Alloy-Rahmen. Dieser Ratgeber trennt, was im Katalog steht und was nur der Hersteller sagt, und zeigt Alternativen mit Preisen.

> **Hinweis:** Die Modelle in diesem Beitrag sind Pedelecs. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt). Preise sind Shop-Preise inklusive 19 % deutscher MwSt; technische Daten stammen vom Hersteller und können je nach Ausführung und Modelljahr abweichen.

## Specialized Turbo Levo Alloy kaufen: Für wen lohnt es sich? {#alloy}

Das Turbo Levo Alloy lohnt sich für Fahrer, die ein vollwertiges Trail-E-MTB mit Fully-Fahrwerk wollen und keinen Carbon-Aufpreis zahlen möchten. Im Katalog heißt das Modell Specialized Turbo Levo (4.500 €). Ob genau die Alloy-Ausführung geliefert wird, klärst du vor der Bestellung schriftlich.

| Modell | Preis | Motor | Drehmoment | Akku | Gewicht |
|---|---|---|---|---|---|
| [Specialized Turbo Vado](/shop/e-bikes-pedelecs/specialized-turbo-vado/) | 2.745 € | k. A. | 70 Nm | 320–710 Wh | 28,6 kg |
| [Specialized Turbo Levo](/shop/e-bikes-pedelecs/specialized-turbo-levo/) | 4.500 € | Specialized Full-Power | bis 111 Nm | 700–840 Wh | 24,72 kg |
| [Specialized Turbo Levo SL](/shop/e-bikes-pedelecs/specialized-turbo-levo-sl/) | 5.919 € | Specialized SL 1.2 | 50 Nm | 320–360 Wh | 18,9 kg |

„k. A.“ heißt: Der Katalog nennt den Wert nicht. Wer das [Specialized Turbo Levo kaufen](/shop/e-bikes-pedelecs/specialized-turbo-levo/) will, bekommt laut Katalog einen Motor „Specialized Full-Power“ mit bis zu 111 Nm. Das Turbo Levo SL ist mit 18,9 kg deutlich leichter, hat aber nur 50 Nm und 320 bis 360 Wh. Der Preis steigt dafür auf 5.919 €.

Auf der Herstellerseite nennt Specialized für die Turbo Levo 4 Alloy 105 Nm, 810 W und 840 Wh, dazu einen Premium-M5-Alloy-Rahmen und 150 mm Federweg hinten. Der Katalog nennt für das Turbo Levo 250 W; die 810 W des Herstellers beschreiben vermutlich die Spitzenleistung. Frag deshalb nach der EU-Ausführung und der Einstufung nach EN 15194. Quelle: [Specialized Turbo Levo 4 Alloy](https://www.specialized.com/us/en/turbo-levo-4-alloy/p/4221347) (Herstellerseite, Preise dort in US-Dollar).

Specialized stellt die vierte Generation im offiziellen Video [The All-New Turbo Levo 4](https://www.youtube.com/watch?v=-kheFuqbaZg) vom Kanal Specialized Bicycles vor (auf Englisch); das Video zeigt die Baureihe allgemein, nicht speziell die Alloy-Ausführung.

## Specialized Turbo Kenevo oder Turbo Levo: Welcher Einsatz, welcher Federweg? {#kenevo}

Das Specialized Turbo Kenevo führen wir nicht, deshalb nennen wir weder Preis noch Federweg. Das Turbo Levo ist im Katalog ein Trail-E-MTB mit Fully-Rahmen, das Turbo Levo SL die leichte Variante. Wer ein Kenevo sucht, fragt den Hersteller nach Federweg und Einsatzbereich.

Als Faustregel gilt für den Kauf: Erst den Einsatz klären (Touren, Trail, Bikepark), dann Motor und Akku wählen. Mehr zur Fully-Frage steht im Ratgeber [E-Bike Fully kaufen](/magazin/e-bike-fully-kaufen/). Das [Specialized Turbo Levo SL kaufen](/shop/e-bikes-pedelecs/specialized-turbo-levo-sl/) lohnt sich, wenn dir Gewicht wichtiger ist als Drehmoment und Akkugröße.

## Turbo Tero X6 und Turbo Levo 4 Pro: Was der Katalog nicht führt {#tero}

Weder das Specialized Turbo Tero X6 noch ein Specialized Turbo Levo 4 Pro stehen im Katalog. Wir geben keine Preise, Gewichte oder Ausstattungen an, die wir nicht belegen können. Das einzige Specialized-Trekkingrad im Katalog ist das Turbo Vado (2.745 €, 28,6 kg, 70 Nm).

Auf der Herstellerseite führt Specialized mehrere Levo-4-Ausführungen, darunter Alloy-, Comp- und S-Works-Modelle. Wer eine bestimmte Ausführung sucht, fragt vor der Bestellung an, ob sie lieferbar ist. Ein Aufpreis für „Pro“-Ausstattung lässt sich nur am Hersteller-Datenblatt belegen, nicht an unserem Katalog.

## Premium-E-MTB im Preisvergleich: Alternativen zum Turbo Levo {#alternativen}

Als Alternativen zum Turbo Levo kommen Trek, Canyon, Scott, Giant und Cube infrage. Das Trek Rail kostet 5.499 € und wiegt 24,3 kg; das Canyon Spectral:ON kostet 3.449 € und nennt Shimano EP801 mit 85 Nm und 800 Wh. Das Specialized Turbo Levo (4.500 €) liegt zwischen beiden.

Wer statt eines Fullys ein Tourenrad sucht: Der KTM Macina Preis liegt bei 4.599 €, und wer günstiger fahren will, kann das Cube Kathmandu Hybrid kaufen (3.599 €).

| Modell | Preis | Motor | Drehmoment | Akku | Gewicht |
|---|---|---|---|---|---|
| [Canyon Spectral:ON](/shop/e-bikes-pedelecs/canyon-spectral-on/) | 3.449 € | Shimano EP801 | 85 Nm | 800 Wh | k. A. |
| [Giant Trance E+](/shop/e-bikes-pedelecs/giant-trance-e/) | 3.439 € | Yamaha SyncDrive Pro | 85 Nm | k. A. | k. A. |
| [Scott Patron](/shop/e-bikes-pedelecs/scott-patron/) | 4.121 € | Bosch Performance Line CX | 85 Nm | 800 Wh | 25,3 kg |
| [Trek Rail](/shop/e-bikes-pedelecs/trek-rail/) | 5.499 € | Bosch Performance Line CX | 85 Nm | 625–800 Wh | 24,3 kg |

Wer günstiger fahren will, schaut auf Cube: Das [Cube Stereo Hybrid kaufen](/shop/e-bikes-pedelecs/cube-stereo-hybrid/) kostet 3.099 €, und das [Cube Reaction Hybrid kaufen](/shop/e-bikes-pedelecs/cube-reaction-hybrid/) als Hardtail 3.300 €. Beide nennen Bosch Performance Line CX mit 85 Nm. Der Vergleich der Cube-Serien steht im Ratgeber [Cube Light E-MTB kaufen](/magazin/cube-light-e-mtb-kaufen/).

Zahlst du mit Bitcoin oder USDT, erhältst du 5 % Rabatt direkt im Warenkorb. Die Tabelle zeigt die Ersparnis auf den Produktpreis, ohne Versand. Alle Zahlungswege erklärt unser Ratgeber [E-Bike auf Raten kaufen](/magazin/e-bike-auf-raten-kaufen/); eine eigene Ratenzahlung bieten wir nicht an.

| Modell | Preis | Ersparnis bei 5 % | Preis mit Krypto-Rabatt |
|---|---|---|---|
| Specialized Turbo Levo | 4.500 € | 225 € | 4.275 € |
| Specialized Turbo Levo SL | 5.919 € | 295,95 € | 5.623,05 € |
| Cube Stereo Hybrid | 3.099 € | 154,95 € | 2.944,05 € |
| Cube Reaction Hybrid | 3.300 € | 165 € | 3.135 € |
| Trek Rail | 5.499 € | 274,95 € | 5.224,05 € |

![Balkendiagramm: Gewicht von Specialized Turbo Levo SL, Cube Stereo Hybrid 160, Trek Rail, Specialized Turbo Levo und Turbo Vado in Kilogramm](/images/blog/blog-specialized-turbo-levo-alloy-gewichtsvergleich.webp "Gewicht in kg laut Katalog: Specialized und Alternativen")

## Rahmengröße, Akku und Service {#service-akku}

Die Rahmengröße hängt von Körpergröße, Schrittlänge und Fahrstil ab. Der Katalog nennt keine Rahmengrößen. Frag beim Händler oder Hersteller nach der Größentabelle und mach eine Probefahrt, bevor du ein Rad für über 4.000 € bestellst. Der ADFC rät bei Elektrorädern dazu: [ADFC-Ratgeber zum Elektrorad-Kauf](https://www.adfc.de/artikel/elektrorad-kaufberatung).

Vor dem Kauf eines Specialized Turbo Levo Alloy klärst du Rahmengröße und Akku schriftlich.

Beim Akku zählt die Kapazität: Das Turbo Levo nennt 700 bis 840 Wh, das Levo SL 320 bis 360 Wh. Ladegeräte und Ersatzakkus von Specialized führen wir nicht; ein Ersatzgerät muss der Hersteller für dein System freigeben. Mehr im Ratgeber [E-Bike Akkus kaufen](/magazin/e-bike-akkus-kaufen/).

## Wie testest du ein E-MTB-Fully vor dem Kauf? {#probefahrt}

Teste ein E-MTB-Fully an einer Steigung, auf losem Untergrund und im Abstieg, und achte auf Sitzposition, Federungsansprache und Motorverhalten. Eine Probefahrt von 30 bis 45 Minuten zeigt mehr als jedes Datenblatt. Notiere dir, ob der Motor beim Antreten ruckt und ob die Reichweitenanzeige zur Akkugröße passt.

Auch beim Specialized Turbo Levo Alloy ersetzt eine Probefahrt kein Datenblatt, und umgekehrt.

Drei Dinge prüfst du am Rad selbst: Wie viel Gewicht du beim Anheben spürst (24,72 kg beim Turbo Levo, 18,9 kg beim Levo SL laut Katalog), ob die Rahmengröße zu Schrittlänge und Oberkörper passt und wie leicht sich der Akku entnehmen lässt. Frag außerdem, welche Garantie der Hersteller auf Motor und Akku gibt und wer sie abwickelt.

## Häufige Fehler beim Kauf eines Premium-E-MTB {#fehler}

Die häufigsten Fehler sind ein ungeklärtes Modelljahr, eine falsche Rahmengröße und fehlende Servicepartner, und sie kosten bei einem Rad über 4.000 € schnell mehrere Hundert Euro. Das lässt sich vermeiden, wenn du vor der Bestellung fünf Punkte klärst:

- **Ausführung:** Alloy oder Carbon, Modelljahr, genaue Ausstattung schriftlich bestätigen lassen.
- **Leistung:** Katalog 250 W, Hersteller 810 W: die EU-Ausführung nach EN 15194 erfragen.
- **Gewicht:** Der Katalog nennt 24,72 kg für das Turbo Levo; die Ausführung bestimmt das Gewicht.
- **Service:** Wer wartet Motor und Fahrwerk in deiner Nähe?
- **Lieferung:** Per Spedition mit Termin; plane jemanden zum Abladen ein.

## Versand, Gewährleistung und Rückgabe {#service}

Wir liefern nach Deutschland, in alle EU-27-Staaten und in die Schweiz; in Deutschland per Express oder per Spedition mit Hebebühne. Lithium-Akkus über 100 Wh sind Gefahrgut: Der Transport erfolgt gemäß ADR Klasse 9 (UN 3480 / UN 3481) per Spedition. Der kostenlose Versand ab 199 € gilt nur für Kleinteile und Zubehör, nicht für komplette E-Bikes oder E-Motos.

Worauf du bei der Spedition achten musst, erklärt unser Beitrag zum [Versand von Lithium-Akkus als Gefahrgut ADR Klasse 9](/magazin/lithium-akku-kaufen/). Es gilt die gesetzliche Gewährleistung von zwei Jahren nach deutschem BGB. Die Rückgabe regelt unsere [Widerrufsseite](/widerruf/): Die Frist beträgt dort vierzehn Tage ab dem Tag, an dem du die Ware in Besitz genommen hast. Wir antworten gern per WhatsApp.

## Fazit: Welches Specialized passt zu dir?

Das Specialized Turbo Levo Alloy ist im Katalog als Turbo Levo (4.500 €) zu finden; die Alloy-Ausführung bestätigst du schriftlich. Wer Gewicht spart, schaut zum Levo SL (5.919 €). Wer sparen will, vergleicht mit Cube oder Canyon.

## Häufige Fragen zum Specialized Turbo Levo Alloy {#faq}

### Was kostet ein Specialized Turbo Levo Alloy?

Im Katalog kostet das Specialized Turbo Levo 4.500 €. Das Rahmenmaterial nennt der Katalog nicht; frag nach der Alloy-Ausführung. Mit Krypto-Zahlung (BTC oder USDT) sparst du 5 %.

### Ist das Kenevo für Einsteiger geeignet?

Das Specialized Turbo Kenevo führen wir nicht, deshalb beurteilen wir es nicht. Einsteiger vergleichen Federweg, Gewicht und Servicepartner und fahren das Rad Probe.

### Welche Akkugröße brauche ich?

Das hängt von Strecke und Gelände ab. Das Turbo Levo nennt 700 bis 840 Wh, das Levo SL 320 bis 360 Wh. Wer lange Touren fährt, wählt die größere Kapazität; wer Gewicht spart, das SL.

### Ist es ein Pedelec nach EN 15194?

Der Katalog nennt für das Turbo Levo 250 W und 25 km/h; die Herstellerseite nennt 810 W. Frag nach der EU-Ausführung nach EN 15194:2017+A1:2024 (250 W, 25 km/h).

### Ist das Modell pedelec-konform nach EN 15194?

Die Modelle in diesem Beitrag nennen 250 W und 25 km/h. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt).`,
  },
  {
    slug: 'ktm-e-bikes-kaufen',
    title: 'KTM E-Bikes kaufen: Modelle, Preise & Alternativen',
    excerpt: 'KTM E-Bikes kaufen: das KTM Macina im Katalog, dazu Kalkhoff, Giant und Cube als Alternativen mit Preisen, Gewicht, Akku-Hinweisen und 5 % Krypto-Rabatt.',
    category: 'Kaufberatung',
    date: '2026-12-16',
    updated: '2026-12-17',
    readTime: '10 Min. Lesezeit',
    image: '/images/blog/blog-ktm-e-bikes-kaufen.webp',
    imageAlt: 'Grafik zu KTM E-Bikes kaufen: KTM Macina für 4.599 € mit Bosch Performance Line CX, 23,4 kg, 25 km/h und 5 % Krypto-Rabatt',
    author: 'E-MOTO Europe Redaktion',
    related: ['ktm-macina', 'cube-reaction-hybrid', 'cube-stereo-hybrid', 'cube-kathmandu-hybrid'],
    content: `Wer **KTM E-Bikes kaufen** will, findet im Katalog genau ein KTM-Fahrrad: das KTM Macina für 4.599 € mit Bosch Performance Line CX, 23,4 kg und 500 bis 800 Wh. Ein KTM E-MTB führen wir nicht, wer ein KTM E-Bike kaufen will, hat im Katalog also eine klare Auswahl. Dieser Ratgeber zeigt, was KTM im Katalog heißt, wie Kalkhoff und Giant dagegen aussehen, welche Cube-Modelle sich als MTB-Alternative anbieten und wie du bei Akku und Ladegerät keinen Fehlkauf machst.

> **Hinweis:** Die Modelle in diesem Beitrag sind Pedelecs. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt). Preise sind Shop-Preise inklusive 19 % deutscher MwSt; technische Daten stammen vom Hersteller und können je nach Ausführung und Modelljahr abweichen.

## KTM E-Bikes kaufen: Welche Modellreihe passt? {#modelle}

Im Katalog steht ein KTM-Fahrrad: das KTM Macina, ein Trekking-E-Bike mit Bosch Performance Line CX, 250 W und 25 km/h. Es wiegt 23,4 kg und kostet 4.599 €. Das KTM Freeride E ist dagegen kein Fahrrad, sondern ein E-Offroad-Motorrad.

Wer KTM E-Bikes kaufen will, vergleicht zuerst Rahmenform und Akku.

| Modell | Preis | Motor | Drehmoment | Akku | Gewicht |
|---|---|---|---|---|---|
| [Giant Talon E+](/shop/e-bikes-pedelecs/giant-talon-e/) | 2.599 € | k. A. | 75 Nm | 430 Wh | k. A. |
| [Kalkhoff Endeavour](/shop/e-bikes-pedelecs/kalkhoff-endeavour/) | 2.810 € | Bosch Performance Line CX | 45 Nm | 540–600 Wh | 26,7 kg |
| [Giant Trance E+](/shop/e-bikes-pedelecs/giant-trance-e/) | 3.439 € | Yamaha SyncDrive Pro | 85 Nm | k. A. | k. A. |
| [Giant Explore E+](/shop/e-bikes-pedelecs/giant-explore-e/) | 4.000 € | k. A. | 85 Nm | 625–800 Wh | 29,1 kg |
| [KTM Macina](/shop/e-bikes-pedelecs/ktm-macina/) | 4.599 € | Bosch Performance Line CX | k. A. | 500–800 Wh | 23,4 kg |

„k. A.“ heißt: Der Katalog nennt den Wert nicht. Das gilt auch für das Drehmoment des Macina; frag es vor der Bestellung ab. Wer den [KTM Macina Preis](/shop/e-bikes-pedelecs/ktm-macina/) mit den Trekking-Rädern von Kalkhoff und Giant vergleicht, sieht: Das Macina ist das teuerste, aber auch das leichteste Rad der Tabelle.

Das KTM Freeride E (9.999 €, 111 kg, 80 km/h, 3,9 kWh) gehört zu den kompletten E-Motos; den [KTM Freeride E Preis](/shop/komplette-e-motos/ktm-freeride-e/) zeigt die Produktseite.

> **Hinweis:** Die Fahrzeuge in diesem Beitrag sind Elektro-Motorräder, keine Pedelecs. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Preise sind Shop-Preise inklusive 19 % deutscher MwSt; technische Daten stammen vom Hersteller und können je nach Ausführung abweichen.

## KTM E-MTB: Gibt es das im Katalog? {#ktm-emtb}

Ein KTM E-MTB gibt es im Katalog nicht. Wer ein KTM E-Bike kaufen will, findet dort nur das Macina als Trekking-Modell. Wer ein KTM E-MTB Bike sucht, bekommt im Katalog stattdessen E-Mountainbikes anderer Marken mit Bosch- oder Yamaha-Antrieb. Wir erfinden keine KTM-Modelle, die wir nicht führen.

Wer nach „E-Bike KTM MTB“ oder „E-Bike MTB KTM“ sucht, findet im Katalog kein KTM-E-Mountainbike, sondern das KTM Macina. Für das Gelände zeigen wir weiter unten Cube-Modelle mit Bosch Performance Line CX.

| Modell | Preis | Motor | Drehmoment | Akku | Gewicht |
|---|---|---|---|---|---|
| [Haibike Hardseven](/shop/e-bikes-pedelecs/haibike-hardseven/) | 1.800 € | Yamaha PW-ST | 70 Nm | 630–750 Wh | k. A. |
| [Trek Powerfly](/shop/e-bikes-pedelecs/trek-powerfly/) | 3.295 € | Bosch Performance Line CX | 85 Nm | 500–800 Wh | 24,7 kg |
| [Focus JAM²](/shop/e-bikes-pedelecs/focus-jam/) | 3.499 € | Bosch Performance Line CX | 85 Nm | 600–800 Wh | 24,4 kg |
| [Scott Patron](/shop/e-bikes-pedelecs/scott-patron/) | 4.121 € | Bosch Performance Line CX | 85 Nm | 800 Wh | 25,3 kg |

Wer ein KTM E-MTB sucht, vergleicht am besten nach Motor, Drehmoment und Akku statt nach dem Markennamen. Mehr Hintergründe liefert unser Ratgeber [E-Bike Fully kaufen](/magazin/e-bike-fully-kaufen/).

## Cube als MTB-Alternative zu KTM {#cube}

Als Alternative zum KTM E-MTB bieten sich Cube-Modelle mit Bosch Performance Line CX und 85 Nm an. Wer das [Cube Reaction Hybrid kaufen](/shop/e-bikes-pedelecs/cube-reaction-hybrid/) will, zahlt 3.300 € für ein Hardtail mit 26,9 kg. Das [Cube Stereo Hybrid kaufen](/shop/e-bikes-pedelecs/cube-stereo-hybrid/) kostet 3.099 € als Fully. Fürs Touren gibt es das [Cube Kathmandu Hybrid kaufen](/shop/e-bikes-pedelecs/cube-kathmandu-hybrid/) für 3.599 € mit 800 Wh.

Wer KTM E-Bikes kaufen will, aber ein E-MTB sucht, findet hier die Cube-Modelle.

Den Vergleich der Cube-Serien findest du im Ratgeber [Cube Light E-MTB kaufen](/magazin/cube-light-e-mtb-kaufen/).

Zahlst du mit Bitcoin oder USDT, erhältst du 5 % Rabatt direkt im Warenkorb. Die Tabelle zeigt die Ersparnis auf den Produktpreis, ohne Versand. Alle Zahlungswege erklärt unser Ratgeber [E-Bike auf Raten kaufen](/magazin/e-bike-auf-raten-kaufen/); eine eigene Ratenzahlung bieten wir nicht an.

| Modell | Preis | Ersparnis bei 5 % | Preis mit Krypto-Rabatt |
|---|---|---|---|
| KTM Macina | 4.599 € | 229,95 € | 4.369,05 € |
| Kalkhoff Endeavour | 2.810 € | 140,50 € | 2.669,50 € |
| Cube Reaction Hybrid | 3.300 € | 165 € | 3.135 € |
| Cube Stereo Hybrid | 3.099 € | 154,95 € | 2.944,05 € |
| Cube Kathmandu Hybrid | 3.599 € | 179,95 € | 3.419,05 € |

## Kalkhoff E-Bike kaufen: Endeavour im Vergleich {#kalkhoff}

Ein Kalkhoff E-Bike im Katalog ist das Endeavour, ein Trekking-E-Bike für 2.810 € mit 26,7 kg und 540 bis 600 Wh. Der Katalog nennt als Motor Bosch Performance Line CX mit 45 Nm.

Beim E-Bike kaufen: Kalkhoff ist im Katalog mit dem Endeavour für 2.810 € vertreten.

Wer das [Kalkhoff Endeavour kaufen](/shop/e-bikes-pedelecs/kalkhoff-endeavour/) will, bekommt für 2.810 € ein Rad, das 1.789 € weniger kostet als das KTM Macina. Dafür wiegt es 3,3 kg mehr. Willst du ein E-Bike Kalkhoff kaufen, das du auch im Alltag nutzt, passt das Endeavour in dieses Profil. Ob es zu deinem Einsatz passt, entscheidest du an Ausstattung und Probefahrt.

## Akku für E-Bike Kalkhoff und Giant Ladegerät: Was passt wirklich? {#akku}

Ein Akku für ein E-Bike von Kalkhoff muss zum Antriebssystem des Rads passen, nicht nur zur Marke. Beim Endeavour nennt der Katalog 540 bis 600 Wh. Akkus und Ladegeräte einzelner Fahrradmarken führen wir nicht; wir geben deshalb keine Kompatibilitätsliste an.

Ein Giant Ladegerät (E-Bike) bekommst du beim Giant-Händler; wir führen es nicht. Nutze immer das Ladegerät, das der Hersteller für dein Akkusystem freigibt.

Dasselbe gilt für ein Giant Ladegerät fürs E-Bike: Das Ladegerät gehört zum Akkusystem des jeweiligen Modells. Giant Talon E+ (430 Wh), Trance E+ und Explore E+ (625 bis 800 Wh) nennen im Katalog unterschiedliche Kapazitäten. Prüfe vier Punkte:

1. **Akkusystem und Modelljahr:** exakte Bezeichnung beim Hersteller erfragen.
2. **Originalgerät:** Ein Ersatzgerät muss der Hersteller für dein System freigeben.
3. **Ladestrom:** Er bestimmt die Ladezeit; die Herstellerangabe zählt.
4. **Lagerung:** Lithium-Akkus trocken und bei moderater Temperatur laden und lagern.

Mehr dazu steht im Ratgeber [E-Bike Akkus kaufen](/magazin/e-bike-akkus-kaufen/). Zum Antrieb gibt es das Video [Performance Line CX | Power meets Control](https://www.youtube.com/watch?v=oZDiPHsHXMY) vom Kanal Bosch eBike Systems.

## Giant, Haibike & Co.: Alternativen im Preisvergleich {#alternativen}

Als Alternativen zu KTM bieten sich Giant, Haibike, Trek und Focus an. Das günstigste Rad der beiden Tabellen ist das Haibike Hardseven für 1.800 € (Yamaha PW-ST, 70 Nm). Das Giant Talon E+ kostet 2.599 € bei 75 Nm und 430 Wh; das Giant Explore E+ kostet 4.000 € und gibt eine Reichweite bis 200 km an.

Wer KTM E-Bikes kaufen möchte, aber ein anderes Budget hat, findet hier die Alternativen.

Der Preisabstand zum Macina ist groß: Das Haibike Hardseven kostet 2.799 € weniger, bietet aber 5 Nm weniger Drehmoment als das Giant Talon E+. Die Reichweitenangabe des Giant Explore E+ ist eine Herstellerangabe aus dem Katalog; die reale Reichweite hängt von Fahrer, Gelände und Unterstützungsstufe ab. Mehr Trekking-Modelle zeigt der Ratgeber [Trekking E-Bike kaufen](/magazin/trekking-e-bike-kaufen/).

![Balkendiagramm: Katalogpreise von KTM Macina, Kalkhoff Endeavour, Giant Talon E+, Haibike Hardseven und Cube Reaction Hybrid in Euro](/images/blog/blog-ktm-e-bikes-preisvergleich.webp "Preise in Euro laut Katalog: KTM Macina und Alternativen")

## Kaufcheck: Garantie, Service und Lieferung {#kaufcheck}

Vor dem Kauf eines KTM E-Bikes oder eines Alternativmodells klärst du fünf Punkte. Der Katalog nennt sie nicht überall, und ein Fehlkauf lässt sich so vermeiden:

Bevor du KTM E-Bikes kaufen gehst, klärst du Lieferzeit, Größe und Service.

- **Variante:** Welche Ausstattung und welches Modelljahr bekommst du genau? Schriftlich bestätigen lassen.
- **Drehmoment:** Beim KTM Macina fehlt die Angabe, beim Kalkhoff Endeavour passt sie nicht zum Motor.
- **Rahmengröße:** Der Katalog nennt keine Größen; frag beim Hersteller oder Händler nach.
- **Service:** Wer repariert das Rad und den Antrieb in deiner Nähe? Das klärst du vor dem Kauf.
- **Lieferung:** Per Spedition mit Termin; plane jemanden zum Abladen ein.

Die Hersteller informieren auf ihren Seiten über ihre Modelle: [KTM Bikes](https://www.ktm-bikes.at/ktm-bike/macina-style-610.html) zeigt ein Macina-Modell, [Kalkhoff](https://www.kalkhoff-bikes.com/de_de) die aktuelle Reihe. Der ADFC rät bei Elektrorädern zur Probefahrt: [ADFC-Ratgeber zum Elektrorad-Kauf](https://www.adfc.de/artikel/elektrorad-kaufberatung).

## Versand, Gewährleistung und Rückgabe {#service}

Wir liefern nach Deutschland, in alle EU-27-Staaten und in die Schweiz; in Deutschland per Express oder per Spedition mit Hebebühne. Lithium-Akkus über 100 Wh sind Gefahrgut: Der Transport erfolgt gemäß ADR Klasse 9 (UN 3480 / UN 3481) per Spedition. Der kostenlose Versand ab 199 € gilt nur für Kleinteile und Zubehör, nicht für komplette E-Bikes oder E-Motos.

Worauf du bei der Spedition achten musst, erklärt unser Beitrag zum [Versand von Lithium-Akkus als Gefahrgut ADR Klasse 9](/magazin/lithium-akku-kaufen/). Es gilt die gesetzliche Gewährleistung von zwei Jahren nach deutschem BGB. Die Rückgabe regelt unsere [Widerrufsseite](/widerruf/): Die Frist beträgt dort vierzehn Tage ab dem Tag, an dem du die Ware in Besitz genommen hast. Wir antworten gern per WhatsApp.

## Fazit: Welches Rad passt zu dir?

KTM E-Bikes kaufen heißt im Katalog: das Macina für 4.599 €. Das KTM E-Bike kaufen ist damit eine klare Entscheidung für ein Trekking-Rad. Wer ein KTM E-MTB sucht, vergleicht mit Cube, Trek oder Focus. Wer günstiger fahren will, schaut zum Kalkhoff Endeavour oder zum Giant Talon E+. Bei Akku und Ladegerät gilt: nur Originalteile für dein System.

## Häufige Fragen zu KTM E-Bikes {#faq}

### Was kostet ein KTM E-MTB?

Ein KTM E-MTB führen wir nicht. Das einzige KTM-Fahrrad im Katalog ist das Macina für 4.599 €. Wer KTM E-Bikes kaufen will, klärt Drehmoment und Ausstattung vorher. Mit Krypto-Zahlung (BTC oder USDT) sparst du 5 %.

### Ist Kalkhoff günstiger als KTM?

Im Katalog ja: Das Kalkhoff Endeavour kostet 2.810 €, das KTM Macina 4.599 €. Das Macina wiegt mit 23,4 kg weniger als das Endeavour mit 26,7 kg. Wer ein Kalkhoff E-Bike kaufen will, fragt die genaue Antriebsvariante ab.

### Wie lange hält der Akku?

Das hängt von Kapazität, Gelände und Unterstützungsstufe ab. Der Katalog nennt Kapazitäten, aber keine Garantiewerte pro Akku. Beim Akku für ein E-Bike von Kalkhoff oder KTM zählt die Herstellerangabe zu Ladezyklen und Pflege.

### Gibt es Ladegeräte einzeln zu kaufen?

Ladegeräte für einzelne Marken führen wir nicht, auch kein Giant Ladegerät fürs E-Bike. Das Ladegerät muss zum Akkusystem des Modells passen; frag den Hersteller nach der freigegebenen Variante.

### Ist das Modell pedelec-konform nach EN 15194?

Die Modelle in diesem Beitrag nennen 250 W und 25 km/h. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt).`,
  },
  {
    slug: 'cube-light-e-mtb-kaufen',
    title: 'Cube Light E-MTB kaufen: Modelle, Preise, Ladegerät',
    excerpt: 'Cube Light E-MTB kaufen: Reaction und Stereo mit Bosch CX im Katalogvergleich, dazu Preise, Gewicht, Ladegerät-Hinweise und leichte Alternativen mit 5 % Krypto-Rabatt.',
    category: 'Kaufberatung',
    date: '2026-12-16',
    updated: '2026-12-17',
    readTime: '10 Min. Lesezeit',
    image: '/images/blog/blog-cube-light-e-mtb-kaufen.webp',
    imageAlt: 'Grafik zum Cube Light E-MTB kaufen: vier Cube E-MTBs ab 2.379 €, leichtestes Modell 23,9 kg, Bosch Performance Line CX mit 85 Nm',
    author: 'E-MOTO Europe Redaktion',
    related: ['cube-stereo-hybrid', 'cube-reaction-hybrid', 'cube-kathmandu-hybrid', 'ktm-macina'],
    content: `Wer ein **Cube Light E-MTB kaufen** will, stößt im Katalog auf eine Lücke: Eine Cube-Serie namens „Light“ führen wir nicht. Vier Cube-E-MTBs stehen im Katalog, vom Reaction Hybrid Pro für 2.379 € bis zum Stereo Hybrid 160 für 4.200 €; das leichteste davon wiegt 23,9 kg. Dieser Ratgeber ordnet die Cube-Serien, nennt Preise, erklärt die Ladegerät-Frage und zeigt, welche Modelle im Katalog wirklich leicht sind.

> **Hinweis:** Die Modelle in diesem Beitrag sind Pedelecs. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt). Preise sind Shop-Preise inklusive 19 % deutscher MwSt; technische Daten stammen vom Hersteller und können je nach Ausführung und Modelljahr abweichen.

## Cube Light E-MTB kaufen: Welche Serie ist das richtige Modell? {#serie}

Ein Cube Light E-MTB gibt es im Katalog nicht als eigene Serie. Cube-E-MTBs sind dort Reaction (Hardtail), Stereo und Stereo 160 (Fully), alle mit Bosch Performance Line CX und 85 Nm. Das leichteste Modell ist das Stereo Hybrid 160 mit 23,9 kg. Ein Hardtail wie das Reaction Hybrid wiegt 26,9 kg.

| Modell | Preis | Motor | Drehmoment | Akku | Gewicht |
|---|---|---|---|---|---|
| [Cube Reaction Hybrid Pro](/shop/e-bikes-pedelecs/cube-reaction-hybrid-pro/) | 2.379 € | Bosch Performance Line CX | 85 Nm | 800 Wh | 26,9 kg |
| [Cube Stereo Hybrid](/shop/e-bikes-pedelecs/cube-stereo-hybrid/) | 3.099 € | Bosch Performance Line CX | 85 Nm | 625–750 Wh | k. A. |
| [Cube Reaction Hybrid](/shop/e-bikes-pedelecs/cube-reaction-hybrid/) | 3.300 € | Bosch Performance Line CX | 85 Nm | 600–800 Wh | 26,9 kg |
| [Cube Stereo Hybrid 160](/shop/e-bikes-pedelecs/cube-stereo-hybrid-160/) | 4.200 € | Bosch Performance Line CX | 85 Nm | 750 Wh | 23,9 kg |

„k. A.“ bedeutet: Der Katalog nennt diesen Wert nicht. Die Preise sind Shop-Preise inklusive 19 % MwSt. Wer das [Cube Stereo Hybrid kaufen](/shop/e-bikes-pedelecs/cube-stereo-hybrid/) will, muss wissen: Der Katalog nennt dafür kein Gewicht; frag es vor der Bestellung ab.

Die Wahl zwischen Hardtail und Fully hängt vom Gelände ab: Das Hardtail ist einfacher und im Katalog günstiger, das Fully bietet mehr Komfort auf ruppigen Trails. Eine ausführliche Entscheidungshilfe findest du in unserem Ratgeber [E-Bike Fully kaufen](/magazin/e-bike-fully-kaufen/).

## Cube E-Bike günstig kaufen: Worauf du bei Rabatten achtest {#preis}

Ein Cube E-Bike günstig kaufen heißt: Preise vergleichen und nicht auf Rabattversprechen vertrauen. Das günstigste Cube-E-MTB im Katalog ist das Reaction Hybrid Pro für 2.379 €.

Das ist ein Datenpunkt, den du vor dem Kauf klärst: Frag nach der genauen Ausstattung (Akkugröße, Federgabel, Bremsen) beider Varianten. Der Katalog nennt für das Pro 800 Wh, für das Reaction Hybrid 600 bis 800 Wh. Wir erfinden keine Rabatte und keine Streichpreise.

Sparen kannst du bei der Zahlung: Mit BTC oder USDT erhältst du 5 %.

Zahlst du mit Bitcoin oder USDT, erhältst du 5 % Rabatt direkt im Warenkorb. Die Tabelle zeigt die Ersparnis auf den Produktpreis, ohne Versand. Alle Zahlungswege erklärt unser Ratgeber [E-Bike auf Raten kaufen](/magazin/e-bike-auf-raten-kaufen/); eine eigene Ratenzahlung bieten wir nicht an.

| Modell | Preis | Ersparnis bei 5 % | Preis mit Krypto-Rabatt |
|---|---|---|---|
| Cube Reaction Hybrid Pro | 2.379 € | 118,95 € | 2.260,05 € |
| Cube Stereo Hybrid | 3.099 € | 154,95 € | 2.944,05 € |
| Cube Reaction Hybrid | 3.300 € | 165 € | 3.135 € |
| Cube Stereo Hybrid 160 | 4.200 € | 210 € | 3.990 € |

## Cube E-Bikes MTB und Trekking: Stereo, Reaction und Kathmandu im Überblick {#reihen}

Cube E-Bikes MTB gibt es als Hardtail (Reaction) und Fully (Stereo); die Trekking-Reihen heißen Kathmandu, Touring, Nuride und Supreme. Wer ein [Cube Reaction Hybrid kaufen](/shop/e-bikes-pedelecs/cube-reaction-hybrid/) will, bekommt ein Hardtail mit 26,9 kg. Wer ein E-Bike Cube kaufen will, das auch Alltag und Tour kann, schaut zu den Trekking-Modellen.

Beim E-Bike kaufen: Cube oder eine andere Marke? Im Katalog stehen von Cube Stereo, Reaction und Kathmandu; Alternativen anderer Marken zeigen die Tabellen in diesem Ratgeber.

| Modell | Preis | Motor | Drehmoment | Akku | Gewicht |
|---|---|---|---|---|---|
| [Cube Touring Hybrid](/shop/e-bikes-pedelecs/cube-touring-hybrid/) | 2.399 € | Bosch Performance Line | 90 Nm | 800 Wh | 26,1 kg |
| [Cube Supreme Hybrid](/shop/e-bikes-pedelecs/cube-supreme-hybrid/) | 2.509 € | Bosch Performance Line | 75 Nm | 500–625 Wh | 27,9 kg |
| [Cube Nuride Hybrid](/shop/e-bikes-pedelecs/cube-nuride-hybrid/) | 2.729 € | Bosch Performance Line | 85 Nm | 600–800 Wh | k. A. |
| [Cube Kathmandu Hybrid](/shop/e-bikes-pedelecs/cube-kathmandu-hybrid/) | 3.599 € | Bosch Performance Line CX | 85 Nm | 800 Wh | 27,5 kg |

Wer das [Cube Kathmandu Hybrid kaufen](/shop/e-bikes-pedelecs/cube-kathmandu-hybrid/) will, zahlt 3.599 €; es wiegt 27,5 kg und hat 800 Wh. Das Cube Touring Hybrid ist mit 2.399 € das günstigste Trekking-Modell und nennt als einziges 90 Nm. Das Cube Nuride Hybrid steht ohne Gewichtsangabe im Katalog. Mehr zu Trekking-Rädern findest du im Ratgeber [Trekking E-Bike kaufen](/magazin/trekking-e-bike-kaufen/).

Zum Vergleich mit einer anderen Marke: Der [KTM Macina Preis](/shop/e-bikes-pedelecs/ktm-macina/) liegt bei 4.599 €, das Gewicht bei 23,4 kg, ebenfalls mit Bosch Performance Line CX. Es ist leichter als jedes Cube-Hardtail im Katalog, kostet aber auch mehr als das Cube Stereo Hybrid 160.

## Echtes Leichtgewicht: Light E-MTB ohne Cube {#leicht}

Wer ein wirklich leichtes E-MTB sucht, findet im Katalog zwei Modelle jenseits von Cube: Das Orbea Rise wiegt 16,3 kg und kostet 3.520 €, das Specialized Turbo Levo SL wiegt 18,9 kg und kostet 5.919 €. Der Preis des geringen Gewichts ist der kleinere Motor: Das Rise nennt 60 Nm und 420 Wh, das Levo SL 50 Nm und 320 bis 360 Wh.

Ein Cube Light E-MTB im engeren Sinn führt der Katalog nicht; die leichtesten Cube-Räder stehen in der Tabelle.

![Balkendiagramm: Gewicht von Orbea Rise, Specialized Turbo Levo SL, Cube Stereo Hybrid 160, KTM Macina und Cube Reaction Hybrid in Kilogramm](/images/blog/blog-cube-light-e-mtb-gewichtsvergleich.webp "Gewicht in kg nach Katalogangabe: leichte E-MTBs im Vergleich")

Ein Cube Stereo Hybrid 160 mit 23,9 kg und 750 Wh bietet dagegen den Bosch-CX-Motor mit 85 Nm; das ist ein anderer Kompromiss. Mehr zum Orbea findest du im Beitrag [E-Bike Orbea kaufen](/magazin/e-bike-orbea-kaufen/).

## Cube E-Bike Ladegerät: Welches passt zu welchem Akku? {#ladegeraet}

Ein Cube E-Bike Ladegerät muss zum Akkusystem passen, nicht zur Marke des Rahmens. Alle Cube-E-MTBs im Katalog nutzen Bosch-Antriebe; das Ladegerät richtet sich nach dem Bosch-System des konkreten Modells. Welches Gerät zu deinem Modell gehört, steht in der Herstellerangabe. Ein Ladegerät führen wir nicht im Katalog, deshalb gibt es hier keine Kompatibilitätsliste.

Beim Kauf prüfst du vier Dinge:

1. **Akkusystem und Modelljahr:** Frag nach der genauen Bezeichnung von Akku und Antrieb.
2. **Originalgerät oder Ersatz:** Ein Ersatzgerät muss der Hersteller für dein System freigeben.
3. **Ladestrom:** Er bestimmt die Ladezeit; die Herstellerangabe zählt, nicht ein Händlerversprechen.
4. **Lagerung:** Lithium-Akkus lädst und lagerst du nach Herstellerangabe trocken und bei moderater Temperatur.

Mehr zu Akkus und Laden steht in unserem Ratgeber [E-Bike Akkus kaufen](/magazin/e-bike-akkus-kaufen/). Zum Antrieb gibt es das Video [Performance Line CX | Power meets Control](https://www.youtube.com/watch?v=oZDiPHsHXMY) vom Kanal Bosch eBike Systems; die Herstellerseite zur [Performance Line CX](https://www.bosch-ebike.com/en/products/performance-line-cx) ergänzt die Eckdaten.

## Wie finde ich die richtige Rahmengröße? {#rahmen}

Die richtige Rahmengröße hängt von Körpergröße, Schrittlänge und Fahrstil ab. Der Katalog nennt keine Rahmengrößen, Sitzrohrlängen oder Reach-Werte. Größenangaben je Modell holst du beim Hersteller [Cube](https://www.cube.eu/de/) oder beim Händler; Größe und Ausstattung fragst du vor der Bestellung schriftlich ab.

Der ADFC rät bei Elektrorädern zur Probefahrt: Passt die Sitzposition, reicht die Federung, fährt es sich bequem? Das gilt für ein Fully noch mehr als für ein Hardtail. Quelle: [ADFC-Ratgeber zum Elektrorad-Kauf](https://www.adfc.de/artikel/elektrorad-kaufberatung).

## Cube E-Bike kaufen: Checkliste vor der Bestellung {#checkliste}

Bevor du ein Cube E-Bike kaufen willst, klärst du fünf Punkte, weil der Katalog sie nicht überall nennt:

- **Modell und Variante:** Hardtail oder Fully, Standard oder Pro; die genaue Ausstattung schriftlich bestätigen lassen.
- **Gewicht:** Fürs Stereo Hybrid fehlt die Angabe im Katalog.
- **Akku:** Kapazität, Ausführung, Ladegerät.
- **Rahmengröße:** Nach Körpergröße und Schrittlänge.
- **Lieferung:** Per Spedition mit Termin; plane jemanden zum Abladen ein.

## Versand, Gewährleistung und Rückgabe {#service}

Wir liefern nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich; in Deutschland per Express oder per Spedition mit Hebebühne. Lithium-Akkus über 100 Wh sind Gefahrgut: Der Transport erfolgt gemäß ADR Klasse 9 (UN 3480 / UN 3481) per Spedition. Der kostenlose Versand ab 199 € gilt nur für Kleinteile und Zubehör, nicht für komplette E-Bikes oder E-Motos.

Worauf du bei der Spedition achten musst, erklärt unser Beitrag zum [Versand von Lithium-Akkus als Gefahrgut ADR Klasse 9](/magazin/lithium-akku-kaufen/). Es gilt die gesetzliche Gewährleistung von zwei Jahren nach deutschem BGB. Die Rückgabe regelt unsere [Widerrufsseite](/widerruf/): Die Frist beträgt dort vierzehn Tage ab dem Tag, an dem du die Ware in Besitz genommen hast. Wir antworten gern per WhatsApp.

## Fazit: Welches Cube-E-MTB passt zu dir?

Ein Cube Light E-MTB gibt es bei uns nicht, aber vier Cube-E-MTBs mit Bosch-CX-Motor. Für den Einstieg ist das Reaction Hybrid Pro (2.379 €) der günstigste Weg, für Trails das Stereo Hybrid 160. Wer wirklich leicht fahren will, vergleicht mit Orbea Rise oder Specialized Turbo Levo SL.

## Häufige Fragen zum Cube Light E-MTB {#faq}

### Welches Cube E-MTB ist leicht?

Im Katalog ist das Cube Stereo Hybrid 160 mit 23,9 kg das leichteste Cube-E-MTB. Ein Cube Light E-MTB als eigene Serie führen wir nicht. Wirklich leicht sind das Orbea Rise (16,3 kg) und das Specialized Turbo Levo SL (18,9 kg).

### Was kostet ein Cube Stereo Hybrid?

Das Cube Stereo Hybrid kostet im Katalog 3.099 €, das Stereo Hybrid 160 kostet 4.200 €. Beide haben Bosch Performance Line CX mit 85 Nm. Mit Krypto-Zahlung (BTC oder USDT) sparst du 5 %. Wer ein Cube E-Bike kaufen will, klärt Ausstattung und Rahmengröße vorher.

### Passt jedes Ladegerät zu meinem Cube-Akku?

Nein. Ein Cube E-Bike Ladegerät muss zum Akkusystem deines Modells passen. Der Katalog führt kein Ladegerät, deshalb nennen wir keine Kompatibilitätsliste. Frag nach der genauen Bezeichnung von Akku und Antrieb und nutze nur vom Hersteller freigegebene Geräte.

### Wie lange ist die Garantie?

Es gilt die gesetzliche Gewährleistung von zwei Jahren nach deutschem BGB. Eine zusätzliche Herstellergarantie nennt der Katalog nicht; frag danach, bevor du bestellst.

### Ist das Modell pedelec-konform nach EN 15194?

Die Modelle in diesem Beitrag nennen 250 W und 25 km/h. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt).`,
  },
  {
    slug: 'e-bike-lastenraeder-kaufen',
    title: 'E-Bike Lastenräder kaufen: Modelle & Preise im Vergleich',
    excerpt: 'E-Bike Lastenräder kaufen: Tern GSD, Tern HSD, Urban Arrow Family, Babboe Curve und Fiido Titan im Katalogvergleich mit Preisen, Gewicht, Motor und Krypto-Rabatt.',
    category: 'Kaufberatung',
    date: '2026-12-16',
    updated: '2026-12-22',
    readTime: '10 Min. Lesezeit',
    image: '/images/blog/blog-e-bike-lastenraeder-kaufen.webp',
    imageAlt: 'Grafik zu E-Bike Lastenräder kaufen: fünf Modelle von 1.699 € bis 4.974 €, Motor Bosch oder Yamaha, 25 km/h und 5 % Krypto-Rabatt',
    author: 'E-MOTO Europe Redaktion',
    related: ['tern-gsd', 'urban-arrow-family', 'babboe-curve', 'tern-hsd'],
    content: `**E-Bike Lastenräder** kaufen heißt: Zuladung, Motor und Preis zusammen denken. Im Katalog stehen fünf Modelle, vom Fiido Titan für 1.699 € bis zum Urban Arrow Family für 4.974 €. Wer ein E-Bike Lastenrad für Kinder, Einkäufe oder den Hund sucht, bekommt hier die Katalogdaten in einer Tabelle, eine klare Einordnung von Bauarten und eine ehrliche Liste dessen, was wir nicht führen (zum Beispiel kein Cube Lastenrad und kein Fiido T2).

> **Hinweis:** Die Modelle in diesem Beitrag sind Pedelecs. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt). Preise sind Shop-Preise inklusive 19 % deutscher MwSt; technische Daten stammen vom Hersteller und können je nach Ausführung und Modelljahr abweichen.

## E-Bike Lastenräder kaufen: Welcher Typ passt zu Familie, Hund oder Gewerbe? {#typ}

Ein E-Bike Lastenrad ist ein Pedelec mit verstärktem Rahmen, Lastenträger oder Transportbox und einem Motor, der auch mit Last am Berg anschiebt. Im Katalog stehen die Typen „Cargo kompakt“ (Tern GSD, Tern HSD), „Cargo“ (Urban Arrow Family, Babboe Curve) und „Fatbike Cargo“ (Fiido Titan). Welcher passt, hängt davon ab, was du transportierst und wo du das Rad abstellst.

E-Bike Lastenräder unterscheiden sich vor allem in Zuladung, Motor und Gewicht.

- **Familie mit Kindern:** Zwei Kinder und Einkäufe verlangen viel Zuladung und einen stabilen Ständer. Hier liegen Tern GSD, Urban Arrow Family und Babboe Curve.
- **Einkauf und Alltag in der Stadt:** Ein kompaktes Cargo wie das Tern HSD (28,9 kg) ist handlicher und passt leichter in den Keller.
- **Hund oder Gelände:** Das Fiido Titan ist ein Fatbike mit Lastenträger; für den Hund brauchst du eine passende Sicherung, die der Katalog nicht beschreibt.

Nach dem ADFC gilt ein Pedelec mit Unterstützung bis 25 km/h rechtlich als Fahrrad; die Dauerleistung darf 250 Watt betragen. Alle fünf Modelle nennen im Katalog 250 W und 25 km/h. Die Quelle dazu ist der [ADFC-Ratgeber zum Elektrorad-Kauf](https://www.adfc.de/artikel/elektrorad-kaufberatung).

## Lastenrad kaufen: Longtail, Bakfiets oder Fatbike-Cargo? {#bauart}

Ein Lastenrad kaufen heißt zuerst: die Bauart wählen. Beim kompakten Cargo (Tern GSD, HSD) sitzt die Last hinten auf einem verlängerten Gepäckträger, das Rad bleibt kurz und wendig. Beim klassischen Cargo (Urban Arrow Family, Babboe Curve) wird die Last in einer Box transportiert, meist vor dem Fahrer. Das Fatbike-Cargo (Fiido Titan) setzt auf breite Reifen.

Welche Bauart du bei E-Bike Lastenrädern wählst, hängt von Ladung und Stellplatz ab.

Der Katalog nennt nur die Bezeichnung „Cargo“ beziehungsweise „Cargo kompakt“, nicht die Lage der Box. Die Bauart prüfst du auf der Herstellerseite: Für das Tern GSD gibt es eine [Pressemitteilung zur dritten Generation](https://www.ternbicycles.com/en/node/348863), die ein maximales zulässiges Gesamtgewicht von 210 kg nennt. Ob dein bestelltes [Tern GSD](/shop/e-bikes-pedelecs/tern-gsd/) dieser Generation entspricht, klärst du vor dem Kauf, denn der Katalog nennt die Generation nicht.

Wer in einer engen Wohnstraße lebt, achtet auf die Länge. Wer drei Kinder transportiert, achtet auf die Zahl der Sitzplätze. Beides steht nicht im Katalog; frag danach, bevor du bestellst.

Das kompakte Cargo-Konzept zeigt Tern im offiziellen Video [Introducing the All-New Tern GSD](https://www.youtube.com/watch?v=DsHTkiKQ8k0) vom Kanal Tern Bicycles (auf Englisch).

## Was kosten E-Bike Lastenräder wirklich? {#preis}

E-Bike Lastenräder kosten im Katalog zwischen 1.699 € und 4.974 €. Das günstigste Modell ist das Fiido Titan, das teuerste der Urban Arrow Family. Dazwischen liegen Tern HSD (3.450 €), Babboe Curve (3.700 €) und Tern GSD (4.900 €). Der Unterschied zwischen GSD und HSD beträgt 1.450 €.

Die Preise für E-Bike Lastenräder stehen in der Tabelle dieses Abschnitts.

| Modell | Preis | Motor | Drehmoment | Akku | Gewicht |
|---|---|---|---|---|---|
| [Fiido Titan](/shop/e-bikes-pedelecs/fiido-titan/) | 1.699 € | k. A. | 55 Nm | 696 Wh | 38 kg |
| [Tern HSD](/shop/e-bikes-pedelecs/tern-hsd/) | 3.450 € | Bosch Performance Line | 75 Nm | 545 Wh | 28,9 kg |
| [Babboe Curve](/shop/e-bikes-pedelecs/babboe-curve/) | 3.700 € | Yamaha PW-ST | 70 Nm | 500 Wh | k. A. |
| [Tern GSD](/shop/e-bikes-pedelecs/tern-gsd/) | 4.900 € | Bosch Cargo Line | 85 Nm | 400–800 Wh | 34,6 kg |
| [Urban Arrow Family](/shop/e-bikes-pedelecs/urban-arrow-family/) | 4.974 € | Bosch Cargo Line | 85 Nm | 500–750 Wh | k. A. |

„k. A.“ bedeutet: Der Katalog nennt diesen Wert nicht. Die Preise sind Shop-Preise inklusive 19 % MwSt. Die Motoren sind laut Katalog [Bosch Cargo Line](https://www.bosch-ebike.com/en/products/cargo-line) (GSD, Urban Arrow), Bosch Performance Line (HSD) und Yamaha PW-ST (Babboe); beim Fiido Titan nennt der Katalog keinen Motorhersteller.

![Balkendiagramm: Katalogpreise von fünf Lastenrädern mit Motor von 1.699 € bis 4.974 €](/images/blog/blog-e-bike-lastenraeder-preisvergleich.webp "Katalogpreise der fünf E-Bike Lastenräder in Euro")

Die Anschaffung ist nicht alles. Rechne außerdem mit Zubehör wie Kindersitzen, Regenverdeck oder Hundebox; diese Preise führt der Katalog nicht. Beim Akku gilt: Die Kapazität bestimmt, wie weit du mit Last kommst, und der Akku ist meist das teuerste Verschleißteil. Mehr dazu in unserem Ratgeber [E-Bike Akkus kaufen](/magazin/e-bike-akkus-kaufen/).

### Krypto-Rabatt: Wie viel sparst du?

Zahlst du mit Bitcoin oder USDT, erhältst du 5 % Rabatt direkt im Warenkorb. Die Tabelle zeigt die Ersparnis auf den Produktpreis, ohne Versand. Alle Zahlungswege erklärt unser Ratgeber [E-Bike auf Raten kaufen](/magazin/e-bike-auf-raten-kaufen/); eine eigene Ratenzahlung bieten wir nicht an.

| Modell | Preis | Ersparnis bei 5 % | Preis mit Krypto-Rabatt |
|---|---|---|---|
| Fiido Titan | 1.699 € | 84,95 € | 1.614,05 € |
| Tern HSD | 3.450 € | 172,50 € | 3.277,50 € |
| Babboe Curve | 3.700 € | 185 € | 3.515 € |
| Tern GSD | 4.900 € | 245 € | 4.655 € |
| Urban Arrow Family | 4.974 € | 248,70 € | 4.725,30 € |

## Wie viel Zuladung und Reichweite brauche ich? {#zuladung}

Die Zuladung entscheidet, ob ein Lastenrad zu dir passt. Der Katalog nennt für keines der fünf Modelle eine Zuladung. Vom Hersteller Tern liegt nur das maximale zulässige Gesamtgewicht des GSD vor (210 kg); Fahrer, Kinder und Ladung müssen zusammen darunter bleiben. Für die anderen Modelle fragst du die Zuladung vor dem Kauf schriftlich ab.

Bei E-Bike Lastenrädern legt die zulässige Zuladung fest, wie viel Kind, Hund oder Ware mitfahren darf.

Bei der Reichweite sind die Angaben dünn: Das Babboe Curve nennt 40 bis 60 km, das Fiido Titan bis 80 km. Tern GSD, Tern HSD und Urban Arrow Family nennen keine Reichweite, sondern nur die Akkugröße (Wattstunden). Mit voller Last am Berg sinkt die Reichweite deutlich unter Herstellerwerte; plane Reserve ein.

![Balkendiagramm: Leergewicht von Tern HSD, Tern GSD und Fiido Titan in Kilogramm](/images/blog/blog-e-bike-lastenraeder-gewichtsvergleich.webp "Gewicht in kg nach Katalogangabe: drei der fünf E-Bike Lastenräder")

Das Gewicht kennt der Katalog nur für drei Modelle: Tern HSD 28,9 kg, Tern GSD 34,6 kg, Fiido Titan 38 kg. Das Leergewicht zählt, wenn du das Rad eine Stufe tragen oder im Auto verladen willst.

## Bestes Lastenrad für Hunde: Was zählt wirklich? {#hund}

Das beste Lastenrad für Hunde ist das, das dein Hund sicher erreicht, in dem er gesichert sitzt und dessen Zuladung sein Gewicht samt Box abdeckt. Der Katalog nennt für kein Modell eine Hundeausstattung. Bei jedem Rad fragst du deshalb Zuladung, Einstiegshöhe der Box und zugelassene Sicherungen beim Hersteller ab.

Für E-Bike Lastenräder mit Hund zählen Boxgröße, Einstiegshöhe und Polsterung.

Drei Prüfpunkte:

1. **Zuladung:** Hundegewicht plus Box plus Fahrer müssen unter dem zulässigen Gesamtgewicht bleiben.
2. **Einstieg:** Ein großer Hund braucht eine niedrige Kante oder eine Rampe.
3. **Standfestigkeit:** Ein Ständer, der auch beim Einsteigen hält, ist wichtiger als ein Kilo weniger Gewicht.

## Cube Lastenrad, Fiido T2 und Co.: Was der Katalog nicht führt {#marken}

Ein Cube Lastenrad führen wir nicht. Von Cube stehen im Katalog nur E-MTB-, Trekking- und City-Modelle, kein Cargo. Auch das Fiido T2 Longtail steht nicht im Katalog; von Fiido gibt es nur das Fatbike Cargo Titan. Wer ein Cube Lastenrad sucht, findet bei uns also keines und sollte das beim Händler der Marke klären.

Cube Lastenräder führt der Katalog derzeit nicht, ebenso wenig das Fiido T2 Longtail Lasten-E-Bike. Als Fiido-Lastenrad steht das Fiido Titan für 1.699 € im Katalog. Wer im Katalog unter den E-Bikes Lastenrad-Modelle sucht, findet fünf Stück; die Preisspanne zeigt die Tabelle weiter oben.

Die Alternativen im Katalog:

- Für Kinder und Familie: [Tern GSD kaufen](/shop/e-bikes-pedelecs/tern-gsd/) und [Urban Arrow Family Preis](/shop/e-bikes-pedelecs/urban-arrow-family/) (4.900 € und 4.974 €, beide Bosch Cargo Line mit 85 Nm).
- Für den Alltag: [Tern HSD](/shop/e-bikes-pedelecs/tern-hsd/) (3.450 €, 28,9 kg) und [Babboe Curve kaufen](/shop/e-bikes-pedelecs/babboe-curve/) (3.700 €, Yamaha PW-ST mit 70 Nm).
- Für Budget und Gelände: Fiido Titan (1.699 €, 696 Wh, bis 80 km): [Fiido Titan kaufen](/shop/e-bikes-pedelecs/fiido-titan/).

Alle Modelle findest du in unserem [E-Bike Online Shop](/shop/e-bikes-pedelecs/).

## Häufige Fehlkäufe beim E-Lastenrad {#fehler}

Die meisten Fehlkäufe beim E-Lastenrad entstehen, weil Zuladung, Platzbedarf oder Akku nicht zum Alltag passen. Das lässt sich vermeiden: Wer vorher Gewicht, Stellplatz, Akkugröße und Zubehör klärt, bestellt selten das falsche Modell. Prüfe vor der Bestellung:

Viele Fehlkäufe bei E-Bike Lastenrädern entstehen, weil Stellplatz und Wendekreis vorher nicht geprüft wurden.

- **Zuladung nicht abgefragt:** Zwei Kinder, ein Hund und der Wocheneinkauf können das zulässige Gesamtgewicht übersteigen.
- **Zu lang für den Stellplatz:** Ein Cargo braucht einen Platz, an dem es sicher steht und lädt.
- **Akku zu klein:** 400 Wh reichen mit Last bergauf nicht weit; das Tern GSD nennt 400 bis 800 Wh.
- **Zubehör vergessen:** Kindersitz, Verdeck, Ständer und Schloss sind meist extra.
- **Spedition unterschätzt:** Ein Lastenrad kommt per Spedition; plane einen Termin und jemanden zum Abladen ein.

## Versand, Gewährleistung und Rückgabe {#service}

Wir liefern nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich; in Deutschland per Express oder per Spedition mit Hebebühne. Lithium-Akkus über 100 Wh sind Gefahrgut: Der Transport erfolgt gemäß ADR Klasse 9 (UN 3480 / UN 3481) per Spedition. Der kostenlose Versand ab 199 € gilt nur für Kleinteile und Zubehör, nicht für komplette E-Bikes oder E-Motos.

Worauf du bei der Spedition achten musst, erklärt unser Beitrag zum [Versand von Lithium-Akkus als Gefahrgut ADR Klasse 9](/magazin/lithium-akku-kaufen/). Es gilt die gesetzliche Gewährleistung von zwei Jahren nach deutschem BGB. Die Rückgabe regelt unsere [Widerrufsseite](/widerruf/): Die Frist beträgt dort vierzehn Tage ab dem Tag, an dem du die Ware in Besitz genommen hast. Wir antworten gern per WhatsApp.

## Fazit: Welches E-Bike Lastenrad passt zu dir?

Für Familien mit Kindern sind Tern GSD und Urban Arrow Family die stärksten Katalogmodelle. Wer kompakt bleiben will, nimmt das Tern HSD. Das Fiido Titan ist das günstigste Modell für Transport und Gelände. Frag bei jedem Modell nach Zuladung, Gewicht, Reichweite und Zubehör, weil der Katalog sie nicht überall nennt.

## Häufige Fragen zu E-Bike Lastenrädern {#faq}

### Wie viel kostet ein E-Bike Lastenrad?

Im Katalog kosten E-Bike Lastenräder zwischen 1.699 € (Fiido Titan) und 4.974 € (Urban Arrow Family). Das Tern HSD kostet 3.450 €, das Babboe Curve 3.700 € und das Tern GSD 4.900 €. Mit Krypto-Zahlung (BTC oder USDT) sparst du 5 %. Wer E-Bikes Lastenräder vergleicht, rechnet zusätzlich Zubehör wie Kindersitz oder Regenverdeck ein.


### Welche E-Bike Lastenräder eignen sich für den Einstieg?

Wer E-Bike Lastenräder vergleicht, beginnt beim Einsatz: Kinder, Hund oder Einkauf. Wer ein Lastenrad kaufen will, prüft danach Zuladung, Reichweite und Stellplatz. Die Modelle und Preise stehen in den Tabellen dieses Ratgebers.
### Welches Lastenrad eignet sich für Hunde?

Der Katalog nennt für kein Lastenrad eine Hundeausstattung. Entscheidend sind die Zuladung, ein niedriger Einstieg und eine sichere Box oder Sicherung. Das beste Lastenrad für Hunde gibt es nicht pauschal. Wer ein Lastenrad kaufen will, fragt den Hersteller nach zugelassenem Zubehör für das Modell, bevor er bestellt.

### Ist das Modell pedelec-konform nach EN 15194?

Die Modelle in diesem Beitrag nennen 250 W und 25 km/h. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt).

### Wie lange hält der Akku bei voller Zuladung?

Der Katalog nennt dafür keine Werte. Er nennt Reichweiten nur für das Babboe Curve (40 bis 60 km) und das Fiido Titan (bis 80 km), jeweils ohne Angabe der Last. Mit voller Zuladung und Steigungen fällt die Reichweite niedriger aus; ein größerer Akku schafft Reserve.

### Wie wird ein E-Bike oder E-Moto versandt?

In Deutschland liefern wir per Express oder per Spedition mit Hebebühne. Lithium-Akkus über 100 Wh sind Gefahrgut und werden gemäß ADR Klasse 9 (UN 3480 / UN 3481) transportiert. Der kostenlose Versand ab 199 € gilt nur für Kleinteile und Zubehör.`,
  },
  {
    slug: 'kinder-elektro-motorrad-kaufen',
    title: 'Kinder Elektro Motorrad kaufen: Kaufberatung & Preise',
    excerpt: 'Kinder Elektro Motorrad kaufen: Sur-Ron Hyper Bee Kids im Datencheck mit Gewicht, Akku, Sicherheitsfragen, Off-Road-Hinweis und Vergleich mit Erwachsenen-Modellen.',
    category: 'Kaufberatung',
    date: '2026-12-16',
    updated: '2026-12-22',
    readTime: '9 Min. Lesezeit',
    image: '/images/blog/blog-kinder-elektro-motorrad-kaufen.webp',
    imageAlt: 'Grafik zum Kinder Elektro Motorrad kaufen: Kids-Modell 3.568 €, 39 kg, 8 kW Spitze, 64 km/h, nur Privatgelände und 5 % Krypto-Rabatt',
    author: 'E-MOTO Europe Redaktion',
    related: ['sur-ron-hyper-bee-kids', 'sur-ron-light-bee-x', 'sur-ron-ultra-bee', 'talaria-komodo'],
    content: `Ein **Kinder Elektro Motorrad** ist kein Spielzeug und kein Kinderfahrrad: Im Katalog ist das Sur-Ron Hyper Bee (Kids) das einzige Modell, das so geführt wird. Es kostet 3.568 €, wiegt 39 kg, leistet 8 kW Spitze und erreicht laut Katalog 64 km/h. Ein Kinder Elektro Motorrad kaufst du deshalb mit Aufsicht, Schutzausrüstung und einem geeigneten Gelände im Kopf. Dieser Ratgeber zeigt die Katalogdaten, erklärt, was fehlt (ein Mindestalter nennt der Katalog nicht), und stellt die Erwachsenen-Modelle als Warnung daneben.

> **Hinweis:** Die Fahrzeuge in diesem Beitrag sind Elektro-Motorräder, keine Pedelecs. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Preise sind Shop-Preise inklusive 19 % deutscher MwSt; technische Daten stammen vom Hersteller und können je nach Ausführung abweichen.

## Kinder Elektro Motorrad kaufen: Was ist das, und was nicht? {#kinder}

Ein Kindermotorrad ist ein kleines Elektro-Motorrad für den Einsatz abseits der Straße. Es ist kein Elektrofahrrad: Electrek schreibt für Eltern, ein Sur-Ron sei kein E-Bike, sondern ein leichtes Elektromotorrad. Das gilt auch für die Kids-Variante mit 8 kW Spitzenleistung und 2 kW Dauerleistung.

Drei Punkte, die du vor dem Kauf wissen musst:

- **Kein Pedelec:** Die Dauerleistung beträgt laut Katalog 2 kW, ein Pedelec hat 250 W. Das Fahrzeug ist ausschließlich für Privatgelände und Rennstrecken bestimmt.
- **Echte Fahrleistung:** Der Katalog nennt 64 km/h und 56 km Reichweite für das Modell Hyper Bee (Kids). Das sind Herstellerangaben und keine Werte für ein Kinderrad.
- **Aufsicht gehört dazu:** Die Quelle von Electrek nennt als Voraussetzungen Aufsicht, Schutzausrüstung und einen geeigneten Ort zum Fahren.

## Sur-Ron Hyper Bee Kids im Datencheck {#hyper-bee}

Das Sur-Ron Hyper Bee (Kids) kostet 3.568 €, hat 14 Zoll vorn und 12 Zoll hinten und wiegt 39 kg. Zum Vergleich: Das Sur-Ron Light Bee X wiegt 57 kg, also 18 kg mehr, und kostet 480 € mehr. Der Katalog nennt das Light Bee X aber nicht als Kinder-Modell.

| Modell | Preis | Leistung (Spitze / Dauer) | Akku | Höchstgeschw. | Gewicht |
|---|---|---|---|---|---|
| [Sur-Ron Hyper Bee (Kids)](/shop/komplette-e-motos/sur-ron-hyper-bee-kids/) | 3.568 € | 8 kW / 2 kW | 58 V / 1,28 kWh | 64 km/h | 39 kg |
| [Sur-Ron Light Bee X](/shop/komplette-e-motos/sur-ron-light-bee-x/) | 4.048 € | 8 kW / 4 kW | 60 V / 2,4 kWh | 75 km/h | 57 kg |

„k. A." bedeutet: Der Katalog nennt diesen Wert nicht. Rahmen: geschmiedetes Aluminium. Die Tabelle nennt Spitzenleistung und Dauerleistung getrennt; für die Fahrbarkeit zählen beide.

![Balkendiagramm: Gewichtsvergleich Kinder Elektro Motorrad Sur-Ron Hyper Bee Kids mit Erwachsenen-Modellen von 39 kg bis 110 kg](/images/blog/blog-kinder-elektro-motorrad-gewichtsvergleich.webp "Gewicht in kg nach Herstellerangabe: Kids-Modell und Erwachsenen-Motorräder")

Der Preis von 3.568 € liegt über dem vieler Pedelecs; dafür bekommst du ein Motorrad mit Akku von 1,28 kWh. Die Reichweite von 56 km ist eine Herstellerangabe und hängt von Gelände, Gewicht des Fahrers und Fahrstil ab.

Das Modell stellt der Hersteller auf seiner Seite [Sur-Ron Hyper Bee](https://www.surron.com/hyper-bee) vor. Einen ersten Fahreindruck gibt das Video [First Look and Review 2025 Surron Hyper Bee](https://www.youtube.com/watch?v=kArFaKAwXdE) vom Kanal Alex Dombi - WeRideTwo (auf Englisch); es zeigt das Standardmodell, nicht die Kids-Variante.

## Elektro Motorrad Kinder ab 8 Jahre: Was sagt der Katalog? {#alter}

Der Katalog nennt kein Mindestalter und keine Altersempfehlung des Herstellers; deshalb nennen wir auch keins. Ab wann ein Kind ein Elektro Motorrad für Kinder fahren kann, hängt von Körpergröße, Fahrerfahrung und Aufsicht ab. Frag vor dem Kauf nach der Herstellerempfehlung für die Kids-Variante.

Für die Suche „Elektro Motorrad Kinder ab 8 Jahre“ gilt: Entscheidend sind Größe, Gewicht und Aufsicht, nicht das Alter allein.

Diese Fragen helfen bei der Entscheidung:

1. **Körpergröße:** Erreicht das Kind den Boden, die Bremshebel und die Fußrasten sicher? Der Katalog nennt keine Sitzhöhe.
2. **Erfahrung:** Fährt das Kind schon sicher Fahrrad und kann es das Rad im Notfall abstellen? 39 kg sind viel Gewicht.
3. **Leistungsstufen:** Lässt sich die Leistung begrenzen? Der Katalog nennt das für die Kids-Variante nicht.
4. **Gelände:** Gibt es einen Platz, auf dem das Kind ohne Verkehr üben kann und auf dem der Eigentümer das Fahren erlaubt?
5. **Aufsicht:** Ist ein Erwachsener dabei, der notfalls eingreifen kann?

## Sicherheit, Schutzausrüstung und Gelände {#sicherheit}

Für ein Kindermotorrad brauchst du Aufsicht, Schutzausrüstung und Privatgelände mit Erlaubnis des Eigentümers. Eine gesetzliche Ausrüstungspflicht auf Privatgelände behaupten wir nicht; Streckenbetreiber legen eigene Regeln fest. Fragen zu Haftung und Versicherung klärst du vor dem Kauf selbst; wir geben keine Rechtsberatung.

Das Magazin [Cycle News](https://www.cyclenews.com/2025/05/article/2025-surron-hyper-bee-review/) beschreibt in seinem Test des Standard-Modells Hyper Bee eine Bluetooth-Fernbedienung, mit der Eltern zwischen drei Leistungsstufen wechseln, die Leistung abschalten oder mit dem Fahrer sprechen können, außerdem einen magnetischen Killswitch. Der Katalog nennt diese Ausstattung für die Kids-Variante nicht; frag vor der Bestellung, ob sie enthalten ist. Die Hinweise für Eltern von [Electrek](https://electrek.co/2025/11/26/parents-heres-what-to-know-if-your-kid-wants-a-sur-ron-or-high-power-e-bike/) beziehen sich auf die Rechtslage in den USA, die sich von der in der EU unterscheidet.

Sinnvolle Schutzausrüstung für das Fahren im Gelände: Helm, Handschuhe, Protektoren und feste Schuhe. Was Streckenbetreiber im Einzelfall verlangen, fragst du dort direkt.

## Talaria Komodo, Stark Varg, Sur-Ron Ultra Bee: Nicht für Kinder {#erwachsene}

Die Modelle in diesem Abschnitt sind keine Kinder-Motorräder. Sie wiegen 85 bis 110 kg und leisten 12,5 bis 60 kW Spitze; das Hyper Bee (Kids) hat 8 kW und wiegt 39 kg. Wir zeigen sie nur, damit du die Größenordnung einordnen kannst, falls du bei einer Suche auf diese Namen stößt.

| Modell | Preis | Leistung (Spitze / Dauer) | Akku | Höchstgeschw. | Gewicht |
|---|---|---|---|---|---|
| [Sur-Ron Ultra Bee](/shop/komplette-e-motos/sur-ron-ultra-bee/) | 5.060 € | 12,5 kW / 6 kW | 74 V / 4,07 kWh | 90 km/h | 85 kg |
| [Talaria Komodo](/shop/komplette-e-motos/talaria-komodo/) | 5.243 € | 32 kW / 8,6 kW | 97,2 V / 4,37 kWh | 105 km/h | 98 kg |
| [Stark Varg EX](/shop/komplette-e-motos/stark-varg-ex/) | 12.420 € | 60 kW | 6 kWh | k. A. | 110 kg |
| [Stark Varg SM](/shop/komplette-e-motos/stark-varg-sm/) | 12.990 € | 60 kW | 6 kWh | k. A. | 110 kg |

![Balkendiagramm: Spitzenleistung in kW von Kinder Elektro Motorrad Hyper Bee Kids (8 kW) bis Stark Varg (60 kW)](/images/blog/blog-kinder-elektro-motorrad-leistung.webp "Spitzenleistung in kW nach Herstellerangabe: vom Kids-Modell bis zum Wettbewerbs-Motorrad")

- [Talaria Komodo kaufen](/shop/komplette-e-motos/talaria-komodo/): 5.243 €, 32 kW Spitze, 98 kg, 105 km/h. Ein Erwachsenen-Motorrad.
- [Stark Varg SM Preis](/shop/komplette-e-motos/stark-varg-sm/): 12.990 €, 60 kW Spitze (80 PS), 110 kg. Ein Wettbewerbs-Motorrad für Erwachsene.
- [Stark Varg EX kaufen](/shop/komplette-e-motos/stark-varg-ex/): 12.420 €, 60 kW Spitze (80 PS), 110 kg. Ein Wettbewerbs-Motorrad für Erwachsene.
- [Sur-Ron Ultra Bee Preis](/shop/komplette-e-motos/sur-ron-ultra-bee/): 5.060 €, 12,5 kW Spitze, 85 kg, 90 km/h. Ein Erwachsenen-Motorrad.

Alle Modelle findest du unter [E-Dirt-Bike kaufen](/shop/komplette-e-motos/). Diese Fahrzeuge sind für Kinder nicht gedacht; wir empfehlen sie nicht für Kinder.

## Was kostet ein Kinder Elektro Motorrad, und wie viel sparst du mit Krypto? {#preis}

Das Kids-Modell des Katalogs kostet 3.568 €. Wenn du mit Bitcoin oder USDT zahlst, erhältst du 5 % Rabatt direkt im Warenkorb. Das spart 178,40 €, sodass 3.389,60 € bleiben. Die Tabelle zeigt die Rechnung auch für das Light Bee X.

| Modell | Preis | Ersparnis bei 5 % | Preis mit Krypto-Rabatt |
|---|---|---|---|
| Sur-Ron Hyper Bee (Kids) | 3.568 € | 178,40 € | 3.389,60 € |
| Sur-Ron Light Bee X | 4.048 € | 202,40 € | 3.845,60 € |

Eine Übersicht aller Zahlungswege findest du in unserem Ratgeber [E-Bike auf Raten kaufen](/magazin/e-bike-auf-raten-kaufen/). Eine eigene Ratenzahlung bieten wir nicht an.

## Akku, Versand und Rückgabe {#service}

Der Akku des Hyper Bee (Kids) hat 58 V und 1,28 kWh, also mehr als 100 Wh. Lithium-Akkus über 100 Wh sind Gefahrgut: Der Transport erfolgt gemäß ADR Klasse 9 (UN 3480 / UN 3481). Wir liefern nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich; in Deutschland per Spedition mit Hebebühne.

Worauf du bei der Spedition achten musst, erklärt unser Beitrag zum [Versand von Lithium-Akkus als Gefahrgut ADR Klasse 9](/magazin/lithium-akku-kaufen/). Es gilt die gesetzliche Gewährleistung von zwei Jahren nach deutschem BGB. Die Rückgabe regelt unsere [Widerrufsseite](/widerruf/): Die Frist beträgt dort vierzehn Tage ab dem Tag, an dem du die Ware in Besitz genommen hast. Wir antworten gern per WhatsApp.

## Fazit: Passt ein Kinder Elektro Motorrad zu euch?

Ein Kinder Elektro Motorrad passt nur, wenn ein Erwachsener dabei ist, Schutzausrüstung bereitliegt und ihr ein Gelände habt, auf dem Fahren erlaubt ist. Das Sur-Ron Hyper Bee (Kids) kostet 3.568 €, wiegt 39 kg und leistet 8 kW Spitze. Klärt vor dem Kauf Herstellerempfehlung, Leistungsstufen und Sitzhöhe. Die Erwachsenen-Modelle des Katalogs sind für Kinder nicht gedacht.

## Häufige Fragen zum Kinder Elektro Motorrad {#faq}

### Was kostet ein Kinder Elektro Motorrad?

Das Kids-Modell des Katalogs, das Sur-Ron Hyper Bee (Kids), kostet 3.568 €. Mit Bitcoin oder USDT zahlst du 5 % weniger, also 3.389,60 €. Der Preis ist ein Shop-Preis inklusive 19 % deutscher MwSt; der Versand erfolgt per Spedition.


### Gibt es ein Elektro Motorrad für Kinder ab 8 Jahre?

Für die Frage nach einem Elektro Motorrad Kinder ab 8 Jahre gilt: Entscheidend sind Größe, Gewicht und Aufsicht, nicht das Alter allein. Das Hyper Bee (Kids) ist das einzige Modell im Katalog, das für junge Fahrer geführt wird.
### Ab welchem Alter ist ein Elektro Motorrad für Kinder geeignet?

Der Katalog nennt kein Mindestalter, und wir geben keine Altersempfehlung. Entscheidend sind Körpergröße, Fahrerfahrung und Aufsicht. Frag vor dem Kauf nach der Herstellerempfehlung für die Kids-Variante und nach der Sitzhöhe.

### Darf mein Kind damit auf der Straße fahren?

Nein. Das Fahrzeug ist ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt). Fahren darf dein Kind nur auf Gelände, auf dem der Eigentümer es erlaubt.

### Wie schwer und wie schnell ist das Hyper Bee Kids?

Laut Katalog wiegt es 39 kg und erreicht 64 km/h; die Reichweite beträgt 56 km. Der Akku hat 58 V und 1,28 kWh. Das sind Herstellerangaben, die von Gelände und Gewicht des Fahrers abhängen.

### Wie wird ein Kinder Elektro Motorrad versandt?

In Deutschland liefern wir per Spedition mit Hebebühne. Der Akku hat mehr als 100 Wh und gilt als Gefahrgut; der Transport erfolgt gemäß ADR Klasse 9 (UN 3480 / UN 3481). Der kostenlose Versand ab 199 € gilt nur für Kleinteile und Zubehör.`,
  },
  {
    slug: 'klapp-e-bike-kaufen',
    title: 'Klapp E-Bike kaufen: Klapprad & Fatbike im Vergleich',
    excerpt: 'Klapp E-Bike kaufen: elektrische Klappräder und Fatbikes aus dem Katalog nach Preis, Gewicht, Akku und Reichweite, mit Prüfkriterien, StVZO-Licht und 5 % Krypto-Rabatt.',
    category: 'Kaufberatung',
    date: '2026-12-16',
    updated: '2026-12-17',
    readTime: '10 Min. Lesezeit',
    image: '/images/blog/blog-klapp-e-bike-kaufen.webp',
    imageAlt: 'Grafik zum Klapp E-Bike kaufen: Faltrad ab 582 €, Fatbike ab 1.049 €, Gewicht 17,6–41,5 kg, Akku 292–960 Wh und 5 % Krypto-Rabatt',
    author: 'E-MOTO Europe Redaktion',
    related: ['brompton-electric', 'gocycle-g4', 'fiido-d11', 'engwe-ep-2-pro'],
    content: `Wer ein **Klapp E-Bike kaufen** will, entscheidet zwischen leichtem Faltrad und kräftigem Fatbike. Im Katalog beginnt ein elektrisches Klapprad bei 582 € (ENGWE T14, 22,7 kg), vier Falträder wiegen unter 20 kg, das leichteste ist das Brompton Electric mit 17,6 kg für 4.249 €. Fatbikes mit 250 W kosten ab 1.049 € und wiegen 26,8 bis 41,5 kg. Dieser Ratgeber vergleicht beides nach Preis, Gewicht, Akku, Drehmoment und Reichweite, jeweils nach Herstellerangabe. Faltmaße, Radgrößen und Dreiräder nennt der Katalog nicht; das sagen wir offen und nennen die Fragen für die Bestellung.

> **Hinweis:** Alle Modelle in diesem Beitrag sind Pedelecs. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt). Preise sind Shop-Preise inklusive 19 % deutscher MwSt; technische Daten stammen vom Hersteller und können je nach Ausführung und Modelljahr abweichen.

## Klapp E-Bike kaufen: Was du wissen musst {#klapp}

Ein Klapp E-Bike lohnt sich, wenn du wenig Platz hast, Bahn oder Auto mitnutzt oder das Rad in die Wohnung tragen willst. Nach Angabe von Brompton sind elektrische Falträder schwerer als nicht elektrische Modelle, weil Motor, Elektronik und Akku dazukommen. Im Katalog wiegen die Falträder mit Angabe 17,6 bis 24,5 kg.

Die Entscheidung in vier Punkten:

- **Gewicht:** Du trägst das Rad die Treppe hoch und in den Zug. Jedes Kilo zählt mehr als die Motorleistung.
- **Akku und Reichweite:** Kleine Akkus (292 bis 345 Wh) sind leichter, große (bis 614 Wh) fahren weiter. Reichweiten sind Herstellerangaben und gelten als Obergrenze.
- **Preis:** Die Spanne reicht von 582 € bis 4.249 €. Ein niedriger Preis bedeutet im Katalog nicht automatisch ein leichtes Rad.
- **Faltmaß:** Der Katalog nennt kein Packmaß. Frag danach, wenn Kofferraum, Spind oder Zugablage entscheiden.

## Klapprad elektro leicht: Gewicht und Faltmaß im Vergleich {#leicht}

Ein elektrisches Klapprad ist leicht, wenn es unter 20 kg wiegt. Im Katalog schaffen das vier Modelle: Brompton Electric (17,6 kg, 4.249 €), ADO Air 20 (18 kg, 1.249 €), Fiido D11 (19,5 kg, 969 €) und Fiido X (19,8 kg, 1.499 €). Das günstigste Modell, das ENGWE T14, wiegt 22,7 kg, also 5,1 kg mehr als das Brompton.

Wer ein Klapp E-Bike kaufen will, achtet zuerst auf Gewicht und Faltmaß.

| Modell | Preis | Drehmoment | Akku | Gewicht | Reichweite |
|---|---|---|---|---|---|
| [ENGWE T14](/shop/e-bikes-pedelecs/engwe-t14/) | 582 € | 30 Nm | 480 Wh | 22,7 kg | k. A. |
| [ADO A20](/shop/e-bikes-pedelecs/ado-a20/) | 829 € | k. A. | 36 V / 10,4 Ah | k. A. | bis 100 km |
| [Fiido D11](/shop/e-bikes-pedelecs/fiido-d11/) | 969 € | 32 Nm | 417–614 Wh | 19,5 kg | bis 86 km |
| [Fiido C11](/shop/e-bikes-pedelecs/fiido-c11/) | 969 € | 55 Nm | 499–500 Wh | 24,5 kg | bis 104 km |
| [Eleglide C1](/shop/e-bikes-pedelecs/eleglide-c1/) | 990 € | k. A. | 522 Wh | k. A. | k. A. |
| [ADO Air 20](/shop/e-bikes-pedelecs/ado-air-20/) | 1.249 € | 50 Nm | 346 Wh | 18 kg | bis 100 km |
| [Fiido X](/shop/e-bikes-pedelecs/fiido-x/) | 1.499 € | 32 Nm | 370–614 Wh | 19,8 kg | bis 130 km |
| [Gocycle G4](/shop/e-bikes-pedelecs/gocycle-g4/) | 3.799 € | k. A. | 292–502 Wh | 23 kg | bis 65 km |
| [Brompton Electric](/shop/e-bikes-pedelecs/brompton-electric/) | 4.249 € | k. A. | 345 Wh | 17,6 kg | 30–70 km |

„k. A." bedeutet: Der Katalog nennt diesen Wert nicht. Beim ADO A20 steht der Akku als 36 V / 10,4 Ah im Katalog; eine Wh-Angabe nennt er nicht.

Das Brompton Electric kostet 3.667 € mehr als das ENGWE T14. Dafür wiegt es 5,1 kg weniger und hat nur einen kleinen Akku mit 345 Wh; beim Gocycle G4 liegt er bei 292–502 Wh.

![Balkendiagramm: Klapprad elektro leicht, Preisvergleich von neun elektrischen Klapprädern aus dem Katalog von 582 € bis 4.249 €](/images/blog/blog-klapp-e-bike-preisvergleich.webp "Neun elektrische Falträder aus dem Katalog nach Preis")

## Elektro Klapprad Test: Welche Kriterien zählen? {#test}

Einen eigenen Test führen wir nicht durch; die Kriterien unten helfen dir, Herstellerangaben zu prüfen. Ein gutes Klapp E-Bike erkennst du daran, dass Gewicht, Akku, Faltmaß und Ausstattung zu deinem Alltag passen und jede Angabe überprüfbar ist.

Wer ein Klapp E-Bike kaufen will, prüft Faltmechanik und Bremsen.

1. **Gewicht:** Kannst du das Rad tragen? Im Katalog reicht es von 17,6 bis 24,5 kg.
2. **Faltmaß und Faltzeit:** Nicht im Katalog; frag vor der Bestellung.
3. **Akku:** Lässt er sich entnehmen und in der Wohnung laden? Nach dem [ADFC](https://www.adfc.de/artikel/elektrorad-kaufberatung) ist der Akku das teuerste Verschleißteil.
4. **Beleuchtung:** Nach [§ 67 StVZO](https://www.gesetze-im-internet.de/stvzo_2012/__67.html) brauchst du für den Straßenverkehr vorgeschriebene und bauartgenehmigte Beleuchtung. Der Katalog nennt sie nicht; frag danach.
5. **Radgröße:** Der Katalog nennt Radgrößen nicht; nur der Name des ADO Air 20 deutet auf 20 Zoll hin.
6. **Reichweite:** Herstellerangaben (30 bis 130 km im Katalog) sind Obergrenzen.

Mehr zu Akkus und Ersatz findest du in unserem Ratgeber [E-Bike Akkus kaufen](/magazin/e-bike-akkus-kaufen/). Einen Einblick in die Konstruktion von Brompton gibt der Film [„Brompton Bikes: Engineered in Britain"](https://www.youtube.com/watch?v=fNZR4zqC450) (Kanal der Institution of Mechanical Engineers; wir beschreiben ihn nur nach Titel und Kanal und können nicht sagen, ob er das elektrische Modell zeigt).

## Fatbike E-Bike Testsieger: Wofür taugt ein Fatbike? {#fat}

Ein Testsieger wird bei uns nicht gekürt, weil wir keine eigenen Tests machen. Ein Fatbike taugt für Sand, Schnee, Schotter und Komfort auf schlechten Wegen: dicke Reifen dämpfen und tragen. Der Preis dafür ist Gewicht: Fatbikes mit 250 W wiegen im Katalog 26,8 bis 41,5 kg, also mindestens 9,2 kg mehr als das Brompton Electric.

Wer ein Klapp E-Bike kaufen will, findet auch Fatbike-Modelle; das Gewicht steigt dann deutlich.

| Modell | Preis | Drehmoment | Akku | Gewicht | Reichweite |
|---|---|---|---|---|---|
| [ENGWE EP-2 Pro](/shop/e-bikes-pedelecs/engwe-ep-2-pro/) | 1.049 € | 55 Nm | 624 Wh | 29,5 kg | bis 120 km |
| [ENGWE EP-2 Boost](/shop/e-bikes-pedelecs/engwe-ep-2-boost/) | 1.079 € | 55 Nm | 624 Wh | 30 kg | bis 120 km |
| [ENGWE M20](/shop/e-bikes-pedelecs/engwe-m20/) | 1.199 € | 55 Nm | 624 Wh | 34,8 kg | bis 150 km |
| [Fiido M1 Pro](/shop/e-bikes-pedelecs/fiido-m1-pro/) | 1.199 € | 50 Nm | 500–624 Wh | 26,8 kg | bis 68 km |
| [ENGWE Engine X](/shop/e-bikes-pedelecs/engwe-engine-x/) | 1.299 € | 55 Nm | 624 Wh | 31,6 kg | bis 100 km |
| [ENGWE L20](/shop/e-bikes-pedelecs/engwe-l20/) | 1.306 € | 50 Nm | 624–720 Wh | 34 kg | bis 140 km |
| [ENGWE LE20](/shop/e-bikes-pedelecs/engwe-le20/) | 1.306 € | 100 Nm | 625–922 Wh | 41,5 kg | bis 180 km |
| [ENGWE E26](/shop/e-bikes-pedelecs/engwe-e26/) | 1.549 € | 70 Nm | 768 Wh | 34,5 kg | bis 140 km |
| [ENGWE Engine Pro](/shop/e-bikes-pedelecs/engwe-engine-pro/) | 1.699 € | 75 Nm | 720–832 Wh | 31,6 kg | bis 130 km |
| [Fiido Titan](/shop/e-bikes-pedelecs/fiido-titan/) | 1.699 € | 55 Nm | 696 Wh | 38 kg | bis 80 km |
| [Himiway Cruiser](/shop/e-bikes-pedelecs/himiway-cruiser/) | 1.799 € | 80 Nm | 840 Wh | 32 kg | 56–96 km |
| [Himiway D5](/shop/e-bikes-pedelecs/himiway-d5/) | 2.099 € | 86 Nm | 960 Wh | 36 kg | bis 81 km |

Einige Fatbike-Modelle im Katalog haben mehr als 250 W Nennleistung (zum Beispiel 1.200 W oder 2.000 W) und sind keine Pedelecs; sie sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt. Die Tabelle zeigt nur Modelle mit 250 W.

![Balkendiagramm: Gewichtsvergleich Klapp E-Bike und Fatbike E-Bike, zehn Modelle aus dem Katalog von 17,6 kg bis 34,8 kg](/images/blog/blog-klapp-e-bike-gewichtsvergleich.webp "Gewicht in kg nach Herstellerangabe: Falträder und Fatbikes")

Wer beides will, findet mit ENGWE EP-2 Pro, EP-2 Boost, Engine X und Engine Pro Fatbikes zum Zusammenklappen. Sie wiegen 29,5 bis 31,6 kg und lassen sich zusammenklappen; das Packmaß nennt der Katalog nicht. Zum Tragen in den Zug sind sie schwer.

## E-Bike Liegerad und Dreirad kaufen: Komfort und Kosten {#dreirad}

Ein Liegerad oder Dreirad führt der Katalog derzeit nicht. Wenn du ein E-Bike Liegerad oder Dreirad kaufen willst, brauchst du Beratung statt Tabelle: Frag nach Sitzhöhe, Einstieg, Wendekreis und Zuladung, und prüfe, ob du es sicher fahren und abstellen kannst. Wir nennen keine Preise und Daten für Modelle, die wir nicht führen.

Ein E-Bike Liegerad-Dreirad kaufen kannst du bei uns derzeit nicht; der Katalog führt keine Liege- oder Dreiräder.

## 20 Zoll Klappräder elektro und Fatbike mit 20 Zoll im Überblick {#zoll}

Der Katalog nennt Radgrößen nicht. Aus dem Namen ADO Air 20 lässt sich ableiten, dass es ein 20-Zoll-Modell ist; bei den übrigen Falträdern und Fatbikes musst du die Größe erfragen. Das ist wichtig: 20-Zoll-Räder sind kompakter, Fatbike-Reifen brauchen meist mehr Platz.

Klappräder elektro, 20 Zoll, findest du in der Tabelle dieses Abschnitts. Ein E-Bike 20 Zoll Fatbike verbindet kleine Laufräder mit breiten Reifen.

Was du für Klappräder mit 20 Zoll prüfen solltest:

- **Reifen und Federung:** Der Katalog nennt keine Federung.
- **Rahmenhöhe und Sattelstütze:** Wichtig für große Fahrer.
- **Zuladung:** Der Katalog nennt keine zulässige Zuladung.

## Was kostet ein Klapp E-Bike, und wie viel sparst du mit Krypto? {#preis}

Im Katalog beginnt ein Klapp E-Bike bei 582 € (ENGWE T14) und reicht bis 4.249 € (Brompton Electric). Zwei Gruppen lassen sich erkennen: 582 bis 1.499 € für die günstigeren Falträder mit 346 bis 614 Wh, und 3.799 bis 4.249 € für Gocycle G4 und Brompton Electric mit kleinerem Akku und geringem Gewicht.

Wer ein Klapp E-Bike kaufen und mit Krypto zahlen will, spart 5 %.

Wenn du mit Bitcoin oder USDT zahlst, erhältst du 5 % Rabatt direkt im Warenkorb. Die Tabelle zeigt die Ersparnis auf den Produktpreis, ohne Versand.

| Modell | Preis | Ersparnis bei 5 % | Preis mit Krypto-Rabatt |
|---|---|---|---|
| ENGWE T14 | 582 € | 29,10 € | 552,90 € |
| Fiido D11 | 969 € | 48,45 € | 920,55 € |
| Gocycle G4 | 3.799 € | 189,95 € | 3.609,05 € |
| Brompton Electric | 4.249 € | 212,45 € | 4.036,55 € |

Eine Übersicht aller Zahlungswege findest du in unserem Ratgeber [E-Bike auf Raten kaufen](/magazin/e-bike-auf-raten-kaufen/). Eine eigene Ratenzahlung bieten wir nicht an.

## Brompton, Gocycle und leichte Falträder im Überblick {#premium}

Wenn Gewicht und Verarbeitung für dich zählen, lohnt der Blick auf die beiden Premium-Modelle des Katalogs. Dazu zwei günstigere Leichtbau-Alternativen:

Wer ein Klapp E-Bike kaufen und wenig tragen will, schaut auf die leichtesten Modelle.

- [Brompton Electric kaufen](/shop/e-bikes-pedelecs/brompton-electric/): 4.249 €, 17,6 kg, 345 Wh und 30 bis 70 km Reichweite nach Herstellerangabe.
- [Gocycle G4 kaufen](/shop/e-bikes-pedelecs/gocycle-g4/): 3.799 €, 23 kg, 292–502 Wh und bis 65 km Reichweite.
- [Fiido D11 kaufen](/shop/e-bikes-pedelecs/fiido-d11/): 969 €, 19,5 kg, 417–614 Wh und bis 86 km Reichweite.
- [ENGWE EP-2 Pro kaufen](/shop/e-bikes-pedelecs/engwe-ep-2-pro/): 1.049 €, Fatbike-Faltrad mit 624 Wh und 29,5 kg.

Einen Kaufratgeber für elektrische Falträder bietet [Brompton](https://www.brompton.com/stories/guides/a-buyers-guide-to-electric-folding-bikes). Alle Modelle siehst du in unserem [E-Bike Online Shop](/shop/e-bikes-pedelecs/). Wer ein klassisches Rad sucht, findet im Ratgeber [Trekking E-Bike kaufen](/magazin/trekking-e-bike-kaufen/) die Alternative.

## Versand, Gewährleistung und Rückgabe {#service}

Wir liefern nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich; in Deutschland per Express oder per Spedition mit Hebebühne. Lithium-Akkus über 100 Wh sind Gefahrgut: Der Transport erfolgt gemäß ADR Klasse 9 (UN 3480 / UN 3481) per Spedition. Der kostenlose Versand ab 199 € gilt nur für Kleinteile und Zubehör, nicht für komplette E-Bikes.

Worauf du bei der Spedition achten musst, erklärt unser Beitrag zum [Versand von Lithium-Akkus als Gefahrgut ADR Klasse 9](/magazin/lithium-akku-kaufen/). Es gilt die gesetzliche Gewährleistung von zwei Jahren nach deutschem BGB. Die Rückgabe regelt unsere [Widerrufsseite](/widerruf/): Die Frist beträgt dort vierzehn Tage ab dem Tag, an dem du die Ware in Besitz genommen hast.

## Fazit: Welches Klapp E-Bike passt zu dir?

Wer ein Klapp E-Bike kaufen will, entscheidet zuerst über Gewicht und Platz, dann über den Preis. Für Bahn und Treppe sind Falträder unter 20 kg ab 969 € (Fiido D11) sinnvoll, für höchste Verarbeitung und kleinstes Gewicht das Brompton Electric, und wer Komfort auf schlechten Wegen sucht, findet Fatbikes ab 1.049 €. Kläre vorher Faltmaß, Radgröße und Beleuchtung; wir antworten gern per WhatsApp.

## Häufige Fragen zum Klapp E-Bike {#faq}

### Wie leicht ist ein elektrisches Klapprad?

Im Katalog wiegen die Falträder mit Angabe 17,6 bis 24,5 kg. Vier Modelle liegen unter 20 kg: Brompton Electric (17,6 kg), ADO Air 20 (18 kg), Fiido D11 (19,5 kg) und Fiido X (19,8 kg). Das günstigste Modell, das ENGWE T14, wiegt 22,7 kg.


### Wo kann ich ein Klapp E-Bike kaufen?

Ein Klapp E-Bike kaufen kannst du bei uns online. Wer ein Klapprad elektro leicht sucht, vergleicht Gewicht und Faltmaß in der Tabelle dieses Ratgebers.
### Lohnt sich ein Fatbike im Alltag?

Ein Fatbike lohnt sich auf Sand, Schnee, Schotter und schlechten Wegen, weil die dicken Reifen dämpfen. Im Katalog wiegen Fatbikes mit 250 W 26,8 bis 41,5 kg, deutlich mehr als ein Faltrad. Für Treppen und Bahn ist das oft zu schwer.

### Welche Reichweite haben Klappräder?

Herstellerangaben im Katalog reichen von 30 bis 70 km (Brompton Electric) bis 130 km (Fiido X). Das sind Obergrenzen, die von Gewicht, Gelände und Unterstützung abhängen. Kleine Akkus wie 292 bis 345 Wh bringen weniger Reichweite als 500 bis 600 Wh.

### Ist ein Klapp E-Bike pedelec-konform nach EN 15194?

Alle Falträder und Fatbikes in der Tabelle nennen 250 W und 25 km/h. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt).

### Wie wird ein Klapp E-Bike versandt?

In Deutschland liefern wir per Express oder per Spedition mit Hebebühne. Lithium-Akkus über 100 Wh sind Gefahrgut und werden gemäß ADR Klasse 9 (UN 3480 / UN 3481) transportiert. Der kostenlose Versand ab 199 € gilt nur für Kleinteile und Zubehör.`,
  },
  {
    slug: 'trekking-e-bike-kaufen',
    title: 'Trekking E-Bike kaufen: Gravel & Trekking im Vergleich',
    excerpt: 'Trekking E-Bike kaufen: 11 Trekking-Modelle und ein Gravel-E-Bike aus dem Katalog nach Preis, Motor, Akku und Gewicht, mit Bosch-Daten, StVZO-Licht und 5 % Krypto-Rabatt.',
    category: 'Kaufberatung',
    date: '2026-12-16',
    updated: '2026-12-17',
    readTime: '10 Min. Lesezeit',
    image: '/images/blog/blog-trekking-e-bike-kaufen.webp',
    imageAlt: 'Grafik zum Trekking E-Bike kaufen: Trekking 849–4.000 €, Gravel ab 1.699 €, Gewicht 15,7–29,1 kg, Akku 320–800 Wh und 5 % Krypto-Rabatt',
    author: 'E-MOTO Europe Redaktion',
    related: ['cube-kathmandu-hybrid', 'cube-touring-hybrid', 'haibike-trekking', 'rose-backroad'],
    content: `Wer ein **Trekking E-Bike kaufen** will, entscheidet zwischen Trekking-Rad und Gravel-Bike. Im Katalog kostet ein Trekking-E-Bike zwischen 849 € und 4.000 € und wiegt 25,3 bis 29,1 kg, das einzige Gravel-E-Bike (Rose Backroad+) kostet 1.699 € und wiegt 15,7 kg. Dieser Ratgeber vergleicht alle Trekking-Modelle des Katalogs nach Preis, Motor, Drehmoment, Akku und Gewicht, jeweils nach Herstellerangabe. Wo der Katalog etwas nicht nennt (Beleuchtung, Gepäckträger, Rahmengrößen), sagen wir es offen und nennen die Fragen, die du vor der Bestellung stellen solltest.

> **Hinweis:** Alle Modelle in diesem Beitrag sind Pedelecs. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt). Preise sind Shop-Preise inklusive 19 % deutscher MwSt; technische Daten stammen vom Hersteller und können je nach Ausführung und Modelljahr abweichen.

## Trekking E-Bike kaufen: Was zählt auf Tour? {#trekking}

Auf Tour zählen Akku, Gewicht und Ausstattung mehr als Höchstleistung: Ein Trekking-E-Bike muss Gepäck tragen, lange Etappen durchhalten und im Straßenverkehr ausgestattet sein. Im Katalog liegen die Akkus der Trekking-Modelle zwischen 320 und 800 Wh, die Gewichte zwischen 25,3 und 29,1 kg.

Die Entscheidung in vier Punkten:

- **Akku:** Der Akku bestimmt die Etappenlänge. Nach Angabe des ADFC ist er das teuerste Verschleißteil, daher lohnt sich ein Blick auf Ersatzverfügbarkeit.
- **Gewicht:** 25 bis 29 kg wollen getragen, verladen und die Kellertreppe hochgebracht werden. Prüfe das vor dem Kauf.
- **Motor:** Sechs der elf Trekking-Modelle in der Tabelle nennen einen Bosch-Mittelmotor, eines einen Shimano-Motor. Bei vier Modellen nennt der Katalog keinen Motor.
- **Preis:** Die Spanne ist groß: Das günstigste Modell, das Eleglide T1, kostet 849 €, das teuerste der Tabelle, das Giant Explore E+, 4.000 €.

Welche Strecke du wirklich fährst, entscheidet stärker als der Preis. Wer überwiegend Radwege und Feldwege fährt, braucht selten mehr als ein solides Trekking-Rad mit mittlerem Akku.

## Trekking E-Bike im Vergleich: Die Tabelle {#vergleich}

Die Tabelle zeigt alle elf Trekking-E-Bikes aus dem Katalog mit Daten des Herstellers, nach Preis sortiert. Es ist eine Auswahl nach verfügbaren Daten, kein Ranking: Ein hoher Preis ist kein Qualitätsurteil, und ein hohes Drehmoment sagt allein nichts über den Fahrkomfort.

Wer ein Trekking E-Bike kaufen will, vergleicht in der Tabelle Akku, Gewicht und Preis.

| Modell | Preis | Motor | Drehmoment | Akku | Gewicht |
|---|---|---|---|---|---|
| [Eleglide T1](/shop/e-bikes-pedelecs/eleglide-t1/) | 849 € | k. A. | 45 Nm | 468 Wh | 29 kg |
| [ENGWE P275](/shop/e-bikes-pedelecs/engwe-p275/) | 999 € | k. A. | 65 Nm | 468–691 Wh | 25,3 kg |
| [Cube Touring Hybrid](/shop/e-bikes-pedelecs/cube-touring-hybrid/) | 2.399 € | Bosch Performance Line | 90 Nm | 800 Wh | 26,1 kg |
| [Cube Kathmandu Hybrid One](/shop/e-bikes-pedelecs/cube-kathmandu-hybrid-one/) | 2.729 € | Bosch Performance Line CX | 85 Nm | 600–800 Wh | 27,5 kg |
| [Specialized Turbo Vado](/shop/e-bikes-pedelecs/specialized-turbo-vado/) | 2.745 € | k. A. | 70 Nm | 320–710 Wh | 28,6 kg |
| [Kalkhoff Endeavour](/shop/e-bikes-pedelecs/kalkhoff-endeavour/) | 2.810 € | Bosch Performance Line CX | 45 Nm | 540–600 Wh | 26,7 kg |
| [Orbea Kemen](/shop/e-bikes-pedelecs/orbea-kemen/) | 3.350 € | Shimano EP600 | 85 Nm | 630 Wh | k. A. |
| [Haibike Trekking](/shop/e-bikes-pedelecs/haibike-trekking/) | 3.539 € | Bosch Performance Line CX | 85 Nm | 630–800 Wh | 27,4 kg |
| [Cube Kathmandu Hybrid](/shop/e-bikes-pedelecs/cube-kathmandu-hybrid/) | 3.599 € | Bosch Performance Line CX | 85 Nm | 800 Wh | 27,5 kg |
| [Gazelle Ultimate C380](/shop/e-bikes-pedelecs/gazelle-ultimate-c380/) | 3.900 € | Bosch Performance Line | 85 Nm | 540–800 Wh | 27 kg |
| [Giant Explore E+](/shop/e-bikes-pedelecs/giant-explore-e/) | 4.000 € | k. A. | 85 Nm | 625–800 Wh | 29,1 kg |

„k. A." bedeutet: Der Katalog nennt diesen Wert nicht. Beim Kalkhoff Endeavour nennt der Katalog 45 Nm zum Bosch Performance Line CX.

Was die Tabelle zeigt:

- **Gewicht:** Das leichteste Trekking-Modell mit Angabe wiegt 25,3 kg (ENGWE P275), das schwerste 29,1 kg (Giant Explore E+).
- **Akku:** Akkus bis 800 Wh gibt es bei Cube, Haibike, Gazelle und Giant; die Turbo Vado startet bei 320 Wh.
- **Preis und Leistung:** Das günstigste Modell wiegt 29 kg. Ein niedriger Preis bedeutet im Katalog also nicht automatisch ein leichteres Rad.

![Balkendiagramm: Trekking E-Bike kaufen, Preisvergleich von elf Trekking-E-Bikes aus dem Katalog von 849 € bis 4.000 €](/images/blog/blog-trekking-e-bike-preisvergleich.webp "Elf Trekking-E-Bikes aus dem Katalog nach Preis")

## Gravel E-Bike kaufen: Für wen eignet es sich? {#gravel}

Ein Gravel-E-Bike eignet sich, wenn du schnell auf Asphalt und Schotter unterwegs sein willst und wenig Gewicht schätzt. Im Katalog ist das Rose Backroad+ das einzige Gravel-E-Bike: 1.699 €, 15,7 kg, Shimano-EP8-Motor mit 85 Nm und ein 360-Wh-Akku. Es wiegt damit 9,6 kg weniger als das leichteste Trekking-Modell.

Der Preis dafür ist die Reichweite: 360 Wh sind 440 Wh weniger als beim Cube Touring Hybrid mit 800 Wh. Außerdem nennt der Katalog bei keinem Modell Gepäckträger oder Schutzbleche; frag danach, wenn du Gepäck mitnehmen willst.

| Modell | Typ | Preis | Gewicht | Akku | Drehmoment |
|---|---|---|---|---|---|
| [Rose Backroad+](/shop/e-bikes-pedelecs/rose-backroad/) | Gravel | 1.699 € | 15,7 kg | 360 Wh | 85 Nm |
| [ENGWE P275](/shop/e-bikes-pedelecs/engwe-p275/) | Trekking | 999 € | 25,3 kg | 468–691 Wh | 65 Nm |
| [Cube Touring Hybrid](/shop/e-bikes-pedelecs/cube-touring-hybrid/) | Trekking | 2.399 € | 26,1 kg | 800 Wh | 90 Nm |
| [Eleglide T1](/shop/e-bikes-pedelecs/eleglide-t1/) | Trekking | 849 € | 29 kg | 468 Wh | 45 Nm |

![Balkendiagramm: Gewichtsvergleich Gravel E-Bike und Trekking E-Bike, vier Modelle aus dem Katalog von 15,7 kg bis 29 kg](/images/blog/blog-trekking-e-bike-gewichtsvergleich.webp "Gewicht in kg nach Herstellerangabe: Gravel gegen Trekking")

Das Rose Backroad+ kostet 700 € weniger als das Cube Touring Hybrid. Ob es für dich taugt, hängt von der Tour ab: Für Tagesausflüge reicht ein kleiner Akku, für mehrtägige Reisen mit Gepäck ist ein Trekking-Rad mit 800 Wh die sichere Wahl.

## Akku, Reichweite und Zuladung: Worauf du achten solltest {#akku}

Mehr Akku bedeutet mehr Reichweite, kostet aber Gewicht und Geld. Realistische Reichweiten hängen von Gewicht, Gelände, Unterstützungsstufe und Wind ab; der Katalog nennt nur bei wenigen Modellen eine Herstellerreichweite (etwa „bis 100 km" beim Eleglide T1 oder „bis 200 km" beim Giant Explore E+), die du als Obergrenze verstehen solltest.

Beim Trekking E-Bike kaufen entscheidet der Akku über die Tourenlänge.

- **Motor-Daten prüfen:** Für die aktuelle Generation des Bosch Performance Line CX nennt Bosch auf der [Herstellerseite](https://www.bosch-ebike.com/de/produkte/performance-line-cx) bis zu 120 Nm als maximal mögliches Antriebsdrehmoment; im Auslieferungszustand können die Werte niedriger liegen. Als maximal unterstützte Geschwindigkeit nennt Bosch 25 km/h bei 250 W Nenn-Dauerleistung.
- **Akku-Ersatz:** Der [ADFC](https://www.adfc.de/artikel/elektrorad-kaufberatung) nennt den Akku das teuerste Verschleißteil. Für E-Bikes, die ab Februar 2027 in Verkehr kommen, soll er fünf Jahre lang verfügbar bleiben.
- **Zuladung:** Der Katalog nennt keine zulässige Zuladung oder Gepäckträgerlast. Frag vor der Bestellung nach dem zulässigen Gesamtgewicht.

Wie sich der Bosch-Motor anfühlt, zeigt der Film [„Performance Line CX | Power meets Control" von Bosch eBike Systems](https://www.youtube.com/watch?v=oZDiPHsHXMY) (offizieller Herstellerkanal, rund zwei Minuten; wir beschreiben ihn nur nach Titel, Kanal und Länge). Wie du Kapazität und Reichweite einschätzt, erklärt unser Ratgeber [E-Bike Akkus kaufen](/magazin/e-bike-akkus-kaufen/).

## Welche Beleuchtung ist nach StVZO Pflicht? {#licht}

Für den öffentlichen Straßenverkehr brauchst du vorgeschriebene und bauartgenehmigte Beleuchtung. Nach [§ 67 StVZO](https://www.gesetze-im-internet.de/stvzo_2012/__67.html) dürfen Fahrräder nur dann im öffentlichen Straßenverkehr in Betrieb genommen werden, wenn sie mit den vorgeschriebenen und bauartgenehmigten lichttechnischen Einrichtungen ausgerüstet sind; Scheinwerfer und Schlussleuchte dürfen aus Lichtmaschine, Batterie oder wiederaufladbarem Energiespeicher gespeist werden.

Der Katalog nennt die Beleuchtung bei keinem Modell. Frag deshalb vor der Bestellung nach Scheinwerfer, Rücklicht und Reflektoren und lass dir bestätigen, dass sie für die deutsche Straßenverkehrs-Zulassungs-Ordnung ausgelegt sind. Bei Modellen mit mehr als 250 W Nennleistung gilt: ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only).

## Was kostet ein Trekking E-Bike, und wie viel sparst du mit Krypto? {#preis}

Im Katalog beginnt ein Trekking-E-Bike bei 849 € (Eleglide T1) und reicht bis 4.000 € (Giant Explore E+). Zwei Gruppen lassen sich erkennen: 849 bis 999 € für Einsteiger-Modelle ohne genannten Mittelmotor, und 2.399 bis 4.000 € für überwiegend Modelle mit Bosch- oder Shimano-Motor (nur Turbo Vado und Giant Explore E+ nennen keinen Motor).

Wer ein Trekking E-Bike kaufen und mit Krypto zahlen will, spart 5 %.

- **Bis 1.000 €:** Eleglide T1 (849 €) und ENGWE P275 (999 €).
- **2.000 bis 3.000 €:** Cube Touring Hybrid (2.399 €), [Cube Kathmandu Hybrid One](/shop/e-bikes-pedelecs/cube-kathmandu-hybrid-one/) (2.729 €), Specialized Turbo Vado (2.745 €) und Kalkhoff Endeavour (2.810 €).
- **Ab 3.000 €:** Orbea Kemen, Haibike Trekking, Gazelle Ultimate C380, Giant Explore E+ und das Cube Kathmandu Hybrid.

Wenn du mit Bitcoin oder USDT zahlst, erhältst du 5 % Rabatt direkt im Warenkorb. Die Tabelle zeigt die Ersparnis auf den Produktpreis, ohne Versand.

| Modell | Preis | Ersparnis bei 5 % | Preis mit Krypto-Rabatt |
|---|---|---|---|
| Eleglide T1 | 849 € | 42,45 € | 806,55 € |
| Cube Touring Hybrid | 2.399 € | 119,95 € | 2.279,05 € |
| Cube Kathmandu Hybrid | 3.599 € | 179,95 € | 3.419,05 € |
| Rose Backroad+ | 1.699 € | 84,95 € | 1.614,05 € |

Eine Übersicht aller Zahlungswege findest du in unserem Ratgeber [E-Bike auf Raten kaufen](/magazin/e-bike-auf-raten-kaufen/). Eine eigene Ratenzahlung bieten wir nicht an.

## Wenn es auch ins Gelände gehen soll: Hardtail, Fully und KTM {#premium}

Wer mit dem Trekking-Rad auch Waldwege und Trails fahren will, findet im Katalog Modelle mit Bosch Performance Line CX, die geländetauglicher gebaut sind. Vier Beispiele mit Herstellerdaten:

- [Cube Kathmandu Hybrid kaufen](/shop/e-bikes-pedelecs/cube-kathmandu-hybrid/): 3.599 €, Trekking-E-Bike mit Bosch Performance Line CX, 800 Wh und 27,5 kg.
- [Cube Reaction Hybrid kaufen](/shop/e-bikes-pedelecs/cube-reaction-hybrid/): 3.300 €, E-MTB-Hardtail mit Bosch Performance Line CX, 600–800 Wh und 26,9 kg.
- [Cube Stereo Hybrid kaufen](/shop/e-bikes-pedelecs/cube-stereo-hybrid/): 3.099 €, E-MTB-Fully mit Bosch Performance Line CX und 625–750 Wh. Ein Gewicht nennt der Katalog nicht.
- [KTM Macina Preis](/shop/e-bikes-pedelecs/ktm-macina/): 4.599 €, 23,4 kg, 500–800 Wh und Bosch Performance Line CX. Der Katalog führt es als E-Bike, ohne Rahmentyp.

Alle Modelle siehst du in unserem [E-Bike Online Shop](/shop/e-bikes-pedelecs/). Wer ein reines E-MTB sucht, findet im Ratgeber [E-Bike Fully kaufen](/magazin/e-bike-fully-kaufen/) den Vergleich von Hardtail und Fully.

## Versand, Gewährleistung und Rückgabe {#service}

Wir liefern nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich; in Deutschland per Express oder per Spedition mit Hebebühne. Lithium-Akkus über 100 Wh sind Gefahrgut: Der Transport erfolgt gemäß ADR Klasse 9 (UN 3480 / UN 3481) per Spedition. Der kostenlose Versand ab 199 € gilt nur für Kleinteile und Zubehör, nicht für komplette E-Bikes.

Worauf du bei der Spedition achten musst, erklärt unser Beitrag zum [Versand von Lithium-Akkus als Gefahrgut ADR Klasse 9](/magazin/lithium-akku-kaufen/). Es gilt die gesetzliche Gewährleistung von zwei Jahren nach deutschem BGB. Die Rückgabe regelt unsere [Widerrufsseite](/widerruf/): Die Frist beträgt dort vierzehn Tage ab dem Tag, an dem du die Ware in Besitz genommen hast.

## Fazit: Welches E-Bike passt zu deiner Tour?

Wer ein Trekking E-Bike kaufen will, wählt zuerst die Tour und dann den Preis. Für Alltag und Tagesausflüge reichen Modelle ab 849 €, für Radreisen mit Gepäck sind 800 Wh und ein Bosch-Mittelmotor wie beim Cube Touring Hybrid ab 2.399 € die sichere Wahl, und wer Tempo auf Schotter sucht, findet mit dem Rose Backroad+ ab 1.699 € das leichteste Rad. Kläre vorher Beleuchtung, Gepäckträger und Zuladung; wir antworten gern per WhatsApp.

## Häufige Fragen zum Trekking E-Bike {#faq}

### Was ist der Unterschied zwischen Trekking und Gravel?

Ein Trekking-E-Bike ist für Gepäck und lange Touren ausgelegt und wiegt im Katalog 25,3 bis 29,1 kg. Ein Gravel-E-Bike ist leichter und sportlicher: Das Rose Backroad+ wiegt 15,7 kg, hat aber nur einen 360-Wh-Akku. Trekking passt zu Reisen, Gravel zu schnellen Tagestouren.


### Soll ich ein Trekking E-Bike kaufen oder ein Gravel E-Bike kaufen?

Ein Trekking E-Bike kaufen lohnt sich für Touren mit Gepäck, ein Gravel E-Bike kaufen für leichte Schotterstrecken. Beide sind Pedelecs mit 250 W und 25 km/h.
### Welche Reichweite ist beim Trekking E-Bike realistisch?

Das hängt von Akku, Gewicht, Gelände und Unterstützungsstufe ab. Der Katalog nennt nur bei einigen Modellen eine Herstellerreichweite, etwa „bis 100 km" beim Eleglide T1; das ist eine Obergrenze. Je größer der Akku (bis 800 Wh), desto länger die Etappe.

### Welche Beleuchtung ist beim Trekking E-Bike Pflicht?

Nach § 67 StVZO brauchst du für den öffentlichen Straßenverkehr vorgeschriebene und bauartgenehmigte lichttechnische Einrichtungen. Der Katalog nennt die Beleuchtung nicht; frag vor der Bestellung nach Scheinwerfer, Rücklicht und Reflektoren.

### Ist ein Trekking E-Bike pedelec-konform nach EN 15194?

Alle Trekking-Modelle im Katalog nennen 250 W und 25 km/h. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt).

### Wie wird ein Trekking E-Bike versandt?

In Deutschland liefern wir per Express oder per Spedition mit Hebebühne. Lithium-Akkus über 100 Wh sind Gefahrgut und werden gemäß ADR Klasse 9 (UN 3480 / UN 3481) transportiert. Der kostenlose Versand ab 199 € gilt nur für Kleinteile und Zubehör.`,
  },
  {
    slug: 'e-bike-fully-kaufen',
    title: 'E-Bike Fully kaufen: E-MTB Fully oder Hardtail?',
    excerpt: 'E-Bike Fully kaufen: E-MTB Fully, Hardtail und Light E-MTB aus dem Katalog nach Preis, Gewicht, Akku und Drehmoment, mit Bosch-Daten, Testkriterien und 5 % Krypto-Rabatt.',
    category: 'Kaufberatung',
    date: '2026-12-16',
    updated: '2026-12-17',
    readTime: '11 Min. Lesezeit',
    image: '/images/blog/blog-e-bike-fully-kaufen.webp',
    imageAlt: 'Grafik zum E-Bike Fully kaufen: Hardtail ab 1.800 €, Fully ab 2.300 €, Light-Fully ab 3.520 €, Drehmoment, Akku und 5 % Krypto-Rabatt',
    author: 'E-MOTO Europe Redaktion',
    related: ['cube-stereo-hybrid', 'haibike-alltrack', 'cube-reaction-hybrid-pro', 'orbea-rise'],
    tags: ['mtb fully e bike','e mtb fully test','leichtes e mtb','e mtb leicht','light e-mtb','mtb fully e-bike'],
    content: `Wer ein **E-Bike Fully kaufen** will, entscheidet zwischen drei Bauarten: Hardtail, Fully mit vollem Antrieb und Light-Fully. Im Katalog beginnen E-MTB Hardtails bei 1.800 €, Fullys bei 2.300 € und Light-E-MTBs bei 3.520 €. Der Preisabstand zwischen Hardtail und Fully ist kleiner als gedacht, und das Gewicht hängt stärker vom Modell ab als von der Bauart. Dieser Ratgeber vergleicht alle E-MTBs aus dem Katalog nach Preis, Gewicht, Akku, Motor und Drehmoment, jeweils nach Herstellerangabe. Federweg ist nur beim Cube Stereo Hybrid 160 angegeben; Bremsen, Gabel, Dämpfer und Rahmengröße führt der Katalog nicht, und wo eine Angabe fehlt, steht das dabei.

> **Hinweis:** Alle Modelle in diesem Artikel sind Pedelecs. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Preise sind Shop-Preise inkl. 19 % deutscher MwSt.; technische Daten stammen vom Hersteller und können je nach Ausführung und Modelljahr abweichen.

## E-Bike Fully kaufen: Wann lohnt sich ein Fully? {#fully}

Ein Fully lohnt sich, wenn du regelmäßig auf Trails, Wurzelwegen oder steilen Abfahrten unterwegs bist: Der gefederte Hinterbau hält das Hinterrad besser am Boden und entlastet Rücken und Handgelenke. Auf Forstwegen und Pendelstrecken reicht oft ein Hardtail, das weniger Teile hat und weniger Wartung braucht.

Ob du nach „MTB Fully E“, „MTB E-Fully“ oder „E-Fully MTB“ suchst: Gemeint ist dasselbe Rad, ein E-Mountainbike mit Vollfederung. E-MTB-Fullys stehen im Katalog ab 2.300 €.

Die Abwägung in drei Punkten:

- **Fahrverhalten:** Ein E-MTB Fully federt vorn und hinten. Das bringt Traktion und Komfort im Gelände, kostet aber bewegliche Teile (Dämpfer, Lager am Hinterbau), die gewartet werden müssen.
- **Einfachheit:** Ein E-MTB-Hardtail hat nur eine Federgabel vorn. Es ist einfacher aufgebaut und eignet sich für Touren, Forstwege und leichte Trails.
- **Preis im Katalog:** Das günstigste Hardtail, das [Haibike Hardseven](/shop/e-bikes-pedelecs/haibike-hardseven/), kostet 1.800 € und damit 500 € weniger als das günstigste Fully, das [Haibike AllTrack](/shop/e-bikes-pedelecs/haibike-alltrack/) mit 2.300 €. Das Hardtail [Cube Reaction Hybrid Pro](/shop/e-bikes-pedelecs/cube-reaction-hybrid-pro/) kostet mit 2.379 € aber 79 € mehr als das AllTrack. Ein Hardtail ist im Katalog also nicht automatisch günstiger.

Wie viel Geländeeinsatz du wirklich planst, entscheidet die Wahl stärker als der Preis. Fährst du, ehrlich gerechnet, mehr als die Hälfte deiner Strecken auf Asphalt und Schotter, ist das Hardtail die einfachere Lösung.

## E-MTB Fully oder Hardtail: Die Vergleichstabelle {#vergleich}

Die Tabelle zeigt alle E-MTB Hardtails, Fullys und Light-Fullys aus dem Katalog, innerhalb jeder Gruppe nach Preis sortiert. Sie ist eine Auswahl nach Datenlage, keine Rangliste: Ein hoher Preis ist kein Qualitätsurteil, und das Drehmoment allein sagt nichts über das Fahrverhalten. Alle Werte sind Herstellerangaben.

Wer ein E-Bike Fully kaufen will, liest die Tabelle zuerst nach Gewicht und Akku.

| Typ | Modell | Preis | Motor | Drehmoment | Akku | Gewicht |
|---|---|---|---|---|---|---|
| Hardtail | [Haibike Hardseven](/shop/e-bikes-pedelecs/haibike-hardseven/) | 1.800 € | Yamaha PW-ST | 70 Nm | 630–750 Wh | k. A. |
| Hardtail | [Cube Reaction Hybrid Pro](/shop/e-bikes-pedelecs/cube-reaction-hybrid-pro/) | 2.379 € | Bosch Performance Line CX | 85 Nm | 800 Wh | 26,9 kg |
| Hardtail | [Cube Reaction Hybrid](/shop/e-bikes-pedelecs/cube-reaction-hybrid/) | 3.300 € | Bosch Performance Line CX | 85 Nm | 600–800 Wh | 26,9 kg |
| Fully | [Haibike AllTrack](/shop/e-bikes-pedelecs/haibike-alltrack/) | 2.300 € | Bosch Performance Line CX | 85 Nm | 720–800 Wh | k. A. |
| Fully | [Cube Stereo Hybrid](/shop/e-bikes-pedelecs/cube-stereo-hybrid/) | 3.099 € | Bosch Performance Line CX | 85 Nm | 625–750 Wh | k. A. |
| Fully | [Haibike AllMtn](/shop/e-bikes-pedelecs/haibike-allmtn/) | 3.349 € | Yamaha PW-X3 | 85 Nm | 800 Wh | k. A. |
| Fully | [Cube Stereo Hybrid 160](/shop/e-bikes-pedelecs/cube-stereo-hybrid-160/) | 4.200 € | Bosch Performance Line CX | 85 Nm | 750 Wh | 23,9 kg |
| Fully | [Specialized Turbo Levo](/shop/e-bikes-pedelecs/specialized-turbo-levo/) | 4.500 € | Specialized Full-Power | bis 111 Nm | 700–840 Wh | 24,72 kg |
| Fully (Enduro) | [Haibike Nduro](/shop/e-bikes-pedelecs/haibike-nduro/) | 4.500 € | Yamaha PW-X3 | 85 Nm | 720 Wh | k. A. |
| Fully (Enduro) | [Orbea Wild](/shop/e-bikes-pedelecs/orbea-wild/) | 5.999 € | Bosch Performance Line CX | 85 Nm | 625–800 Wh | k. A. |
| Light-Fully | [Orbea Rise](/shop/e-bikes-pedelecs/orbea-rise/) | 3.520 € | Shimano EP8 RS | 60 Nm | 420 Wh | 16,3 kg |
| Light-Fully | [Specialized Turbo Levo SL](/shop/e-bikes-pedelecs/specialized-turbo-levo-sl/) | 5.919 € | Specialized SL 1.2 | 50 Nm | 320–360 Wh | 18,9 kg |

„k. A." heißt: Der Katalog enthält für dieses Modell keine Gewichtsangabe. Frag sie bei Interesse vorher an, denn bei E-MTBs entscheidet das Gewicht über Transport, Fahrradträger und Kellertreppe.

Was die Tabelle zeigt:

- **Antrieb:** Sechs der zwölf Modelle nutzen den Bosch Performance Line CX, drei den Yamaha PW-ST oder PW-X3, zwei einen Specialized-Antrieb und eines den Shimano EP8 RS.
- **Drehmoment:** Die meisten Modelle nennen 85 Nm. Nur der Specialized Turbo Levo (bis 111 Nm) liegt darüber, die Light-Fullys liegen mit 50 und 60 Nm darunter.
- **Gewicht:** Das Hardtail Cube Reaction Hybrid wiegt 26,9 kg, das Fully Cube Stereo Hybrid 160 nur 23,9 kg. Im Katalog ist das Hardtail also nicht das leichtere Rad, das Gewicht folgt Modell, Akku und Rahmen.

![Balkendiagramm: E-MTB Fully oder Hardtail im Preisvergleich, zwölf Katalogmodelle von 1.800 € bis 5.999 €](/images/blog/blog-e-bike-fully-preisvergleich.webp "Zwölf E-MTBs aus dem Katalog nach Preis, nach Bauart eingefärbt")

## Light E-MTB Fully: Leichtbau oder Reichweite? {#light}

Ein Light E-MTB Fully spart gegenüber einem Fully mit vollem Antrieb im Katalog 5,0 bis 8,4 kg, hat dafür aber kleinere Akkus (320–420 Wh statt 625–840 Wh) und weniger Drehmoment (50–60 Nm statt 85 bis 111 Nm). Es passt, wenn du ein agiles, leichtes Rad willst und mit begrenzter Reichweite planen kannst.

Beim E-Bike Fully kaufen ist Light die Wahl für alle, die Gewicht sparen wollen.

Zwei Light-Fullys und zwei Vergleichsmodelle mit vollem Antrieb, jeweils mit Gewichtsangabe:

| Modell | Typ | Preis | Gewicht | Akku | Drehmoment |
|---|---|---|---|---|---|
| [Orbea Rise](/shop/e-bikes-pedelecs/orbea-rise/) | Light-Fully | 3.520 € | 16,3 kg | 420 Wh | 60 Nm |
| [Specialized Turbo Levo SL](/shop/e-bikes-pedelecs/specialized-turbo-levo-sl/) | Light-Fully | 5.919 € | 18,9 kg | 320–360 Wh | 50 Nm |
| [Cube Stereo Hybrid 160](/shop/e-bikes-pedelecs/cube-stereo-hybrid-160/) | Fully | 4.200 € | 23,9 kg | 750 Wh | 85 Nm |
| [Specialized Turbo Levo](/shop/e-bikes-pedelecs/specialized-turbo-levo/) | Fully | 4.500 € | 24,72 kg | 700–840 Wh | bis 111 Nm |

Zum Light E-MTB gehört die Frage nach dem Modelljahr. Orbea nennt auf der [Herstellerseite zum Rise](https://www.orbea.com/de-de/m/rise) für das aktuelle Rise SL 140 mm Federweg vorn und hinten und ein Gewicht ab etwa 17 kg; als Akkus führt Orbea 420, 630 und 840 Wh auf, als Motor den Shimano EP810-RS mit bis zu 100 Nm. Der Katalog führt das Rise mit 16,3 kg, 420 Wh und 60 Nm. Werte können je nach Modelljahr und Ausführung abweichen, deshalb gilt: Frag vor der Bestellung nach Modelljahr, Ausführung und Akkugröße des konkreten Rads.

Ein Light-Fully ist kein Ersatz für einen großen Akku. Wer lange Touren mit viel Höhenmetern plant, kommt mit 320–420 Wh schneller an die Grenze als mit 750 Wh, und der Aufpreis für das niedrige Gewicht ist hoch: Das Specialized Turbo Levo SL kostet 5.919 € und damit 1.419 € mehr als das Turbo Levo mit vollem Antrieb für 4.500 €.

## Leichtes E-MTB: Gewicht, Motor und Akku im Vergleich {#gewicht}

Beim leichten E-MTB entscheiden drei Werte zusammen: Gewicht, Akkukapazität und Drehmoment. Im Katalog liegt das Gewicht der E-MTBs mit Angabe zwischen 16,3 und 26,9 kg, die Akkus zwischen 320 und 840 Wh und das Drehmoment zwischen 50 und 111 Nm. Mehr Akku bringt mehr Reichweite, kostet aber Gewicht.

Wer ein E-Bike Fully kaufen will und es oft tragen muss, schaut auf diese Werte.

![Balkendiagramm: leichtes E-MTB im Gewichtsvergleich, sechs Katalogmodelle von 16,3 kg bis 26,9 kg](/images/blog/blog-e-bike-fully-gewichtsvergleich.webp "Gewicht in kg nach Herstellerangabe, sechs E-MTBs mit Gewichtsangabe")

### Wie viel Drehmoment braucht ein E-MTB?

Die meisten E-MTBs im Katalog nennen 85 Nm. Für die aktuelle Generation des Bosch Performance Line CX nennt Bosch auf der [Herstellerseite](https://www.bosch-ebike.com/de/produkte/performance-line-cx) bis zu 120 Nm als maximal mögliches Antriebsdrehmoment; im Auslieferungszustand können die Werte niedriger sein und sich per eBike Flow App anpassen lassen. Höhere Performance-Werte können laut Bosch zu erhöhtem Verschleiß führen.

Zwei Einordnungen dazu:

- **Unterstützung bleibt bei 25 km/h:** Bosch nennt für diese Drive Unit eine maximal unterstützte Geschwindigkeit von 25 km/h und 250 W Nenndauerleistung. Mehr Drehmoment ändert daran nichts, es verändert nur, wie kräftig das Rad anschiebt.
- **Mehr ist nicht automatisch besser:** Der ADFC beschreibt in seiner [Kaufberatung zum Elektrorad](https://www.adfc.de/artikel/elektrorad-kaufberatung), dass Mountainbikes deutlich mehr Drehmoment haben, was für den Alltag überdimensioniert ist. Fürs Gelände ist die Reserve sinnvoll, im Pendelverkehr bezahlst du sie mit Gewicht und Preis.

Wie sich der Antrieb anfühlt, zeigt der Film [„Performance Line CX | Power meets Control" von Bosch eBike Systems](https://www.youtube.com/watch?v=oZDiPHsHXMY) (offizieller Kanal des Herstellers, etwa zwei Minuten; wir beschreiben ihn nur nach Titel, Kanal und Länge). Bosch beschreibt auf seiner Produktseite den eMTB-Modus als Fahrmodus für den „Uphill Flow". Wie du Akkukapazität und Reichweite einschätzt, erklärt unser Ratgeber [E-Bike Akkus kaufen](/magazin/e-bike-akkus-kaufen/).

## E-MTB Fully günstig kaufen: Welcher Preisrahmen ist realistisch? {#preis}

Im Katalog beginnt das günstigste E-MTB Fully, das Haibike AllTrack, bei 2.300 €. Eine zweite Gruppe liegt zwischen 3.099 und 3.520 € (Cube Stereo Hybrid, Haibike AllMtn, Orbea Rise), die obere Gruppe zwischen 4.200 und 5.999 €. Ein Hardtail beginnt bereits bei 1.800 €. „Günstig" heißt bei einem E-MTB Fully also vor allem: Du bezahlst nur für den Einsatzbereich, den du wirklich fährst.

Unter 2.300 € kannst du im Katalog kein E-Bike Fully kaufen.

Die Preisstufen im Überblick:

- **Bis 2.400 €:** Hardtail Haibike Hardseven (1.800 €), Fully Haibike AllTrack (2.300 €) und Hardtail Cube Reaction Hybrid Pro (2.379 €).
- **3.000 bis 3.600 €:** Fullys wie das Cube Stereo Hybrid (3.099 €, siehe [Cube Stereo Hybrid Preis](/shop/e-bikes-pedelecs/cube-stereo-hybrid/)) und das [Haibike AllMtn](/shop/e-bikes-pedelecs/haibike-allmtn/) (3.349 €), das Light-Fully Orbea Rise (3.520 €) und das Hardtail Cube Reaction Hybrid (3.300 €).
- **Ab 4.200 €:** Fullys mit Gewichtsangabe wie das Cube Stereo Hybrid 160 (23,9 kg) und das Specialized Turbo Levo (24,72 kg), dazu die Enduro-Fullys Haibike Nduro und Orbea Wild und das Light-Fully Specialized Turbo Levo SL.

Zahlst du mit Bitcoin oder USDT, erhältst du 5 % Rabatt direkt im Warenkorb. Die Tabelle zeigt die Ersparnis auf den Produktpreis, ohne Versand.

| Modell | Preis | Ersparnis bei 5 % | Preis mit Krypto-Rabatt |
|---|---|---|---|
| Haibike Hardseven | 1.800 € | 90,00 € | 1.710,00 € |
| Haibike AllTrack | 2.300 € | 115,00 € | 2.185,00 € |
| Cube Stereo Hybrid | 3.099 € | 154,95 € | 2.944,05 € |
| Orbea Rise | 3.520 € | 176,00 € | 3.344,00 € |
| Cube Stereo Hybrid 160 | 4.200 € | 210,00 € | 3.990,00 € |
| Specialized Turbo Levo | 4.500 € | 225,00 € | 4.275,00 € |

Eine Übersicht aller Zahlarten findest du in unserem Ratgeber [E-Bike auf Raten kaufen](/magazin/e-bike-auf-raten-kaufen/). Einen eigenen Ratenkauf bieten wir nicht an.

## Testkriterien für ein E-MTB Fully: Woran erkennst du ein gutes Angebot? {#test}

Ein gutes Angebot erkennst du daran, dass Preis, Modelljahr, Motor, Akku, Gewicht und Federweg zusammenpassen und sich jede Angabe prüfen lässt. Der Katalog nennt Preis, Motor, Drehmoment und Akku, bei sechs von zwölf Modellen auch das Gewicht. Federweg, Bremsen, Gabel, Dämpfer und Rahmengröße musst du vor der Bestellung erfragen.

Wer ein E-Bike Fully kaufen will, prüft Fahrwerk, Bremsen und Motor bei einer Probefahrt.

Diese acht Punkte klärst du vor jeder Bestellung:

1. **Modelljahr und Ausführung:** Gewicht, Drehmoment und Akku können je nach Ausführung abweichen, wie das Beispiel Orbea Rise oben zeigt.
2. **Federweg:** Im Katalog ist er nur beim Cube Stereo Hybrid 160 angegeben (160 mm). Frag bei jedem Fully nach Federweg vorn und hinten.
3. **Einsatzbereich:** Frag nach der Freigabe des Herstellers für Bikepark und Sprünge, wenn du das planst.
4. **Rahmengröße:** Der Katalog führt keine Rahmengrößen. Nenne uns deine Körpergröße und Schrittlänge, bevor du bestellst.
5. **Bremsen und Schaltung:** Beides ist im Katalog nicht erfasst. Frag nach dem genauen Bremssystem und der Schaltgruppe der Ausführung.
6. **Gewicht:** Kannst du das Rad tragen, auf den Fahrradträger heben und die Kellertreppe hochbringen?
7. **Akku-Ersatz:** Nach dem ADFC ist der Akku das teuerste Verschleißteil. Für E-Bikes, die ab Februar 2027 in Verkehr gebracht werden, soll er fünf Jahre lang verfügbar sein.
8. **Wartung:** Ein Fully hat mit Dämpfer und Hinterbau-Lagern mehr Teile, die zum Service müssen als ein Hardtail. Plane das ein.

## Wenn kein Fully nötig ist: Hardtail, Trekking und Tourenrad mit Bosch CX {#premium}

Wer vor allem Touren und Alltag fährt, kommt mit einem Hardtail oder einem Trekking-E-Bike mit Bosch Performance Line CX oft günstiger zum Ziel als mit einem E-MTB Fully. Vier Modelle mit Herstellerangaben:

Nicht jeder muss ein E-Bike Fully kaufen; für Waldwege reicht oft ein Hardtail.

- [Cube Reaction Hybrid kaufen](/shop/e-bikes-pedelecs/cube-reaction-hybrid/): 3.300 €, Hardtail mit Bosch Performance Line CX, 600–800 Wh und 26,9 kg.
- [Cube Stereo Hybrid kaufen](/shop/e-bikes-pedelecs/cube-stereo-hybrid/): 3.099 €, Fully mit Bosch Performance Line CX und 625–750 Wh. Der Katalog nennt kein Gewicht.
- [KTM Macina Preis](/shop/e-bikes-pedelecs/ktm-macina/): 4.599 €, 23,4 kg, 500–800 Wh und Bosch Performance Line CX. Der Katalog führt es als E-Bike und nennt weder Hardtail noch Fully.
- [Cube Kathmandu Hybrid kaufen](/shop/e-bikes-pedelecs/cube-kathmandu-hybrid/): 3.599 €, Trekking-E-Bike mit 800 Wh und 27,5 kg, kein E-MTB.

Alle Modelle siehst du in unserem [E-Bike Online Shop](/shop/e-bikes-pedelecs/). Wenn dein Budget unter 2.500 € liegt, findest du im Ratgeber [Herren E-Bike günstig kaufen](/magazin/herren-e-bike-guenstig-kaufen/) Modelle mit Mittelmotor und Preisen ab 582 €.

## Versand, Gewährleistung und Widerruf {#service}

Wir liefern nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich; in Deutschland per Express oder per Spedition mit Hebebühne. Lithium-Akkus über 100 Wh sind Gefahrgut: Der Transport erfolgt gemäß ADR Klasse 9 (UN 3480 / UN 3481) per Spedition. Der kostenlose Versand ab 199 € gilt nur für Kleinteile und Zubehör, nicht für komplette E-Bikes.

Wer bei uns ein E-Bike Fully kaufen will, hat das gesetzliche Widerrufsrecht.

Worauf du bei der Spedition achten musst, erklärt unser Artikel zum [Versand von Lithium-Akkus als Gefahrgut nach ADR Klasse 9](/magazin/lithium-akku-kaufen/). Es gilt die gesetzliche Gewährleistung von zwei Jahren nach deutschem BGB. Die Rückgabe regelt unsere Seite zum [Widerruf](/widerruf/): Die Frist beträgt dort vierzehn Tage ab dem Tag, an dem du die Ware in Besitz genommen hast. Prüfe das Rad nach der Lieferung gründlich, bevor du es im Gelände einsetzt.

## Fazit: Welches E-MTB passt zu dir?

Wer ein E-Bike Fully kaufen will, wählt zuerst den Einsatz und dann den Preis. Für Touren und Forstwege reicht ein Hardtail ab 1.800 €, für Trails und Abfahrten ist ein Fully wie das Haibike AllTrack ab 2.300 € die passende Bauart, und wer wenig Gewicht will, bekommt ein Light-Fully ab 3.520 €. Kläre Modelljahr, Federweg, Rahmengröße und Ausstattung vorher; wir antworten gern per WhatsApp.

## Häufige Fragen zum E-MTB Fully {#faq}

### Was kostet ein gutes E-MTB Fully?

Im Katalog beginnt ein E-MTB Fully bei 2.300 € (Haibike AllTrack). Fullys mit Bosch Performance Line CX liegen zwischen 2.300 und 5.999 €, Light-E-MTBs bei 3.520 € (Orbea Rise) und 5.919 € (Specialized Turbo Levo SL). Zahlst du mit Bitcoin oder USDT, sparst du zusätzlich 5 %.


### Wo kann ich ein E-Bike Fully kaufen?

Ein E-Bike Fully kaufen kannst du bei uns online; die Modelle stehen in der Vergleichstabelle. Wer ein E-MTB Fully sucht, vergleicht Federweg, Motor und Akku.
### Ist ein Hardtail ausreichend?

Ein E-MTB-Hardtail reicht für Touren, Forstwege und leichte Trails, hat weniger Teile und braucht weniger Wartung. Im Katalog beginnt es bei 1.800 € (Haibike Hardseven). Für steile Abfahrten, Wurzelwege und viel Gelände ist ein Fully die bessere Wahl, weil es Hinterrad und Fahrer besser stützt.

### Wie schwer ist ein Light E-MTB?

Im Katalog wiegt das Light-Fully Orbea Rise 16,3 kg und das Specialized Turbo Levo SL 18,9 kg. Fullys mit vollem Antrieb und Gewichtsangabe wiegen 23,9 kg (Cube Stereo Hybrid 160) bis 24,72 kg (Specialized Turbo Levo). Orbea nennt für das aktuelle Rise SL ein Gewicht ab etwa 17 kg.

### Ist ein E-MTB Fully pedelec-konform nach EN 15194?

Alle E-MTBs im Katalog nennen 250 W und 25 km/h. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).

### Wie wird ein E-MTB Fully versendet?

In Deutschland liefern wir per Express oder per Spedition mit Hebebühne. Lithium-Akkus über 100 Wh sind Gefahrgut und werden gemäß ADR Klasse 9 (UN 3480 / UN 3481) transportiert. Der kostenlose Versand ab 199 € gilt nur für Kleinteile und Zubehör, nicht für komplette E-Bikes.`,
  },
  {
    slug: 'herren-e-bike-guenstig-kaufen',
    title: 'Herren E-Bike günstig kaufen: Deals & Kaufberatung',
    excerpt: 'Herren E-Bike günstig kaufen: Katalogmodelle nach Preis, Akku und Drehmoment, Mittelmotor ab 1.699 €, Akku-Tipps nach Bosch und ADFC sowie 5 % Krypto-Rabatt.',
    category: 'Kaufberatung',
    date: '2026-12-15',
    updated: '2026-12-17',
    readTime: '10 Min. Lesezeit',
    image: '/images/blog/blog-herren-e-bike-guenstig-kaufen.webp',
    imageAlt: 'Grafik zum Herren E-Bike günstig kaufen: Preis, Mittelmotor, Drehmoment, Akku, Gewicht und 5 % Krypto-Rabatt',
    author: 'E-MOTO Europe Redaktion',
    related: ['cube-reaction-hybrid-pro', 'cube-touring-hybrid', 'haibike-hardseven', 'rose-backroad'],
    content: `Wer ein **Herren E-Bike günstig kaufen** will, muss drei Dinge auseinanderhalten: Was kostet ein solides Rad wirklich, was bekommt man für das Geld und woran erkennt man ein gutes Angebot? In unserem Katalog liegen die günstigsten E-Bikes bei rund 580 €, Modelle mit Mittelmotor beginnen bei etwa 1.700 €. Eine Zuordnung nach Herren und Damen führt der Katalog nicht, und auch die Rahmenform (Diamant oder Tiefeinstieg) ist kein eigenes Datenfeld. Dieser Ratgeber vergleicht deshalb nach Preis, Gewicht, Akku und Drehmoment, jeweils nach Herstellerangabe.

> **Hinweis:** Alle Modelle in diesem Artikel sind Pedelecs. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Preise sind Shop-Preise inkl. 19 % deutscher MwSt.; technische Daten stammen vom Hersteller und können je nach Ausführung abweichen.

## Herren E-Bike günstig kaufen: Was ist realistisch? {#realistisch}

Realistisch sind im Katalog drei Preisstufen: Einstiegsmodelle ab rund 580 €, Mittelmotor-Modelle ab etwa 1.700 € und Modelle mit Bosch Performance Line ab etwa 2.300 €. Je niedriger der Preis, desto wichtiger werden Gewicht, Akku und Ausstattung, und desto öfter fehlen Angaben, die du vor der Bestellung erfragen solltest.

Wer ein Herren E-Bike kaufen will, sollte zuerst das Budget festlegen. Günstige E-Bikes Herren-tauglich gibt es im Katalog als Trekking-, City- und Faltrad; wer günstig E-Bike Herren-Modelle vergleicht, schaut auf Akku, Gewicht und Bremsen. Beim E-Bike kaufen: Herren achten außerdem auf Rahmenhöhe und Schrittlänge, und ein E-Bike günstig, Herren-Rahmen inklusive, gibt es in der Tabelle unten.

Die drei Stufen im Überblick:

- **Ab rund 580 €:** Das günstigste E-Bike im Katalog ist das [ENGWE T14](/shop/e-bikes-pedelecs/engwe-t14/) (Faltrad, 22,7 kg, 480 Wh, 30 Nm). Dazu kommen Trekking-Modelle wie das [Eleglide T1](/shop/e-bikes-pedelecs/eleglide-t1/) für 849 €.
- **Ab etwa 1.700 €:** Mittelmotor gibt es hier mit dem [Rose Backroad+](/shop/e-bikes-pedelecs/rose-backroad/) (Shimano EP8, 85 Nm) und dem [Haibike Hardseven](/shop/e-bikes-pedelecs/haibike-hardseven/) (Yamaha PW-ST, 70 Nm).
- **Ab etwa 2.300 €:** Bosch Performance Line mit großem Akku, zum Beispiel beim [Haibike AllTrack](/shop/e-bikes-pedelecs/haibike-alltrack/) oder beim [Cube Reaction Hybrid Pro](/shop/e-bikes-pedelecs/cube-reaction-hybrid-pro/).

Wer ein günstiges Herren E-Bike mit klassischem Diamantrahmen sucht, prüft die Rahmenform auf der Produktseite des Modells. Steht dort nichts, schreibe uns vor der Bestellung per WhatsApp, welche Rahmenform und Rahmengröße du brauchst.

## Günstige Herren E-Bikes im Vergleich {#vergleich}

Die Tabelle zeigt günstige Herren E-Bikes aus dem Katalog nach Preisklasse. Sie ist eine Auswahl, keine Rangliste: Ein niedriger Preis sagt nichts über Rahmenform, Verarbeitung oder Ausstattung, und das Drehmoment allein sagt nichts über die Fahrqualität. Alle Werte sind Herstellerangaben.

Ein Herren E-Bike günstig zu finden heißt hier: Preis, Akku und Gewicht nebeneinander sehen.

| Preisklasse | Modell | Preis | Typ | Gewicht | Akku | Drehmoment |
|---|---|---|---|---|---|---|
| bis 1.000 € | [ENGWE T14](/shop/e-bikes-pedelecs/engwe-t14/) | 582 € | Faltrad | 22,7 kg | 480 Wh | 30 Nm |
| bis 1.000 € | [Eleglide T1](/shop/e-bikes-pedelecs/eleglide-t1/) | 849 € | Trekking | 29 kg | 468 Wh | 45 Nm |
| bis 1.000 € | [ENGWE P275](/shop/e-bikes-pedelecs/engwe-p275/) | 999 € | Trekking | 25,3 kg | 468–691 Wh | 65 Nm |
| 1.000–2.000 € | [Rose Backroad+](/shop/e-bikes-pedelecs/rose-backroad/) | 1.699 € | Gravel, Mittelmotor | 15,7 kg | 360 Wh | 85 Nm |
| 1.000–2.000 € | [Haibike Hardseven](/shop/e-bikes-pedelecs/haibike-hardseven/) | 1.800 € | E-MTB Hardtail, Mittelmotor | k. A. | 630–750 Wh | 70 Nm |
| 2.000–2.500 € | [Gazelle Arroyo](/shop/e-bikes-pedelecs/gazelle-arroyo/) | 2.299 € | City, Mittelmotor | 27,6 kg | 500–600 Wh | 50 Nm |
| 2.000–2.500 € | [Cube Reaction Hybrid Pro](/shop/e-bikes-pedelecs/cube-reaction-hybrid-pro/) | 2.379 € | E-MTB Hardtail, Mittelmotor | 26,9 kg | 800 Wh | 85 Nm |
| 2.000–2.500 € | [Cube Touring Hybrid](/shop/e-bikes-pedelecs/cube-touring-hybrid/) | 2.399 € | Trekking, Mittelmotor | 26,1 kg | 800 Wh | 90 Nm |

„k. A." heißt: Der Katalog enthält für dieses Modell keine Gewichtsangabe. Frag sie bei Interesse vorher an, denn das Gewicht entscheidet, ob du das Rad die Kellertreppe hochtragen kannst.

![Balkendiagramm: günstige Herren E-Bikes im Preisvergleich, acht Katalogmodelle von 582 € bis 2.399 €](/images/blog/blog-herren-e-bike-guenstig-preisvergleich.webp "Acht Katalogmodelle nach Preis sortiert")

## E-Bike Mittelmotor Herren: Wann lohnt der Aufpreis? {#mittelmotor}

Ein Mittelmotor lohnt sich, wenn du Steigungen fährst, viel Gepäck mitnimmst oder oft anfährst: Er sitzt tief, unterstützt kräftig beim Anfahren und bringt bis zu 120 Nm. Für kurze, flache Alltagsstrecken reicht oft ein günstigerer Antrieb. Das beschreibt der ADFC in seiner Kaufberatung zum Elektrorad.

Ein Herren E-Bike günstig mit Mittelmotor ist selten; Mittelmotoren beginnen im Katalog in höheren Preisklassen.

Der ADFC beschreibt die Unterschiede so: Mittelmotoren sind am weitesten verbreitet und bieten einen tiefen Schwerpunkt und eine starke Anfahrunterstützung, verursachen aber mehr Verschleiß am Antrieb und sind meist schwerer und teurer. Hinterradnabenmotoren liegen bei etwa 40 Nm, sind in der Regel leiser, oft günstiger und ermöglichen leichtere Räder, unterstützen aber beim Anfahren schwächer. Mountainbikes haben laut ADFC deutlich mehr Drehmoment, was für den Alltag überdimensioniert ist.

Mittelmotor laut Katalog haben diese Modelle aus der Tabelle:

- Rose Backroad+: Shimano EP8 mit 85 Nm, aber nur 360 Wh und 15,7 kg.
- Haibike Hardseven: Yamaha PW-ST mit 70 Nm und 630–750 Wh.
- [Gazelle Arroyo](/shop/e-bikes-pedelecs/gazelle-arroyo/): Bosch Active Line Plus mit 50 Nm und 500–600 Wh, ein City-Modell.
- [Cube Touring Hybrid](/shop/e-bikes-pedelecs/cube-touring-hybrid/): Bosch Performance Line mit 90 Nm und 800 Wh.

Bei den Modellen bis rund 1.200 € liegt das angegebene Drehmoment zwischen 30 und 65 Nm. Welche Motorbauart dort verbaut ist, steht im Katalog nicht. Frag das bei Interesse nach, denn sie entscheidet über Anfahrverhalten und Geräusch.

![Balkendiagramm: Drehmoment in Newtonmeter von neun Katalogmodellen, von 30 Nm beim ENGWE T14 bis 90 Nm beim Cube Touring Hybrid](/images/blog/blog-herren-e-bike-drehmoment-vergleich.webp "Drehmoment laut Herstellerangabe, Mittelmotor-Modelle in Gold")

## Qualitätsmerkmale: Worauf kommt es bei Rahmen, Akku und Bremsen an? {#qualitaet}

Bei einem günstigen Herren E-Bike entscheiden vier Dinge über die Qualität im Alltag: Gewicht und Rahmentyp, die Akkukapazität, die Ausstattung bei Bremsen und Schaltung und die Ersatzteilsituation. Der Katalog nennt Gewicht, Akku und Drehmoment. Bremsen und Schaltung sind nicht als Datenfeld erfasst und gehören auf deine Fragenliste.

Ein Herren E-Bike günstig lohnt sich nur, wenn Rahmen, Akku und Bremsen stimmen.

- **Rahmen und Gewicht:** Der ADFC warnt: Je leistungsfähiger der Akku, desto schwerer das Rad, und ein 30-kg-Rad trägt man nicht mal eben. Probiere das Tragen aus, wenn du Treppen vor der Tür hast.
- **Akku:** Der ADFC nennt 350 bis 500 Wh als oft ausreichend für Stadt und Pendeln. Größere Akkus wie die 800 Wh beim Cube Reaction Hybrid Pro bringen mehr Reserve für Berge und Touren, kosten aber Gewicht.
- **Bremsen und Schaltung:** Sie stehen nicht im Katalog. Die [ADFC-Tipps zur Probefahrt](https://www.adfc.de/artikel/kein-fahrradkauf-ohne-probefahrt) nennen Bremsen, Gänge und Unterstützungsstufen als Prüfpunkte; bei einem Versandkauf gehst du sie direkt nach der Lieferung durch.
- **Ersatzteile:** Laut ADFC ist der Akku das teuerste Verschleißteil. Für E-Bikes, die ab Februar 2027 in Verkehr gebracht werden, muss er fünf Jahre lang verfügbar bleiben.

### Wie lange hält ein E-Bike-Akku?

Eine feste Lebensdauer gibt es nicht. Bosch eBike Systems erklärt, dass sich die Lebensdauer eines eBike-Akkus nicht genau vorhersagen lässt: Akkus sind Verschleißteile, altern auch ungenutzt und leiden unter Hitze sowie unter Lagerung bei hohem oder niedrigem Ladestand. Die Angaben beziehen sich auf Bosch-Akkus; bei anderen Herstellern gelten deren eigene Vorgaben.

Die Praxisregeln aus dem Bosch-Interview: Lagere den Akku bei längerer Pause mit 30 bis 60 % Ladung und bei 0 bis 20 °C, lade ihn nur dann ganz voll, wenn du die Reichweite wirklich brauchst, und lass ihn bei Frost vor der Fahrt auf Zimmertemperatur kommen. Das [Bosch-Interview zum eBike-Akku](https://www.bosch-ebike.com/de/news/12-fragen-rund-um-den-ebike-akku) erklärt das ausführlich. Zusätzlich zeigt das Video [„Akku-Nutzung" von Bosch eBike Systems](https://www.youtube.com/watch?v=HPbt3d520xc) die Themen Laden, Lagern, Transportieren und Pflege (auf Deutsch, wir beschreiben es nur nach Titel, Kanal und Kapitelübersicht). Wie du Kapazität und Reichweite einschätzt, steht in unserem Ratgeber [E-Bike Akkus kaufen](/magazin/e-bike-akkus-kaufen/).

## Günstiges E-Bike Herren: Woran erkenne ich ein gutes Angebot? {#angebot}

Ein gutes Angebot erkennst du daran, dass Preis, Akku, Gewicht und Ausstattung zusammenpassen und alle Angaben prüfbar sind. Bei einem sehr niedrigen Preis ist das Risiko höher, dass wichtige Angaben fehlen. Preis allein reicht als Maßstab nicht.

Ein Herren E-Bike günstig erkennst du an vollständigen Daten, nicht an Rabatten.

Eine Hilfskennzahl ist der Katalogpreis geteilt durch die Nennkapazität des Akkus. Sie sagt nichts über Qualität, zeigt aber, wofür du bezahlst:

- ENGWE T14: 582 € bei 480 Wh, rund 1,21 € pro Wh.
- [ENGWE EP-2 Pro](/shop/e-bikes-pedelecs/engwe-ep-2-pro/): 1.049 € bei 624 Wh, rund 1,68 € pro Wh.
- Eleglide T1: 849 € bei 468 Wh, rund 1,81 € pro Wh.
- Cube Reaction Hybrid Pro: 2.379 € bei 800 Wh, rund 2,97 € pro Wh.
- Cube Touring Hybrid: 2.399 € bei 800 Wh, rund 3,00 € pro Wh.

Bei den teureren Modellen steckt der Aufpreis nicht nur im Akku, sondern auch in Motor und Ausstattung. Die Kennzahl hilft bei der Frage, ob der Aufpreis zu deinem Einsatz passt, mehr nicht.

Diese Fragen solltest du vor jeder Bestellung klären:

1. **Rahmenform und Rahmengröße:** Diamant oder Tiefeinstieg, und welche Größe passt zu deiner Schrittlänge?
2. **Motorbauart:** Mittelmotor oder Nabenmotor, und welches Drehmoment?
3. **Akku:** Welche Kapazität, und wie lange ist er als Ersatzteil verfügbar?
4. **Gewicht:** Kannst du das Rad tragen, wenn du es musst?
5. **Bremsen und Schaltung:** Welche Ausstattung hat genau diese Ausführung?
6. **Lieferung:** Wie wird geliefert, und wer nimmt das Rad an?
7. **Rückgabe:** Welche Fristen gelten, wenn es nicht passt?

## Günstiges Herren E-Bike und 5 % Krypto-Rabatt: So sparst du zusätzlich {#krypto}

Zahlst du mit Bitcoin oder USDT, erhältst du 5 % Rabatt direkt im Warenkorb. Das senkt auch den Preis eines günstigen Herren E-Bikes spürbar. Die Tabelle zeigt die Ersparnis auf den Produktpreis, ohne Versand.

| Modell | Preis | Ersparnis bei 5 % | Preis mit Krypto-Rabatt |
|---|---|---|---|
| ENGWE T14 | 582 € | 29,10 € | 552,90 € |
| Rose Backroad+ | 1.699 € | 84,95 € | 1.614,05 € |
| Haibike Hardseven | 1.800 € | 90,00 € | 1.710,00 € |
| Cube Reaction Hybrid Pro | 2.379 € | 118,95 € | 2.260,05 € |
| Cube Touring Hybrid | 2.399 € | 119,95 € | 2.279,05 € |

Eine Übersicht aller Zahlungswege findest du in unserem Ratgeber [E-Bike auf Raten kaufen](/magazin/e-bike-auf-raten-kaufen/). Einen eigenen Ratenkauf bieten wir nicht an.

## Wenn das Budget wächst: Mittelmotor-Modelle ab 3.000 € {#premium}

Wer mehr als 3.000 € ausgeben kann, bekommt im Katalog Mittelmotor-Modelle mit Bosch Performance Line CX und großem Akku. Sie sind für Berge, Gelände und längere Touren gedacht und wiegen meist 23 bis 28 kg. Hier vier Beispiele mit Herstellerangaben:

Wer nicht nur ein Herren E-Bike günstig, sondern mit mehr Reserven sucht, schaut hier.

- [Cube Stereo Hybrid kaufen](/shop/e-bikes-pedelecs/cube-stereo-hybrid/): 3.099 €, Fully-E-MTB mit 625–750 Wh. Ein Gewicht nennt der Katalog nicht.
- [Cube Reaction Hybrid kaufen](/shop/e-bikes-pedelecs/cube-reaction-hybrid/): 3.300 €, Hardtail mit 600–800 Wh und 26,9 kg.
- [Cube Kathmandu Hybrid kaufen](/shop/e-bikes-pedelecs/cube-kathmandu-hybrid/): 3.599 €, Trekking mit 800 Wh und 27,5 kg.
- [KTM Macina Preis](/shop/e-bikes-pedelecs/ktm-macina/): 4.599 €, 23,4 kg und 500–800 Wh.

Wer ein [E-Bike günstig](/shop/e-bikes-pedelecs/) sucht, findet alle Modelle in unserem Shop. Wer ein ähnliches Budget für ein Rad mit Tiefeinstieg plant, findet Hinweise zu Gewicht und Passform in unserem Ratgeber [Damen E-Bike kaufen](/magazin/damen-e-bike-kaufen/).

## Versand, Gewährleistung und Rückgabe {#service}

Wir liefern nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich; in Deutschland per Express oder per Spedition mit Hebebühne. Lithium-Akkus über 100 Wh sind Gefahrgut: Der Transport erfolgt gemäß ADR Klasse 9 (UN 3480 / UN 3481) per Spedition. Die Versandkostenfreiheit ab 199 € gilt nur für Kleinteile und Zubehör, nicht für komplette E-Bikes.

Ob Herren E-Bike günstig oder teurer: Wir liefern jedes Rad mit Widerrufsrecht.

Was bei der Spedition zu beachten ist, erklärt unser Artikel zum [Gefahrgutversand von Lithium-Akkus nach ADR Klasse 9](/magazin/lithium-akku-kaufen/). Es gilt die gesetzliche zweijährige Gewährleistung nach deutschem BGB. Die Rückgabe regelt unsere Seite [Widerruf](/widerruf/): Die Frist beträgt dort vierzehn Tage ab dem Tag, an dem du die Ware in Besitz genommen hast. Teste das Rad nach der Lieferung gründlich anhand der Tipps des ADFC. Die Details stehen im ADFC-Artikel [Elektrorad kaufen: So geht's](https://www.adfc.de/artikel/elektrorad-kaufberatung).

## Fazit: Welches Herren E-Bike passt zu dir?

Beim Kauf eines Herren E-Bikes zählen Einsatz, Akku und Drehmoment mehr als der Preis allein. Für kurze Strecken reichen die günstigen Modelle ab rund 580 € wie das ENGWE T14, für Steigungen und Gepäck ist ein Mittelmotor wie beim Haibike Hardseven, Rose Backroad+ oder Cube Touring Hybrid die bessere Wahl. Klär Rahmenform, Größe und Ausstattung vorab, wir antworten gern per WhatsApp.

## Häufige Fragen zum günstigen Herren E-Bike {#faq}

### Was kostet ein gutes günstiges Herren E-Bike?

Im Katalog beginnen günstige Herren E-Bikes bei rund 580 €. Modelle mit Mittelmotor starten bei etwa 1.700 €, etwa das Rose Backroad+ mit 1.699 €, und Modelle mit Bosch Performance Line bei etwa 2.300 €. Mit Bitcoin oder USDT sparst du zusätzlich 5 %.


### Wo bekomme ich ein Herren E-Bike günstig?

Ein Herren E-Bike günstig bekommst du bei uns online, mit 5 % Rabatt bei Kryptozahlung. Wer ein Herren E-Bike kaufen will, vergleicht Preis, Akku und Gewicht in der Tabelle dieses Ratgebers.
### Worauf achte ich beim Akku?

Achte auf Kapazität in Wh, Gewicht und Ersatzteilverfügbarkeit. Der ADFC hält 350 bis 500 Wh für Stadt und Pendeln oft für ausreichend. Größere Akkus bringen mehr Reserve, machen das Rad aber schwerer. Der Akku ist laut ADFC das teuerste Verschleißteil.

### Wie lange hält der Akku?

Eine feste Lebensdauer lässt sich laut Bosch eBike Systems nicht vorhersagen. Akkus sind Verschleißteile und altern auch ungenutzt. Hitze sowie Lagerung bei hohem oder niedrigem Ladestand verkürzen die Lebensdauer. Bosch empfiehlt für die Lagerung 30 bis 60 % Ladung.

### Wie funktioniert der Versand per Spedition?

In Deutschland liefern wir per Express oder per Spedition mit Hebebühne. Lithium-Akkus über 100 Wh gelten als Gefahrgut und werden gemäß ADR Klasse 9 transportiert. Die Versandkostenfreiheit ab 199 € gilt nur für Kleinteile und Zubehör, nicht für komplette E-Bikes.

### Lohnt sich ein Mittelmotor beim günstigen Herren E-Bike?

Ja, wenn du Steigungen fährst, Gepäck mitnimmst oder oft anfährst. Der ADFC beschreibt Mittelmotoren als stark beim Anfahren, aber schwerer und teurer mit mehr Antriebsverschleiß. Für kurze, flache Strecken reicht oft ein günstigerer Antrieb.`,
  },
  {
    slug: 'damen-e-bike-kaufen',
    title: 'Damen E-Bike kaufen: Modelle, Preise & Größe im Check',
    excerpt: 'Damen E-Bike kaufen: Katalogmodelle nach Gewicht, Akku und Preis, Tipps zu Rahmengröße und Probefahrt nach ADFC sowie 5 % Krypto-Rabatt.',
    category: 'Kaufberatung',
    date: '2026-12-15',
    updated: '2026-12-17',
    readTime: '10 Min. Lesezeit',
    image: '/images/blog/blog-damen-e-bike-kaufen.webp',
    imageAlt: 'Grafik zum Damen E-Bike kaufen: Gewicht, Preis, E-MTB, Akku, Rahmengröße und 5 % Krypto-Rabatt',
    author: 'E-MOTO Europe Redaktion',
    related: ['fiido-air', 'orbea-rise', 'cube-reaction-hybrid', 'cube-kathmandu-hybrid'],
    tags: ['e bikes damen günstig','damen e bike mit mittelmotor und rücktrittbremse tiefeinstieg','damen e-bike mit mittelmotor und rücktrittbremse tiefeinstieg','e bike damen günstig und gut'],
    content: `Wer ein **Damen E-Bike kaufen** möchte, steht vor drei Fragen: Welche Rahmengröße passt, wie viel Gewicht ist alltagstauglich und was darf es kosten? Wir führen im Katalog keine Modelle, die ausdrücklich als Damenrad geführt sind, und der Katalog enthält keine Angabe zur Rahmenform (Tiefeinstieg, Trapez oder Diamant). Deshalb zeigt dieser Ratgeber, wie Sie nach Gewicht, Akku, Einsatzzweck und Preis auswählen, und nennt dazu reale Katalogmodelle mit Herstellerangaben.

> **Hinweis:** Alle Modelle in diesem Beitrag sind Pedelecs. Die Einstufung als Pedelec nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Versionen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Die Preise sind Shop-Preise inklusive 19 % MwSt., die Technikdaten stammen vom Hersteller und können je nach Ausführung abweichen.

## Damen E-Bike kaufen: Tiefeinstieg, Diamant oder Mountainbike? {#rahmen}

Welche Rahmenform zu Ihnen passt, entscheidet vor allem Ihr Einsatzzweck und Ihr Komfort beim Auf- und Absteigen, nicht ein „Damen“-Etikett. Der ADFC empfiehlt, zuerst den Haupteinsatzzweck zu klären, denn er bestimmt Streckenlänge, Gelände und damit die nötige Kraft von Motor und Akku.

Wichtig für Ihre Planung: In unserem Katalog ist die Rahmenform nicht als eigene Angabe hinterlegt. Ob ein Modell als Tiefeinsteiger, mit Trapezrahmen oder als Diamantrahmen erhältlich ist, richtet sich nach der Ausführung des Herstellers. Prüfen Sie das auf der jeweiligen Produktseite und fragen Sie uns bei Unsicherheit per WhatsApp, bevor Sie bestellen.

## Damen E-Bike günstig kaufen: Was bekommt man für welchen Preis? {#preise}

Günstige Damen E-Bikes beginnen im Katalog bei rund 580 € (ENGWE T14, Faltrad); Modelle mit Bosch Mittelmotor und Akkus bis 800 Wh starten bei etwa 2.300 €. Wer ein E-Bike kaufen Damen günstig sucht, sollte neben dem Preis Gewicht, Akku und Passform vergleichen. Die Tabelle zeigt Beispiele je Preisklasse aus dem Katalog.

**E-Bike Damen günstig:** Die günstigsten Modelle stehen in der Preistabelle dieses Abschnitts. Wer „E-Bike Damen kaufen“ oder „E-Bike günstig kaufen Damen“ sucht, vergleicht dort Preis, Gewicht und Akku. Wer ein E-Bike günstig, Damen-Rahmen inklusive, sucht, achtet zusätzlich auf den Tiefeinstieg.

| Preisklasse | Modell | Preis | Typ | Gewicht | Akku |
|---|---|---|---|---|---|
| bis 1.000 € | [Fiido C21](/shop/e-bikes-pedelecs/fiido-c21/) | 864 € | City | 17,5 kg | 360 Wh |
| bis 1.000 € | [ENGWE P275](/shop/e-bikes-pedelecs/engwe-p275/) | 999 € | Trekking | 25,3 kg | 468–691 Wh |
| 1.000–2.000 € | [Rose Backroad+](/shop/e-bikes-pedelecs/rose-backroad/) | 1.699 € | Gravel | 15,7 kg | 360 Wh |
| 1.000–2.000 € | [Fiido Air](/shop/e-bikes-pedelecs/fiido-air/) | 1.799 € | City (Leichtbau) | 13,75 kg | 370 Wh |
| 2.000–3.000 € | [Gazelle Paris C7](/shop/e-bikes-pedelecs/gazelle-paris-c7/) | 2.349 € | City | 24,7 kg | 400–500 Wh |
| 2.000–3.000 € | [Cube Reaction Hybrid Pro](/shop/e-bikes-pedelecs/cube-reaction-hybrid-pro/) | 2.379 € | E-MTB Hardtail | 26,9 kg | 800 Wh |
| ab 3.000 € | [Orbea Rise](/shop/e-bikes-pedelecs/orbea-rise/) | 3.520 € | E-MTB Fully (Light) | 16,3 kg | 420 Wh |
| ab 3.000 € | [Cube Kathmandu Hybrid](/shop/e-bikes-pedelecs/cube-kathmandu-hybrid/) | 3.599 € | Trekking | 27,5 kg | 800 Wh |

![Balkendiagramm: Damen E-Bikes günstig bis hochwertig – Preise von sechs Katalogmodellen von 864 € bis 4.599 €](/images/blog/blog-damen-e-bike-preisklassen.webp "Sechs Katalogmodelle nach Preis geordnet")

Die Tabelle ist eine Auswahl und keine Wertung. Ein niedriger Preis sagt nichts über Rahmenform oder Passform aus; beides müssen Sie am konkreten Modell prüfen.

## Welches Damen E-Bike ist leicht genug? Gewicht richtig einschätzen {#gewicht}

Leicht ist ein E-Bike mit rund 14 bis 17 kg, ein typisches Trekking- oder Mountainbike-Pedelec wiegt eher 25 bis 28 kg. Das Gewicht entscheidet, ob Sie das Rad die Kellertreppe hinauftragen oder in die Bahn heben können. Der ADFC rät, das Anheben und Tragen vor dem Kauf auszuprobieren, weil ein 30-Kilo-Rad sich nicht mal eben trägt.

Wer ein Damen E-Bike kaufen will, achtet zuerst auf das Gewicht, das man tragen oder schieben muss.

Aus unserem Katalog sind die leichtesten Modelle laut Herstellerangabe:

- Fiido Air mit 13,75 kg bei 370 Wh Akku und 35 Nm: [Fiido Air kaufen](/shop/e-bikes-pedelecs/fiido-air/).
- [Rose Backroad+](/shop/e-bikes-pedelecs/rose-backroad/) mit 15,7 kg, Shimano EP8 mit 85 Nm und 360 Wh.
- [Tenways CGO600](/shop/e-bikes-pedelecs/tenways-cgo600/) mit 16 kg bei 252 bis 360 Wh.
- Orbea Rise mit 16,3 kg, Shimano EP8 RS mit 60 Nm und 420 Wh: [Orbea Rise kaufen](/shop/e-bikes-pedelecs/orbea-rise/).
- Fiido C21 mit 17,5 kg bei 360 Wh und 40 Nm: [Fiido C21 kaufen](/shop/e-bikes-pedelecs/fiido-c21/).

Der Preis für das geringe Gewicht ist ein kleinerer Akku. Der ADFC nennt als Faustregel: Je leistungsfähiger der Akku, desto schwerer wird das Fahrrad. Mehr dazu, wie Sie Kapazität und Reichweite einschätzen, lesen Sie in unserem Beitrag [E-Bike Akkus kaufen](/magazin/e-bike-akkus-kaufen/).

![Balkendiagramm: Gewicht in Kilogramm von sieben Katalogmodellen, vom Fiido Air mit 13,75 kg bis zum Cube Reaction Hybrid mit 26,9 kg](/images/blog/blog-damen-e-bike-gewicht-vergleich.webp "Gewicht laut Herstellerangabe im Vergleich")

## E-Mountainbike für Damen: Wann lohnt ein E-MTB? {#emtb}

Ein E-Mountainbike lohnt, wenn Sie überwiegend Trails, Waldwege und Steigungen fahren; für Stadt und Einkauf ist es oft überdimensioniert. Der ADFC beschreibt, dass Mountainbikes deutlich mehr Drehmoment haben können, dies aber im Alltag überdimensioniert ist. Wer ein E-MTB Damen sucht, vergleicht deshalb Gewicht und Akku genauso wie den Motor.

Wer ein E-Mountainbike mit Bosch CX sucht: Der KTM Macina Preis liegt bei 4.599 €; als Trekking-Alternative kannst du das Cube Kathmandu Hybrid kaufen (3.599 €).

Ein Beispiel aus dem Katalog:

- [Cube Reaction Hybrid kaufen](/shop/e-bikes-pedelecs/cube-reaction-hybrid/) für 3.300 €: Hardtail mit Bosch Performance Line CX, 85 Nm, 600 bis 800 Wh und 26,9 kg.
- [Cube Stereo Hybrid kaufen](/shop/e-bikes-pedelecs/cube-stereo-hybrid/) für 3.099 €: vollgefedertes E-MTB mit Bosch Performance Line CX, 85 Nm und 625 bis 750 Wh. Das Gewicht ist im Katalog nicht angegeben.
- Orbea Rise für 3.520 €: Light-E-MTB mit 16,3 kg und 420 Wh. Einen Vergleich weiterer Orbea Modelle finden Sie im Beitrag [E-Bike Orbea kaufen](/magazin/e-bike-orbea-kaufen/): [Orbea Rise Preis](/shop/e-bikes-pedelecs/orbea-rise/).

Alle E-MTB und City-Modelle sehen Sie in unserem [E-Bike Online Shop](/shop/e-bikes-pedelecs/).

## Mittelmotor oder Hinterradmotor: Was passt im Alltag? {#motor}

Für Stadt, kurze Touren und Arbeitswege reicht ein gemäßigt starker Mittel- oder Hinterradmotor mit 350 bis 500 Wh Akku. Das empfiehlt der ADFC und nennt solche Räder oft günstiger, sparsamer im Verbrauch und leichter als Modelle mit großem Drehmoment. In hügeligen Regionen helfen stärkere Antriebe mit größerem Akku.

Der ADFC beschreibt die Unterschiede so: Mittelmotoren sind am weitesten verbreitet, bieten einen tiefen Schwerpunkt und starke Unterstützung beim Anfahren, haben aber höheren Verschleiß am Antrieb und sind tendenziell schwerer und teurer. Hinterradmotoren sind meist leiser, oft günstiger und erlauben leichtere Räder, unterstützen aber beim Antritt prinzipbedingt weniger stark.

Ob ein Modell eine Rücktrittbremse hat, ist im Katalog nicht als Angabe geführt. Wenn Sie darauf Wert legen, fragen Sie vor der Bestellung nach der genauen Ausstattung der gewünschten Ausführung.

## Welche Rahmengröße passt? Größe richtig bestimmen {#groesse}

Die passende Rahmengröße hängt von Körpergröße, Schrittlänge und dem Modell ab; es gibt keine Tabelle, die für alle Hersteller gilt. Deshalb nennen wir bewusst keine einheitliche Größentabelle. Die Hersteller veröffentlichen eigene Geometrietabellen, und die Werte unterscheiden sich von Modell zu Modell.

Wer ein Damen E-Bike kaufen will, bestimmt zuerst Schrittlänge und Rahmenhöhe.

So gehen Sie vor:

1. **Schrittlänge messen:** Sie ist meist genauer als die Körpergröße allein.
2. **Herstellertabelle prüfen:** Vergleichen Sie Ihre Maße mit der Größentabelle der gewünschten Ausführung.
3. **Sitzposition klären:** Wollen Sie aufrecht oder gestreckt sitzen? Der ADFC empfiehlt, auf Knie, Schultern und Rücken zu achten.
4. **Im Zweifel fragen:** Schreiben Sie uns Körpergröße und Schrittlänge per WhatsApp, bevor Sie bestellen.

Einen Überblick, wie man die Rahmengröße ermittelt, zeigt das Video [„So ermittelst du die richtige Rahmengröße“](https://www.youtube.com/watch?v=lyTyeyi94cg) vom Kanal „Diamant – Bewegt seit 1885“. Wir beschreiben es nur nach Titel und Kanal.

## Probefahrt und Rückgabe: Was gilt beim Kauf im Internet? {#probefahrt}

Der ADFC rät dringend zur Probefahrt vor dem Kauf: Mindestens eine Viertelstunde sei nötig, um zu spüren, wie gut ein Rad passt. Bei einem Versandkauf ist eine Probefahrt vor dem Kauf in der Regel nicht möglich. Dafür gilt bei Online-Käufen in der Regel ein Widerrufsrecht.

Unsere eigene Regelung finden Sie auf der Seite [Widerruf](/widerruf/); dort steht die Frist von vierzehn Tagen ab Besitz der Ware. Testen Sie das Rad nach Erhalt anhand der ADFC-Checkliste: Sattelhöhe, Lenkerbreite (etwa schulterbreit), Griffe, Bremsen, Schaltung und Unterstützungsstufen. Die Details stehen in den [ADFC-Tipps zur Probefahrt](https://www.adfc.de/artikel/kein-fahrradkauf-ohne-probefahrt) und im ADFC-Beitrag [Elektrorad kaufen: So geht’s](https://www.adfc.de/artikel/elektrorad-kaufberatung).

## Damen E-Bikes günstig kaufen: 5 % Krypto-Rabatt nutzen {#krypto}

Wer mit Bitcoin oder USDT bezahlt, erhält 5 % Rabatt direkt im Warenkorb. Das senkt auch den Preis eines günstigen Damen E-Bikes spürbar. Die Tabelle zeigt die Ersparnis auf den Produktpreis ohne Versand.

Wer ein Damen E-Bike kaufen und sparen will, nutzt den Krypto-Rabatt von 5 %.

| Modell | Preis | Ersparnis bei 5 % | Preis mit Krypto-Rabatt |
|---|---|---|---|
| Fiido Air | 1.799 € | 89,95 € | 1.709,05 € |
| Cube Reaction Hybrid Pro | 2.379 € | 118,95 € | 2.260,05 € |
| Orbea Rise | 3.520 € | 176,00 € | 3.344,00 € |
| Cube Kathmandu Hybrid | 3.599 € | 179,95 € | 3.419,05 € |

Alternativ finden Sie in unserem Beitrag [E-Bike auf Raten kaufen](/magazin/e-bike-auf-raten-kaufen/) die Zahlarten im Überblick. Wir bieten keinen eigenen Ratenkauf an.

## Lieferung und Akku-Versand {#versand}

Wir liefern nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich; in Deutschland per Express oder Dachser Spedition mit Hebebühne. Die Gratis-Versand-Grenze von 199 € gilt nur für Kleinteile und Zubehör, nicht für komplette E-Bikes.

Der Akku ist Gefahrgut: Lithium-Ionen-Akkus werden gemäß ADR Klasse 9 (UN 3480 / UN 3481) transportiert. Was das für Verpackung und Spedition bedeutet, erklärt unser Beitrag zum [Gefahrgutversand von Lithium-Batterien nach ADR Klasse 9](/magazin/lithium-akku-kaufen/).

## Checkliste: Das prüfen Sie vor dem Kauf eines Damen E-Bikes {#checkliste}

Vor dem Kauf prüfen Sie Einsatzzweck, Gewicht, Akku, Rahmengröße und Rahmenform. Diese Liste hilft, Fehlkäufe zu vermeiden:

Diese Punkte helfen, wenn du ein Damen E-Bike kaufen willst, egal ob City oder E-MTB.

1. **Einsatzzweck festlegen:** Stadt, Trekking oder Gelände, denn er bestimmt Motor und Akku.
2. **Gewicht prüfen:** Können Sie das Rad bei Bedarf tragen oder anheben?
3. **Akku passend wählen:** 350 bis 500 Wh genügen laut ADFC oft für Stadt und Arbeitsweg.
4. **Rahmengröße bestimmen:** Schrittlänge messen und mit der Herstellertabelle vergleichen.
5. **Rahmenform klären:** Tiefeinstieg oder anderer Rahmen? Auf der Produktseite prüfen oder bei uns nachfragen.
6. **Ausstattung klären:** Rücktrittbremse, Gangschaltung und Zubehör vor der Bestellung abfragen.
7. **Ersatzteile bedenken:** Der Akku ist laut ADFC das teuerste Verschleißteil; für ab Februar 2027 in Verkehr gebrachte E-Bikes muss er fünf Jahre lang verfügbar sein.

## Fazit: Welches Damen E-Bike passt zu Ihnen?

Wenn Sie Damen E-Bikes kaufen, entscheiden Einsatzzweck, Gewicht und Passform mehr als das Etikett. Für leichte Stadträder stehen im Katalog Fiido Air und Fiido C21, für Trails Orbea Rise und Cube Reaction Hybrid, für Alltag und Touren Cube Kathmandu Hybrid. Das aktuelle [E-Bike Angebot](/shop/e-bikes-pedelecs/) finden Sie im Shop. Bei Fragen zu Größe oder Ausstattung antworten wir gern per WhatsApp.

## Häufige Fragen zum Damen E-Bike kaufen {#faq}

### Welches Damen E-Bike ist am leichtesten?

Im Katalog ist das Fiido Air mit 13,75 kg laut Herstellerangabe das leichteste Modell. Es hat einen 370-Wh-Akku und 35 Nm. Danach folgen Rose Backroad+ mit 15,7 kg, Tenways CGO600 mit 16 kg und Orbea Rise mit 16,3 kg.


### Wo kann ich ein Damen E-Bike günstig kaufen?

Ein Damen E-Bike kaufen kannst du bei uns online; die günstigsten Modelle stehen in der Preistabelle. Wer ein Damen E-Bike günstig kaufen will, spart bei Zahlung mit BTC oder USDT 5 %. Bei E-Bikes Damen günstig gilt: Gewicht und Rahmengröße zuerst prüfen.
### Was kostet ein gutes Damen E-Bike?

Im Katalog beginnen günstige Modelle bei rund 580 €. Modelle mit Bosch Mittelmotor und Akkus bis 800 Wh starten bei etwa 2.300 €, etwa das Cube Reaction Hybrid Pro für 2.379 €. Wer mit Bitcoin oder USDT zahlt, spart zusätzlich 5 %.

### Tiefeinstieg oder Diamantrahmen?

Das hängt von Ihrem Komfort beim Aufsteigen und dem Einsatzzweck ab. Die Rahmenform ist im Katalog nicht als Angabe geführt. Prüfen Sie sie auf der Produktseite oder fragen Sie uns vor der Bestellung per WhatsApp.

### Wie groß muss der Rahmen sein?

Das hängt von Körpergröße, Schrittlänge und Modell ab. Wir nennen keine einheitliche Tabelle, weil die Maße je Hersteller abweichen. Vergleichen Sie Ihre Schrittlänge mit der Geometrietabelle der gewünschten Ausführung und fragen Sie uns im Zweifel.

### Kann ich ein Damen E-Bike günstig und gut kaufen?

Ja, wenn Sie Gewicht, Akku und Passform prüfen statt nur den Preis. Ein niedriger Preis sagt nichts über Rahmenform oder Ausstattung. Der ADFC empfiehlt, die Eignung für den Einsatzzweck zu beachten und das Rad bei Erhalt gründlich zu testen.`,
  },
  {
    slug: 'e-bike-auf-raten-kaufen',
    title: 'E-Bike auf Raten kaufen: Klarna, Rechte & Alternativen',
    excerpt: 'E-Bike auf Raten kaufen: Zahlarten im Shop, Klarna, Widerrufsrecht, Rechenbeispiele ohne Zinsen und 5 % Krypto-Rabatt auf reale Katalogpreise.',
    category: 'Kaufberatung',
    date: '2026-12-15',
    updated: '2026-12-15',
    readTime: '9 Min. Lesezeit',
    image: '/images/blog/blog-e-bike-auf-raten-kaufen.webp',
    imageAlt: 'Grafik zum E-Bike auf Raten kaufen: Zahlarten SEPA, Klarna, BTC und USDT mit 5 % Rabatt, iDEAL, BLIK und WhatsApp',
    author: 'E-MOTO Europe Redaktion',
    related: ['cube-stereo-hybrid', 'cube-reaction-hybrid', 'cube-kathmandu-hybrid', 'ktm-macina'],
    content: `Wer ein **E-Bike auf Raten kaufen** möchte, sollte vorab wissen, was ein Shop tatsächlich anbietet. Wir haben keinen eigenen Ratenkredit und vermitteln keine Kredite. Bei uns bezahlen Sie per SEPA-Vorkasse, Kryptowährung (BTC oder USDT mit 5 % Rabatt), Klarna, iDEAL, BLIK oder über WhatsApp. Dieser Ratgeber erklärt, was das für Ihr Budget heißt, welche Rechte beim Widerruf gelten und wie Sie Ratenangebote sauber vergleichen.

> **Hinweis:** Dieser Beitrag ist keine Finanz- oder Rechtsberatung. Alle Rechenbeispiele sind reine Arithmetik ohne Zinsen und Gebühren und kein Finanzierungsangebot. Die E-Bikes im Beitrag sind Pedelecs: Pedelec-konform nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).

## E-Bike auf Raten kaufen: Welche Optionen gibt es bei uns? {#optionen}

Bei uns gibt es keinen eigenen Ratenkauf. In der Kasse können Sie „Klarna Rechnungskauf / Sofort“ (Pay Later) wählen; ob Klarna für Ihre Bestellung eine Teilzahlung anbietet, entscheidet Klarna und nicht wir. Alternativ zahlen Sie per SEPA-Vorkasse oder mit BTC oder USDT und sparen 5 %.

Wichtig für Ihre Planung: Wir nennen hier bewusst keine Zinssätze, Laufzeiten oder Monatsraten von Klarna. Diese Konditionen legt Klarna fest, sie können sich ändern und hängen von Ihrer Bonität ab. Lesen Sie die Bedingungen deshalb immer direkt bei Klarna, bevor Sie zustimmen. Wie die Zahlung bei der gewählten Zahlart im Einzelnen abläuft, erhalten Sie nach der Bestellung mit der Zahlungsanweisung.

## Welche Zahlarten bieten wir an und welche nicht? {#zahlarten}

Wir bieten sieben Wege an: SEPA-Vorkasse, Bitcoin, USDT, Klarna, iDEAL, BLIK und WhatsApp. Für keine dieser Zahlarten berechnen wir eine Gebühr. PayPal und die direkte Eingabe einer Kreditkarte bieten wir nicht an, auch keine Zahlung per Kartengateway.

| Zahlart | Gebühr | Hinweis |
|---|---|---|
| SEPA-Vorkasse | 0 € | Banküberweisung, Rechnung mit IBAN und BIC |
| Bitcoin (BTC) | 0 € | 5 % Direktrabatt an der Kasse |
| USDT (TRC20/ERC20) | 0 € | 5 % Direktrabatt an der Kasse |
| Klarna Rechnungskauf / Sofort | 0 € | Pay Later; Bedingungen und Freigabe durch Klarna |
| iDEAL | 0 € | Direktes Online-Banking für die Niederlande |
| BLIK | 0 € | Mobile Banking für Polen |
| WhatsApp Concierge | 0 € | Persönliche Prüfung durch unsere Werkstatt |

## E-Bike in Raten kaufen: Wie funktioniert Ratenzahlung grundsätzlich? {#raten}

Bei einer Ratenzahlung zahlen Sie den Kaufpreis nicht auf einmal, sondern in mehreren Teilbeträgen. Das kann über einen Händlerkredit, einen Bankkredit oder ein „Jetzt kaufen, später zahlen“-Angebot laufen. Entscheidend ist nicht die Monatsrate, sondern sind die Gesamtkosten und der effektive Jahreszins.

Eine einfache Faustregel: Gesamtkosten = Summe aller Raten plus Gebühren. Wer nur auf die kleine Monatsrate schaut, übersieht schnell, dass eine lange Laufzeit das E-Bike teurer macht. Die folgende Tabelle zeigt rein rechnerisch, wie sich der Preis bei gleichen Raten ohne Zinsen und Gebühren aufteilt. Das ist kein Angebot, echte Raten sind wegen Zinsen und Gebühren höher.

| Modell | Preis | 12 Raten | 24 Raten | 36 Raten |
|---|---|---|---|---|
| Cube Stereo Hybrid | 3.099 € | 258,25 € | 129,13 € | 86,08 € |
| Cube Kathmandu Hybrid | 3.599 € | 299,92 € | 149,96 € | 99,97 € |
| KTM Macina | 4.599 € | 383,25 € | 191,63 € | 127,75 € |

![Balkendiagramm: Rechenbeispiel ohne Zinsen – Monatsrate für ein E-Bike auf Raten bei 12, 24 und 36 Raten](/images/blog/blog-e-bike-raten-rechenbeispiel.webp "Rechenbeispiel ohne Zinsen: Cube Stereo Hybrid, 3.099 €")

Vergleichen Sie Angebote immer nach dem effektiven Jahreszins und der Summe aller Zahlungen, nicht nach der Monatsrate. Nur so sehen Sie, was das E-Bike am Ende wirklich kostet.

## E-Bike kaufen auf Raten: Was gilt bei Kosten, Zinsen und Widerruf? {#recht}

Bei einem Online-Kauf haben Sie in der Regel 14 Tage Widerrufsrecht. Für einen Verbraucherkredit gilt meist ebenfalls eine Frist von 14 Tagen ohne Begründung. Ab dem 20. November 2026 gilt für neue Kreditverträge ein erweitertes Recht, das auch zinsfreie Finanzierungen und bestimmte „Buy now, pay later“-Modelle erfasst.

Die folgenden Hinweise beziehen sich auf Deutschland; in anderen EU-Staaten können Fristen und Regeln abweichen. Die Verbraucherzentrale erklärt diese Punkte auf ihrer Seite [Kredit widerrufen: Fristen, Folgen und das neue Recht ab 20. November 2026](https://www.verbraucherzentrale.de/wissen/geld-versicherungen/kredit-schulden-insolvenz/kredit-widerrufen-fristen-folgen-und-das-neue-recht-ab-20-november-2026-46743) (Stand 11. November 2026). Daraus ergibt sich Folgendes:

- Die 14-tägige Widerrufsfrist beginnt erst, wenn die Vertragsunterlagen vollständig vorliegen.
- Bei Verträgen ab dem 20. November 2026 erlischt das Widerrufsrecht bei ordnungsgemäßer Widerrufsinformation spätestens nach zwölf Monaten und 14 Tagen.
- Nach einem Widerruf müssen Sie den Kredit binnen 30 Tagen zurückzahlen, gegebenenfalls plus Sollzins.
- Bei einer Finanzierung über den Verkäufer kann der Widerruf auch den Kaufvertrag erfassen; die Verbraucherzentrale nennt als Beispiel das Autohaus.

Für den Kauf selbst gilt: Wer im Internet bestellt, kann den Vertrag in vielen Fällen widerrufen. Wie das genau funktioniert, beschreibt die Verbraucherzentrale unter [Von Widerruf bis Umtausch](https://www.verbraucherzentrale.de/wissen/vertraege-reklamation/kundenrechte/von-widerruf-bis-umtausch-wenn-sie-mit-der-ware-nicht-zufrieden-sind-5117) (Stand 13. August 2026). Unsere eigene Belehrung finden Sie auf der Seite [Widerrufsbelehrung](/widerruf/): Die Widerrufsfrist beträgt dort vierzehn Tage ab dem Tag, an dem Sie die Ware in Besitz genommen haben.

Einen kurzen Überblick im Video bietet der Beitrag [„0-Prozent-Finanzierung – wo der Kauf auf Raten noch möglich ist“](https://www.youtube.com/watch?v=JZ9K26kAaOU) des Kanals Hessischer Rundfunk. Wir beschreiben ihn nur nach Titel und Kanal; prüfen Sie dort selbst, wie aktuell die genannten Angebote sind.

## Ratenzahlung oder Vorkasse mit Krypto-Rabatt: Was lohnt sich? {#krypto}

Wenn Sie das Geld verfügbar haben, ist die Zahlung mit BTC oder USDT die günstigste Variante: Sie sparen 5 % direkt an der Kasse. Bei einem E-Bike für rund 3.100 € sind das etwa 155 € weniger. Eine Ratenzahlung kann das Budget schonen, kostet aber im Zweifel Zinsen.

Die folgende Tabelle zeigt den Rabatt von 5 % auf den Produktpreis (ohne Versand gerechnet). Den genauen Abzug zeigt Ihnen der Warenkorb, dort wird der Krypto-Rabatt automatisch angewendet.

| Modell | Preis | Ersparnis bei 5 % | Preis mit Krypto-Rabatt |
|---|---|---|---|
| Cube Stereo Hybrid | 3.099 € | 154,95 € | 2.944,05 € |
| Cube Reaction Hybrid | 3.300 € | 165,00 € | 3.135,00 € |
| Cube Kathmandu Hybrid | 3.599 € | 179,95 € | 3.419,05 € |
| KTM Macina | 4.599 € | 229,95 € | 4.369,05 € |

![Balkendiagramm: Preis und Ersparnis mit 5 % Krypto-Rabatt bei vier E-Bikes im Shop](/images/blog/blog-e-bike-krypto-rabatt-vergleich.webp "Ersparnis mit 5 % Krypto-Rabatt auf den Produktpreis")

## E-Bike kaufen auf Raten: Welche Modelle kommen infrage? {#modelle}

Alle vier Beispiele sind Bosch-Performance-Line-CX-Modelle mit 250 W (Katalogdaten nach Herstellerangabe):

- [Cube Stereo Hybrid kaufen](/shop/e-bikes-pedelecs/cube-stereo-hybrid/) für 3.099 € – E-MTB Fully, 85 Nm, 625 bis 750 Wh.
- [Cube Reaction Hybrid kaufen](/shop/e-bikes-pedelecs/cube-reaction-hybrid/) für 3.300 € – E-MTB Hardtail, 85 Nm, 600 bis 800 Wh.
- [Cube Kathmandu Hybrid kaufen](/shop/e-bikes-pedelecs/cube-kathmandu-hybrid/) für 3.599 € – Trekking-E-Bike mit 800 Wh.
- [KTM Macina Preis](/shop/e-bikes-pedelecs/ktm-macina/): 4.599 € laut Katalog, 500 bis 800 Wh.

Alle weiteren Modelle sehen Sie in unserem [E-Bike Online Shop](/shop/e-bikes-pedelecs/). Wenn Sie ein Orbea Modell vergleichen möchten, hilft unser Beitrag [E-Bike Orbea kaufen](/magazin/e-bike-orbea-kaufen/).

Alle Preise sind Shop-Preise inklusive 19 % MwSt., zuzüglich Versand. Je nach Ausführung und Baujahr können die Herstellerwerte abweichen.

## Wie wird das E-Bike geliefert? {#versand}

Wir liefern nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich, in Deutschland per Express oder per Dachser Spedition mit Hebebühne. Die Frei-Haus-Grenze von 199 € gilt nur für Kleinteile und Zubehör, nicht für komplette E-Bikes. Die Transportkosten hängen vom Zielland ab.

Der Akku ist Gefahrgut: Lithium-Ionen-Akkus werden gemäß ADR Klasse 9 (UN 3480 / UN 3481) transportiert. Was das für Verpackung und Spedition bedeutet, erklärt unser Artikel zum [Gefahrgutversand von Lithium-Akkus nach ADR Klasse 9](/magazin/lithium-akku-kaufen/).

## Checkliste: Das sollten Sie vor dem Ratenkauf prüfen {#checkliste}

Prüfen Sie vor jedem Ratenkauf Gesamtkosten, Zinsen, Laufzeit, Widerrufsrecht und Ihr Budget. Diese Liste hilft, Fehlentscheidungen zu vermeiden:

1. **Gesamtpreis rechnen:** Summe aller Raten plus Gebühren, nicht die Monatsrate.
2. **Effektiven Jahreszins vergleichen:** Er enthält alle Kosten des Kredits.
3. **Bedingungen selbst lesen:** Bei Klarna zählen die Konditionen von Klarna, nicht unsere Beschreibung.
4. **Budget prüfen:** Planen Sie Raten so, dass sie auch bei Änderungen Ihres Einkommens tragbar bleiben.
5. **Widerrufsinformation aufbewahren:** Datum der Unterlagen und Widerrufsbelehrung notieren.
6. **Krypto-Rabatt prüfen:** Wer die Summe verfügbar hat, spart mit BTC oder USDT 5 %.
7. **Lieferung planen:** E-Bikes kommen per Spedition mit Hebebühne; planen Sie die Annahme.

## Fazit: E-Bike auf Raten kaufen oder sofort zahlen?

Wer ein E-Bike auf Raten kaufen will, sollte Klarna und alle anderen Angebote nach Gesamtkosten und effektivem Jahreszins vergleichen. Wer die Summe verfügbar hat, spart mit dem Krypto-Rabatt am meisten. Das aktuelle [E-Bike Angebot](/shop/e-bikes-pedelecs/) finden Sie im Shop. Bei Fragen zur Zahlung antworten wir gerne per WhatsApp.

## Häufige Fragen zum E-Bike auf Raten kaufen {#faq}

### Kann ich ein E-Bike in Raten kaufen?

Wir haben keinen eigenen Ratenkauf. In der Kasse können Sie Klarna Rechnungskauf / Sofort wählen; ob Klarna für Ihre Bestellung eine Teilzahlung anbietet, entscheidet Klarna. Wir nennen deshalb keine Zinsen oder Raten und empfehlen, die Bedingungen direkt bei Klarna zu lesen.


### Welche Zahlart wähle ich, wenn ich ein E-Bike auf Raten kaufen möchte?

Wir haben keinen eigenen Ratenkredit. Wer ein E-Bike auf Raten kaufen möchte, kann in der Kasse Klarna (Pay Later) wählen; ob Klarna eine Teilzahlung anbietet, entscheidet Klarna. Wer ein E-Bike in Raten kaufen will, prüft deshalb vorab die Bedingungen bei Klarna.
### Gibt es einen Krypto-Rabatt?

Ja. Bei Zahlung mit Bitcoin (BTC) oder USDT erhalten Sie 5 % Direktrabatt. Er wird im Warenkorb automatisch abgezogen. Bei einem E-Bike für 3.099 € sind das 154,95 € Ersparnis auf den Produktpreis.

### Welche Zahlarten sind nicht möglich?

Nicht möglich sind PayPal und die direkte Eingabe einer Kreditkarte. Möglich sind SEPA-Vorkasse, Bitcoin, USDT, Klarna, iDEAL, BLIK und die Abwicklung über WhatsApp. Für keine dieser Zahlarten berechnen wir eine Gebühr.

### Wie funktioniert das Widerrufsrecht?

Bei Online-Käufen haben Sie in der Regel 14 Tage Widerrufsrecht. Die Frist beginnt mit Erhalt der Ware. Für einen Kredit gilt meist ebenfalls eine 14-tägige Widerrufsfrist. Details nennt die Verbraucherzentrale; unsere Belehrung steht auf der Seite Widerrufsbelehrung.

### Bieten Sie Zinsen oder einen eigenen Ratenkredit an?

Nein. Wir vermitteln keine Kredite und berechnen bei keiner unserer Zahlarten eine Gebühr. Wenn Sie ein E-Bike in Raten kaufen möchten, entscheidet der jeweilige Anbieter über Konditionen und Freigabe; vergleichen Sie Angebote nach dem effektiven Jahreszins.`,
  },
  {
    slug: 'e-bike-orbea-kaufen',
    title: 'E-Bike Orbea kaufen: Rise, Wild & Kemen im Überblick',
    excerpt: 'E-Bike Orbea kaufen: Rise, Wild und Kemen im Vergleich mit Preisen, Motor, Akku und Pedelec-Einstufung. Dazu Alternativen von Cube und KTM.',
    category: 'Kaufberatung',
    date: '2026-12-15',
    updated: '2026-12-17',
    readTime: '9 Min. Lesezeit',
    image: '/images/blog/blog-e-bike-orbea-kaufen.webp',
    imageAlt: 'Grafik zum E-Bike Orbea kaufen: Rise 3.520 €, Wild 5.999 €, Kemen 3.350 € mit Akkukapazität in Wattstunden',
    author: 'E-MOTO Europe Redaktion',
    related: ['orbea-rise', 'orbea-wild', 'orbea-kemen', 'cube-stereo-hybrid'],
    content: `Wer ein **E-Bike Orbea kaufen** möchte, hat bei uns drei Baureihen zur Wahl: das leichte E-MTB Orbea Rise, das Enduro-E-MTB Orbea Wild und das Trekking-E-Bike Orbea Kemen. Dieser Guide vergleicht die drei mit den Daten aus unserem Katalog, zeigt Alternativen von Cube und KTM und erklärt, worauf Sie bei Modelljahr, Pedelec-Einstufung und Lieferung achten sollten.

> **Hinweis:** Die hier beschriebenen Orbea Modelle sind Pedelecs: Pedelec-konform nach EN 15194:2017+A1:2024 (250W, 25 km/h) gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Ausführungen sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).

## E-Bike Orbea kaufen: Welche Baureihe passt zu Ihnen? {#baureihe}

Die Rise ist ein leichtes Trail-E-MTB mit 420 Wh Akku, die Wild ein kräftiges Enduro-E-MTB mit Bosch-CX-Motor und 625 bis 800 Wh, die Kemen ein Trekking-E-Bike für Alltag und Touren mit 630 Wh. Wer vor allem bergauf und bergab Spaß am Fahrrad sucht, wählt Rise oder Wild; wer täglich pendelt oder reist, die Kemen.

Unsere Auswahl im Überblick (Katalogdaten nach Herstellerangabe, je nach Ausführung und Baujahr können Werte abweichen):

- **Orbea Rise:** 3.520 €, Shimano EP8 RS, 60 Nm, 420 Wh.
- **Orbea Wild:** 5.999 €, Bosch Performance Line CX, 85 Nm, 625 bis 800 Wh.
- **Orbea Kemen:** 3.350 €, Shimano EP600, 85 Nm, 630 Wh.

Orbea Gravelbikes und das Rennrad Orbea Denna führen wir derzeit nicht im Shop. Auch das Orbea Elektro-Rennrad lässt sich also bei uns nicht bestellen; fragen Sie bei Interesse an einem anderen Orbea Modell kurz per WhatsApp an.

![Balkendiagramm: Preise der Orbea E-Bikes im Shop – Kemen 3.350 €, Rise 3.520 €, Wild 5.999 €](/images/blog/blog-orbea-preis-vergleich.webp "Die drei Orbea E-Bikes im Shop: Preise")

## Orbea Rise: Wie leicht ist das Light-E-MTB? {#rise}

Die Orbea Rise ist ein leichtes E-Mountainbike mit Shimano-Antrieb: 60 Nm Drehmoment, 420 Wh Akku und in unseren Katalogdaten 16,3 kg. Sie fährt sich dadurch näher an einem normalen Mountainbike als ein Vollwert-E-MTB. Dafür ist die Unterstützung schwächer als bei der Wild.

Wer ein E-Bike Orbea mit wenig Gewicht sucht, beginnt beim Rise.

Beachten Sie das Modelljahr: Orbea selbst nennt auf der [Rise-Seite](https://www.orbea.com/en-pl/m/rise) für die aktuelle Baureihe den neuen Shimano EP810 RS Motor, Akkus mit 420 Wh, 630 Wh oder 840 Wh und Gewichte ab rund 17 kg. Unsere Katalogwerte (EP8 RS, 420 Wh, 16,3 kg) beschreiben die in unserem Shop gelistete Ausführung. Bezeichnungen wie die Orbea Rise H10 stehen für eine konkrete Ausstattungsvariante; wir führen die Rise ohne Variantenangabe. Welche Ausführung genau lieferbar ist, klären wir vor der Bestellung gerne per WhatsApp.

Wer sich für das Orbea Rise interessiert, findet Preis, Motor und Akku auf der Produktseite: [Orbea Rise kaufen](/shop/e-bikes-pedelecs/orbea-rise/). Als Orbea MTB für lange Touren mit vielen Höhenmetern ist die Rise vor allem für Fahrer gedacht, die ein agiles, leichtes Rad wollen.

## Orbea Wild oder Rise: Wann lohnt der stärkere Motor? {#wild}

Die Wild lohnt sich, wenn Sie steile Trails, Bikepark-Abfahrten oder lange Tage mit viel Zuladung planen. Sie bringt den Bosch Performance Line CX mit 85 Nm und einen Akku zwischen 625 und 800 Wh mit, kostet bei uns aber mit 5.999 € deutlich mehr als die Rise. Wer eher moderates Gelände fährt, spart mit der Rise Geld und Gewicht.

Beim E-Bike Orbea entscheidet der Motor, ob Rise oder Wild besser passt.

Die Wild-Seite von Orbea führt inzwischen zur Wild LT; auf der [Orbea-Seite zur Wild LT](https://www.orbea.com/en-pl/m/wild-lt) werden Akkus mit 600 Wh oder 800 Wh genannt. Das passt nicht exakt zur Spanne in unseren Katalogdaten. Auch hier gilt: Prüfen Sie Modelljahr und Ausstattung vor dem Kauf. Ein Video des Kanals BikeRadar mit dem Titel [„Orbea Wild 1st Look“](https://www.youtube.com/watch?v=K9AcJt02Xgc) zeigt die Wild in einer Erstvorstellung. Welches Modelljahr es betrifft, entnehmen Sie dem Video selbst.

Das [Orbea Wild E-Bike](/shop/e-bikes-pedelecs/orbea-wild/) finden Sie mit allen Katalogdaten in unserem Shop.

## Orbea Kemen: Das Trekking-E-Bike im Check {#kemen}

Die Orbea Kemen ist das Alltags- und Reiserad der drei: Shimano EP600 mit 85 Nm und ein 630-Wh-Akku für lange Strecken. Mit 3.350 € ist sie das günstigste der drei Orbea Modelle bei uns und der logische Einstieg, wenn Sie auf Asphalt und Schotterwegen unterwegs sind.

Für Alltag und Touren ist das Kemen das passende E-Bike Orbea.

Orbea unterscheidet bei der Kemen mehrere Ausstattungslinien. Wir führen das [Orbea Kemen Trekking-E-Bike](/shop/e-bikes-pedelecs/orbea-kemen/) in einer Ausführung; fragen Sie vor der Bestellung nach Ausstattung und Rahmengröße.

## Orbea Electric Mountain Bikes im Vergleich: Rise, Wild und Kemen {#vergleich}

Die Orbea Electric Mountain Bikes unterscheiden sich vor allem in Motor, Akku und Einsatzzweck. Die Tabelle zeigt unsere Katalogdaten nebeneinander. Preise sind die aktuellen Shop-Preise inklusive 19 % MwSt., zuzüglich Versand.

| Modell | Preis | Typ | Motor | Drehmoment | Akku | Gewicht |
|---|---|---|---|---|---|---|
| Orbea Rise | 3.520 € | E-MTB Fully (Light) | Shimano EP8 RS | 60 Nm | 420 Wh | 16,3 kg |
| Orbea Wild | 5.999 € | E-MTB Enduro Fully | Bosch Performance Line CX | 85 Nm | 625–800 Wh | – |
| Orbea Kemen | 3.350 € | Trekking | Shimano EP600 | 85 Nm | 630 Wh | – |

Alle drei sind mit 250 W und 25 km/h Höchstgeschwindigkeit angegeben. Das Gewicht nennt unser Katalog nur für die Rise; Gewichtsvergleiche zwischen den Modellen sind deshalb nicht möglich, ohne Werte zu erfinden.

![Balkendiagramm: Akkukapazität der Orbea E-Bikes in Wattstunden – Rise 420 Wh, Kemen 630 Wh, Wild bis 800 Wh](/images/blog/blog-orbea-akku-vergleich.webp "Akkukapazität der Orbea E-Bikes laut Katalogdaten")

## Welche Alternativen gibt es zu Orbea? {#alternativen}

Wer ein Electric Bike Orbea sucht, aber einen anderen Preis oder Antrieb möchte, findet Alternativen bei Cube und KTM, die alle mit dem Bosch Performance Line CX und 250 W ausgestattet sind. Die folgende Liste zeigt, welches Modell zu welchem Orbea passt:

Ein Orbea Gravelbike mit Motor führt der Katalog nicht. Von Orbea stehen das Rise (3.520 €), das Wild (5.999 €) und das Kemen (3.350 €) im Sortiment.

- **Statt Wild:** [Cube Stereo Hybrid kaufen](/shop/e-bikes-pedelecs/cube-stereo-hybrid/) für 3.099 € – ein E-MTB Fully mit 85 Nm und 625 bis 750 Wh. Das größere Stereo Hybrid 160 kostet 4.200 € und bringt 750 Wh und 160 mm Federweg.
- **Statt Rise:** [Cube Reaction Hybrid kaufen](/shop/e-bikes-pedelecs/cube-reaction-hybrid/) für 3.300 € – ein E-MTB Hardtail mit 85 Nm und 600 bis 800 Wh bei 26,9 kg. Es ist deutlich schwerer als die Rise, dafür ein Hardtail.
- **Statt Kemen:** [Cube Kathmandu Hybrid kaufen](/shop/e-bikes-pedelecs/cube-kathmandu-hybrid/) für 3.599 € – ein Trekking-E-Bike mit 800 Wh und 27,5 kg.
- **Als Allrounder:** Den [KTM Macina Preis](/shop/e-bikes-pedelecs/ktm-macina/) nennt unser Katalog mit 4.599 €, bei 500 bis 800 Wh und 23,4 kg.

Alle weiteren Modelle sehen Sie in unserem [E-Bike Online Shop](/shop/e-bikes-pedelecs/). Einen Überblick über rechtliche Unterschiede zwischen Pedelec, S-Pedelec und Offroad-E-Moto bietet unser [Vergleich von Pedelec, S-Pedelec und E-Moto](/magazin/pedelec-s-kaufen-s-pedelec-45-kmh/).

## Ist ein Orbea E-Bike ein Pedelec nach EN 15194? {#pedelec}

Ja, in der EU-Ausführung mit 250 W Nenndauerleistung und Abregelung bei 25 km/h gilt ein E-Bike als Pedelec nach EN 15194:2017+A1:2024. Maßgeblich ist die jeweilige Ausführung, nicht der Modellname. Leistungsstärkere Varianten sind keine Pedelecs mehr und für den Straßenverkehr nicht zulässig, sofern kein L1e-B CoC vorliegt.

Rechtlich nimmt die [Verordnung (EU) Nr. 168/2013](https://eur-lex.europa.eu/legal-content/DE/TXT/HTML/?uri=CELEX:32013R0168) Fahrräder mit Trethilfe bis 250 W Nenndauerleistung vom Anwendungsbereich der Fahrzeugklassen aus; sie sind damit keine Krafträder der Klasse L. Alle drei Orbea Modelle sind in unseren Katalogdaten mit 250 W und 25 km/h angegeben.

## Rahmengröße, Ausstattung und Modelljahr richtig wählen {#groesse}

Prüfen Sie vor dem Kauf Rahmengröße, Ausstattungsvariante und Modelljahr. Orbea bietet jede Baureihe in mehreren Ausstattungen an, und die Werte für Motor, Akku und Gewicht ändern sich zwischen den Jahren. Fahren Sie wenn möglich Probe oder messen Sie Schrittlänge und Reichweite genau aus.

Praktisch heißt das: Ihre Körpergröße bestimmt die Rahmengröße, die Einsatzart (Trail, Enduro, Tour) die Baureihe und Ihr Budget die Ausstattung. Wenn Sie unsicher sind, fragen Sie uns per WhatsApp: Wir klären, welche Größe und Ausführung lieferbar ist.

## Was kostet ein Orbea E-Bike und wie wird es geliefert? {#preis-versand}

Unsere drei Orbea Modelle kosten zwischen 3.350 € und 5.999 €. Wir liefern nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich, in Deutschland per Express oder Dachser Spedition mit Hebebühne. Bezahlen können Sie per SEPA-Vorkasse, Krypto (BTC oder USDT mit 5 % Rabatt), Klarna, iDEAL, BLIK oder WhatsApp.

Jedes E-Bike Orbea aus dem Katalog liefern wir per Spedition.

Der Akku ist Gefahrgut: Lithium-Ionen-Akkus werden gemäß ADR Klasse 9 (UN 3480 / UN 3481) transportiert. Das erklärt unser Artikel zum [Gefahrgutversand von Lithium-Akkus nach ADR Klasse 9](/magazin/lithium-akku-kaufen/). Die Frei-Haus-Grenze von 199 € gilt für Kleinteile und Zubehör, nicht für komplette E-Bikes. Die Transportkosten hängen vom Zielland ab; fragen Sie uns vor der Bestellung per WhatsApp.

## Checkliste: Das sollten Sie vor dem Kauf prüfen {#checkliste}

Prüfen Sie vor dem Kauf eines Orbea E-Bikes Einsatzzweck, Ausstattung, Akku, Rahmengröße und Lieferweg. Diese Liste verhindert die häufigsten Fehlkäufe:

1. **Einsatzzweck klären:** Trail (Rise), Enduro (Wild) oder Alltag und Reise (Kemen)?
2. **Akku realistisch wählen:** Wattstunden und Gelände bestimmen die Reichweite; Herstellerangaben gelten unter Idealbedingungen.
3. **Modelljahr prüfen:** Motor, Akku und Gewicht ändern sich; vergleichen Sie mit der Orbea-Seite.
4. **Rahmengröße festlegen:** Messen Sie Ihre Schrittlänge und fragen Sie nach der lieferbaren Größe.
5. **Pedelec-Einstufung beachten:** Nur die EU-Ausführung mit 250 W und 25 km/h ist ein Pedelec.
6. **Lieferung planen:** E-Bikes kommen per Spedition mit Hebebühne; planen Sie die Annahme.
7. **Alternativen ansehen:** Cube und KTM bieten Bosch-CX-Modelle zu anderen Preisen.

## Fazit: Welches Orbea E-Bike passt zu mir?

Für lange Touren mit leichtem Rad ist die Rise die erste Wahl, für steile Trails und Bikepark die Wild, für Alltag und Reise die Kemen. Wer ein E-Bike Orbea kaufen will, prüft zuerst Einsatzzweck, Modelljahr und Rahmengröße. Das aktuelle [E-Bike Angebot](/shop/e-bikes-pedelecs/) finden Sie im Shop. Bei Fragen antworten wir gerne per WhatsApp.

## Häufige Fragen zum E-Bike Orbea kaufen {#faq}

### Welches Orbea E-Bike ist das leichteste?

Von unseren drei Modellen die Orbea Rise: Unser Katalog nennt 16,3 kg, Orbea selbst nennt für die aktuelle Baureihe Gewichte ab rund 17 kg. Für Wild und Kemen nennt unser Katalog kein Gewicht.


### Welches E-Bike Orbea passt zu Einsteigern?

Für Touren und Alltag passt das E-Bike Orbea Kemen, für Trails das Rise oder das Wild. Wer Orbea MTB und Trekkingrad vergleicht, achtet auf Motor, Akku und Gewicht; die Werte stehen in der Vergleichstabelle.
### Was kostet ein Orbea Rise?

Die Orbea Rise kostet in unserem Shop 3.520 € inklusive 19 % MwSt., zuzüglich Versand. Welche Ausstattungsvariante und welches Modelljahr lieferbar sind, klären wir vor der Bestellung per WhatsApp.

### Ist ein Orbea E-Bike pedelec-konform nach EN 15194?

Ja, in der EU-Ausführung mit 250 W und Abregelung bei 25 km/h: Pedelec-konform nach EN 15194:2017+A1:2024 (250W, 25 km/h). Das gilt nur für die jeweilige EU-Ausführung. Leistungsstärkere Varianten sind nicht für den Straßenverkehr zulässig.

### Wie groß sollte der Rahmen sein?

Die Rahmengröße richtet sich nach Körpergröße und Schrittlänge. Jede Baureihe fällt etwas anders aus, deshalb nennen wir vor der Bestellung gerne die lieferbaren Größen. Fragen Sie uns per WhatsApp.

### Führen Sie Orbea Gravelbikes oder das Orbea Denna?

Nein, derzeit nicht. Unser Orbea Sortiment umfasst die Rise, die Wild und die Kemen. Wenn Sie ein anderes Orbea Modell suchen, schreiben Sie uns kurz per WhatsApp.`,
  },
  {
    slug: 'e-bike-akkus-kaufen',
    title: 'E-Bike Akkus kaufen: 52V & 72V Akkus im Vergleich',
    excerpt: 'E-Bike Akkus kaufen: Spannung, Kapazität (Wh), Controller und Ladegerät richtig wählen. 52V- und 72V-Akkus mit Preisen, ADR-Versand und Sicherheit.',
    category: 'Kaufberatung',
    date: '2026-12-15',
    updated: '2026-12-17',
    readTime: '9 Min. Lesezeit',
    image: '/images/blog/blog-e-bike-akkus-kaufen.webp',
    imageAlt: 'Grafik zum E-Bike Akkus kaufen: 72V 42Ah Traktionsakku mit 3.024 Wh, ADR Klasse 9, UN 3480, nur Off-Road',
    author: 'E-MOTO Europe Redaktion',
    related: ['72v-42ah-traktionsakku-smart-bms-adr9', 'sur-ron-battery-oem', 'torp-tc500-controller-sur-ron-talaria', 'hyper-drive-2000w-motor-52v-akku-bundle'],
    content: `Wer **E-Bike Akkus kaufen** möchte, sollte zuerst drei Dinge klären: Spannung (Volt), Kapazität (Wattstunden) und ob Akku, Controller und Motor zusammenpassen. Dieser Guide zeigt, wie Sie einen passenden Akku für Ihr E-Bike oder Ihr Offroad-E-Moto finden, welche 52V- und 72V-Akkus wir führen, was sie kosten und wie Gefahrgutversand, Ladegerät und Sicherheit zusammenhängen.

> **Wichtig:** Die hier beschriebenen Hochleistungsakkus (52V und 72V) sind für Umbauten und E-Motos gedacht, die ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt sind. Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Pedelec-konform nach EN 15194:2017+A1:2024 (250W, 25 km/h) sind sie nicht.

## Worauf kommt es beim E-Bike Akku kaufen an? {#kompatibilitaet}

Ein Akku muss zu Spannung, Stromstärke und Stecksystem des Antriebs passen. Das Gehäuse allein sagt nichts über die Eignung aus. Prüfen Sie deshalb vor jedem Kauf die Nennspannung, den Dauerstrom des Akku-Managements (BMS), den Controller und den Anschluss. Ein Akku mit falscher Spannung kann Controller und Motor beschädigen.

Wichtig ist die Unterscheidung zwischen zwei Welten. Pedelec-Akkus, wie sie in Serien-E-Bikes verbaut sind, gehören fest zum jeweiligen Antriebssystem des Herstellers. Wir führen solche Systemakkus nicht als einzelne Ersatzteile. Unser Sortiment bei Akkus & Ladetechnik besteht aus Hochleistungs-Traktionsakkus für Offroad-E-Motos und Umbauten. Wer ein Serien-Pedelec besitzt, wendet sich für den Originalakku an den Hersteller seines Antriebs.

## Wie viel Kapazität brauche ich? Volt, Ah und Wattstunden {#kapazitaet}

Die Kapazität eines Akkus in Wattstunden (Wh) ergibt sich aus Spannung mal Amperestunden: Volt × Ah = Wh. Ein 72V-Akku mit 42 Ah speichert 72 × 42 = 3.024 Wh. Je mehr Wattstunden, desto mehr Energie steht zur Verfügung. Die tatsächliche Reichweite hängt zusätzlich von Gelände, Fahrergewicht, Fahrmodus und Temperatur ab.

Wer E-Bike Akkus kaufen will, rechnet zuerst die Kapazität in Wattstunden aus.

Drei Rechenbeispiele aus unserem Sortiment (Herstellerangaben):

- **52V 20Ah:** 52 × 20 = 1.040 Wh (HYPER-DRIVE Bundle).
- **72V 28Ah:** 72 × 28 = 2.016 Wh (ULTRA-DRIVE Bundle).
- **72V 42Ah:** 72 × 42 = 3.024 Wh (APEX Traktionsakku).

Die Spannung bestimmt außerdem die Leistung, die der Controller abgeben kann. Bei gleicher Stromstärke liefert ein 72V-System deutlich mehr Leistung als ein 52V-System. Deshalb gilt: Spannung und Controller müssen zusammenpassen, bevor Sie über Kapazität nachdenken. Und mehr Kapazität bedeutet auch mehr Gewicht: Der APEX-Akku wiegt 14,8 kg.

![Infografik: Akku-Kapazität berechnen – Volt mal Amperestunden ergibt Wattstunden, Beispiel 72V 42Ah gleich 3.024 Wh](/images/blog/blog-akku-kapazitaet-berechnen.webp "So berechnen Sie die Kapazität: Volt × Ah = Wh")

## Welche Akkus bieten wir an? Der Vergleich {#modellvergleich}

Für 72V-Offroad-Setups eignen sich der APEX Traktionsakku mit 3.024 Wh und der Sur-Ron OEM Akku; für Umbauten gibt es Bundles aus Motor und Akku mit 52V oder 72V. Die Tabelle zeigt, welcher Akku wofür gedacht ist. Preise sind die aktuellen Shop-Preise.

Beim E-Bike Akkus kaufen zählen Spannung, Kapazität und Steckersystem.

| Produkt | Preis | Spannung / Kapazität | Gewicht | Einsatz |
|---|---|---|---|---|
| APEX High-Rate 72V 42Ah | 1.390 € | 72V, 42Ah (3.024 Wh) | 14,8 kg | Hochstrom-Akku für 72V E-Motos |
| Sur-Ron Battery (OEM) | 2.420 € | 60V / 72V | – | Ersatz und Upgrade für Sur-Ron Light Bee |
| HYPER-DRIVE 2000W Bundle | 995 € | 52V, 20Ah (1.040 Wh) | Akku 5,2 kg | Motor plus Akku für MTB-Umbau |
| ULTRA-DRIVE 3000W Bundle | 1.590 € | 72V, 28Ah (2.016 Wh) | – | Motor plus Akku für MTB-Umbau |

![Balkendiagramm: Akku-Kapazität in Wattstunden – HYPER-DRIVE 1.040 Wh, ULTRA-DRIVE 2.016 Wh, APEX 72V 42Ah 3.024 Wh](/images/blog/blog-akku-kapazitaet-vergleich.webp "Kapazität der Akkus in Wattstunden (Herstellerangaben)")

### Akku für E-Bike kaufen: APEX 72V 42Ah

Der APEX Traktionsakku ist die größte Kapazität in unserem Sortiment. Er arbeitet mit Molicel INR-21700-P42A Zellen (Grade A), einem 150A-Dauerstrom-BMS (300A Peak) mit Bluetooth und einer App-Überwachung jeder Einzelzelle. Wer einen [Akku für E-Bike kaufen](/shop/akkus-ladetechnik/72v-42ah-traktionsakku-smart-bms-adr9/) will, der hohe Ströme liefert, findet hier die Daten im Detail. Der Preis pro Wattstunde liegt bei rund 0,46 € (1.390 € bei 3.024 Wh). Der Akku wird als Gefahrgut gemäß ADR Klasse 9 (UN 3480) im Stahl-Verbundgehäuse geliefert.

### Sur-Ron Akku kaufen: OEM-Ersatz für die Light Bee

Wer einen [Sur-Ron Akku kaufen](/shop/akkus-ladetechnik/sur-ron-battery-oem/) möchte, bekommt bei uns den OEM-Akku mit 60V oder 72V für die Sur-Ron Light Bee. Er kostet 2.420 €. Die Kapazität in Ah ist in unseren Produktdaten nicht angegeben; die Angaben richten sich nach Herstellerangabe und können je nach Ausführung und Baujahr abweichen. Prüfen Sie vor der Bestellung die Spannungsvariante Ihres Fahrzeugs.

### Akku im Umbau-Bundle: 52V oder 72V

Die beiden Bundles kombinieren Motor, Akku und Zubehör. Das [HYPER-DRIVE 2000W Bundle](/shop/e-bike-umbausaetze/hyper-drive-2000w-motor-52v-akku-bundle/) kostet 995 € und enthält einen 52V-20Ah-Akku mit 50A Smart-BMS; es nennt bis zu 75 km Reichweite je nach Fahrmodus. Das [ULTRA-DRIVE 3000W Bundle](/shop/e-bike-umbausaetze/ultra-drive-3000w-motor-72v-batterie-bundle/) kostet 1.590 € und bringt einen 72V-28Ah-Akku mit 80A Dauerentladung mit. Beide sind reine Offroad-Setups.

## Welcher Controller passt zum Akku? {#controller}

Der Controller muss den Spannungsbereich des Akkus abdecken und den Strom liefern können, den Motor und Akku vertragen. Wer einen Sur-Ron oder Talaria nachrüsten will, findet mit dem Torp TC500 einen Plug-and-Play Controller für 48V bis 84V Nennspannung, der bis zu 25 kW Peak mit einer 72V-Batterie abgibt und über Bluetooth 5.0 per App abgestimmt wird.

Auch ein [Sur-Ron Throttle](/shop/komponenten-drivetrain/sur-ron-throttle/) (Gasgriff, 63 €) ist ein Ersatzteil, das zum Controller passen muss.

Den [Sur-Ron Controller](/shop/akkus-ladetechnik/torp-tc500-controller-sur-ron-talaria/) bekommen Sie für 799 €. Er wiegt 1,1 kg und erlaubt bis zu 500A Phasenstrom. Da ein 72V-Akku mit 84V Ladeschluss geladen wird, deckt der Spannungsbereich bis 84V ihn ab. Wichtig: Der Controller ist eine Tuning-Komponente für Rennstrecken- und Offroad-Nutzung. Einen separaten Gasgriff führen wir nicht als eigenes Produkt; das HYPER-DRIVE Bundle bringt einen CNC-Gasgriff mit.

## Ladegerät für E-Bike: Welches ist das richtige? {#ladegeraet}

Das Ladegerät muss zur Zellenzahl und zur Ladeschlussspannung des Akkus passen, nicht nur zur Nennspannung. Lithium-Ionen-Zellen werden typischerweise bis 4,2 V pro Zelle geladen. Ein 72V-Akku mit 20 Zellen in Reihe hat deshalb 84V Ladeschluss, wie es in den Produktdaten des APEX-Akkus steht. Ein Ladegerät für 72V-Akkus muss genau diese 84V liefern.

Ladegeräte führen wir derzeit nicht als eigene Produkte. Verwenden Sie nur das Ladegerät, das der Akkuhersteller für den jeweiligen Akku vorsieht, und laden Sie nie mit einem Gerät unbekannter Spezifikation. Das BMS schützt die Zellen, ersetzt aber kein passendes Ladegerät.

### Wann lohnt sich eine E-Bike Ladestation?

Eine feste Ladestation lohnt sich, wenn Sie mehrere Akkus regelmäßig laden oder den Akku nicht in der Wohnung laden wollen. Wer eine **E-Bike Ladestation kaufen** möchte, sollte auf einen nicht brennbaren Untergrund, ausreichend Abstand zu brennbaren Materialien und Rauchmelder in der Nähe achten. Laden Sie nie unbeaufsichtigt und nie über Nacht in Schlafräumen.

## Wie wird ein Akku versendet? Gefahrgut nach ADR Klasse 9 {#versand}

Lithium-Ionen-Akkus sind Gefahrgut. Wir verschicken sie gemäß ADR Klasse 9 (UN 3480 / UN 3481) per Spedition mit Gefahrgutkennzeichnung nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. UN 3480 gilt für Lithium-Ionen-Batterien einzeln, UN 3481 für Batterien in oder mit Ausrüstung. Die Bundesanstalt für Materialforschung und -prüfung führt UN 3480 als Gefahrzettel der Klasse 9A.

Wer E-Bike Akkus kaufen will, bekommt sie als Gefahrgut per Spedition.

Details zu Verpackung und Kennzeichnung erklärt unser Artikel zum [Gefahrgutversand von Lithium-Akkus nach ADR Klasse 9](/magazin/lithium-akku-kaufen/). Die [Kurzinfo der BAM zu UN 3480](https://www.dgg.bam.de/dgginfo/shortinfo/adr/2jk48rcn) fasst die Einstufung zusammen. Die Frei-Haus-Grenze von 199 € gilt für Kleinteile und Zubehör, nicht für Akkus. Bezahlen können Sie per SEPA-Vorkasse, Krypto (BTC oder USDT mit 5 % Rabatt), Klarna, iDEAL, BLIK oder WhatsApp. Auf die Transportkosten hat das Zielland Einfluss; fragen Sie uns vor der Bestellung gerne per WhatsApp.

## Was sagt die EU-Batterieverordnung zu E-Bike Akkus? {#batterieverordnung}

Die Verordnung (EU) 2023/1542 über Batterien und Altbatterien führt für E-Bike-Akkus eine eigene Kategorie ein: die Batterie für leichte Verkehrsmittel (LV-Batterie). Das ist eine gekapselte Batterie mit höchstens 25 kg Gewicht, die speziell für die Traktion von Radfahrzeugen ausgelegt ist. Dazu zählen auch typgenehmigte Fahrzeuge der Klasse L.

Die Verordnung nennt E-Bikes und E-Scooter ausdrücklich. Sie ersetzt die frühere Richtlinie 2006/66/EG, die diese Akkus noch nicht als eigene Kategorie kannte. Den vollständigen Wortlaut finden Sie auf [EUR-Lex](https://eur-lex.europa.eu/legal-content/DE/TXT/HTML/?uri=CELEX:32023R1542). Welche Pflichten im Einzelfall gelten, hängt von der Art der Batterie und des Fahrzeugs ab; wir geben dazu keine Rechtsberatung.

## Wie gehe ich sicher mit dem Akku um? {#sicherheit}

Laden Sie Hochleistungsakkus nur mit dem passenden Ladegerät, unter Aufsicht und nicht in Schlafräumen. Beschädigte, aufgeblähte oder nach einem Sturz verformte Akkus dürfen nicht weiter genutzt werden. Lagern Sie den Akku kühl, trocken und nach Herstellerangabe teilgeladen, besonders über den Winter.

Zum Thema Akkubrand gibt es Material von Fachleuten: DEKRA hat auf YouTube ein Video zum [E-Bike Akkubrand](https://www.youtube.com/watch?v=ZVTiSyrOT90) veröffentlicht, und die Feuerwehr München erklärt in einem Video die [Brandbekämpfung bei Lithium-Ionen-Akkus](https://www.youtube.com/watch?v=j-nzZjU8mEs). Beide stammen von den jeweiligen offiziellen Kanälen. Sie ersetzen die Anleitung des Akkuherstellers nicht.

## Checkliste: Das sollten Sie vor dem Kauf prüfen {#checkliste}

Prüfen Sie vor dem Akkukauf Spannung, Kapazität, Dauerstrom, Controller, Ladegerät und Versandweg. Diese Liste verhindert die häufigsten Fehlkäufe:

Diese Liste gilt für alle, die E-Bike Akkus kaufen.

1. **Spannung klären:** 52V, 60V oder 72V? Die Nennspannung des Akkus muss zum Controller und Motor passen.
2. **Kapazität berechnen:** Volt × Ah = Wh. Vergleichen Sie Wattstunden, nicht nur Amperestunden.
3. **Dauerstrom des BMS prüfen:** Der Akku muss den Strom des Controllers dauerhaft liefern können.
4. **Ladegerät festlegen:** Ladeschlussspannung und Zellenzahl müssen stimmen.
5. **Gewicht und Einbauraum:** Der APEX-Akku wiegt 14,8 kg; das beeinflusst Fahrverhalten und Montage.
6. **Gefahrgutversand beachten:** Akkus kommen per Spedition mit Gefahrgutkennzeichnung; planen Sie die Annahme ein.
7. **Einsatzort beachten:** Hochleistungsakkus sind für Privatgelände und Rennstrecken gedacht, nicht für den öffentlichen Straßenverkehr.

## Fazit: Welcher Akku passt zu mir?

Für 72V-Offroad-Setups ist der APEX 72V 42Ah die größte Kapazität im Sortiment, für die Sur-Ron Light Bee der OEM-Akku, und für Umbauten bieten die Bundles Motor und Akku aus einer Hand. Wer E-Bike Akkus kaufen will, prüft immer zuerst Spannung, Controller und Ladegerät. Alle Produkte sehen Sie unter [E-Bike Akku kaufen](/shop/akkus-ladetechnik/). Bei Fragen antworten wir gerne per WhatsApp.

## Häufige Fragen zum E-Bike Akkus kaufen {#faq}

### Passt jeder Akku an jedes E-Bike?

Nein. Ein Akku muss zu Spannung, Dauerstrom und Anschluss des Antriebs passen. Serien-Pedelecs nutzen herstellerspezifische Akkus. Unsere 52V- und 72V-Akkus sind für Offroad-Umbauten und E-Motos gedacht und nicht für Serien-Pedelecs nach EN 15194 geeignet.


### Wo kann ich E-Bike Akkus kaufen und das passende Ladegerät für E-Bike finden?

E-Bike Akkus kaufen kannst du bei uns online. Das passende Ladegerät für E-Bike muss zur Spannung des Akkus passen; frag vor dem Kauf nach, wenn du unsicher bist.
### Wie berechne ich die Kapazität eines E-Bike Akkus?

Multiplizieren Sie die Nennspannung mit den Amperestunden: Volt × Ah = Wattstunden. Ein 72V-Akku mit 42 Ah hat 3.024 Wh. Die Reichweite hängt zusätzlich von Gelände, Fahrergewicht, Fahrmodus und Temperatur ab.

### Wie wird ein Akku versendet?

Per Spedition mit Gefahrgutkennzeichnung nach ADR Klasse 9 (UN 3480 / UN 3481), nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Die Frei-Haus-Grenze von 199 € gilt für Kleinteile und Zubehör, nicht für Akkus.

### Passt jedes Ladegerät zu meinem Akku?

Nein. Das Ladegerät muss die Ladeschlussspannung des Akkus liefern, bei einem 72V-Akku mit 20 Zellen sind das 84V. Verwenden Sie nur das vom Akkuhersteller vorgesehene Ladegerät und laden Sie nie unbeaufsichtigt.

### Darf ich einen 72V-Akku im Straßenverkehr nutzen?

Nein, nicht mit unseren Offroad-Setups. Sie sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und nicht zulässig im Geltungsbereich der StVZO, sofern kein L1e-B CoC vorliegt.`,
  },
  {
    slug: 'elektro-motorrad-125-ccm-kaufen',
    title: 'Elektro Motorrad 125 ccm kaufen: Offroad-Guide 2026',
    excerpt: 'Elektro Motorrad 125 ccm kaufen: Was die 125er-Klasse (A1, 11 kW) bedeutet, Modellvergleich mit Preisen, L1e-B und Versand per Spedition.',
    category: 'Kaufberatung',
    date: '2026-12-15',
    updated: '2026-12-17',
    readTime: '9 Min. Lesezeit',
    image: '/images/blog/blog-elektro-motorrad-125-ccm-kaufen.webp',
    imageAlt: 'Grafik zum Elektro Motorrad 125 ccm kaufen: Klasse A1, 11 kW, 0,1 kW/kg, ab 16 Jahren, nur Off-Road',
    author: 'E-MOTO Europe Redaktion',
    related: ['talaria-komodo', 'stark-varg-sm', 'stark-varg-ex', 'sur-ron-ultra-bee'],
    content: `Wer ein **Elektro Motorrad 125 ccm kaufen** möchte, sucht in der Regel ein leichtes E-Motorrad mit der Leistung eines klassischen 125ers. Ein Elektromotor hat jedoch keinen Hubraum: Die „125er-Klasse“ wird über die Führerscheinklasse A1 und ihre Leistungsgrenzen definiert. Dieser Guide erklärt, was dahintersteckt, welche Modelle wir führen, was sie kosten und wo die rechtlichen Grenzen liegen.

> **Wichtig:** Die in diesem Guide beschriebenen Offroad-Modelle sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt. Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt).

## Was bedeutet „125 ccm“ bei einem Elektro Motorrad? {#was-bedeutet-125-ccm}

Ein Elektromotor hat keinen Hubraum, deshalb gibt es kein „125 ccm“ im technischen Sinn. Gemeint ist die Führerscheinklasse A1: Krafträder bis 125 cm³ Hubraum, bis 11 kW Motorleistung und höchstens 0,1 kW/kg Leistungsgewicht, Mindestalter 16 Jahre. Bei Elektro-Krafträdern bleiben vor allem die 11 kW und das Leistungsgewicht als Orientierung.

Diese Werte stehen in der [Richtlinie 2006/126/EG über den Führerschein](https://eur-lex.europa.eu/legal-content/DE/TXT/HTML/?uri=CELEX:32006L0126). Wer nach „125er Elektro Motorräder“ oder „125 ccm Motorrad elektro“ sucht, meint fast immer genau diese Klasse: ein Fahrzeug, das mit A1 gefahren werden darf und sich leicht und handlich anfühlt.

![Grafik: Eckdaten der Führerscheinklasse A1 für ein Elektro Motorrad 125 ccm – 125 cm³, 11 kW, 0,1 kW/kg, ab 16 Jahren](/images/blog/blog-125ccm-a1-eckdaten.webp "Die Eckdaten der Klasse A1 nach Richtlinie 2006/126/EG")

Hersteller nennen bei E-Motorrädern meist zwei Werte: die Spitzenleistung (Peak), die nur kurz abgerufen wird, und die Dauerleistung. Für die rechtliche Einordnung zählt nicht der Prospektwert, sondern das, was im Fahrzeugpapier (CoC) steht. Genau deshalb sollten Sie bei jedem Modell beide Werte vergleichen und nie allein nach der Peak-Zahl entscheiden.

## Elektro Motorrad 11 kW kaufen: Welche Leistung brauche ich? {#elektro-motorrad-11kw}

Für den Einstieg reichen 4 bis 6 kW Dauerleistung, etwa bei der Sur-Ron Light Bee X (4 kW) oder der Ultra Bee (6 kW). Wer ein Elektro Motorrad 11 kW kaufen möchte, landet bei Modellen mit rund 10 kW Dauerleistung wie der Sur-Ron Storm Bee oder der E Ride Pro SR. Entscheidend sind Einsatzort, Gewicht und Fahrwerk.

Dieser Abschnitt richtet sich an alle, die ein Elektro Motorrad 11kW kaufen wollen, also die Leistungsklasse des Führerscheins A1.

Ein paar Orientierungswerte aus unserem Sortiment (Herstellerangaben, je nach Ausführung und Baujahr können sie abweichen):

- **Leicht und wendig:** Die Sur-Ron Ultra Bee wiegt 85 kg und gibt eine Reichweite von bis zu 100 km an.
- **Mehr Reserven:** Die Talaria Komodo bringt 98 kg auf die Waage und nennt 115 km Reichweite bei 4,37 kWh Akkukapazität.
- **Leistungsklasse darüber:** Die Stark Varg SM wiegt 110 kg, hat einen 6-kWh-Akku und 60 kW Spitzenleistung.

Eine höhere Leistung ist nicht automatisch besser. Auf engen Trails und auf dem Privatgrundstück zählen Gewicht, Fahrwerk und Dosierbarkeit oft mehr als die letzte Spitzen-Kilowattstunde. Planen Sie außerdem Schutzkleidung und Zubehör ein; passende Ausrüstung finden Sie in unserem Shop.

## Welche Elektro Motorräder kaufen? Der Modellvergleich {#modellvergleich}

Für den Einstieg in die Klasse der leichten Offroad-E-Motos eignen sich Sur-Ron Light Bee X und Ultra Bee, für mehr Leistung die Talaria Komodo, die E Ride Pro SR oder die Sur-Ron Storm Bee. Wer nach Elektro Motorräder kaufen sucht, findet in der folgenden Tabelle die wichtigsten Eckdaten und Preise auf einen Blick.

| Modell | Preis | Dauer- / Spitzenleistung | Höchstgeschwindigkeit |
|---|---|---|---|
| Sur-Ron Light Bee X | 4.048 € | 4 kW / 8 kW | 75 km/h |
| Sur-Ron Ultra Bee | 5.060 € | 6 kW / 12,5 kW | 90 km/h |
| Talaria Komodo | 5.243 € | 8,6 kW / 32 kW | 105 km/h |
| E Ride Pro SR | 5.059 € | 10 kW / 25 kW | 112 km/h |
| Sur-Ron Storm Bee | 7.820 € | 10 kW / 22,5 kW | 110 km/h |
| Stark Varg EX | 12.420 € | 60 kW Spitze (80 PS) | – |
| Stark Varg SM | 12.990 € | 60 kW Spitze (80 PS) | – |
| Sur-Ron Light Bee L1e | 4.970 € | – | 45 km/h (L1e-B) |

![Balkendiagramm: Dauerleistung in kW der Offroad-Elektro-Motorräder Light Bee X, Ultra Bee, Komodo, E Ride Pro SR und Storm Bee im Vergleich zur A1-Grenze von 11 kW](/images/blog/blog-125ccm-leistungsvergleich.webp "Dauerleistung laut Herstellerangabe im Vergleich zur 11-kW-Grenze der Klasse A1")

### Sur-Ron Bike kaufen: Light Bee X, Ultra Bee und Storm Bee

Wer ein Sur-Ron Bike kaufen will, entscheidet vor allem zwischen Gewicht und Leistung. Die Light Bee X ist der günstigste Einstieg, die Ultra Bee bietet mehr Reichweite und Topspeed, die Storm Bee spielt in einer anderen Leistungsliga. Einen aktuellen [Sur-Ron Ultra Bee Preis](/shop/komplette-e-motos/sur-ron-ultra-bee/) von 5.060 € finden Sie direkt im Shop; mit Bitcoin oder USDT sparen Sie 5 %, das wären hier 4.807 €.

### Talaria Komodo, XXX, XXXPro und Black Edition

Die Talaria Komodo bringt 32 kW Spitzenleistung und 8,6 kW Dauerleistung mit. Wer die Talaria Komodo kaufen möchte, bekommt einen Aluminium-6061-Rahmen, eine 43-mm-USD-Gabel mit 250 mm Federweg und ein 97,2-V-Akkusystem. Sie finden das Modell unter [Talaria Komodo kaufen](/shop/komplette-e-motos/talaria-komodo/) mit allen Daten.

Viele Käufer suchen außerdem nach „Talaria XXX Black Edition 2024“ oder „Talaria XXXPro“. Im Shop ist die [Talaria XXX](/shop/komplette-e-motos/talaria-xxx/) für 4.299 € gelistet (60 V, 56 kg, Aluminium-6061-Rahmen, 4-Kolben-Scheibenbremse). Farb- und Ausstattungsvarianten fragen Sie bitte vor der Bestellung kurz per WhatsApp an, dann bestätigen wir Ihnen, was lieferbar ist.

Wer sich nur zwischen den beiden bekanntesten Marken entscheiden will, findet im Ratgeber [Sur Ron vs Talaria im Vergleich](/magazin/sur-ron-vs-talaria/) alle Modelle mit Preis, Leistung und Gewicht.

## Stark Varg Supermoto Preis: Was kostet ein 80-PS-Elektro-Supermoto? {#stark-varg}

Die Stark Varg SM kostet bei uns 12.990 €, die Offroad-Variante Stark Varg EX 12.420 €. Beide haben 60 kW Spitzenleistung (80 PS), einen 6-kWh-Akku und ein hochwertiges Fahrwerk. Mit der 125er-Klasse haben sie nichts mehr zu tun: Sie spielen eine Liga darüber.

Beim Stark Varg Supermoto Preis zahlen Sie für Chromoly-Stahlrahmen, KYB-Fahrwerk mit 290 mm Federweg und radial montierte Brembo-Bremsen (320 mm). Unter [Stark Varg SM Preis](/shop/komplette-e-motos/stark-varg-sm/) und [Stark Varg EX kaufen](/shop/komplette-e-motos/stark-varg-ex/) finden Sie die vollständigen technischen Daten. Einen ersten Eindruck vom Fahrzeug gibt der [offizielle Film des Herstellers Stark Future zur Varg SM auf YouTube](https://www.youtube.com/watch?v=-MslcQdGH_c). Bitte beachten Sie: Der Film ist Herstellerwerbung; für den Betrieb in Deutschland gelten die Regeln im nächsten Abschnitt.

## Elektro Motorrad 50 km/h: Gibt es eine Variante mit L1e-B? {#l1e-b}

Ja, aber nur mit Typgenehmigung. Fahrzeuge der Klasse L1e-B (Kleinkrafträder, bauartbedingt 45 km/h) brauchen eine EU-Typgenehmigung samt Übereinstimmungsbescheinigung (CoC). Bei uns ist die Sur-Ron Light Bee L1e mit 45 km/h (L1e-B) gelistet. Ohne gültiges L1e-B CoC ist ein Fahrzeug im Geltungsbereich der StVZO nicht zulässig.

Auch hinter der Suche nach „Talaria Sting L1e“ steckt diese Frage. Entscheidend ist nicht der Modellname, sondern ob für genau das Fahrzeug, das Sie kaufen, ein gültiges L1e-B CoC existiert. Fragen Sie vor dem Kauf nach dem Dokument und lassen Sie es sich bestätigen.

Rechtlich lohnt der Blick in die [Verordnung (EU) Nr. 168/2013](https://eur-lex.europa.eu/legal-content/DE/TXT/HTML/?uri=CELEX:32013R0168): Sie regelt die Fahrzeugklassen der L-Kategorie (darunter L3e mit den Unterklassen A1 bis A3) und nimmt unter anderem Fahrzeuge, die in erster Linie für die Benutzung im Gelände bestimmt sind, sowie Pedelecs mit bis zu 250 W Nenndauerleistung vom Anwendungsbereich aus. Diese Ausnahme macht ein Geländefahrzeug aber nicht zum Straßenfahrzeug. Mehr dazu lesen Sie in unserem [StVZO-Leitfaden für E-Motos und Pedelecs](/magazin/talaria-strassenzulassung/).

Pedelec-konform nach EN 15194:2017+A1:2024 (250 W, 25 km/h) sind unsere Elektro-Motorräder nicht; wer ein straßentaugliches Fahrrad mit Motor sucht, findet im Shop die passenden Pedelec-Umbausätze. Die Unterschiede erklärt der [Vergleich Pedelec, S-Pedelec und Offroad-E-Moto](/magazin/pedelec-s-kaufen-s-pedelec-45-kmh/).

## Was kostet ein Elektro Motorrad und wie wird es geliefert? {#preis-versand}

Unsere kompletten E-Motos kosten zwischen 4.048 € und 12.990 €. Geliefert wird in Deutschland per Express oder Dachser Spedition mit Hebebühne, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Bezahlen können Sie per SEPA-Vorkasse, Krypto (BTC oder USDT mit 5 % Rabatt), Klarna, iDEAL, BLIK oder über WhatsApp.

Wer ein Elektro Motorrad 125 ccm kaufen will, rechnet Lieferung und Papiere mit.

Der Akku ist Gefahrgut: Lithium-Ionen-Batterien fallen unter UN 3480 beziehungsweise UN 3481 und werden gemäß ADR Klasse 9 befördert. Die [Gefahrgut-Datenbank der BAM](https://www.dgg.bam.de/dgginfo/shortinfo/adr/jqdyknsiufnaugr) führt UN 3480 als Klasse 9A. Wie Verpackung, Kennzeichnung und Spedition ablaufen, erklärt unser Artikel zum [Gefahrgutversand von Lithium-Akkus nach ADR Klasse 9](/magazin/lithium-akku-kaufen/).

Das kostenlose Versandlimit von 199 € gilt für Kleinteile und Zubehör, nicht für komplette E-Motos. Die Frachtkosten richten sich nach dem Zielland; fragen Sie uns vor der Bestellung gern per WhatsApp.

## Worauf sollte ich vor dem Kauf achten? {#checkliste}

Prüfen Sie vor dem Kauf Einsatzort, Dauerleistung, Gewicht, Akku und Rechtslage, bevor Sie ein Elektro Motorrad 125 ccm kaufen. Diese Checkliste verhindert die häufigsten Fehlkäufe:

Diese Liste hilft, wenn du ein Elektro Motorrad 125 ccm kaufen willst.

1. **Einsatzort klären:** Privatgelände, Rennstrecke oder Trail? Für die Straße brauchen Sie ein Fahrzeug mit gültiger Typgenehmigung und L1e-B CoC.
2. **Dauerleistung statt Spitzenleistung vergleichen:** Die Peak-Zahl klingt beeindruckend, im Alltag zählt, was das Fahrzeug dauerhaft leistet.
3. **Gewicht beachten:** 56 kg (Talaria XXX) bis 110 kg (Stark Varg SM) machen im Gelände und beim Verladen einen großen Unterschied.
4. **Akku und Reichweite realistisch sehen:** Herstellerangaben gelten unter Idealbedingungen; Fahrergewicht, Gelände und Fahrmodus verändern sie.
5. **Dokumente prüfen:** Fragen Sie nach CoC und Papieren, bevor Sie bezahlen.
6. **Ausrüstung einplanen:** Helm, Protektoren und Stiefel gehören zum Kaufpreis dazu.

## Fazit: Welches Elektro Motorrad passt zu mir?

Für Einsteiger auf Privatgelände sind die Sur-Ron Light Bee X und Ultra Bee die vernünftige Wahl, für mehr Leistung die Talaria Komodo oder die Storm Bee, und wer maximale Leistung sucht, schaut sich die Stark Varg an. Wer ein Elektro Motorrad 125 ccm kaufen will, prüft vorher immer Dauerleistung, Gewicht und Papiere. Alle Modelle sehen Sie unter [E-Dirt-Bike kaufen](/shop/komplette-e-motos/). Bei Fragen schreiben wir Ihnen gern per WhatsApp.

## Häufige Fragen zum Elektro Motorrad 125 ccm kaufen {#faq}

### Ist ein Elektro Motorrad 125 ccm straßenzugelassen?

Nicht automatisch. „125 ccm“ beschreibt bei E-Motorrädern die Leistungsklasse A1, keine Zulassung. Für die Straße brauchen Sie ein Fahrzeug mit gültiger Typgenehmigung und L1e-B CoC. Unsere Offroad-Modelle sind ausschließlich für Privatgelände und Rennstrecken bestimmt und im Geltungsbereich der StVZO nicht zulässig, sofern kein L1e-B CoC vorliegt.


### Wo kann ich ein Elektro Motorrad 125 ccm kaufen?

Ein Elektro Motorrad 125 ccm kaufen kannst du bei uns online. Wer 125er Elektro Motorräder vergleicht, prüft Leistung, Zulassung und Führerscheinklasse A1.
### Was kostet ein Stark Varg SM?

Die Stark Varg SM kostet bei E-MOTO Europe 12.990 €, die Stark Varg EX 12.420 €. Beide Modelle haben 60 kW Spitzenleistung (80 PS) und einen 6-kWh-Akku. Der Versand erfolgt per Spedition mit Hebebühne; die Frachtkosten richten sich nach dem Zielland.

### Wie wird ein Elektro Motorrad versendet?

Per Express oder Dachser Spedition mit Hebebühne nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Der Lithium-Akku wird als Gefahrgut nach ADR Klasse 9 (UN 3480 / UN 3481) verpackt und gekennzeichnet.

### Darf ich ein Elektro Motorrad auf öffentlichen Wegen fahren?

Nein, nicht mit unseren Offroad-Modellen. Sie sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt. Auf öffentlichen Wegen und Straßen ist ein Fahrzeug mit gültiger Zulassung nötig; ohne L1e-B CoC ist es im Geltungsbereich der StVZO nicht zulässig.

### Welches Elektro Motorrad ist das beste für Einsteiger?

Für den Einstieg eignet sich die Sur-Ron Light Bee X: Sie ist mit 4.048 € das günstigste Modell in dieser Übersicht, mit 4 kW Dauerleistung gut dosierbar und im Gelände handlich. Wer mehr Reichweite und Topspeed möchte, wählt die Sur-Ron Ultra Bee mit 90 km/h.`,
  },
  {
    slug: 'talaria-strassenzulassung',
    title: 'Talaria Straßenzulassung: L1e, Sur-Ron & Rechtslage 2026',
    excerpt: 'Talaria Straßenzulassung: Welche Talaria und Sur-Ron eine L1e-B-Zulassung haben, was Kennzeichen, Versicherung und Führerschein kosten. Nur mit CoC.',
    category: 'Rechtsleitfaden',
    date: '2026-02-15',
    updated: '2026-12-24',
    readTime: '9 Min. Lesezeit',
    image: '/images/blog/blog-talaria-strassenzulassung.webp',
    imageAlt: 'Talaria Straßenzulassung: Warnschild an einer deutschen Landstraße als Symbol für StVZO und L1e-B',
    author: 'E-MOTO Europe Redaktion',
    related: ['sur-ron-light-bee-l1e', 'sur-ron-ultra-bee-road-version', 'talaria-xxx', 'talaria-sting-r-mx4'],
    tags: ['sur ron l1e', 'talaria l1e', 'e dirt bike mit straßenzulassung'],
    content: `Die **Talaria Straßenzulassung** hängt nicht an der Marke, sondern an den Papieren: Nur eine Ausführung mit EU-Typgenehmigung, etwa als Kleinkraftrad der Klasse L1e-B, darf mit Versicherungskennzeichen auf die Straße. Die üblichen MX-Modelle von Talaria und Sur-Ron sind Off-Road-Sportgeräte ohne Zulassung. Dieser Ratgeber zeigt, welche Klasse welches E-Moto hat, was Kennzeichen, Versicherung und Führerschein kosten und welche Modelle im Katalog als Straßenversion geführt werden.

> **Hinweis:** Die E-Motos in diesem Beitrag sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt. Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Für Straßenversionen gilt: Entscheidend ist die Übereinstimmungsbescheinigung (CoC) der ausgelieferten Ausführung, nicht der Modellname. Preise sind Shop-Preise inklusive 19 % deutscher MwSt; technische Daten stammen vom Hersteller.

## Talaria Straßenzulassung: Was gilt in Deutschland? {#kurz}

Eine Talaria hat in Deutschland nur dann eine Straßenzulassung, wenn das konkrete Fahrzeug einem genehmigten Typ entspricht und versichert ist. So verlangt es § 3 der Fahrzeug-Zulassungsverordnung. Fehlt die EU-Typgenehmigung, bleibt das Bike ein Sportgerät für Privatgelände und Rennstrecke, egal wie es aussieht.

Die Verordnung ist eindeutig: Eine Zulassung wird erteilt, wenn das Fahrzeug einem genehmigten Typ entspricht oder eine Einzelgenehmigung hat und eine Kfz-Haftpflichtversicherung besteht ([FZV § 3 im Wortlaut](https://www.gesetze-im-internet.de/fzv_2023/__3.html)). Kleinkrafträder wie L1e-B-Modelle brauchen keine Zulassungsbescheinigung, dürfen aber nur mit gültigem Versicherungskennzeichen fahren. Leichtkrafträder bis 11 kW bekommen ein amtliches Kennzeichen.

Für die Talaria Straßenzulassung heißt das: Der Händler muss dir die Typgenehmigung schriftlich nachweisen. Ein Aufkleber „Straßenversion“ oder ein Lichtset ersetzt sie nicht.

## L1e-B, L3e oder Off-Road: Welche Klasse hat welches E-Moto? {#klassen}

Die EU teilt Zweiräder nach Höchstgeschwindigkeit und Nenndauerleistung ein. L1e-B endet bei 45 km/h und 4 kW, L3e-A1 bei 11 kW. Ein E-Dirt-Bike ohne Typgenehmigung fällt in keine Straßenklasse. Wer die E-Dirt-Bike-Straßenzulassung sucht, prüft deshalb zuerst die Klasse im CoC.

Die Grenzwerte stehen in Anhang I der [Verordnung (EU) Nr. 168/2013](https://eur-lex.europa.eu/legal-content/DE/TXT/HTML/?uri=CELEX:32013R0168). In der Praxis ergeben sich drei Gruppen:

| Klasse | Grenze | Führerschein | Kennzeichen | Beispiele im Katalog |
|---|---|---|---|---|
| Pedelec (EN 15194) | 250 W, Unterstützung bis 25 km/h | keiner | keins | 250W Pedelec Umbausatz |
| L1e-B (Kleinkraftrad) | 45 km/h, 4 kW | AM (in Klasse B enthalten) | Versicherungskennzeichen | Sur-Ron Light Bee L1e |
| L3e-A1 (Leichtkraftrad) | 11 kW | A1, A2, A oder B196 | amtliches Kennzeichen | Sur-Ron Ultra Bee (road version) |
| Off-Road ohne CoC | keine Straßenklasse | – | keins möglich | Talaria XXX, Sting R MX4, MX5 |

Für die Talaria Straßenzulassung zählt also allein die Klasse im CoC. Die Tabelle zeigt, warum viele Käufer enttäuscht werden: Die starken MX-Ausführungen liegen weit über 4 kW und haben keine Papiere. Ein Straßenbetrieb ist damit ausgeschlossen. Wer ein E-Dirt-Bike mit Straßenzulassung will, kauft gezielt eine genehmigte Ausführung.

## Surron Straßenzulassung: Light Bee L1e und Ultra Bee Road-Version {#sur-ron}

Für die Sur-Ron Zulassung gilt dieselbe Regel wie bei Talaria. Im Katalog stehen zwei Ausführungen, die für die Straße gedacht sind: die Sur-Ron Light Bee L1e mit 45 km/h Höchstgeschwindigkeit und die Ultra Bee als Road-Version. Wer nach einer Sur Ron L1e sucht, findet sie also in genau diesen beiden Ausführungen. Alle anderen Sur-Ron-Modelle im Shop sind Off-Road-Ausführungen.

Die [Sur-Ron Light Bee L1e](/shop/komplette-e-motos/sur-ron-light-bee-l1e/) kostet 4.970 € und hat laut Hersteller einen 72-V-Akku mit 35 Ah sowie eine auf 45 km/h begrenzte Höchstgeschwindigkeit (L1e-B). Sie fällt damit in die Klasse, für die ein Versicherungskennzeichen und der Führerschein AM reichen.

Viele suchen nach der [Surron Ultra Bee L1e](/shop/komplette-e-motos/sur-ron-ultra-bee-road-version/); im Katalog steht die Ultra Bee als Road-Version für 7.199 €. Laut Hersteller leistet sie 6 kW dauerhaft und 12,5 kW in der Spitze und erreicht 90 km/h. Mit dieser Leistung liegt sie nicht in L1e-B, sondern in der Leichtkraftrad-Klasse: Du brauchst einen Motorradführerschein (A1 oder höher, alternativ B196) und ein amtliches Kennzeichen.

Für beide Modelle gilt: Lass dir vor der Bestellung schriftlich bestätigen, dass die ausgelieferte Ausführung mit CoC kommt. Die Off-Road-Varianten wie die Sur-Ron Light Bee X (4.048 €, 75 km/h) sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt.

Was die L1e-Klasse in der Praxis bedeutet, zeigt Voltheads im Video [50er E-Cross Vergleich: Surron, 79Bike, Talaria, E-Ride](https://www.youtube.com/watch?v=oI5k4b857Dk), in dem mehrere 45-km/h-Modelle nebeneinander gefahren werden.

## Talaria Straßenzulassung bei Sting, XXX und MX-Modellen {#talaria}

Talaria verkauft einige Modelle in einer L1e-Ausführung mit Typgenehmigung. In unserem Katalog führen wir derzeit die Off-Road-Ausführungen: Talaria XXX, Sting R MX4, MX4, MX3, MX5, X3 und Komodo. Diese Modelle haben keine Straßenzulassung und lassen sich nicht nachträglich zulassen.

Wer eine Talaria mit Straßenzulassung sucht, achtet auf das Kürzel Talaria L1e in der Modellbezeichnung und auf das CoC im Lieferumfang. Ohne diese Papiere hilft auch kein Umbau. Wie eine L1e-Straßenversion im Alltag aussieht, zeigt Steve's Bikes im Video [I bought a Talaria Sting L1e Road Legal](https://www.youtube.com/watch?v=wZpaK8aGvRI).

| Modell | Preis | Ausführung laut Katalog | Einsatz |
|---|---|---|---|
| [Talaria XXX](/shop/komplette-e-motos/talaria-xxx/) | 4.299 € | Off-Road, 60 V, 56 kg | Privatgelände, Rennstrecke |
| [Talaria Sting R](/shop/komplette-e-motos/talaria-sting-r-mx4/) MX4 | 4.784 € | Off-Road, 60 V / 38–45 Ah | Privatgelände, Rennstrecke |
| Talaria MX5 | 5.336 € | Off-Road, 13,4 kW Peak, 95 km/h | Privatgelände, Rennstrecke |
| Talaria Komodo | 5.243 € | Off-Road, 32 kW Peak, 105 km/h | Privatgelände, Rennstrecke |

Wer eine Talaria kaufen will und vor allem im Gelände fährt, ist mit der leichten [Talaria XXX](/shop/komplette-e-motos/talaria-xxx/) gut bedient. Der Talaria Sting R bringt mehr Akkukapazität für längere Sessions. Beide gehören auf die Strecke, nicht auf die Straße.

Wer noch zwischen beiden Marken schwankt, findet im Vergleich [Sur Ron vs Talaria](/magazin/sur-ron-vs-talaria/) alle Off-Road-Modelle mit Preisen, Leistung und Gewicht.

## E-Dirt-Bike Straßenzulassung nachträglich: Warum Umbauten scheitern {#nachtraeglich}

Eine nachträgliche Talaria Straßenzulassung für ein Off-Road-Modell ist in der Praxis kaum möglich. Ohne Typgenehmigung bliebe nur eine Einzelgenehmigung mit Gutachten, und dafür müssen Bremsen, Beleuchtung, Lärm, elektromagnetische Verträglichkeit und Leistung nachgewiesen werden. Ein Lichtset und ein Spiegel reichen dafür bei Weitem nicht.

Hinzu kommt die Leistung: Eine Talaria MX5 mit 13,4 kW Spitzenleistung passt in keine L1e-Klasse. Eine Drosselung per Software macht aus einem MX-Modell kein typgenehmigtes Fahrzeug. Umgekehrt gilt: Wer eine L1e-Ausführung entdrosselt, verliert die Betriebserlaubnis. Mit diesem Fahrzeug darf er dann nicht mehr auf öffentlichen Straßen fahren.

Wer also eine E-Dirt-Bike-Straßenzulassung plant, entscheidet sich vor dem Kauf: genehmigte Straßenversion oder Off-Road-Modell für Privatgelände. Beides zugleich gibt es nicht.

## Kennzeichen, Versicherung, Führerschein: Was kostet die Straße? {#kosten}

Wer eine Talaria Straßenzulassung oder eine Sur-Ron-Straßenversion nutzt, rechnet mehr als den Kaufpreis. Dazu kommen Versicherung, Kennzeichen und gegebenenfalls ein Führerschein. Bei L1e-B reicht ein Versicherungskennzeichen, das jährlich neu gekauft wird. Bei L3e brauchst du eine Kfz-Haftpflicht und ein amtliches Kennzeichen. Beiträge nennen wir nicht, weil sie vom Versicherer abhängen.

- **L1e-B (45 km/h):** Versicherungskennzeichen, Führerschein AM (ab 16; in Klasse B enthalten), Helm.
- **L3e-A1 (bis 11 kW):** amtliches Kennzeichen, Haftpflicht, Führerschein A1, A2, A oder B196, Helm.
- **Off-Road:** kein Kennzeichen möglich; Transport zur Strecke per Anhänger oder Transporter.

Wichtig: Wer ohne Versicherung oder ohne Fahrerlaubnis fährt, begeht keine Ordnungswidrigkeit, sondern eine Straftat (§ 6 Pflichtversicherungsgesetz, § 21 Straßenverkehrsgesetz). Das gilt auch für E-Motos ohne Kennzeichen im öffentlichen Raum, im Wald oder auf Feldwegen.

## Privatgelände und Rennstrecke: Wo Off-Road-Modelle fahren dürfen {#privatgelaende}

Ohne Talaria Straßenzulassung gilt: Off-Road-E-Motos dürfen nur auf abgesperrtem Privatgelände mit Erlaubnis des Eigentümers oder auf genehmigten Motocross- und Enduro-Strecken fahren. Öffentliche Wege, Waldwege und Parkplätze sind tabu. Viele Strecken verlangen Schutzkleidung und eine Anmeldung.

Für den Einsatz auf der Strecke brauchst du die passende Ausrüstung: Helm, Brille, Stiefel und Protektoren findest du in unserer [Sicherheitsausrüstung](/shop/sicherheitsausruestung/). Wer auf einer Strecke trainiert, fährt mit voller Leistung und ohne Kennzeichen legal. Das ist der Einsatz, für den Talaria XXX, Sting R und Sur-Ron Light Bee X gebaut sind.

Für Kinder und Jugendliche gelten dieselben Regeln: Kinder-E-Motos fahren nur auf Privatgelände. Mehr dazu im Ratgeber [Kinder Elektro Motorrad kaufen](/magazin/kinder-elektro-motorrad-kaufen/).

## Pedelec nach EN 15194: Die Alternative ohne Kennzeichen {#pedelec}

Wer ohne Kennzeichen und Führerschein auf Straße und Radweg fahren will, braucht ein Pedelec: Pedelec-konform nach EN 15194:2017+A1:2024 (250W, 25 km/h). Der Motor unterstützt nur beim Treten und schaltet bei 25 km/h ab. Rechtlich ist so ein Rad ein Fahrrad, kein Kraftfahrzeug.

Unser [250W Pedelec Umbausatz](/shop/e-bike-umbausaetze/250w-pedelec-umbausatz-en-15194/) für 689 € macht aus einem vorhandenen Fahrrad ein Pedelec. Wer mehr Tempo will und Papiere akzeptiert, liest den Ratgeber [Pedelec S kaufen](/magazin/pedelec-s-kaufen-s-pedelec-45-kmh/). Wer ein E-Motorrad mit bis zu 11 kW sucht, findet die Klasse im Ratgeber [Elektro Motorrad 125 ccm kaufen](/magazin/elektro-motorrad-125-ccm-kaufen/).

## Prüfliste vor dem Kauf einer Straßenversion {#pruefliste}

Wer die Talaria Straßenzulassung vor dem Kauf prüfen will, klärt fünf Punkte schriftlich: Klasse im CoC, Fahrzeug-Identnummer, Versicherbarkeit, deinen Führerschein und den Lieferumfang. Fehlt einer davon, ist das Fahrzeug für die Straße nicht nutzbar.

- **CoC:** Klasse L1e-B oder L3e, ausgestellt auf genau diese Ausführung.
- **Fahrzeug-Identnummer:** stimmt mit dem CoC überein.
- **Versicherung:** vorab ein Angebot für Versicherungskennzeichen oder Haftpflicht einholen.
- **Führerschein:** AM für L1e-B, A1/B196 oder höher für L3e-A1.
- **Lieferumfang:** Licht, Hupe, Spiegel, Kennzeichenhalter sind an der genehmigten Ausführung montiert.

Wer nur auf der Strecke fährt, braucht nichts davon. Dann zählen Akku, Fahrwerk und Gewicht. Die Off-Road-Auswahl findest du in der Kategorie [E-Motos und Dirt Bikes kaufen](/shop/komplette-e-motos/).

## Versand, Zahlung und Rückgabe {#service}

Wir liefern nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich; in Deutschland per Express oder per Dachser-Spedition mit Hebebühne. E-Motos mit Lithium-Akku über 100 Wh sind Gefahrgut: Der Transport erfolgt gemäß ADR Klasse 9 (UN 3480 / UN 3481). Mehr dazu im Ratgeber [Lithium Akku kaufen und versenden](/magazin/lithium-akku-kaufen/).

Bezahlen kannst du per SEPA-Vorkasse, Klarna, iDEAL, BLIK oder Krypto. Mit Bitcoin oder USDT sparst du 5 %: Bei der Sur-Ron Light Bee L1e sind das 248,50 €, bei der Talaria XXX 214,95 €. Die Rückgabe regelt unsere [Widerrufsseite](/widerruf/). Fragen zur Ausführung beantworten wir vor dem Kauf per WhatsApp.

## Fazit: Talaria Straßenzulassung nur mit Papieren

Die Talaria Straßenzulassung steht und fällt mit dem CoC, nicht mit dem Modellnamen. Eine L1e-Ausführung fährt mit Versicherungskennzeichen bis 45 km/h; die starken MX-Modelle bleiben auf Privatgelände und Rennstrecke. Wer beides will, kauft zwei Fahrzeuge oder entscheidet sich bewusst für eine Klasse.

## Häufige Fragen zur Talaria Straßenzulassung {#faq}

### Hat die Talaria XXX eine Straßenzulassung?

Nein. Die Talaria XXX in unserem Katalog ist eine Off-Road-Ausführung ohne CoC. Sie ist ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt. Eine Talaria Straßenzulassung gibt es nur für Ausführungen mit EU-Typgenehmigung, etwa als L1e-B.

### Kann ich eine Talaria nachträglich zulassen?

Praktisch nicht. Ohne Typgenehmigung bliebe nur eine Einzelgenehmigung mit Gutachten, und die Leistung der MX-Modelle passt in keine L1e-Klasse. Eine Software-Drossel ersetzt keine Genehmigung.

### Welche Sur-Ron hat eine Zulassung?

Im Katalog sind die Sur-Ron Light Bee L1e (45 km/h, L1e-B) und die Sur-Ron Ultra Bee als Road-Version für die Straße gedacht. Lass dir das CoC der ausgelieferten Ausführung vor dem Kauf schriftlich bestätigen. Alle anderen Sur-Ron-Modelle sind Off-Road-Ausführungen.

### Was kostet eine Talaria Straßenzulassung?

Die Talaria Straßenzulassung selbst kostet nichts extra, sie steckt im CoC der L1e-Ausführung. Laufend zahlst du das Versicherungskennzeichen, dessen Beitrag vom Versicherer abhängt. Für Off-Road-Modelle gibt es keine Zulassung, auch nicht gegen Aufpreis.

### Welchen Führerschein brauche ich für ein E-Dirt-Bike mit Straßenzulassung?

Für L1e-B bis 45 km/h reicht die Klasse AM, die im Autoführerschein B enthalten ist. Für Leichtkrafträder bis 11 kW brauchst du A1, A2, A oder die Schlüsselzahl B196.

### Was passiert, wenn ich ohne Zulassung auf der Straße fahre?

Fahren ohne Versicherung ist nach § 6 Pflichtversicherungsgesetz eine Straftat, Fahren ohne passende Fahrerlaubnis nach § 21 StVG ebenfalls. Off-Road-Modelle gehören deshalb ausschließlich auf Privatgelände und Rennstrecken.

### Ist ein Pedelec die Alternative?

Ja, wenn du ohne Kennzeichen fahren willst. Pedelec-konform nach EN 15194:2017+A1:2024 (250W, 25 km/h) bedeutet Fahrradstatus: kein Führerschein, kein Kennzeichen, Radwege erlaubt.`
  },
  {
    slug: 'lithium-akku-kaufen',
    title: 'Lithium Akku kaufen: 72V-Akkus, Preise & ADR-Versand',
    excerpt: 'Lithium Akku kaufen: 72V-Traktionsakkus mit Molicel-Zellen und Smart-BMS im Preisvergleich, UN 38.3 erklärt, Versand nach ADR Klasse 9. 5 % Krypto-Rabatt.',
    category: 'Gefahrgut & Technik',
    date: '2026-01-28',
    updated: '2026-12-23',
    readTime: '8 Min. Lesezeit',
    image: '/images/blog/blog-lithium-akku-kaufen.webp',
    imageAlt: 'Lithium Akku kaufen: Lithium-Akku mit roten Ladeklemmen als Symbol für 72V-Traktionsakkus',
    author: 'E-MOTO Europe Redaktion',
    related: ['72v-42ah-traktionsakku-smart-bms-adr9', 'ultra-drive-3000w-motor-72v-batterie-bundle', 'sur-ron-battery-oem', 'torp-tc500-controller-sur-ron-talaria'],
    tags: ['akku versand gefahrgut', '72v batterie', '72v ladegerät', 'elektro motorrad akku', '72v lithium akku', 'sur ron akku 72v', '72v lifepo4 akku', 'talaria sting akku'],
    content: `Wer einen **Lithium Akku kaufen** will, kauft Gefahrgut: Jeder Lithium-Akku über 100 Wh wird nach ADR Klasse 9 als UN 3480 transportiert, mit Gefahrzettel 9A, geprüfter Verpackung und Spedition. Ein 72-V-Traktionsakku mit 42 Ah speichert 3.024 Wh, also das Dreißigfache dieser Grenze. Dieser Ratgeber erklärt, wie du Spannung, Kapazität, Zellen und BMS vergleichst, welche Akkus im Katalog stehen und wie der Versand abläuft.

> **Hinweis:** 72-V-Akkus und die passenden Antriebe sind für E-Motos und Umbauten bestimmt, die ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) gedacht sind. Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Gefahrguttransport gemäß ADR Klasse 9 (UN 3480 / UN 3481). Preise sind Shop-Preise inklusive 19 % deutscher MwSt; technische Daten stammen vom Hersteller.

## Lithium Akku kaufen: Worauf kommt es an? {#worauf}

Beim Lithium Akku kaufen zählen vier Werte: Spannung, Kapazität in Wattstunden, Dauerstrom des BMS und die verbauten Zellen. Die Spannung muss zum Controller passen, die Kapazität bestimmt die Reichweite, der BMS-Strom die Leistung. Erst danach kommen Gewicht, Stecker und Preis.

Die Wattstunden berechnest du einfach: Spannung mal Kapazität. 72 V mal 42 Ah ergeben 3.024 Wh, 72 V mal 28 Ah ergeben 2.016 Wh. Je mehr Wattstunden, desto länger die Session auf der Strecke, aber desto schwerer der Akku.

Wichtig ist der Unterschied zwischen Nennspannung und Ladeschluss. Ein 72-V-Akku mit 20 Zellen in Reihe wird bis 84 V geladen. Dein Controller muss diese Ladeschlussspannung vertragen, sonst schaltet er ab oder nimmt Schaden. Viele Sur-Ron- und Talaria-Modelle fahren ab Werk mit 60 V; ein 72-V-Akku braucht dann einen passenden Controller.

## 72 Volt Akku im Katalog: Preise und Daten {#katalog}

Im Katalog stehen ein einzelner 72-V-Traktionsakku, der Original-Akku von Sur-Ron und ein 72-V-Antriebsbundle. Die Preise liegen zwischen 1.390 € und 2.420 €. Entscheidend ist, ob du nur Energie nachrüsten willst oder Motor, Controller und Akku als abgestimmtes Set brauchst.

| Produkt | Preis | Spannung / Kapazität | Energie | Besonderheit |
|---|---|---|---|---|
| [APEX 72V 42Ah Traktionsakku](/shop/akkus-ladetechnik/72v-42ah-traktionsakku-smart-bms-adr9/) | 1.390 € | 72 V / 42 Ah | 3.024 Wh | Molicel P42A, 150-A-BMS mit Bluetooth |
| [ULTRA-DRIVE 3000W Bundle](/shop/e-bike-umbausaetze/ultra-drive-3000w-motor-72v-batterie-bundle/) | 1.590 € | 72 V / 28 Ah | 2.016 Wh | Motor, Controller und Akku im Set |
| [Sur Ron Akku](/shop/akkus-ladetechnik/sur-ron-battery-oem/) (OEM) | 2.420 € | 60 V / 72 V | k. A. | Original-Ersatzakku für die Light Bee |

Der APEX-Akku bringt laut Hersteller Molicel-Zellen vom Typ INR-21700 P42A, ein Smart-BMS mit 150 A Dauer- und 300 A Spitzenstrom und wiegt 14,8 kg. Wer den Akku mit einem starken Controller kombiniert, etwa dem [Torp TC500 Controller](/shop/akkus-ladetechnik/torp-tc500-controller-sur-ron-talaria/) für 799 €, bekommt die Leistung auch an das Hinterrad.

Wer lieber ein fertiges Set will, nimmt das ULTRA-DRIVE-Bundle: 3.000 W Nennleistung, 165 Nm, 72-V-Controller mit 80 A und Akku in einem Paket. Den Original-Akku für die Light Bee findest du als Sur Ron Akku im Katalog; er ist die erste Wahl, wenn du ohne Umbau tauschen willst. Wer dagegen einen 72V Akku mit mehr Kapazität sucht, greift zum APEX-Traktionsakku und einem passenden Controller.

## Lithium Ionen Akku kaufen: Zellen, BMS und Ladegerät vergleichen {#vergleich}

Ein guter 72-V-Akku hat Markenzellen mit belegtem Datenblatt, ein BMS mit ausreichend Dauerstrom und ein passendes Ladegerät. Billige Akkus sparen meist an den Zellen oder am BMS. Das merkst du nicht beim Kauf, sondern erst bei Spannungseinbruch, Hitze oder einem frühen Kapazitätsverlust.

- **Zellen:** Typ und Hersteller nennen lassen, zum Beispiel 21700-Zellen mit Datenblatt.
- **BMS:** Dauerstrom muss über dem Strom liegen, den dein Controller abruft.
- **Ladegerät:** ein 72V Ladegerät mit 84 V Ladeschluss, Stecker passend zum Akku.
- **Stecker und Maße:** Passt der Akku ins Fach? Passt der Stecker zum Controller?
- **Nachweis:** UN-38.3-Prüfbericht des Akkus, ohne den kein Transport nach ADR möglich ist.

Den UN-38.3-Prüfbericht solltest du bei jedem Akku verlangen. Er belegt, dass der Akkutyp die Transportprüfungen bestanden hat. Wer einen Lithium Akku kaufen will, ohne diesen Nachweis zu sehen, riskiert, dass der Akku gar nicht legal verschickt werden kann.

## ADR Klasse 9: Was gilt beim Versand von Lithium-Akkus? {#adr}

Lithium-Ionen-Akkus über 100 Wh sind Gefahrgut der Klasse 9. Allein verschickte Akkus laufen unter UN 3480, Akkus in einem Fahrzeug oder Gerät unter UN 3481. Das Paket braucht den Gefahrzettel 9A, eine zugelassene Verpackung und einen Beförderer, der Gefahrgut nach ADR transportiert.

Die Datenbank Gefahrgut der Bundesanstalt für Materialforschung und -prüfung fasst die Vorgaben für [UN 3480 nach ADR](https://www.dgg.bam.de/dgginfo/shortinfo/adr/2jk48rcn) zusammen. Für den Käufer sind vor allem drei Punkte wichtig:

- **Freistellung nur bis 100 Wh:** Die Erleichterungen der Sondervorschrift 188 gelten nur für kleine Akkus bis 100 Wh. Ein 72-V-Traktionsakku fällt immer unter die vollen Vorschriften.
- **Prüfung UN 38.3:** Jeder Akkutyp muss die UN-Transportprüfungen bestanden haben, bevor er versendet werden darf.
- **Kennzeichnung:** Gefahrzettel 9A, UN-Nummer und Beförderungspapier; im Tunnel gilt der Beschränkungscode E.

Wie die Verpackung und Kennzeichnung in der Praxis aussieht, erklärt Lion Technology im Video [Shipping Lithium Batteries](https://www.youtube.com/watch?v=7xnKYcXKBHs). Das Video zeigt die Regeln für den US-Versand; die Grundlagen zu UN 3480, Prüfung und Kennzeichnung gelten genauso nach ADR.

Beschädigte oder defekte Akkus unterliegen noch strengeren Regeln. Ein aufgeblähter oder heruntergefallener Akku wird deshalb nicht einfach zurückgeschickt. Melde dich vorher, wir klären den Transport.

## So liefern wir deinen 72-V-Akku {#lieferung}

Wir versenden Traktionsakkus in UN-geprüften Verpackungen mit Gefahrzettel 9A und Beförderungspapier, in Deutschland per Spedition mit Hebebühne. Die Spedition kündigt die Zustellung telefonisch an. Prüfe die Verpackung bei Übergabe auf Schäden.

Wir liefern nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich. Der kostenlose Versand ab 199 € gilt nur für Kleinteile und Zubehör, nicht für Akkus über 100 Wh, Bundles oder E-Motos.

- **Verpackung:** UN-zertifizierte Kartonage mit nicht brennbarem Innenfutter.
- **Kennzeichnung:** Gefahrzettel Klasse 9A, UN 3480 beziehungsweise UN 3481.
- **Zustellung:** Spedition mit Hebebühne und telefonischer Avisierung.
- **Annahme:** Beschädigte Verpackung notieren und nicht öffnen.

Wir sind als Hersteller beziehungsweise Vertreiber von Batterien registriert (BattG DE 83910247). Die Rücknahme von Altakkus erklären unsere Batteriehinweise; sprich uns vor einer Rücksendung an, denn auch ein Altakku ist Gefahrgut.

## 72V Akku laden, lagern und pflegen {#pflege}

Lade deinen Akku 72V nur mit dem passenden Ladegerät, auf nicht brennbarem Untergrund und nicht unbeaufsichtigt. Lagere ihn kühl, trocken und teilgeladen statt voll oder leer. Ein 72V Lithium Akku, der lange leer steht, kann tiefentladen und unbrauchbar werden. Das gilt für jeden Elektro Motorrad Akku, egal welcher Marke.

- **Laden:** passendes Ladegerät mit 84 V Ladeschluss, Raumtemperatur, Rauchmelder in der Nähe.
- **Lagern:** etwa halb geladen, frostfrei und trocken; alle paar Wochen die Spannung prüfen.
- **Fahren:** Hitzestau vermeiden, nach harten Sessions abkühlen lassen.
- **Prüfen:** Gehäuse, Stecker und Kabel regelmäßig auf Schäden ansehen.

Ein Akku mit Bluetooth-BMS zeigt dir Zellspannungen und Temperatur in der App. So erkennst du früh, wenn eine Zellgruppe abweicht. Das ist ein Vorteil des APEX-Akkus gegenüber einfachen Akkus ohne Datenzugriff.

## Umrüsten auf 72 V: Was du außer dem Akku brauchst {#umruesten}

Wer von 60 V auf 72 V umrüstet, braucht meist mehr als den Akku: einen Controller, der 84 V verträgt, ein passendes Ladegerät und gegebenenfalls ein neues Kabel. Der Motor selbst verträgt die höhere Spannung oft, wird aber schneller und heißer. Plane deshalb das ganze System.

Ein typisches Upgrade besteht aus APEX-Akku, Torp TC500 und dem passenden Ladegerät. Wer bei Sur-Ron bleiben will, findet den Original-[Sur Ron Controller](/shop/komponenten-drivetrain/sur-ron-controller/) für 949 € im Katalog. Mehr Leistung heißt auch mehr Verschleiß an Kette, Bremsen und Reifen. Diese Umbauten sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt; mit Straßenzulassung verträgt sich ein Leistungsumbau nicht. Warum, erklärt der Ratgeber [Talaria Straßenzulassung](/magazin/talaria-strassenzulassung/).

Wer ein E-Bike umbauen will und auf der Straße fahren möchte, bleibt bei 250 W: Unser [E-Bike Umbausatz mit Akku](/shop/e-bike-umbausaetze/250w-pedelec-umbausatz-en-15194/) ist Pedelec-konform nach EN 15194:2017+A1:2024 (250W, 25 km/h). Für Pedelec-Akkus gibt es den eigenen Ratgeber [E-Bike Akkus kaufen](/magazin/e-bike-akkus-kaufen/).

## Kosten und Krypto-Rabatt {#kosten}

Wer einen Lithium Akku kaufen will und mit Bitcoin oder USDT zahlt, spart 5 % direkt im Warenkorb. Daneben akzeptieren wir SEPA-Vorkasse, Klarna, iDEAL und BLIK. Die Tabelle zeigt die Ersparnis auf den Produktpreis, ohne Versand.

| Produkt | Preis | Ersparnis bei 5 % | Preis mit Krypto-Rabatt |
|---|---|---|---|
| APEX 72V 42Ah Traktionsakku | 1.390 € | 69,50 € | 1.320,50 € |
| ULTRA-DRIVE 3000W Bundle | 1.590 € | 79,50 € | 1.510,50 € |
| Sur-Ron Battery (OEM) | 2.420 € | 121 € | 2.299 € |
| Torp TC500 Controller | 799 € | 39,95 € | 759,05 € |

Weitere Akkus und Ladegeräte findest du in der Kategorie [E-Bike Akku kaufen](/shop/akkus-ladetechnik/).

## Fazit: Lithium Akku kaufen mit Papieren und Spedition

Beim Lithium Akku kaufen zählen Zellen, BMS, Ladeschluss und der UN-38.3-Nachweis mehr als der Preis pro Wattstunde. Der Versand läuft als Gefahrgut nach ADR Klasse 9 per Spedition. Wer das ganze System plant, Akku, Controller und Ladegerät, fährt länger und sicherer.

## Häufige Fragen zum Lithium Akku kaufen {#faq}

### Warum kann ich einen 72V Akku nicht als normales Paket verschicken?

Weil ein 72-V-Traktionsakku weit über 100 Wh hat und damit Gefahrgut der Klasse 9 ist (UN 3480). Er braucht eine zugelassene Verpackung, den Gefahrzettel 9A und einen Beförderer für Gefahrgut. Normale Paketdienste nehmen solche Akkus nicht an.

### Passt ein 72V Akku in meine Sur-Ron oder Talaria?

Mechanisch oft ja, elektrisch nur mit passendem Controller. Der Ladeschluss liegt bei 84 V. Der Werks-Controller vieler 60-V-Modelle verträgt das nicht. Prüfe Maße, Stecker und Controller, bevor du einen Lithium Akku kaufen willst.

### Was bedeutet UN 38.3?

UN 38.3 ist die Transportprüfung für Lithium-Akkus, unter anderem mit Höhen-, Temperatur-, Vibrations-, Schock- und Kurzschlusstest. Ohne bestandene Prüfung darf ein Akku nicht versendet werden. Verlange den Prüfbericht beim Kauf.

### Wie lange hält ein 72-V-Akku?

Das hängt von Zellen, Ladeverhalten und Belastung ab. Hersteller nennen Ladezyklen unter Laborbedingungen. Wer teilgeladen lagert, Hitze vermeidet und nicht tiefentlädt, verlängert die Lebensdauer deutlich.

### Kann ich einen defekten Akku zurückschicken?

Ja, aber nicht auf eigene Faust. Beschädigte Lithium-Akkus unterliegen strengeren Transportregeln. Melde dich per WhatsApp oder E-Mail, wir organisieren den Rücktransport.

### Darf ich mit einem 72-V-Umbau auf die Straße?

Nein. Umbauten mit 72-V-Akku sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt und im Geltungsbereich der StVZO nicht zulässig (sofern kein L1e-B CoC vorliegt).`
  },
  {
    slug: 'sur-ron-vs-talaria',
    title: 'Sur Ron vs Talaria: Modelle, Preise & Daten im Vergleich',
    excerpt: 'Sur Ron vs Talaria: Light Bee X, Ultra Bee und Storm Bee gegen XXX, MX5 und Komodo mit Preisen, Leistung und Gewicht. Welches E-Moto passt zu dir?',
    category: 'Kaufberatung',
    date: '2026-01-10',
    updated: '2026-12-23',
    readTime: '7 Min. Lesezeit',
    image: '/images/blog/blog-sur-ron-vs-talaria.webp',
    imageAlt: 'Sur Ron vs Talaria: Sur-Ron Light Bee X und Talaria XXX nebeneinander auf weißem Hintergrund',
    author: 'E-MOTO Europe Redaktion',
    related: ['sur-ron-light-bee-x', 'talaria-xxx', 'talaria-mx5', 'talaria-komodo'],
    tags: ['talaria ersatzteile'],
    content: `**Sur Ron vs Talaria:** Beide Marken bauen leichte Elektro-Crossbikes mit Aluminiumrahmen, 60- bis 104-V-Akkus und Preisen zwischen 3.350 € und 7.820 € im Katalog. Sur-Ron ist der Pionier der Klasse mit dem größten Zubehörmarkt, Talaria bietet in vielen Klassen mehr Akku oder Leistung fürs Geld. Dieser Vergleich stellt die Modelle Klasse für Klasse gegenüber und sagt, welches Bike zu welchem Fahrer passt.

> **Hinweis:** Die Fahrzeuge in diesem Beitrag sind Elektro-Motorräder, keine Pedelecs. Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only). Nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt). Preise sind Shop-Preise inklusive 19 % deutscher MwSt; technische Daten stammen vom Hersteller und können je nach Modelljahr abweichen.

## Sur Ron vs Talaria: Die Kurzantwort {#kurz}

Das Duell Sur Ron vs Talaria entscheidest du nach Einsatz und Budget. Für Einsteiger und Tuner ist die Sur-Ron Light Bee X wegen ihres riesigen Teilemarkts die sichere Wahl. Wer für etwa denselben Preis mehr Akku will, nimmt die Talaria XXX. In der Mittelklasse und bei den großen Modellen liegt Talaria preislich oft vorn.

- **Einsteiger, 50–60 kg:** Sur-Ron Light Bee X (4.048 €) oder Talaria XXX (4.299 €).
- **Mittelklasse, 70–85 kg:** Sur-Ron Ultra Bee (5.060 €) oder Talaria MX5 (5.336 €).
- **Oberklasse, ab 98 kg:** Sur-Ron Storm Bee (7.820 €) oder Talaria Komodo (5.243 €).

Alle Modelle in diesem Vergleich sind Off-Road-Ausführungen. Für die Straße gelten eigene Regeln; mehr dazu im Ratgeber [Talaria Straßenzulassung](/magazin/talaria-strassenzulassung/).

## Einsteigerklasse: Sur-Ron Light Bee X gegen Talaria XXX {#einsteiger}

In der Einsteigerklasse treffen die Sur-Ron Light Bee X und die Talaria XXX aufeinander. Beide wiegen um 56 bis 57 kg und fahren mit 60 V. Die Light Bee X kostet 4.048 € und nennt 4 kW Dauerleistung, 75 km/h und 76 km Reichweite; die Talaria XXX kostet 4.299 € und bringt 19/17-Zoll-Räder und Vierkolben-Bremsen mit 220-mm-Scheiben.

| Modell | Preis | Leistung | Akku | Spitze | Gewicht |
|---|---|---|---|---|---|
| [Sur Ron Light Bee X](/shop/komplette-e-motos/sur-ron-light-bee-x/) | 4.048 € | 8 kW Peak / 4 kW | 60 V / 2,4 kWh | 75 km/h | 57 kg |
| [Talaria XXX kaufen](/shop/komplette-e-motos/talaria-xxx/) | 4.299 € | k. A. | 60 V | k. A. | 56 kg |
| Talaria X3 | 3.350 € | k. A. | 60 V / 40 Ah | k. A. | k. A. |
| Sur-Ron Light Bee S | 4.890 € | k. A. | 60 V / 32 Ah | k. A. | k. A. |

Der Vorteil der Sur-Ron ist das Umfeld: Für die Light Bee gibt es Akkus, Controller, Federelemente und Ersatzteile von unzähligen Herstellern. Wer später tunen will, findet hier die meisten Teile. Die Talaria punktet ab Werk mit Fahrwerk und Bremsen. Wer günstig einsteigen will, schaut auf die Talaria X3 für 3.350 € mit 40-Ah-Akku.

Die Unterschiede der Light-Bee-Generationen erklärt Voltheads im Video [Surron kaufen? Diese Unterschiede musst du vorher kennen!](https://www.youtube.com/watch?v=ACNRPsL8cEY), einen direkten Fahrvergleich von Sur-Ron X und Talaria Sting zeigt Electric Cycle Rider in [Sur Ron X vs. Talaria Sting](https://www.youtube.com/watch?v=YLd8mGYprh0).

## Mittelklasse: Sur-Ron Ultra Bee gegen Talaria MX5 und Sting R {#mittelklasse}

In der Mittelklasse stehen die Sur-Ron Ultra Bee und die Talaria MX5 gegeneinander. Die Ultra Bee kostet 5.060 € und nennt 12,5 kW Spitze, 6 kW Dauer, 4,07 kWh und 90 km/h. Die MX5 kostet 5.336 € und nennt 13,4 kW Spitze, 5,5 kW Dauer, 72 V mit 2,88 kWh und 95 km/h bei 72 kg.

| Modell | Preis | Leistung | Akku | Reichweite | Spitze | Gewicht |
|---|---|---|---|---|---|---|
| Sur-Ron Ultra Bee | 5.060 € | 12,5 kW / 6 kW | 74 V / 4,07 kWh | 100 km | 90 km/h | 85 kg |
| [Talaria MX5 kaufen](/shop/komplette-e-motos/talaria-mx5/) | 5.336 € | 13,4 kW / 5,5 kW | 72 V / 2,88 kWh | 120 km | 95 km/h | 72 kg |
| Talaria Sting R MX4 | 4.784 € | k. A. | 60 V / 38–45 Ah | k. A. | k. A. | k. A. |
| Talaria MX3 | 4.508 € | k. A. | 60 V / 38,4 Ah | 80 km | k. A. | 63 kg |

Die Ultra Bee hat laut Hersteller den größeren Akku, die MX5 ist 13 kg leichter und etwas stärker in der Spitze. Leichter heißt im Gelände: einfacher zu werfen, weniger ermüdend auf Trails. Mehr Akku heißt: längere Sessions ohne Ladepause. Den aktuellen [Sur Ron Ultra Bee Preis](/shop/komplette-e-motos/sur-ron-ultra-bee/) findest du direkt im Shop.

Zwischen beiden liegen die Talaria Sting R MX4 für 4.784 € und die MX3 für 4.508 €. Sie sind die Wahl für Fahrer, die mehr Akku als bei der XXX wollen, aber nicht die Größe einer Ultra Bee brauchen.

## Oberklasse: Sur-Ron Storm Bee gegen Talaria Komodo {#oberklasse}

In der Oberklasse ist der Preisunterschied am größten. Die Sur-Ron Storm Bee kostet 7.820 € und nennt 22,5 kW Spitze, 10 kW Dauer, 104 V mit 5,7 kWh, 110 km/h und 127 kg. Die Talaria Komodo kostet 5.243 € und nennt 32 kW Spitze, 8,6 kW Dauer, 97,2 V mit 4,37 kWh, 105 km/h und 98 kg.

| Modell | Preis | Leistung | Akku | Reichweite | Spitze | Gewicht |
|---|---|---|---|---|---|---|
| [Sur Ron Storm Bee kaufen](/shop/komplette-e-motos/sur-ron-storm-bee/) | 7.820 € | 22,5 kW / 10 kW | 104 V / 5,7 kWh | 120 km | 110 km/h | 127 kg |
| [Talaria Komodo kaufen](/shop/komplette-e-motos/talaria-komodo/) | 5.243 € | 32 kW / 8,6 kW | 97,2 V / 4,37 kWh | 115 km | 105 km/h | 98 kg |

Auf dem Papier liefert die Komodo für 2.577 € weniger mehr Spitzenleistung und wiegt 29 kg weniger. Die Storm Bee hat den größeren Akku und die höhere Dauerleistung, ist aber eher ein vollwertiges Enduro-Motorrad als ein leichtes Crossbike. Wer eine leichte, starke Maschine für die Strecke sucht, findet in der Komodo das bessere Paket; wer Langstrecke im Gelände fährt, profitiert vom Storm-Bee-Akku.

## Talaria vs Sur Ron: Ersatzteile, Tuning und Service {#teile}

Bei Ersatzteilen und Tuning liegt Sur-Ron vorn. Die Light Bee ist seit Jahren auf dem Markt, entsprechend groß ist das Angebot an Akkus, Controllern, Federung und Verschleißteilen. Talaria holt auf, viele Teile sind aber modellspezifisch. Wer viel selbst schraubt, sollte das vor dem Kauf einplanen.

Im Katalog findest du für Sur-Ron den Original-Akku, den Controller und den Gasgriff. Für beide Marken passt der [Torp TC500 Controller](/shop/akkus-ladetechnik/torp-tc500-controller-sur-ron-talaria/) für 799 € und der CNC-Gasgriff von Genuine FX für 179 €. Was beim Akku-Upgrade auf 72 V zu beachten ist, steht im Ratgeber [Lithium Akku kaufen](/magazin/lithium-akku-kaufen/).

Mehr Leistung heißt mehr Verschleiß: Kette, Ritzel, Bremsbeläge und Reifen musst du bei beiden Marken öfter tauschen, wenn du tunst. Plane dafür ein Budget ein.

## Welches Bike passt zu welchem Fahrer? {#wer}

Die Wahl bei Sur Ron vs Talaria hängt von Körpergröße, Erfahrung und Einsatz ab. Leichte Fahrer und Einsteiger fahren die Light Bee X oder die XXX. Erfahrene Fahrer über 80 kg sind mit Ultra Bee oder MX5 besser bedient. Die großen Modelle lohnen nur, wenn du die Leistung auf einer Strecke auch nutzt.

- **Einsteiger und Jugendliche ab dem passenden Alter:** Light Bee X oder Talaria XXX; für Kinder gibt es eigene Modelle im Ratgeber [Kinder Elektro Motorrad kaufen](/magazin/kinder-elektro-motorrad-kaufen/).
- **Trail und Enduro:** Talaria MX5 wegen des geringen Gewichts, Ultra Bee für längere Touren.
- **Motocross-Strecke:** Talaria Komodo oder Storm Bee, je nach Budget und Erfahrung.
- **Tuner:** Sur-Ron Light Bee X wegen des größten Teilemarkts.

Wer noch zwischen E-Moto und E-Motorrad mit 11 kW schwankt, findet die Klassen im Ratgeber [Elektro Motorrad 125 ccm kaufen](/magazin/elektro-motorrad-125-ccm-kaufen/).

## Sur Ron vs Talaria: Kosten, Krypto-Rabatt und Zahlung {#kosten}

Mit Bitcoin oder USDT sparst du 5 % direkt im Warenkorb. Daneben akzeptieren wir SEPA-Vorkasse, Klarna, iDEAL und BLIK. Die Tabelle zeigt die Ersparnis auf den Produktpreis, ohne Versand.

| Modell | Preis | Ersparnis bei 5 % | Preis mit Krypto-Rabatt |
|---|---|---|---|
| Sur-Ron Light Bee X | 4.048 € | 202,40 € | 3.845,60 € |
| Talaria XXX | 4.299 € | 214,95 € | 4.084,05 € |
| Sur-Ron Ultra Bee | 5.060 € | 253 € | 4.807 € |
| Talaria MX5 | 5.336 € | 266,80 € | 5.069,20 € |
| Talaria Komodo | 5.243 € | 262,15 € | 4.980,85 € |
| Sur-Ron Storm Bee | 7.820 € | 391 € | 7.429 € |

Alle Modelle findest du in der Kategorie [Elektro Enduro kaufen](/shop/komplette-e-motos/). Technische Daten nennt Sur-Ron auf der [offiziellen Herstellerseite](https://www.surron.com/).

## Versand, Gewährleistung und Rückgabe {#service}

Wir liefern nach Deutschland, in alle EU-27-Staaten, in die Schweiz und ins Vereinigte Königreich; in Deutschland per Express oder per Spedition mit Hebebühne und telefonischer Avisierung. E-Motos mit Lithium-Akku über 100 Wh sind Gefahrgut: Der Transport erfolgt gemäß ADR Klasse 9 (UN 3480 / UN 3481).

Es gilt die gesetzliche Gewährleistung von zwei Jahren nach deutschem BGB. Die Rückgabe regelt unsere [Widerrufsseite](/widerruf/). Fragen zu Modell und Ausstattung beantworten wir vor dem Kauf per WhatsApp.

## Fazit: Sur Ron vs Talaria – wer passt zu dir?

Sur Ron vs Talaria ist keine Glaubensfrage, sondern eine Frage der Klasse. Sur-Ron gewinnt beim Teilemarkt und beim Einstieg, Talaria in der Mittel- und Oberklasse beim Preis pro Leistung. Wer zuerst die Klasse wählt und dann die Marke, kauft das passende Bike.

## Häufige Fragen zu Sur Ron vs Talaria {#faq}

### Surron oder Talaria: Was ist besser?

Keine Marke ist generell besser. Sur-Ron hat den größeren Teilemarkt und die etablierte Light Bee X. Talaria bietet in Mittel- und Oberklasse laut Katalog oft mehr Leistung oder weniger Gewicht pro Euro, etwa die Komodo gegenüber der Storm Bee.

### Ist die Talaria XXX stärker als die Sur-Ron Light Bee X?

Für die Talaria XXX nennt unser Katalog keine Leistungsangabe, deshalb vergleichen wir keine Zahlen. Beide wiegen um 56 bis 57 kg und fahren mit 60 V. Die Talaria hat ab Werk Vierkolben-Bremsen mit 220-mm-Scheiben.

### Welches Modell ist am günstigsten?

Im Katalog ist die Talaria X3 für 3.350 € das günstigste Modell dieses Vergleichs, gefolgt von der Sur-Ron Light Bee X für 4.048 €. Mit Krypto-Zahlung sparst du jeweils 5 %.

### Darf ich mit Sur-Ron oder Talaria auf die Straße?

Nur mit einer Ausführung mit EU-Typgenehmigung, zum Beispiel L1e-B. Die Modelle in diesem Vergleich sind Off-Road-Ausführungen und ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) bestimmt.

### Passen Sur-Ron-Teile an eine Talaria?

Nur teilweise. Universelle Teile wie Gasgriffe oder bestimmte Controller passen an beide, etwa der Torp TC500. Akkus, Rahmenteile und Federelemente sind meist modellspezifisch.`
  }
];

export const FAQ: FAQItem[] = [
  {
    question: 'Sind Ihre E-Motos und Hochleistungs-Umbausätze für den öffentlichen Straßenverkehr (StVZO) zugelassen?',
    answer: 'Nein, E-Motos und Umbausätze mit mehr als 250 Watt oder Geschwindigkeiten über 25 km/h sind reine Offroad-Sportgeräte ohne Straßenzulassung. Der Betrieb ist ausschließlich auf abgesperrtem Privatgelände oder speziellen Rennstrecken gestattet. Einzige Ausnahme ist unser 250W Pedelec-Kit nach EN 15194, das zu Pedelec-konform nach EN 15194 im Straßenverkehr gefahren werden darf.'
  },
  {
    question: 'Warum bieten Sie weder PayPal noch direkte Kreditkarteneingabe an?',
    answer: 'High-Power E-Motos, Lithium-Traktionsbatterien nach ADR Klasse 9 und Motorsportkomponenten werden von Standard-US-Konsumenten-Gateways häufig wegen regulatorischer Pauschalklauseln blockiert. Wir setzen daher auf hochgradig sichere europäische Banküberweisung (SEPA Vorkasse / Instant), verifizierte Zahlarten wie Klarna, iDEAL, BLIK sowie Kryptowährungen mit 5% Direktrabatt.'
  },
  {
    question: 'Wie funktioniert der 5% Krypto-Rabatt (Bitcoin & USDT)?',
    answer: 'Wählen Sie im Bestellformular Krypto als Zahlungsmethode. Der Rabatt von 5% wird im Warenkorb und in der Proforma-Rechnung automatisch in Abzug gebracht. Nach Auftragserfassung erhalten Sie unsere offizielle Wallet-Adresse sowie den tagesaktuellen Wechselkurs zur unkomplizierten Überweisung.'
  },
  {
    question: 'Wie erfolgt der Versand von 72V Traktionsbatterien und Komplettfahrzeugen?',
    answer: 'Traktionsakkus über 100Wh werden gemäß internationalem Gefahrgutrecht ADR Klasse 9 (UN 3480/3481) in UN-geprüften Spezialverpackungen per Spedition versendet. Bei Komplettfahrzeugen erfolgt die Lieferung auf Palette mit Ladebordwand und vorheriger telefonischer Avisierung durch die Spedition.'
  },
  {
    question: 'Gibt es eine Garantie und wie sieht die Ersatzteilversorgung aus?',
    answer: 'Alle Artikel unterliegen der gesetzlichen zweijährigen Gewährleistung nach deutschem BGB. In unserem Werkstattstützpunkt in Freising bei München lagern wir alle wesentlichen Verschleißteile wie Sinus-Controller, Smart-BMS, HiGo-Kabelbäume, Hall-Sensoren und Display-Einheiten für rasche Reparaturen.'
  },
  {
    question: 'Kann ich als Händler oder Werkstatt zu Großhandelskonditionen (B2B) bestellen?',
    answer: 'Ja. Gewerbliche Zweiradwerkstätten, Fachhändler und Rennsport-Teams mit verifizierter USt-IdNr. können über unser B2B-Großhandelsportal gestaffelte Rabatte, Direktbelieferung per Spedition sowie Priority-Teileversorgung anfragen. Nach Prüfung der Gewerbeanmeldung schalten wir Ihren Händler-Zugang innerhalb von 24 Stunden frei.'
  }
];

// SEO keyword map per locale (source: docs/research/10-product-keyword-map.md + keyword-map-all-pages.csv, Semrush Dec 2026, KD ≤28).
// Locales without an entry fall back to the default metadata. Edit here, never in page files.
export const SEO = {
  home: {
    'de': {
      primary: 'e motorrad kaufen',
      secondary: ['elektro motorrad kaufen', 'elektromotorrad kaufen', 'elektromotorrad preis', 'e motorrad preis', 'elektro motorrad preis'],
      title: 'E-Motorrad kaufen – E-Motos & Umbausätze | E-MOTO EUROPE',
      description: 'E-Motorrad kaufen bei E-MOTO EUROPE: Elektro-Motorräder für Privatgelände und Rennstrecke, Umbausätze und Akkus. Versand EU-weit, 5% Krypto-Rabatt.'
    },
    'de-CH': {
      primary: 'e motorrad',
      secondary: ['elektromotorrad kaufen', 'elektro motorrad kaufen', 'e motorrad kaufen'],
      title: 'E-Motorrad – Elektro-Motorräder & Kits | E-MOTO EUROPE',
      description: 'E-Motorrad und Elektro-Motorrad kaufen: Offroad E-Motos, Umbausätze und Akkus mit Versand in die Schweiz. Ausschließlich für Privatgelände und Rennstrecken.'
    },
    'en': {
      primary: 'electric motorbike for sale',
      secondary: ['electric motorbike price', 'buy electric motorbike', 'cheap electric motorbike'],
      title: 'Electric Motorbike for Sale – E-Motos | E-MOTO EUROPE',
      description: 'Electric motorbike for sale: off-road e-motos for private land and race tracks, conversion kits and batteries. Shipped across the EU and to Switzerland.'
    },
    'fr': {
      primary: 'moto electrique',
      secondary: ['moto electrique pas cher', 'acheter moto electrique', 'acheter moto electrique adulte'],
      title: 'Moto électrique – E-motos tout-terrain | E-MOTO EUROPE',
      description: 'Moto électrique pas cher à acheter : e-motos tout-terrain pour terrain privé et circuit, kits de conversion et batteries. Livraison UE et Suisse.'
    },
    'it': {
      primary: 'moto elettrica prezzo',
      secondary: ['moto elettrica vendita', 'moto elettrica', 'moto elettrica economica'],
      title: 'Moto elettrica prezzo – E-moto off-road | E-MOTO EUROPE',
      description: 'Moto elettrica prezzo e vendita: e-moto off-road per terreni privati e piste, kit di conversione e batterie. Spedizione in tutta l\'UE e in Svizzera.'
    },
    'es': {
      primary: 'moto electrica precio',
      secondary: ['moto electrica venta', 'moto electrica oferta', 'moto electrica barata'],
      title: 'Moto eléctrica precio – E-motos off-road | E-MOTO EUROPE',
      description: 'Moto eléctrica precio, venta y ofertas: e-motos off-road para terreno privado y circuito, kits de conversión y baterías. Envío a la UE y Suiza.'
    },
    'nl': {
      primary: 'elektrische motor kopen',
      secondary: ['elektrische motor prijs', 'elektrische motor te koop', 'elektrische motor'],
      title: 'Elektrische motor kopen – E-moto\'s | E-MOTO EUROPE',
      description: 'Elektrische motor kopen: prijs en aanbod van offroad e-moto\'s voor privéterrein en circuit, ombouwsets en accu\'s. Verzending in de EU en Zwitserland.'
    },
    'pl': {
      primary: 'motor elektryczny cena',
      secondary: ['kup motor elektryczny', 'motor elektryczny sklep', 'motor elektryczny sprzedaż'],
      title: 'Motor elektryczny cena – e-moto offroad | E-MOTO EUROPE',
      description: 'Motor elektryczny cena i sprzedaż: motocykle offroad na teren prywatny i tor, zestawy konwersyjne i akumulatory. Wysyłka do UE i Szwajcarii.'
    },
    'pt': {
      primary: 'moto eletrica preço',
      secondary: ['comprar moto eletrica', 'moto eletrica venda', 'moto eletrica', 'mota eletrica', 'mota eletrica barata'],
      title: 'Moto elétrica preço – E-motos off-road | E-MOTO EUROPE',
      description: 'Moto elétrica preço e venda: e-motos off-road para terreno privado e pista, kits de conversão e baterias. Envio para toda a UE e a Suíça.'
    },
    'cs': {
      primary: 'elektromotorka',
      secondary: ['elektromotorka cena', 'koupit elektromotorka', 'elektromotorka prodej'],
      title: 'Elektromotorka – cena a prodej e-moto | E-MOTO EUROPE',
      description: 'Elektromotorka: cena a prodej offroad e-moto pro soukromé pozemky a závodní tratě, přestavbové sady a baterie. Doprava do celé EU a Švýcarska.'
    }
  },
  categories: {
    'komplette-e-motos': {
      'de': {
        primary: 'e dirt bike',
        secondary: ['e dirt bike kaufen', 'e motocross kaufen', 'e crossbike kaufen', 'elektro enduro kaufen', 'elektro motocross kaufen', 'elektro cross kaufen', 'e enduro', 'elektro crossmotorrad'],
        title: 'E-Dirt-Bike kaufen – E-Motocross & Enduro | E-MOTO EUROPE',
        description: 'E-Dirt-Bike und Elektro-Motocross kaufen: E-Enduros und Crossbikes ausschließlich für Privatgelände und Rennstrecken (Off-Road only). Nicht StVZO-zulässig.'
      },
      'de-CH': {
        primary: 'elektro dirt bike',
        secondary: ['elektro dirtbike', 'e motocross kaufen', 'elektro cross kaufen', 'elektro motocross kaufen', 'elektro dirt bike kaufen'],
        title: 'Elektro Dirt Bike – E-Motocross | E-MOTO EUROPE',
        description: 'Elektro Dirt Bike und E-Motocross kaufen: Offroad E-Motos ausschließlich für Privatgelände und Rennstrecken. Lieferung in die Schweiz per Spedition.'
      },
      'en': {
        primary: 'electric dirt bike for sale',
        secondary: ['e dirt bike for sale', 'electric motocross bike for sale', 'electric scrambler for sale', 'electric enduro bike for sale', 'cheap electric motocross bike', 'e dirt bike price', 'electric trail bike for sale', 'electric off road bike for sale'],
        title: 'Electric Dirt Bike for Sale – E-Motocross | E-MOTO EUROPE',
        description: 'Electric dirt bike for sale: e-motocross, enduro and trail bikes for private land and race tracks only (off-road only). Freight delivery across the EU.'
      },
      'fr': {
        primary: 'enduro electrique prix',
        secondary: ['moto cross electrique pas cher', 'acheter enduro electrique', 'enduro electrique pas cher', 'enduro electrique promo', 'enduro electrique en vente'],
        title: 'Enduro électrique prix – Moto cross | E-MOTO EUROPE',
        description: 'Enduro électrique : prix et achat de motos cross électriques pas cher, réservées au terrain privé et au circuit (off-road only). Livraison dans l\'UE.'
      },
      'it': {
        primary: 'moto cross elettrica adulti prezzo',
        secondary: ['moto cross elettrica prezzo', 'enduro elettrica prezzo', 'acquista moto cross elettrica adulti', 'moto cross elettrica adulti offerta', 'moto cross elettrica adulti in vendita'],
        title: 'Moto cross elettrica adulti prezzo | E-MOTO EUROPE',
        description: 'Moto cross elettrica per adulti: prezzi e offerte di enduro elettriche esclusivamente per terreni privati e piste (off-road only). Spedizione UE.'
      },
      'es': {
        primary: 'moto enduro electrica precio',
        secondary: ['moto electrica cross precio', 'moto cross electrica precio', 'comprar moto enduro electrica', 'moto enduro electrica oferta', 'moto enduro electrica en venta'],
        title: 'Moto enduro eléctrica precio | E-MOTO EUROPE',
        description: 'Moto enduro eléctrica: precio y ofertas de motos cross eléctricas solo para terreno privado y circuito (off-road only). Envío a la UE y Suiza.'
      },
      'nl': {
        primary: 'elektrische dirtbike',
        secondary: ['elektrische dirtbike kopen', 'elektrische crossmotor prijs', 'elektrische enduro te koop', 'elektrische offroad motor', 'elektrische motorcross kopen', 'elektrische crossmotor te koop'],
        title: 'Elektrische dirtbike kopen – Offroad e-moto | E-MOTO EUROPE',
        description: 'Elektrische dirtbike kopen: elektrische enduro te koop en offroad motoren, uitsluitend voor privéterrein en circuit (off-road only). Levering in de hele EU.'
      },
      'pl': {
        primary: 'elektryczny cross cena',
        secondary: ['kup elektryczny cross', 'elektryczny cross sklep', 'elektryczny cross sprzedaż', 'elektryczny cross promocja', 'zamów elektryczny cross'],
        title: 'Elektryczny cross cena – motocykle offroad | E-MOTO EUROPE',
        description: 'Elektryczny cross: cena i sprzedaż motocykli crossowych wyłącznie na teren prywatny i tor (off-road only). Wysyłka spedycją do całej UE.'
      },
      'cs': {
        primary: 'elektricke enduro',
        secondary: ['elektricke enduro cena', 'koupit elektricke enduro', 'elektricke enduro prodej', 'elektricke enduro akce', 'elektricke enduro e-shop'],
        title: 'Elektrické enduro – cena a prodej | E-MOTO EUROPE',
        description: 'Elektrické enduro a motokros: cena a prodej offroad e-moto výhradně pro soukromé pozemky a tratě (off-road only). Doprava spedicí po celé EU.'
      },
      'pt': {
        primary: 'motas elétricas preços',
        secondary: ['motas elétricas', 'motas elétricas baratas', 'motos elétricas portugal preços'],
        title: 'Motas elétricas preços – Off-road | E-MOTO EUROPE',
        description: 'Motas elétricas: preços de motos cross e enduro elétricas, exclusivamente para terreno privado e pista (off-road only). Envio por transportadora para a UE.'
      }
    },
    'e-bike-umbausaetze': {
      'de': {
        primary: 'e bike umbausatz mit akku',
        secondary: ['e bike umbausatz kaufen', 'e bike umbausatz mit akku kaufen', 'e bike umbausatz mit akku preis', 'e bike umbausatz mit akku günstig', 'e bike umbausatz mit akku angebot'],
        title: 'E-Bike Umbausatz mit Akku kaufen | E-MOTO EUROPE',
        description: 'E-Bike Umbausatz mit Akku kaufen: 250W Pedelec-Kits nach EN 15194 und Offroad-Umbausätze 1000–5000W (nur Privatgelände). Versand EU-weit.'
      },
      'en': {
        primary: 'ebike conversion kit for sale',
        secondary: ['cheap ebike conversion kit', 'buy ebike conversion kit', 'ebike conversion kit deal', 'buy ebike conversion kit online', 'ebike conversion kit dealer'],
        title: 'E-Bike Conversion Kit for Sale | E-MOTO EUROPE',
        description: 'E-bike conversion kit for sale: 250W pedelec kits to EN 15194 and 1000–5000W off-road kits for private land only. Shipped across the EU and Switzerland.'
      },
      'it': {
        primary: 'kit conversione bici elettrica prezzo',
        secondary: ['acquista kit conversione bici elettrica', 'kit conversione bici elettrica offerta', 'kit conversione bici elettrica in vendita', 'kit conversione bici elettrica online', 'rivenditore kit conversione bici elettrica'],
        title: 'Kit conversione bici elettrica prezzo | E-MOTO EUROPE',
        description: 'Kit conversione bici elettrica: prezzi di kit pedelec 250W conformi EN 15194 e kit off-road 1000–5000W solo per terreni privati. Spedizione UE.'
      },
      'nl': {
        primary: 'bafang ombouwset',
        secondary: ['voorwielmotor ombouwset', 'bafang middenmotor kopen', 'ombouwset elektrische fiets', 'bafang ombouwset kopen', 'bafang ombouwset prijs'],
        title: 'Bafang ombouwset – E-bike ombouwsets | E-MOTO EUROPE',
        description: 'Bafang ombouwset en ombouwset voor je elektrische fiets: 250W pedelec-kits (EN 15194) en offroad-kits tot 5000W voor privéterrein. Levering in de EU.'
      },
      'pl': {
        primary: 'bafang zestaw',
        secondary: ['bafang zestaw cena', 'kup bafang zestaw', 'bafang zestaw sklep', 'bafang zestaw sprzedaż', 'bafang zestaw promocja'],
        title: 'Bafang zestaw – zestawy konwersji e-bike | E-MOTO EUROPE',
        description: 'Bafang zestaw: zestawy konwersji pedelec 250 W (EN 15194) i zestawy offroad do 5000 W wyłącznie na teren prywatny. Wysyłka do całej UE.'
      },
      'de-CH': {
        // no Semrush keyword passes KD 1-28 / vol >= 10 here (checked 22 Dec 2026)
        title: 'E-Bike Umbausatz – Kits & Motoren | E-MOTO EUROPE',
        description: 'E-Bike Umbausätze und Motoren: 250-W-Pedelec-Kits nach EN 15194 und Offroad-Kits 1000–5000 W nur für Privatgelände. Lieferung in die Schweiz.'
      },
      'fr': {
        // no Semrush keyword passes KD 1-28 / vol >= 10 here (checked 22 Dec 2026)
        title: 'Kits de conversion vélo électrique | E-MOTO EUROPE',
        description: 'Kits de conversion pour vélo électrique : kits pedelec 250 W selon EN 15194 et kits off-road 1000–5000 W réservés au terrain privé. Livraison UE et Suisse.'
      },
      'es': {
        // no Semrush keyword passes KD 1-28 / vol >= 10 here (checked 22 Dec 2026)
        title: 'Kits de conversión e-bike – Motores | E-MOTO EUROPE',
        description: 'Kits de conversión para e-bike: kits pedelec de 250 W según EN 15194 y kits off-road de 1000–5000 W solo para terreno privado. Envío a la UE y Suiza.'
      },
      'pt': {
        // no Semrush keyword passes KD 1-28 / vol >= 10 here (checked 22 Dec 2026)
        title: 'Kits de conversão e-bike – Motores | E-MOTO EUROPE',
        description: 'Kits de conversão para bicicleta elétrica: kits pedelec de 250 W segundo EN 15194 e kits off-road de 1000–5000 W só para terreno privado. Envio UE.'
      },
      'cs': {
        primary: 'motorovy kit na kolo',
        secondary: [],
        title: 'Motorový kit na kolo – Přestavba | E-MOTO EUROPE',
        description: 'Motorový kit na kolo: pedelec sady 250 W podle EN 15194 a offroad sady 1000–5000 W pouze pro soukromé pozemky. Doprava do celé EU a Švýcarska.'
      }
    },
    'akkus-ladetechnik': {
      'de': {
        primary: 'e bike akku kaufen',
        secondary: ['e bike akku 36v', 'e bike akku 52v', 'e bike akku preis', 'e bike akku günstig', 'e bike akku angebot'],
        title: 'E-Bike Akku kaufen – 36V bis 72V | E-MOTO EUROPE',
        description: 'E-Bike Akku kaufen: 36V bis 72V Lithium-Akkus mit Smart-BMS. Traktionsakkus über 100Wh als Gefahrgut ADR Klasse 9 (UN 3480) per Spedition.'
      },
      'de-CH': {
        primary: 'e bike akku kaufen',
        secondary: ['e bike akku preis', 'e bike akku günstig', 'e bike akku angebot', 'e bike akku online bestellen', 'e bike akku händler'],
        title: 'E-Bike Akku kaufen – Akkus & Ladegeräte | E-MOTO EUROPE',
        description: 'E-Bike Akku kaufen: Lithium-Akkus und Ladegeräte für E-Bikes und E-Motos. Versand in die Schweiz gemäß ADR Klasse 9 (UN 3480 / UN 3481).'
      },
      'en': {
        primary: 'ebike battery for sale',
        secondary: ['cheap ebike battery', '72v battery price', 'buy ebike battery', 'ebike battery price', 'ebike battery deal'],
        title: 'E-Bike Battery for Sale – 36V to 72V | E-MOTO EUROPE',
        description: 'E-bike battery for sale: 36V to 72V lithium packs with smart BMS and chargers. Packs over 100Wh ship as ADR Class 9 dangerous goods (UN 3480).'
      },
      'fr': {
        primary: 'batterie velo electrique prix',
        secondary: ['acheter batterie velo electrique', 'batterie velo electrique pas cher', 'batterie velo electrique promo', 'batterie velo electrique en vente', 'commander batterie velo electrique'],
        title: 'Batterie vélo électrique prix – 36V à 72V | E-MOTO EUROPE',
        description: 'Batterie vélo électrique : prix des batteries lithium 36V à 72V avec BMS. Expédition en marchandise dangereuse ADR classe 9 (UN 3480).'
      },
      'it': {
        primary: 'batteria bici elettrica prezzo',
        secondary: ['acquista batteria bici elettrica', 'batteria bici elettrica offerta', 'batteria bici elettrica in vendita', 'batteria bici elettrica online', 'rivenditore batteria bici elettrica'],
        title: 'Batteria bici elettrica prezzo | E-MOTO EUROPE',
        description: 'Batteria bici elettrica: prezzi di batterie al litio da 36V a 72V con BMS smart. Spedizione come merce pericolosa ADR classe 9 (UN 3480).'
      },
      'es': {
        primary: 'comprar bateria bicicleta electrica',
        secondary: ['bateria bicicleta electrica precio', 'bateria bicicleta electrica oferta', 'bateria bicicleta electrica en venta', 'bateria bicicleta electrica online', 'distribuidor bateria bicicleta electrica'],
        title: 'Comprar batería bicicleta eléctrica | E-MOTO EUROPE',
        description: 'Comprar batería para bicicleta eléctrica: baterías de litio de 36V a 72V con BMS inteligente. Envío como mercancía peligrosa ADR clase 9 (UN 3480).'
      },
      'nl': {
        primary: 'accu elektrische fiets kopen',
        secondary: ['accu elektrische fiets prijs', 'accu elektrische fiets aanbieding', 'accu elektrische fiets kosten', 'accu elektrische fiets bestellen', 'accu elektrische fiets dealer'],
        title: 'Accu elektrische fiets kopen – 36V-72V | E-MOTO EUROPE',
        description: 'Accu elektrische fiets kopen: lithium-accu\'s van 36V tot 72V met smart BMS. Verzending als gevaarlijke stof ADR klasse 9 (UN 3480).'
      },
      'pl': {
        primary: 'bateria do roweru elektrycznego cena',
        secondary: ['kup bateria do roweru elektrycznego', 'bateria do roweru elektrycznego sklep', 'bateria do roweru elektrycznego sprzedaż', 'bateria do roweru elektrycznego promocja', 'zamów bateria do roweru elektrycznego'],
        title: 'Bateria do roweru elektrycznego cena | E-MOTO EUROPE',
        description: 'Bateria do roweru elektrycznego: ceny akumulatorów litowych od 36V do 72V ze smart BMS. Wysyłka jako towar niebezpieczny ADR klasa 9 (UN 3480).'
      },
      'pt': {
        // no Semrush keyword passes KD 1-28 / vol >= 10 here (checked 22 Dec 2026)
        title: 'Baterias e carregadores (ADR 9) | E-MOTO EUROPE',
        description: 'Baterias de lítio de 36 V a 72 V com BMS e carregadores rápidos. Transporte de mercadorias perigosas ADR classe 9 (UN 3480 / UN 3481) por transportadora.'
      },
      'cs': {
        primary: 'nabíječka na elektrokolo',
        secondary: [],
        title: 'Nabíječka na elektrokolo a baterie | E-MOTO EUROPE',
        description: 'Nabíječka na elektrokolo a lithiové baterie 36 V až 72 V s BMS. Přeprava nebezpečného zboží ADR třídy 9 (UN 3480 / UN 3481) spedicí po EU.'
      }
    },
    'komponenten-drivetrain': {
      'de': {
        primary: 'sur ron ersatzteile',
        secondary: ['sur ron ersatzteile kaufen', 'sur ron ersatzteile preis', 'sur ron ersatzteile günstig', 'sur ron ersatzteile angebot', 'sur ron ersatzteile online bestellen'],
        title: 'Sur-Ron Ersatzteile – Controller & Gasgriffe | E-MOTO EUROPE',
        description: 'Sur-Ron Ersatzteile kaufen: Controller, CNC-Gasgriffe, Drehmomentstützen und Kettenkits. Offroad- und Tuning-Teile, nicht zulässig im Geltungsbereich der StVZO.'
      },
      'de-CH': {
        // no Semrush keyword passes KD 1-28 / vol >= 10 here (checked 22 Dec 2026)
        title: 'Sur-Ron Teile – Controller & Gasgriffe | E-MOTO EUROPE',
        description: 'Sur-Ron Teile: programmierbarer Controller, Gasgriffe und CNC-Gasgriff für Offroad E-Motos, nur für Privatgelände und Rennstrecken. Versand in die Schweiz.'
      },
      'en': {
        primary: 'sur ron parts',
        secondary: [],
        title: 'Sur-Ron Parts – Controllers & Throttles | E-MOTO EUROPE',
        description: 'Sur Ron parts: programmable controller, throttles and a CNC throttle for off-road e-motos, for private land and race tracks only. Shipped to UK, EU and CH.'
      },
      'fr': {
        // no Semrush keyword passes KD 1-28 / vol >= 10 here (checked 22 Dec 2026)
        title: 'Pièces Sur-Ron – Contrôleur & gâchettes | E-MOTO EUROPE',
        description: 'Pièces Sur-Ron : contrôleur Sur-Ron programmable, poignées d’accélérateur et poignée CNC pour e-motos tout-terrain, réservées au terrain privé et au circuit.'
      },
      'it': {
        // no Semrush keyword passes KD 1-28 / vol >= 10 here (checked 22 Dec 2026)
        title: 'Ricambi Sur-Ron – Centralina e acceleratori | E-MOTO EUROPE',
        description: 'Ricambi Sur-Ron: centralina programmabile, acceleratori e acceleratore CNC per e-moto off-road, solo per terreni privati e piste. Spedizione UE e Svizzera.'
      },
      'es': {
        // no Semrush keyword passes KD 1-28 / vol >= 10 here (checked 22 Dec 2026)
        title: 'Recambios Sur-Ron – Controlador | E-MOTO EUROPE',
        description: 'Recambios Sur-Ron: controlador Sur-Ron programable, aceleradores y acelerador CNC para e-motos off-road, solo para terreno privado y circuito. Envío UE y Suiza.'
      },
      'pt': {
        // no Semrush keyword passes KD 1-28 / vol >= 10 here (checked 22 Dec 2026)
        title: 'Peças Sur-Ron – Controlador e acelerador | E-MOTO EUROPE',
        description: 'Peças Sur-Ron: controlador Sur-Ron programável, aceleradores e acelerador CNC para e-motos off-road, só para terreno privado e pista. Envio para a UE e Suíça.'
      },
      'nl': {
        // no Semrush keyword passes KD 1-28 / vol >= 10 here (checked 22 Dec 2026)
        title: 'Sur-Ron onderdelen – Controller & gas | E-MOTO EUROPE',
        description: 'Sur-Ron onderdelen: programmeerbare controller, gashendels en CNC-gashendel voor offroad e-moto’s, uitsluitend voor privéterrein en circuit. Levering EU.'
      },
      'pl': {
        // no Semrush keyword passes KD 1-28 / vol >= 10 here (checked 22 Dec 2026)
        title: 'Części Sur-Ron – Sterownik i manetki | E-MOTO EUROPE',
        description: 'Części Sur-Ron: programowalny sterownik Sur-Ron, manetki gazu i manetka CNC do e-motocykli offroad, wyłącznie na teren prywatny i tor. Wysyłka do całej UE.'
      },
      'cs': {
        // no Semrush keyword passes KD 1-28 / vol >= 10 here (checked 22 Dec 2026)
        title: 'Díly Sur-Ron – Řídicí jednotka a plyn | E-MOTO EUROPE',
        description: 'Díly Sur-Ron: programovatelná řídicí jednotka Sur-Ron, plynové rukojeti a CNC plyn pro offroad e-moto, pouze pro soukromé pozemky a tratě. Doprava po celé EU.'
      }
    },
    'sicherheitsausruestung': {
      'fr': {
        primary: 'equipement moto cross',
        secondary: ['equipement moto cross prix', 'acheter equipement moto cross', 'equipement moto cross pas cher', 'equipement moto cross promo', 'equipement moto cross en vente'],
        title: 'Équipement moto cross – Casques | E-MOTO EUROPE',
        description: 'Équipement moto cross : casques ECE 22.06, protections et accessoires pour e-motos tout-terrain. Livraison dans toute l\'Union européenne et en Suisse.'
      },
      'it': {
        primary: 'abbigliamento cross',
        secondary: ['abbigliamento cross prezzo', 'acquista abbigliamento cross', 'abbigliamento cross offerta', 'abbigliamento cross in vendita', 'abbigliamento cross online'],
        title: 'Abbigliamento cross – Caschi & protezioni | E-MOTO EUROPE',
        description: 'Abbigliamento cross: caschi ECE 22.06, protezioni e accessori per e-moto off-road. Spedizione in tutta l\'Unione europea e in Svizzera, tracciata.'
      },
      'nl': {
        primary: 'crosskleding',
        secondary: ['crosskleding kopen', 'crosskleding prijs', 'crosskleding aanbieding', 'crosskleding kosten', 'crosskleding bestellen'],
        title: 'Crosskleding – Helmen & bescherming | E-MOTO EUROPE',
        description: 'Crosskleding kopen: ECE 22.06 helmen, bodyprotectors en accessoires voor offroad e-moto\'s. Levering in de hele Europese Unie en in Zwitserland.'
      },
      'pt': {
        primary: 'equipamento motocross',
        secondary: ['equipamento motocross preço', 'comprar equipamento motocross', 'equipamento motocross à venda', 'equipamento motocross promoção', 'loja equipamento motocross'],
        title: 'Equipamento motocross – Capacetes | E-MOTO EUROPE',
        description: 'Equipamento motocross: capacetes ECE 22.06, proteções e acessórios para e-motos todo o terreno. Envio para toda a União Europeia e para a Suíça.'
      },
      'de': {
        primary: 'motocross bekleidung',
        secondary: ['leatt helmet motocross'],
        title: 'Motocross Bekleidung – Helme & Stiefel | E-MOTO EUROPE',
        description: 'Motocross Bekleidung und Schutz: Leatt Helmet Motocross, Fox- und Troy-Lee-Helme nach ECE 22.06, Alpinestars-Stiefel und Protektoren. Versand EU, CH & UK.'
      },
      'de-CH': {
        primary: 'motocross helm',
        secondary: ['motocross bekleidung'],
        title: 'Motocross Helm – Bekleidung & Schutz | E-MOTO EUROPE',
        description: 'Motocross Helm und Motocross Bekleidung: Helme von Fox, Leatt und Troy Lee Designs, Alpinestars-Stiefel, Protektoren und Handschuhe. Lieferung in die Schweiz.'
      },
      'en': {
        primary: 'motocross helmet',
        secondary: [],
        title: 'Motocross Helmet – Boots & Protection | E-MOTO EUROPE',
        description: 'Motocross helmet range: Fox, Leatt, Troy Lee Designs and iXS helmets, Alpinestars and Fox boots, body protectors, gloves and a neck brace. Ships to UK & EU.'
      },
      'es': {
        primary: 'casco motocross',
        secondary: ['botas motocross baratas'],
        title: 'Casco motocross – Botas y protecciones | E-MOTO EUROPE',
        description: 'Casco motocross de Fox, Leatt, Troy Lee e iXS, botas de motocross Alpinestars y Fox, protectores, guantes y collarín Leatt. Envío a la UE, Suiza y Reino Unido.'
      },
      'pl': {
        // no Semrush keyword passes KD 1-28 / vol >= 10 here (checked 22 Dec 2026)
        title: 'Kaski i odzież motocrossowa | E-MOTO EUROPE',
        description: 'Kaski motocrossowe Fox, Leatt, Troy Lee Designs i iXS, buty Alpinestars i Fox, ochraniacze, rękawice i kołnierz Leatt. Wysyłka do UE, Szwajcarii i UK.'
      },
      'cs': {
        // no Semrush keyword passes KD 1-28 / vol >= 10 here (checked 22 Dec 2026)
        title: 'Přilby a chrániče na motokros | E-MOTO EUROPE',
        description: 'Přilby na motokros Fox, Leatt, Troy Lee Designs a iXS, boty Alpinestars a Fox, chrániče těla, rukavice a límec Leatt. Doprava do EU, Švýcarska a UK.'
      }
    },
    'e-bikes-pedelecs': {
      'de': {
        primary: 'e bike angebot',
        secondary: ['e bike online shop', 'e bike günstig'],
        title: 'E-Bike Angebot – Pedelecs online kaufen | E-MOTO EUROPE',
        description: 'E-Bike Angebot im Online Shop: Pedelecs nach EN 15194 (250 W, 25 km/h) günstig ab 582 €, E-MTB, Trekking- und Falt-E-Bikes. Versand EU, Schweiz & UK.'
      },
      'de-CH': {
        primary: 'e bike online shop',
        secondary: ['e bike angebot', 'e bike händler'],
        title: 'E-Bike Online Shop – Pedelecs | E-MOTO EUROPE',
        description: 'E-Bike Online Shop für die Schweiz: Pedelecs nach EN 15194 (250 W, 25 km/h), E-MTB und Trekking-E-Bikes im Angebot ab 582 €. Lieferung in die Schweiz.'
      },
      'en': {
        primary: 'electric bike for sale',
        secondary: ['cheap electric bike'],
        title: 'Electric Bike for Sale – Pedelecs | E-MOTO EUROPE',
        description: 'Electric bike for sale: cheap electric bikes from €582, e-MTB, trekking and folding pedelecs (250 W, 25 km/h, EN 15194). Shipped to the UK, EU and Switzerland.'
      },
      'fr': {
        primary: 'velo electrique pas cher',
        secondary: ['velo electrique promo', 'velo electrique prix', 'acheter velo electrique'],
        title: 'Vélo électrique pas cher – Pedelecs | E-MOTO EUROPE',
        description: 'Vélo électrique pas cher : prix dès 582 €, VTT électriques, vélos de trekking et pliants (250 W, 25 km/h, EN 15194). Livraison UE, Suisse et Royaume-Uni.'
      },
      'it': {
        primary: 'bici elettrica vendita',
        secondary: ['bici elettrica prezzo', 'bici elettrica economica'],
        title: 'Bici elettrica vendita – Prezzi e offerte | E-MOTO EUROPE',
        description: 'Bici elettrica in vendita online: prezzi da 582 €, e-MTB, trekking e pieghevoli economiche (250 W, 25 km/h, EN 15194). Spedizione UE, Svizzera e Regno Unito.'
      },
      'es': {
        primary: 'comprar bicicleta electrica',
        secondary: ['bicicleta electrica barata', 'bicicleta electrica oferta'],
        title: 'Comprar bicicleta eléctrica – Ofertas | E-MOTO EUROPE',
        description: 'Comprar bicicleta eléctrica barata: ofertas desde 582 €, e-MTB, trekking y plegables (250 W, 25 km/h, EN 15194). Envío a la UE, Suiza y Reino Unido.'
      },
      'nl': {
        primary: 'beste koop elektrische fiets',
        secondary: ['elektrische fiets aanbieding', 'elektrische fiets onder 1000 euro'],
        title: 'Elektrische fiets beste koop – Aanbieding | E-MOTO EUROPE',
        description: 'Beste koop elektrische fiets: aanbieding vanaf 582 €, ook een elektrische fiets onder 1000 euro, e-MTB en vouwfietsen (250 W, 25 km/h). Levering EU, CH en VK.'
      },
      'pl': {
        primary: 'sklep rowery elektryczne',
        secondary: ['rower elektryczny promocja', 'rowery elektryczne promocja'],
        title: 'Sklep rowery elektryczne – Promocja | E-MOTO EUROPE',
        description: 'Sklep rowery elektryczne: rower elektryczny w promocji od 582 €, e-MTB, trekkingowe i składane (250 W, 25 km/h, EN 15194). Wysyłka do UE, Szwajcarii i UK.'
      },
      'pt': {
        primary: 'bicicleta eletrica preço',
        secondary: ['bicicleta eletrica', 'ebike', 'bicicleta eletrica promoção'],
        title: 'Bicicleta elétrica preço – Ebike | E-MOTO EUROPE',
        description: 'Bicicleta elétrica: preço desde 582 €, ebike de montanha, trekking e dobrável (250 W, 25 km/h, EN 15194). Envio para a UE, Suíça e Reino Unido.'
      },
      'cs': {
        primary: 'elektrokolo akce',
        secondary: [],
        title: 'Elektrokolo akce – Pedelecy online | E-MOTO EUROPE',
        description: 'Elektrokolo v akci od 582 €: horská, trekingová i skládací elektrokola (250 W, 25 km/h, EN 15194). Sleva 5 % při platbě kryptem, doprava do EU, CH a UK.'
      }
    }
  },
  posts: {
    'best-ebike-conversion-kit': {
      'de': {
        title: 'Best Ebike Conversion Kit: Umbausatz richtig wählen',
        description: 'Best Ebike Conversion Kit finden: Nabenmotor oder Mittelmotor, 250 W oder Offroad, Kits ab 482 €, Regeln in EU und UK und Lieferumfang im Vergleich.'
      },
      'de-CH': {
        title: 'Best Ebike Conversion Kit: Umbausatz richtig wählen',
        description: 'Best Ebike Conversion Kit finden: Nabenmotor oder Mittelmotor, 250 W oder Offroad, Kits ab 482 €, Regeln in EU und UK und Lieferumfang im Vergleich.'
      },
      'en': {
        title: 'Best Ebike Conversion Kit: Buy the Right Kit',
        description: 'Best ebike conversion kit: compare the best ebike conversion kits, hub or mid-drive, 250 W or off-road, from €482, with UK and EU rules.'
      },
      'fr': {
        title: 'Meilleur kit de conversion vélo électrique',
        description: 'Meilleur kit de conversion pour vélo électrique : moyeu ou central, 250 W ou tout-terrain, kits dès 482 €, règles UE et Royaume-Uni et contenu.'
      },
      'it': {
        title: 'Miglior kit di conversione e-bike: guida',
        description: 'Miglior kit di conversione per e-bike: mozzo o centrale, 250 W o off-road, kit da 482 €, regole UE e Regno Unito e contenuto a confronto.'
      },
      'es': {
        title: 'Mejor kit de conversión para e-bike: guía',
        description: 'Mejor kit de conversión para e-bike: buje o central, 250 W o todoterreno, kits desde 482 €, normas UE y Reino Unido y contenido comparado.'
      },
      'pt': {
        title: 'Melhor kit de conversão para e-bike: guia',
        description: 'Melhor kit de conversão para e-bike: cubo ou central, 250 W ou todo-o-terreno, kits desde 482 €, regras UE e Reino Unido e conteúdo comparado.'
      },
      'nl': {
        title: 'Beste e-bike ombouwset: zo kies je goed',
        description: 'Beste e-bike ombouwset: naaf of middenmotor, 250 W of offroad, sets vanaf € 482, regels in EU en VK en de inhoud vergeleken voor je koopt.'
      },
      'pl': {
        title: 'Najlepszy zestaw do przebudowy roweru',
        description: 'Najlepszy zestaw do przebudowy roweru: piasta czy centralny, 250 W czy off-road, zestawy od 482 €, zasady UE i UK oraz zawartość zestawu.'
      },
      'cs': {
        title: 'Nejlepší sada k přestavbě elektrokola',
        description: 'Nejlepší sada k přestavbě elektrokola: náboj nebo středový motor, 250 W či off-road, sady od 482 €, pravidla EU a UK a obsah balení.'
      }
    },
    'electric-dirt-bikes-for-sale': {
      'de': {
        title: 'Electric Dirt Bikes for sale: Modelle & Preise',
        description: 'Electric Dirt Bikes for sale: elektrische Dirtbikes von 3.350 € bis 7.820 €, Leistung, Akku und Gewicht im Vergleich. Nur für Privatgelände.'
      },
      'de-CH': {
        title: 'Electric Dirt Bikes for sale: Modelle & Preise',
        description: 'Electric Dirt Bikes for sale: elektrische Dirtbikes von 3.350 € bis 7.820 €, Leistung, Akku und Gewicht im Vergleich. Nur für Privatgelände.'
      },
      'en': {
        title: 'Electric Dirt Bikes for Sale: Best Picks & Prices',
        description: 'Electric dirt bikes for sale from €3,350 to €7,820: top rated electric dirt bikes compared on power, battery and weight, UK rules. Off-road only.'
      },
      'fr': {
        title: 'Motos cross électriques à vendre : prix et choix',
        description: 'Motos cross électriques à vendre de 3 350 € à 7 820 € : puissance, batterie et poids comparés, règles UK et transport ADR 9. Tout-terrain seulement.'
      },
      'it': {
        title: 'Moto da cross elettriche in vendita: prezzi',
        description: 'Moto da cross elettriche in vendita: moto cross elettrica prezzi da 3.350 € a 7.820 €, potenza, batteria e peso a confronto. Solo fuoristrada.'
      },
      'es': {
        title: 'Motos de cross eléctricas en venta: precios',
        description: 'Motos de cross eléctricas en venta de 3.350 € a 7.820 €: potencia, batería y peso comparados, normas UK y envío ADR 9. Solo todoterreno.'
      },
      'pt': {
        title: 'Motos de cross elétricas à venda: preços',
        description: 'Motos de cross elétricas à venda de 3.350 € a 7.820 €: potência, bateria e peso comparados, regras UK e envio ADR 9. Só todo-o-terreno.'
      },
      'nl': {
        title: 'Elektrische crossmotor kopen: modellen en prijzen',
        description: 'Elektrische crossmotor kopen: crossmotor elektrisch van € 3.350 tot € 7.820, vermogen, accu en gewicht vergeleken, ADR 9-verzending. Alleen offroad.'
      },
      'pl': {
        title: 'Elektryczne motocrossy na sprzedaż: ceny',
        description: 'Elektryczne motocrossy na sprzedaż od 3 350 € do 7 820 €: moc, bateria i waga w porównaniu, zasady UK i transport ADR 9. Tylko off-road.'
      },
      'cs': {
        title: 'Elektrické motokrosy na prodej: ceny a modely',
        description: 'Elektrické motokrosy na prodej od 3 350 € do 7 820 €: výkon, baterie a hmotnost ve srovnání, pravidla UK a přeprava ADR 9. Jen off-road.'
      }
    },
    'e-bikes-online-kaufen': {
      'de': {
        title: 'E-Bikes online kaufen: Günstig & sicher bestellen',
        description: 'E-Bikes online kaufen: günstige gute E-Bikes ab 582 €, Akku, Lieferung per Spedition, Widerruf und Zahlarten erklärt, mit 5 % Krypto-Rabatt.'
      },
      'de-CH': {
        title: 'E-Bikes online kaufen: Günstig & sicher bestellen',
        description: 'E-Bikes online kaufen: günstige gute E-Bikes ab 582 €, Akku, Lieferung per Spedition, Widerruf und Zahlarten erklärt, mit 5 % Krypto-Rabatt.'
      },
      'en': {
        title: 'Buy E-Bikes Online: Order Cheaply and Safely',
        description: 'Buy e-bikes online: prices from €582, battery, freight delivery, withdrawal and payment methods explained, with a 5% crypto discount and a buying check.'
      },
      'fr': {
        title: 'Acheter des vélos électriques en ligne : le guide',
        description: 'Acheter des vélos électriques en ligne : prix dès 582 €, batterie, livraison, rétractation et paiements expliqués, avec 5 % de remise crypto.'
      },
      'it': {
        title: 'Comprare e-bike online: ordinare bene e sicuri',
        description: 'Comprare e-bike online: prezzi da 582 €, batteria, consegna, recesso e pagamenti spiegati, con 5 % di sconto cripto e controllo acquisto.'
      },
      'es': {
        title: 'Comprar e-bikes online: barato y con seguridad',
        description: 'Comprar e-bikes online: precios desde 582 €, batería, entrega, desistimiento y pagos explicados, con 5 % de descuento cripto y lista de comprobación.'
      },
      'pt': {
        title: 'Comprar e-bikes online: barato e com segurança',
        description: 'Comprar e-bikes online: preços desde 582 €, bateria, entrega, livre resolução e pagamentos explicados, com 5 % de desconto cripto e lista de verificação.'
      },
      'nl': {
        title: 'E-bikes online kopen: goedkoop en veilig bestellen',
        description: 'E-bikes online kopen: prijzen vanaf € 582, accu, levering, herroeping en betaalmethoden uitgelegd, met 5% cryptokorting en aankoopcheck.'
      },
      'pl': {
        title: 'Kupić rowery elektryczne online: tanio i pewnie',
        description: 'Kupić rowery elektryczne online: ceny od 582 €, bateria, dostawa, odstąpienie i płatności wyjaśnione, z 5 % rabatu krypto i kontrolą zakupu.'
      },
      'cs': {
        title: 'Koupit elektrokola online: levně a bezpečně',
        description: 'Koupit elektrokola online: ceny od 582 €, baterie, doručení, odstoupení a platby vysvětleny, se slevou 5 % za krypto a kontrolou koupě.'
      }
    },
    'e-bike-motor-kaufen-mittelmotor': {
      'de': {
        title: 'E-Bike Motor kaufen: Mittelmotor-Guide mit Preisen',
        description: 'E-Bike Motor kaufen: Mittelmotor, Nabenmotor oder Umbausatz? E-Bikes mit Mittelmotor und Bafang-Kits ab 482 € im Vergleich, mit Pedelec-Regeln.'
      },
      'de-CH': {
        title: 'E-Bike Motor kaufen: Mittelmotor-Guide mit Preisen',
        description: 'E-Bike Motor kaufen: Mittelmotor, Nabenmotor oder Umbausatz? E-Bikes mit Mittelmotor und Bafang-Kits ab 482 € im Vergleich, mit Pedelec-Regeln.'
      },
      'en': {
        title: 'Buy an E-Bike Motor: Mid-Drive Guide with Prices',
        description: 'Buy an e-bike motor: mid-drive, hub motor or conversion kit? Bafang kits from €482, pedelec rules and ready-made e-bikes with Bosch CX compared.'
      },
      'fr': {
        title: 'Acheter un moteur de vélo électrique : guide et prix',
        description: 'Acheter un moteur de vélo électrique : central, moyeu ou kit ? Kits Bafang dès 482 €, règles pedelec et vélos complets avec Bosch CX comparés.'
      },
      'it': {
        title: 'Comprare un motore per e-bike: guida e prezzi',
        description: 'Comprare un motore per e-bike: centrale, al mozzo o kit? Kit Bafang da 482 €, regole pedelec e bici complete con Bosch CX a confronto.'
      },
      'es': {
        title: 'Comprar un motor de e-bike: guía y precios',
        description: 'Comprar un motor de e-bike: ¿central, de buje o kit? Kits Bafang desde 482 €, normas pedelec y bicis completas con Bosch CX comparadas.'
      },
      'pt': {
        title: 'Comprar um motor de e-bike: guia e preços',
        description: 'Comprar um motor de e-bike: central, de cubo ou kit? Kits Bafang desde 482 €, regras pedelec e bicicletas completas com Bosch CX comparadas.'
      },
      'nl': {
        title: 'E-bike motor kopen: middenmotorgids met prijzen',
        description: 'E-bike motor kopen: middenmotor, naafmotor of ombouwset? Bafang-sets vanaf € 482, pedelecregels en complete e-bikes met Bosch CX vergeleken.'
      },
      'pl': {
        title: 'Kup silnik do e-bike: centralny, piasta i ceny',
        description: 'Kup silnik do roweru elektrycznego: centralny, w piaście czy zestaw? Zestawy Bafang od 482 €, zasady pedelec i gotowe rowery z Bosch CX.'
      },
      'cs': {
        title: 'Koupit motor na elektrokolo: průvodce a ceny',
        description: 'Koupit motor na elektrokolo: středový, v náboji, nebo sada? Sady Bafang od 482 €, pravidla pedelec a hotová elektrokola s Bosch CX.'
      }
    },
    'pedelec-s-kaufen-s-pedelec-45-kmh': {
      'de': {
        title: 'Pedelec S kaufen: S-Pedelec 45 km/h Regeln & Tipps',
        description: 'Pedelec S kaufen: Regeln für S-Pedelec 45 km/h, Kosten mit Kennzeichen und Helm. Wer ein S-Pedelec kaufen will, findet starke 25-km/h-Alternativen.'
      },
      'de-CH': {
        title: 'Pedelec S kaufen: S-Pedelec 45 km/h Regeln & Tipps',
        description: 'Pedelec S kaufen: Regeln für S-Pedelec 45 km/h, Kosten mit Kennzeichen und Helm. Wer ein S-Pedelec kaufen will, findet starke 25-km/h-Alternativen.'
      },
      'en': {
        title: 'Buy a Pedelec S: S-Pedelec 45 km/h Rules and Tips',
        description: 'Buy a Pedelec S: what applies to an S-pedelec at 45 km/h, which costs come on top and which powerful 25 km/h pedelecs in the catalogue are the alternative.'
      },
      'fr': {
        title: 'Acheter un Pedelec S : S-Pedelec 45 km/h, règles',
        description: 'Acheter un Pedelec S : ce qui vaut pour un S-Pedelec à 45 km/h, quels coûts s\'ajoutent et quels pedelecs puissants à 25 km/h du catalogue sont l\'alternative.'
      },
      'it': {
        title: 'Comprare un Pedelec S: S-Pedelec 45 km/h, regole',
        description: 'Comprare un Pedelec S: cosa vale per un S-Pedelec a 45 km/h, quali costi si aggiungono e quali pedelec potenti a 25 km/h del catalogo sono l\'alternativa.'
      },
      'es': {
        title: 'Comprar Pedelec S: S-Pedelec 45 km/h y normas',
        description: 'Comprar un Pedelec S: qué rige para un S-Pedelec de 45 km/h, qué costes se suman y qué pedelecs potentes de 25 km/h del catálogo son la alternativa.'
      },
      'pt': {
        title: 'Comprar Pedelec S: S-Pedelec 45 km/h e regras',
        description: 'Comprar uma Pedelec S: o que vale para uma S-Pedelec de 45 km/h, que custos se somam e que pedelecs potentes de 25 km/h do catálogo são a alternativa.'
      },
      'nl': {
        title: 'Pedelec S kopen: S-pedelec 45 km/h, regels en tips',
        description: 'Een Pedelec S kopen: wat geldt voor een S-pedelec van 45 km/h, welke kosten erbij komen en welke 25 km/h-pedelecs in de catalogus het alternatief zijn.'
      },
      'pl': {
        title: 'Kup Pedelec S: S-pedelec 45 km/h, zasady i porady',
        description: 'Kup Pedelec S: co obowiązuje S-pedelec 45 km/h, jakie koszty dochodzą i które mocne pedelece 25 km/h z katalogu są alternatywą.'
      },
      'cs': {
        title: 'Koupit Pedelec S: S-pedelec 45 km/h, pravidla',
        description: 'Koupit Pedelec S: co platí pro S-pedelec na 45 km/h, jaké náklady přibydou a které silné pedelecy 25 km/h z katalogu jsou alternativou.'
      }
    },
    'fiido-c11-strassenzulassung': {
      'de': {
        title: 'Fiido C11 Straßenzulassung: Fakten vor dem Kauf',
        description: 'Fiido C11 Straßenzulassung: Was das Pedelec-Recht verlangt, wie du 250 W und 25 km/h prüfst, plus ENGWE EP2 Pro und Fiido X 2025 im Katalogcheck.'
      },
      'de-CH': {
        title: 'Fiido C11 Strassenzulassung: Fakten vor dem Kauf',
        description: 'Fiido C11 Strassenzulassung: Was das Pedelec-Recht verlangt, wie du 250 W und 25 km/h prüfst, plus ENGWE EP2 Pro und Fiido X 2025 im Katalogcheck.'
      },
      'en': {
        title: 'Fiido C11 Road Legality: Facts Before You Buy',
        description: 'Fiido C11 road legality in Germany: what pedelec law requires, how to check 250 W and 25 km/h, and where Fiido and ENGWE stand in the catalogue.'
      },
      'fr': {
        title: 'Fiido C11 homologation routière : faits avant achat',
        description: 'Fiido C11 homologation routière : ce que exige le droit des pedelecs, comment vérifier 250 W et 25 km/h et où se situent Fiido et ENGWE au catalogue.'
      },
      'it': {
        title: 'Fiido C11 omologazione stradale: fatti prima di comprare',
        description: 'Fiido C11 omologazione stradale: cosa richiede il diritto dei pedelec, come verificare 250 W e 25 km/h e dove stanno Fiido ed ENGWE nel catalogo.'
      },
      'es': {
        title: 'Fiido C11 homologación vial: datos antes de comprar',
        description: 'Fiido C11 homologación vial: qué exige el derecho de los pedelec, cómo comprobar 250 W y 25 km/h y dónde están Fiido y ENGWE en el catálogo.'
      },
      'pt': {
        title: 'Fiido C11 homologação rodoviária: factos antes de comprar',
        description: 'Fiido C11 homologação rodoviária: o que exige o direito dos pedelec, como verificar 250 W e 25 km/h e onde estão Fiido e ENGWE no catálogo.'
      },
      'nl': {
        title: 'Fiido C11 wegtoelating: feiten voor je koopt',
        description: 'Fiido C11 wegtoelating: wat het pedelecrecht eist, hoe je 250 W en 25 km/h controleert en waar Fiido en ENGWE in de catalogus staan.'
      },
      'pl': {
        title: 'Fiido C11 homologacja drogowa: fakty przed zakupem',
        description: 'Fiido C11 homologacja drogowa: czego wymaga prawo o pedelecach, jak sprawdzić 250 W i 25 km/h i gdzie w katalogu stoją Fiido i ENGWE.'
      },
      'cs': {
        title: 'Fiido C11 silniční homologace: fakta před koupí',
        description: 'Fiido C11 silniční homologace: co vyžaduje právo pro pedelecy, jak ověřit 250 W a 25 km/h a kde jsou Fiido a ENGWE v katalogu.'
      }
    },
    'specialized-turbo-levo-alloy-kaufen': {
      'de': {
        title: 'Specialized Turbo Levo Alloy kaufen: Preise & Tipps',
        description: 'Specialized Turbo Levo Alloy kaufen: Turbo Levo ab 4.500 €, Levo SL, Specialized Turbo Kenevo und Tero X6 eingeordnet, Alternativen und 5 % Rabatt.'
      },
      'de-CH': {
        title: 'Specialized Turbo Levo Alloy kaufen: Preise & Tipps',
        description: 'Specialized Turbo Levo Alloy kaufen: Turbo Levo ab 4.500 €, Levo SL, Specialized Turbo Kenevo und Tero X6 eingeordnet, Alternativen und 5 % Rabatt.'
      },
      'en': {
        title: 'Buy Specialized Turbo Levo Alloy: Prices and Tips',
        description: 'Buy a Specialized Turbo Levo Alloy: Turbo Levo from €4,500 in the catalogue, plus Levo SL, alternatives from Trek, Canyon and Cube and a 5% crypto discount.'
      },
      'fr': {
        title: 'Acheter Specialized Turbo Levo Alloy : prix et conseils',
        description: 'Acheter un Specialized Turbo Levo Alloy : Turbo Levo dès 4 500 € au catalogue, plus Levo SL, alternatives Trek, Canyon et Cube et remise crypto de 5 %.'
      },
      'it': {
        title: 'Comprare Specialized Turbo Levo Alloy: prezzi e consigli',
        description: 'Comprare una Specialized Turbo Levo Alloy: Turbo Levo da 4.500 € nel catalogo, più Levo SL, alternative Trek, Canyon e Cube e sconto cripto del 5 %.'
      },
      'es': {
        title: 'Comprar Specialized Turbo Levo Alloy: precios y consejos',
        description: 'Comprar una Specialized Turbo Levo Alloy: Turbo Levo desde 4.500 € en el catálogo, más Levo SL, alternativas Trek, Canyon y Cube y 5 % de descuento cripto.'
      },
      'pt': {
        title: 'Comprar Specialized Turbo Levo Alloy: preços e dicas',
        description: 'Comprar uma Specialized Turbo Levo Alloy: Turbo Levo desde 4.500 € no catálogo, mais Levo SL, alternativas Trek, Canyon e Cube e desconto cripto de 5 %.'
      },
      'nl': {
        title: 'Specialized Turbo Levo Alloy kopen: prijzen en tips',
        description: 'Een Specialized Turbo Levo Alloy kopen: Turbo Levo vanaf € 4.500 in de catalogus, plus Levo SL, alternatieven van Trek, Canyon en Cube en 5% cryptokorting.'
      },
      'pl': {
        title: 'Kup Specialized Turbo Levo Alloy: ceny i porady',
        description: 'Kup Specialized Turbo Levo Alloy: Turbo Levo od 4 500 € w katalogu, plus Levo SL, alternatywy Trek, Canyon i Cube oraz 5% rabatu krypto.'
      },
      'cs': {
        title: 'Koupit Specialized Turbo Levo Alloy: ceny a tipy',
        description: 'Koupit Specialized Turbo Levo Alloy: Turbo Levo od 4 500 € v katalogu, plus Levo SL, alternativy Trek, Canyon a Cube a 5% sleva za krypto.'
      }
    },
    'ktm-e-bikes-kaufen': {
      'de': {
        title: 'KTM E-Bikes kaufen: Modelle, Preise & Alternativen',
        description: 'KTM E-Bikes kaufen: KTM Macina für 4.599 €, dazu Kalkhoff E-Bike kaufen, Giant und Cube im Preisvergleich mit Akku-Tipps und 5 % Krypto-Rabatt.'
      },
      'de-CH': {
        title: 'KTM E-Bikes kaufen: Modelle, Preise & Alternativen',
        description: 'KTM E-Bikes kaufen: KTM Macina für 4.599 €, dazu Kalkhoff E-Bike kaufen, Giant und Cube im Preisvergleich mit Akku-Tipps und 5 % Krypto-Rabatt.'
      },
      'en': {
        title: 'Buy KTM E-Bikes: Models, Prices and Alternatives',
        description: 'Buy KTM e-bikes: the KTM Macina at €4,599 in the catalogue, plus Kalkhoff, Giant and Cube compared by price, with battery tips and a 5% crypto discount.'
      },
      'fr': {
        title: 'Acheter des vélos électriques KTM : prix et alternatives',
        description: 'Acheter des vélos électriques KTM : le KTM Macina à 4 599 € au catalogue, plus Kalkhoff, Giant et Cube comparés, avec conseils batterie et remise crypto de 5 %.'
      },
      'it': {
        title: 'Comprare e-bike KTM: modelli, prezzi e alternative',
        description: 'Comprare e-bike KTM: la KTM Macina a 4.599 € nel catalogo, più Kalkhoff, Giant e Cube a confronto di prezzo, con consigli sulla batteria e sconto cripto 5 %.'
      },
      'es': {
        title: 'Comprar e-bikes KTM: modelos, precios y alternativas',
        description: 'Comprar e-bikes KTM: la KTM Macina por 4.599 € en el catálogo, más Kalkhoff, Giant y Cube por precio, con consejos de batería y 5 % de descuento cripto.'
      },
      'pt': {
        title: 'Comprar e-bikes KTM: modelos, preços e alternativas',
        description: 'Comprar e-bikes KTM: a KTM Macina por 4.599 € no catálogo, mais Kalkhoff, Giant e Cube comparadas por preço, com dicas de bateria e desconto cripto de 5 %.'
      },
      'nl': {
        title: 'KTM e-bikes kopen: modellen, prijzen en alternatieven',
        description: 'KTM e-bikes kopen: de KTM Macina voor € 4.599 in de catalogus, plus Kalkhoff, Giant en Cube vergeleken op prijs, met accu-tips en 5% cryptokorting.'
      },
      'pl': {
        title: 'Kup rowery elektryczne KTM: modele, ceny, alternatywy',
        description: 'Kup rowery elektryczne KTM: KTM Macina za 4 599 € w katalogu, plus Kalkhoff, Giant i Cube w porównaniu cen, z poradami o baterii i 5% rabatu krypto.'
      },
      'cs': {
        title: 'Koupit elektrokola KTM: modely, ceny a alternativy',
        description: 'Koupit elektrokola KTM: KTM Macina za 4 599 € v katalogu, plus Kalkhoff, Giant a Cube ve srovnání cen, s tipy k baterii a 5% slevou za krypto.'
      }
    },
    'cube-light-e-mtb-kaufen': {
      'de': {
        title: 'Cube Light E-MTB kaufen: Modelle, Preise, Ladegerät',
        description: 'Cube Light E-MTB kaufen: vier Cube E-Bikes MTB ab 2.379 € mit Bosch CX im Vergleich, dazu Cube E-Bike Ladegerät, Gewicht und 5 % Krypto-Rabatt.'
      },
      'de-CH': {
        title: 'Cube Light E-MTB kaufen: Modelle, Preise, Ladegerät',
        description: 'Cube Light E-MTB kaufen: vier Cube E-Bikes MTB ab 2.379 € mit Bosch CX im Vergleich, dazu Cube E-Bike Ladegerät, Gewicht und 5 % Krypto-Rabatt.'
      },
      'en': {
        title: 'Buy Cube Light e-MTB: Models, Prices, Charger',
        description: 'Buy a Cube Light e-MTB: four Cube e-MTBs from €2,379 with Bosch CX compared by catalogue data, plus weight, charger notes and a 5% crypto discount.'
      },
      'fr': {
        title: 'Acheter Cube Light VTT électrique : modèles et prix',
        description: 'Acheter un Cube Light VTT électrique : quatre VTT Cube dès 2 379 € avec Bosch CX comparés au catalogue, avec poids, chargeur et remise crypto de 5 %.'
      },
      'it': {
        title: 'Comprare Cube Light e-MTB: modelli, prezzi',
        description: 'Comprare una Cube Light e-MTB: quattro e-MTB Cube da 2.379 € con Bosch CX a confronto nel catalogo, con peso, caricabatterie e sconto cripto del 5 %.'
      },
      'es': {
        title: 'Comprar Cube Light e-MTB: modelos y precios',
        description: 'Comprar una Cube Light e-MTB: cuatro e-MTB Cube desde 2.379 € con Bosch CX comparadas según el catálogo, con peso, cargador y 5 % de descuento cripto.'
      },
      'pt': {
        title: 'Comprar Cube Light e-MTB: modelos e preços',
        description: 'Comprar uma Cube Light e-MTB: quatro e-MTB Cube desde 2.379 € com Bosch CX comparadas segundo o catálogo, com peso, carregador e desconto cripto de 5 %.'
      },
      'nl': {
        title: 'Cube Light e-MTB kopen: modellen en prijzen',
        description: 'Een Cube Light e-MTB kopen: vier Cube e-MTB\'s vanaf € 2.379 met Bosch CX vergeleken volgens de catalogus, met gewicht, lader en 5% cryptokorting.'
      },
      'pl': {
        title: 'Kup Cube Light e-MTB: modele, ceny, ładowarka',
        description: 'Kup Cube Light e-MTB: cztery e-MTB Cube od 2 379 € z Bosch CX w porównaniu katalogowym, z wagą, wskazówkami o ładowarce i 5% rabatu krypto.'
      },
      'cs': {
        title: 'Koupit Cube Light e-MTB: modely, ceny, nabíječka',
        description: 'Koupit Cube Light e-MTB: čtyři e-MTB Cube od 2 379 € s Bosch CX v katalogovém srovnání, s hmotností, tipy k nabíječce a 5% slevou za krypto.'
      }
    },
    'e-bike-lastenraeder-kaufen': {
      'de': {
        title: 'E-Bike Lastenräder kaufen: Modelle & Preise im Vergleich',
        description: 'E-Bike Lastenräder kaufen: fünf Modelle von 1.699 € bis 4.974 € im Vergleich. Lastenrad kaufen mit Tipps zu Zuladung, Hund und 5 % Krypto-Rabatt.'
      },
      'de-CH': {
        title: 'E-Bike Lastenräder kaufen: Modelle & Preise im Vergleich',
        description: 'E-Bike Lastenräder kaufen: fünf Modelle von 1.699 € bis 4.974 € im Vergleich. Lastenrad kaufen mit Tipps zu Zuladung, Hund und 5 % Krypto-Rabatt.'
      },
      'en': {
        title: 'Buy E-Bike Cargo Bikes: Models and Prices Compared',
        description: 'Buy e-bike cargo bikes: five models from €1,699 to €4,974 compared by catalogue data, with motor, weight, notes on dogs and a 5% crypto discount.'
      },
      'fr': {
        title: 'Acheter des vélos cargo électriques : comparatif',
        description: 'Acheter des vélos cargo électriques : cinq modèles de 1 699 € à 4 974 € comparés avec moteur, poids, conseils pour chiens et remise crypto de 5 %.'
      },
      'it': {
        title: 'Comprare cargo bike elettriche: modelli e prezzi',
        description: 'Comprare cargo bike elettriche: cinque modelli da 1.699 € a 4.974 € a confronto con motore, peso, consigli per cani e sconto cripto del 5 %.'
      },
      'es': {
        title: 'Comprar bicicletas de carga eléctricas: comparativa',
        description: 'Comprar bicicletas de carga eléctricas: cinco modelos de 1.699 € a 4.974 € comparados con motor, peso, consejos para perros y 5 % de descuento cripto.'
      },
      'pt': {
        title: 'Comprar bicicletas de carga elétricas: comparação',
        description: 'Comprar bicicletas de carga elétricas: cinco modelos de 1.699 € a 4.974 € comparados com motor, peso, dicas para cães e desconto cripto de 5 %.'
      },
      'nl': {
        title: 'Elektrische lastenfietsen kopen: modellen en prijzen',
        description: 'Elektrische lastenfietsen kopen: vijf modellen van € 1.699 tot € 4.974 vergeleken met motor, gewicht, tips voor honden en 5% cryptokorting.'
      },
      'pl': {
        title: 'Elektryczne rowery cargo: modele i ceny w porównaniu',
        description: 'Elektryczne rowery cargo: pięć modeli od 1 699 € do 4 974 € w porównaniu z silnikiem, wagą, wskazówkami dla psów i 5% rabatu krypto.'
      },
      'cs': {
        title: 'Elektrická nákladní kola koupit: modely a ceny',
        description: 'Elektrická nákladní kola koupit: pět modelů od 1 699 € do 4 974 € porovnáno s motorem, hmotností, tipy pro psy a 5% slevou za krypto.'
      }
    },
    'kinder-elektro-motorrad-kaufen': {
      'de': {
        title: 'Kinder Elektro Motorrad kaufen: Kaufberatung & Preise',
        description: 'Kinder Elektro Motorrad kaufen: Hyper Bee Kids für 3.568 € im Datencheck, Elektro Motorrad Kinder ab 8 Jahre, Sicherheit und Off-Road-Hinweis.'
      },
      'de-CH': {
        title: 'Kinder Elektro Motorrad kaufen: Kaufberatung & Preise',
        description: 'Kinder Elektro Motorrad kaufen: Hyper Bee Kids für 3.568 € im Datencheck, Elektro Motorrad Kinder ab 8 Jahre, Sicherheit und Off-Road-Hinweis.'
      },
      'en': {
        title: 'Buy a Kids Electric Motorcycle: Guide and Prices',
        description: 'Buy a kids electric motorcycle: Sur-Ron Hyper Bee Kids for €3,568 in a data check, with weight, battery, safety, off-road notice and 5% crypto discount.'
      },
      'fr': {
        title: 'Acheter une moto électrique enfant : guide et prix',
        description: 'Acheter une moto électrique pour enfant : la Sur-Ron Hyper Bee Kids à 3 568 € en détail, avec poids, batterie, sécurité, mention off-road et remise crypto 5 %.'
      },
      'it': {
        title: 'Comprare moto elettrica per bambini: guida e prezzi',
        description: 'Comprare una moto elettrica per bambini: la Sur-Ron Hyper Bee Kids a 3.568 € nel dettaglio, con peso, batteria, sicurezza, avviso off-road e sconto cripto 5 %.'
      },
      'es': {
        title: 'Comprar moto eléctrica para niños: guía y precios',
        description: 'Comprar una moto eléctrica para niños: la Sur-Ron Hyper Bee Kids por 3.568 € al detalle, con peso, batería, seguridad, aviso off-road y 5 % de descuento cripto.'
      },
      'pt': {
        title: 'Comprar mota elétrica para crianças: guia e preços',
        description: 'Comprar uma mota elétrica para crianças: a Sur-Ron Hyper Bee Kids por 3.568 € em detalhe, com peso, bateria, segurança, aviso off-road e desconto cripto de 5 %.'
      },
      'nl': {
        title: 'Elektrische motor voor kinderen kopen: gids en prijzen',
        description: 'Elektrische motor voor kinderen kopen: de Sur-Ron Hyper Bee Kids voor € 3.568 onder de loep, met gewicht, accu, veiligheid, off-road-info en 5% cryptokorting.'
      },
      'pl': {
        title: 'Elektryczny motocykl dla dzieci: poradnik i ceny',
        description: 'Kup elektryczny motocykl dla dzieci: Sur-Ron Hyper Bee Kids za 3.568 € w szczegółach, z wagą, baterią, bezpieczeństwem, uwagą off-road i 5% rabatu krypto.'
      },
      'cs': {
        title: 'Dětská elektrická motorka koupit: průvodce a ceny',
        description: 'Koupit dětskou elektrickou motorku: Sur-Ron Hyper Bee Kids za 3.568 € podrobně, s hmotností, baterií, bezpečností, upozorněním off-road a 5% slevou za krypto.'
      }
    },
    'klapp-e-bike-kaufen': {
      'de': {
        title: 'Klapp E-Bike kaufen: Klapprad & Fatbike im Vergleich',
        description: 'Klapp E-Bike kaufen: Klappräder ab 582 €, Klapprad elektro leicht im Gewichtsvergleich, Fatbikes ab 1.049 €, Akku, StVZO-Licht und 5 % Krypto-Rabatt.'
      },
      'de-CH': {
        title: 'Klapp E-Bike kaufen: Klapprad & Fatbike im Vergleich',
        description: 'Klapp E-Bike kaufen: Klappräder ab 582 €, Klapprad elektro leicht im Gewichtsvergleich, Fatbikes ab 1.049 €, Akku, StVZO-Licht und 5 % Krypto-Rabatt.'
      },
      'en': {
        title: 'Buy a Folding E-Bike: Folding Bike vs Fatbike',
        description: 'Buy a folding e-bike: folding bikes from €582 and fatbikes from €1,049 compared, with weight, battery, range, StVZO lighting and a 5% crypto discount.'
      },
      'fr': {
        title: 'Acheter un vélo électrique pliant : pliant ou fatbike',
        description: 'Acheter un vélo électrique pliant : pliants dès 582 € et fatbikes dès 1 049 € comparés, avec poids, batterie, autonomie, éclairage StVZO et remise crypto 5 %.'
      },
      'it': {
        title: 'Comprare e-bike pieghevole: pieghevole o fatbike?',
        description: 'Comprare una e-bike pieghevole: pieghevoli da 582 € e fatbike da 1.049 € a confronto, con peso, batteria, autonomia, luci StVZO e sconto cripto del 5 %.'
      },
      'es': {
        title: 'Comprar e-bike plegable: plegable o fatbike',
        description: 'Comprar una e-bike plegable: plegables desde 582 € y fatbikes desde 1.049 € comparadas, con peso, batería, autonomía, luces StVZO y 5 % de descuento cripto.'
      },
      'pt': {
        title: 'Comprar e-bike dobrável: dobrável ou fatbike',
        description: 'Comprar uma e-bike dobrável: dobráveis desde 582 € e fatbikes desde 1.049 € em comparação, com peso, bateria, autonomia, luzes StVZO e desconto cripto de 5 %.'
      },
      'nl': {
        title: 'Vouw e-bike kopen: vouwfiets of fatbike vergeleken',
        description: 'Vouw e-bike kopen: vouwfietsen vanaf € 582 en fatbikes vanaf € 1.049 vergeleken, met gewicht, accu, actieradius, StVZO-verlichting en 5% cryptokorting.'
      },
      'pl': {
        title: 'Składany rower elektryczny: składak czy fatbike?',
        description: 'Kup składany rower elektryczny: składaki od 582 € i fatbiki od 1 049 € w porównaniu, z wagą, baterią, zasięgiem, oświetleniem StVZO i 5% rabatu krypto.'
      },
      'cs': {
        title: 'Skládací elektrokolo koupit: skládací, nebo fatbike?',
        description: 'Koupit skládací elektrokolo: skládací kola od 582 € a fatbiky od 1 049 € v porovnání, s hmotností, baterií, dojezdem, osvětlením StVZO a 5% slevou za krypto.'
      }
    },
    'trekking-e-bike-kaufen': {
      'de': {
        title: 'Trekking E-Bike kaufen: Gravel & Trekking im Vergleich',
        description: 'Trekking E-Bike kaufen oder Gravel E-Bike kaufen? Modelle ab 849 € mit Gewicht, Akku, Bosch-Motor, StVZO-Licht und 5 % Krypto-Rabatt im Vergleich.'
      },
      'de-CH': {
        title: 'Trekking E-Bike kaufen: Gravel & Trekking im Vergleich',
        description: 'Trekking E-Bike kaufen oder Gravel E-Bike kaufen? Modelle ab 849 € mit Gewicht, Akku, Bosch-Motor, StVZO-Licht und 5 % Krypto-Rabatt im Vergleich.'
      },
      'en': {
        title: 'Buy a Trekking E-Bike: Gravel vs Trekking Compared',
        description: 'Buy a trekking e-bike: trekking and gravel compared, from €849, with weight, battery, Bosch motor, StVZO lighting and a 5% crypto discount at a glance.'
      },
      'fr': {
        title: 'Acheter un vélo électrique trekking : gravel ou trekking',
        description: 'Acheter un vélo électrique trekking : trekking et gravel comparés, dès 849 €, avec poids, batterie, moteur Bosch, éclairage StVZO et remise crypto 5 %.'
      },
      'it': {
        title: 'Comprare e-bike da trekking: gravel o trekking?',
        description: 'Comprare una e-bike da trekking: trekking e gravel a confronto, da 849 €, con peso, batteria, motore Bosch, luci StVZO e sconto cripto del 5 %.'
      },
      'es': {
        title: 'Comprar e-bike de trekking: gravel o trekking',
        description: 'Comprar una e-bike de trekking: trekking y gravel comparadas, desde 849 €, con peso, batería, motor Bosch, luces StVZO y 5 % de descuento cripto.'
      },
      'pt': {
        title: 'Comprar e-bike de trekking: gravel ou trekking',
        description: 'Comprar uma e-bike de trekking: trekking e gravel em comparação, desde 849 €, com peso, bateria, motor Bosch, luzes StVZO e desconto cripto de 5 %.'
      },
      'nl': {
        title: 'Trekking e-bike kopen: gravel of trekking vergeleken',
        description: 'Trekking e-bike kopen: trekking en gravel vergeleken, vanaf € 849, met gewicht, accu, Bosch-motor, StVZO-verlichting en 5% cryptokorting in een overzicht.'
      },
      'pl': {
        title: 'Rower elektryczny trekkingowy: gravel czy trekking?',
        description: 'Kup rower elektryczny trekkingowy: trekking i gravel w porównaniu, od 849 €, z wagą, baterią, silnikiem Bosch, oświetleniem StVZO i 5% rabatu krypto.'
      },
      'cs': {
        title: 'Trekingové elektrokolo koupit: gravel, nebo treking?',
        description: 'Koupit trekingové elektrokolo: treking a gravel v porovnání, od 849 €, s hmotností, baterií, motorem Bosch, osvětlením StVZO a 5% slevou za krypto.'
      }
    },
    'e-bike-fully-kaufen': {
      'de': {
        title: 'E-Bike Fully kaufen: E-MTB Fully oder Hardtail?',
        description: 'E-Bike Fully kaufen: E-MTB Fully oder Hardtail im Vergleich, Light E-MTB ab 3.520 €, Gewicht, Akku, Bosch-Drehmoment und 5 % Krypto-Rabatt im Überblick.'
      },
      'de-CH': {
        title: 'E-Bike Fully kaufen: E-MTB Fully oder Hardtail?',
        description: 'E-Bike Fully kaufen: E-MTB Fully oder Hardtail im Vergleich, Light E-MTB ab 3.520 €, Gewicht, Akku, Bosch-Drehmoment und 5 % Krypto-Rabatt im Überblick.'
      },
      'en': {
        title: 'Buy a Full-Suspension E-Bike: Fully or Hardtail?',
        description: 'Buy a full-suspension e-bike: e-MTB fully or hardtail compared, light e-MTB from €3,520, weight, battery, Bosch torque and a 5% crypto discount.'
      },
      'fr': {
        title: 'Acheter un VTTAE tout suspendu : fully ou semi-rigide ?',
        description: 'Acheter un vélo électrique tout suspendu : fully et semi-rigide comparés, VTTAE léger dès 3 520 €, poids, batterie, couple Bosch et remise crypto de 5 %.'
      },
      'it': {
        title: 'Comprare e-bike full: e-MTB full o hardtail?',
        description: 'Comprare una e-bike full: e-MTB full o hardtail a confronto, e-MTB leggera da 3.520 €, peso, batteria, coppia Bosch e sconto cripto del 5 %.'
      },
      'es': {
        title: 'Comprar e-bike de doble suspensión o hardtail',
        description: 'Comprar una e-bike de doble suspensión: e-MTB o hardtail comparadas, e-MTB ligera desde 3.520 €, peso, batería, par Bosch y 5 % de descuento cripto.'
      },
      'pt': {
        title: 'Comprar e-bike de suspensão total ou hardtail',
        description: 'Comprar uma e-bike de suspensão total: e-MTB ou hardtail em comparação, e-MTB leve desde 3.520 €, peso, bateria, binário Bosch e desconto cripto de 5 %.'
      },
      'nl': {
        title: 'Fully e-bike kopen: e-MTB fully of hardtail?',
        description: 'Fully e-bike kopen: e-MTB fully of hardtail vergeleken, lichte e-MTB vanaf € 3.520, gewicht, accu, Bosch-koppel en 5% cryptokorting in een overzicht.'
      },
      'pl': {
        title: 'Rower elektryczny fully: e-MTB fully czy hardtail?',
        description: 'Kup rower elektryczny fully: e-MTB fully i hardtail w porównaniu, lekkie e-MTB od 3 520 €, waga, bateria, moment obrotowy Bosch i 5% rabatu krypto.'
      },
      'cs': {
        title: 'Elektrokolo fully koupit: fully, nebo hardtail?',
        description: 'Koupit elektrokolo fully: e-MTB fully a hardtail v porovnání, lehké e-MTB od 3 520 €, hmotnost, baterie, točivý moment Bosch a 5% sleva za krypto.'
      }
    },
    'herren-e-bike-guenstig-kaufen': {
      'de': {
        title: 'Herren E-Bike günstig kaufen: Deals & Kaufberatung',
        description: 'Herren E-Bike günstig kaufen: günstige Herren E-Bikes ab 582 €, Mittelmotor ab 1.699 €, Akku-Tipps und 5 % Krypto-Rabatt im Vergleich.'
      },
      'de-CH': {
        title: 'Herren E-Bike günstig kaufen: Deals & Kaufberatung',
        description: 'Herren E-Bike günstig kaufen: günstige Herren E-Bikes ab 582 €, Mittelmotor ab 1.699 €, Akku-Tipps und 5 % Krypto-Rabatt im Vergleich.'
      },
      'en': {
        title: 'Buy a Cheap Men\'s E-Bike: Deals & Buying Guide',
        description: 'Buy a cheap men\'s e-bike: prices from €582, mid motor from €1,699, battery tips from Bosch and ADFC, and a 5% crypto discount compared.'
      },
      'fr': {
        title: 'Vélo électrique homme pas cher : offres et conseils',
        description: 'Acheter un vélo électrique homme pas cher : prix dès 582 €, moteur central dès 1 699 €, conseils batterie Bosch et ADFC et remise crypto de 5 %.'
      },
      'it': {
        title: 'E-bike uomo economica: offerte e guida all’acquisto',
        description: 'Comprare una e-bike da uomo economica: prezzi da 582 €, motore centrale da 1.699 €, consigli sulla batteria Bosch e ADFC e sconto cripto del 5 %.'
      },
      'es': {
        title: 'Comprar e-bike de hombre barata: ofertas y guía',
        description: 'Comprar una e-bike de hombre barata: precios desde 582 €, motor central desde 1.699 €, consejos de batería de Bosch y ADFC y 5 % de descuento cripto.'
      },
      'pt': {
        title: 'Comprar e-bike de homem barata: ofertas e guia',
        description: 'Comprar uma e-bike de homem barata: preços desde 582 €, motor central desde 1.699 €, dicas de bateria da Bosch e da ADFC e desconto cripto de 5 %.'
      },
      'nl': {
        title: 'Goedkope heren e-bike kopen: deals en koopgids',
        description: 'Goedkope heren e-bike kopen: prijzen vanaf € 582, middenmotor vanaf € 1.699, accutips van Bosch en ADFC en 5% cryptokorting in een overzicht.'
      },
      'pl': {
        title: 'Tani rower elektryczny męski: oferty i poradnik',
        description: 'Kup tani rower elektryczny męski: ceny od 582 €, silnik centralny od 1 699 €, porady o baterii Bosch i ADFC oraz 5% rabatu krypto w porównaniu.'
      },
      'cs': {
        title: 'Levné pánské elektrokolo: nabídky a průvodce',
        description: 'Koupit levné pánské elektrokolo: ceny od 582 €, středový motor od 1 699 €, tipy k baterii od Bosch a ADFC a 5% sleva za krypto v přehledu.'
      }
    },
    'damen-e-bike-kaufen': {
      'de': {
        title: 'Damen E-Bike kaufen: Modelle, Preise & Größe im Check',
        description: 'Damen E-Bike kaufen: leichte City-Modelle und E-MTB Damen im Vergleich, E-Bike Damen günstig finden, mit Größen-Tipps und 5 % Krypto-Rabatt.'
      },
      'de-CH': {
        title: 'Damen E-Bike kaufen: Modelle, Preise & Grösse im Check',
        description: 'Damen E-Bike kaufen: leichte City-Modelle und E-MTB Damen im Vergleich, E-Bike Damen günstig finden, mit Grössen-Tipps und 5 % Krypto-Rabatt.'
      },
      'en': {
        title: 'Buy a Women\'s E-Bike: Models, Prices & Size Guide',
        description: 'Buy a women\'s e-bike: light city models, e-MTB and price classes in the catalogue, with tips on frame size, test rides and 5% crypto discount.'
      },
      'fr': {
        title: 'Acheter un vélo électrique femme : modèles et prix',
        description: 'Acheter un vélo électrique femme : modèles de ville légers, VTTAE et gammes de prix, avec conseils sur la taille de cadre et remise crypto de 5 %.'
      },
      'it': {
        title: 'Comprare e-bike da donna: modelli, prezzi e taglia',
        description: 'Comprare una e-bike da donna: city bike leggere, e-MTB e fasce di prezzo del catalogo, con consigli su taglia del telaio e sconto cripto del 5 %.'
      },
      'es': {
        title: 'Comprar e-bike de mujer: modelos, precios y talla',
        description: 'Comprar una e-bike de mujer: modelos de ciudad ligeros, e-MTB y clases de precio del catálogo, con consejos de talla de cuadro y 5 % de descuento cripto.'
      },
      'pt': {
        title: 'Comprar e-bike de senhora: modelos, preços e tamanho',
        description: 'Comprar uma e-bike de senhora: modelos de cidade leves, e-MTB e classes de preço do catálogo, com dicas de tamanho de quadro e desconto cripto de 5 %.'
      },
      'nl': {
        title: 'Dames e-bike kopen: modellen, prijzen en framemaat',
        description: 'Dames e-bike kopen: lichte stadsmodellen, e-MTB en prijsklassen uit de catalogus, met tips over framemaat en proefrit en 5% cryptokorting.'
      },
      'pl': {
        title: 'Kup damski rower elektryczny: modele, ceny, rozmiar',
        description: 'Kup damski rower elektryczny: lekkie modele miejskie, e-MTB i klasy cenowe z katalogu, z poradami o rozmiarze ramy i 5% rabatem krypto.'
      },
      'cs': {
        title: 'Koupit dámské elektrokolo: modely, ceny a velikost',
        description: 'Koupit dámské elektrokolo: lehká městská kola, e-MTB a cenové třídy z katalogu, s tipy k velikosti rámu, zkušební jízdě a 5% slevou za krypto.'
      }
    },
    'e-bike-auf-raten-kaufen': {
      'de': {
        title: 'E-Bike auf Raten kaufen: Klarna, Rechte & Alternativen',
        description: 'E-Bike auf Raten kaufen: Zahlarten, Klarna, Widerruf und Rechenbeispiele ohne Zinsen. Mit 5 % Krypto-Rabatt auf Cube- und KTM-Modelle im Shop.'
      },
      'de-CH': {
        title: 'E-Bike auf Raten kaufen: Klarna, Rechte & Alternativen',
        description: 'E-Bike auf Raten kaufen: Zahlarten, Klarna, Widerruf und Rechenbeispiele ohne Zinsen. Mit 5 % Krypto-Rabatt auf Cube- und KTM-Modelle im Shop.'
      },
      'en': {
        title: 'Buy an E-Bike on Instalments: Klarna, Rights & Options',
        description: 'Buy an e-bike on instalments: payment methods, Klarna, withdrawal rights and interest-free examples. With 5% crypto discount on Cube and KTM models.'
      },
      'fr': {
        title: 'Acheter un vélo électrique en plusieurs fois : Klarna',
        description: 'Acheter un vélo électrique en plusieurs fois : modes de paiement, Klarna, rétractation et exemples sans intérêts. Remise crypto de 5 % sur Cube et KTM.'
      },
      'it': {
        title: 'Comprare e-bike a rate: Klarna, diritti e alternative',
        description: 'Comprare una e-bike a rate: metodi di pagamento, Klarna, recesso ed esempi senza interessi. Con sconto cripto del 5 % sui modelli Cube e KTM.'
      },
      'es': {
        title: 'Comprar e-bike a plazos: Klarna, derechos y opciones',
        description: 'Comprar una e-bike a plazos: formas de pago, Klarna, desistimiento y ejemplos sin intereses. Con 5 % de descuento cripto en modelos Cube y KTM.'
      },
      'pt': {
        title: 'Comprar e-bike em prestações: Klarna, direitos',
        description: 'Comprar uma e-bike em prestações: formas de pagamento, Klarna, livre resolução e exemplos sem juros. Com 5 % de desconto cripto em Cube e KTM.'
      },
      'nl': {
        title: 'E-bike op afbetaling kopen: Klarna, rechten en opties',
        description: 'E-bike op afbetaling kopen: betaalmethoden, Klarna, herroeping en rekenvoorbeelden zonder rente. Met 5% cryptokorting op Cube- en KTM-modellen.'
      },
      'pl': {
        title: 'Kup e-bike na raty: Klarna, prawa i alternatywy',
        description: 'Kup e-bike na raty: metody płatności, Klarna, odstąpienie i przykłady bez odsetek. Z 5% rabatem krypto na modele Cube i KTM w sklepie.'
      },
      'cs': {
        title: 'Koupit elektrokolo na splátky: Klarna, práva, možnosti',
        description: 'Koupit elektrokolo na splátky: platební metody, Klarna, odstoupení a příklady bez úroků. S 5% slevou za krypto na modely Cube a KTM v obchodě.'
      }
    },
    'e-bike-orbea-kaufen': {
      'de': {
        title: 'E-Bike Orbea kaufen: Rise, Wild & Kemen im Überblick',
        description: 'E-Bike Orbea kaufen: Rise, Wild und Kemen im Vergleich. Orbea Electric Mountain Bikes mit Preis, Motor, Akku, EN 15194 und Alternativen von Cube.'
      },
      'de-CH': {
        title: 'E-Bike Orbea kaufen: Rise, Wild & Kemen im Überblick',
        description: 'E-Bike Orbea kaufen: Rise, Wild und Kemen im Vergleich. Orbea Electric Mountain Bikes mit Preis, Motor, Akku, EN 15194 und Alternativen von Cube.'
      },
      'en': {
        title: 'Buy Orbea E-Bikes: Rise, Wild & Kemen Compared',
        description: 'Buy an Orbea e-bike: Rise, Wild and Kemen compared by price, motor, battery and EN 15194 pedelec status, plus Cube and KTM alternatives.'
      },
      'fr': {
        title: 'Acheter un vélo électrique Orbea : Rise, Wild, Kemen',
        description: 'Acheter un vélo électrique Orbea : Rise, Wild et Kemen comparés par prix, moteur, batterie et statut pedelec EN 15194, avec alternatives Cube et KTM.'
      },
      'it': {
        title: 'Comprare e-bike Orbea: Rise, Wild e Kemen a confronto',
        description: 'Comprare una e-bike Orbea: Rise, Wild e Kemen a confronto per prezzo, motore, batteria e status pedelec EN 15194, con alternative Cube e KTM.'
      },
      'es': {
        title: 'Comprar e-bike Orbea: Rise, Wild y Kemen comparadas',
        description: 'Comprar una e-bike Orbea: Rise, Wild y Kemen comparadas por precio, motor, batería y estatus pedelec EN 15194, con alternativas de Cube y KTM.'
      },
      'pt': {
        title: 'Comprar e-bike Orbea: Rise, Wild e Kemen comparadas',
        description: 'Comprar uma e-bike Orbea: Rise, Wild e Kemen comparadas por preço, motor, bateria e estatuto pedelec EN 15194, com alternativas Cube e KTM.'
      },
      'nl': {
        title: 'Orbea e-bike kopen: Rise, Wild en Kemen vergeleken',
        description: 'Orbea e-bike kopen: Rise, Wild en Kemen vergeleken op prijs, motor, accu en pedelec-status volgens EN 15194, met alternatieven van Cube en KTM.'
      },
      'pl': {
        title: 'Kup rower elektryczny Orbea: Rise, Wild i Kemen',
        description: 'Kup rower elektryczny Orbea: Rise, Wild i Kemen w porównaniu cen, silnika, baterii i statusu pedelec wg EN 15194, z alternatywami Cube i KTM.'
      },
      'cs': {
        title: 'Koupit elektrokolo Orbea: Rise, Wild a Kemen',
        description: 'Koupit elektrokolo Orbea: Rise, Wild a Kemen v porovnání ceny, motoru, baterie a statusu pedelec podle EN 15194, s alternativami Cube a KTM.'
      }
    },
    'e-bike-akkus-kaufen': {
      'de': {
        title: 'E-Bike Akkus kaufen: 52V & 72V Akkus im Vergleich',
        description: 'E-Bike Akkus kaufen: Akku für E-Bike und Ladegerät für E-Bike richtig wählen, 52V- und 72V-Akkus im Preisvergleich, mit ADR-Versand.'
      },
      'de-CH': {
        title: 'E-Bike Akkus kaufen: 52V & 72V Akkus im Vergleich',
        description: 'E-Bike Akkus kaufen: Akku für E-Bike und Ladegerät für E-Bike richtig wählen, 52V- und 72V-Akkus im Preisvergleich, mit ADR-Versand.'
      },
      'en': {
        title: 'Buy E-Bike Batteries: 52V & 72V Compared',
        description: 'Buy e-bike batteries: choose voltage, watt-hours, controller and charger correctly. 52V and 72V batteries compared with prices and ADR shipping.'
      },
      'fr': {
        title: 'Acheter batteries vélo électrique : 52 V et 72 V',
        description: 'Acheter des batteries de vélo électrique : tension, wattheures, contrôleur et chargeur bien choisis. Batteries 52 V et 72 V, prix, expédition ADR.'
      },
      'it': {
        title: 'Comprare batterie e-bike: 52 V e 72 V a confronto',
        description: 'Comprare batterie per e-bike: tensione, wattora, controller e caricabatterie scelti bene. Batterie 52 V e 72 V a confronto, prezzi e spedizione ADR.'
      },
      'es': {
        title: 'Comprar baterías e-bike: 52 V y 72 V comparadas',
        description: 'Comprar baterías para e-bike: tensión, vatios-hora, controlador y cargador bien elegidos. Baterías de 52 V y 72 V, precios y envío ADR.'
      },
      'pt': {
        title: 'Comprar baterias e-bike: 52 V e 72 V comparadas',
        description: 'Comprar baterias para e-bike: tensão, watts-hora, controlador e carregador bem escolhidos. Baterias de 52 V e 72 V, preços e envio ADR.'
      },
      'nl': {
        title: 'E-bike accu\'s kopen: 52V en 72V vergeleken',
        description: 'E-bike accu\'s kopen: spanning, wattuur, controller en lader juist kiezen. 52V- en 72V-accu\'s vergeleken met prijzen en ADR-verzending.'
      },
      'pl': {
        title: 'Kup akumulatory do e-roweru: 52 V i 72 V',
        description: 'Kup akumulatory do e-roweru: napięcie, watogodziny, kontroler i ładowarka dobrane właściwie. Akumulatory 52 V i 72 V, ceny i wysyłka ADR.'
      },
      'cs': {
        title: 'Koupit akumulátory pro elektrokolo: 52 V a 72 V',
        description: 'Koupit akumulátory pro elektrokolo: napětí, watthodiny, řídicí jednotka a nabíječka správně zvolené. Akumulátory 52 V a 72 V, ceny a doprava ADR.'
      }
    },
    'elektro-motorrad-125-ccm-kaufen': {
      'de': {
        title: 'Elektro Motorrad 125 ccm kaufen: Offroad-Guide 2026',
        description: 'Elektro Motorrad 125 ccm kaufen: 125er Elektro Motorräder (A1, 11 kW) im Preisvergleich, L1e-B-Regeln und Versand. Nur Off-Road.'
      },
      'de-CH': {
        title: 'Elektro Motorrad 125 ccm kaufen: Offroad-Guide 2026',
        description: 'Elektro Motorrad 125 ccm kaufen: 125er Elektro Motorräder (A1, 11 kW) im Preisvergleich, L1e-B-Regeln und Versand. Nur Off-Road.'
      },
      'en': {
        title: 'Buy an Electric Motorcycle 125cc: Off-Road Guide 2026',
        description: 'Buy an electric motorcycle 125cc: the 125 class (A1, 11 kW) explained, models compared with prices, L1e-B rules and freight delivery.'
      },
      'fr': {
        title: 'Acheter une moto électrique 125 cc : guide off-road 2026',
        description: 'Acheter une moto électrique 125 cc : la classe 125 (A1, 11 kW) expliquée, modèles comparés avec prix, règles L1e-B et livraison.'
      },
      'it': {
        title: 'Comprare una moto elettrica 125 cc: guida off-road 2026',
        description: 'Comprare una moto elettrica 125 cc: la classe 125 (A1, 11 kW) spiegata, modelli a confronto con prezzi, regole L1e-B e consegna.'
      },
      'es': {
        title: 'Comprar una moto eléctrica 125 cc: guía off-road 2026',
        description: 'Comprar una moto eléctrica 125 cc: la clase 125 (A1, 11 kW) explicada, modelos comparados con precios, normas L1e-B y entrega.'
      },
      'pt': {
        title: 'Comprar uma mota elétrica 125 cc: guia off-road 2026',
        description: 'Comprar uma mota elétrica 125 cc: a classe 125 (A1, 11 kW) explicada, modelos comparados com preços, regras L1e-B e entrega.'
      },
      'nl': {
        title: 'Elektrische motor 125 cc kopen: offroadgids 2026',
        description: 'Elektrische motor 125 cc kopen: de 125-klasse (A1, 11 kW) uitgelegd, modellen vergeleken met prijzen, L1e-B-regels en levering.'
      },
      'pl': {
        title: 'Kup motocykl elektryczny 125 cc: poradnik off-road 2026',
        description: 'Kup motocykl elektryczny 125 cc: klasa 125 (A1, 11 kW) wyjaśniona, modele z cenami, zasady L1e-B i dostawa. Tylko off-road.'
      },
      'cs': {
        title: 'Koupit elektrickou motorku 125 ccm: průvodce 2026',
        description: 'Koupit elektrickou motorku 125 ccm: třída 125 (A1, 11 kW) vysvětlena, modely s cenami, pravidla L1e-B a doprava. Pouze off-road.'
      }
    },
    'sur-ron-vs-talaria': {
      'de': {
        primary: 'sur ron vs talaria',
        secondary: ['talaria vs sur ron', 'surron oder talaria', 'sur ron light bee x', 'talaria mx5 kaufen', 'talaria komodo kaufen', 'sur ron ultra bee preis', 'sur ron storm bee kaufen'],
        tags: ['talaria ersatzteile'],
        title: 'Sur Ron vs Talaria 2026: Bestes Modell im Preisvergleich',
        description: 'Sur Ron vs Talaria: Light Bee X, Ultra Bee und Storm Bee gegen XXX, MX5 und Komodo mit Preisen, Leistung und Gewicht. Welches E-Moto passt zu dir?'
      },
      'de-CH': {
        title: 'Sur Ron vs Talaria 2026: Bestes Modell im Preisvergleich',
        description: 'Sur Ron vs Talaria: Light Bee X, Ultra Bee und Storm Bee gegen XXX, MX5 und Komodo mit Preisen, Leistung und Gewicht. Welches E-Moto passt zu dir?'
      },
      'en': {
        title: 'Sur Ron vs Talaria 2026: Best Model by Price & Specs',
        description: 'Sur Ron vs Talaria: Light Bee X, Ultra Bee and Storm Bee against XXX, MX5 and Komodo with prices, power and weight. Which e-moto suits you best?'
      },
      'fr': {
        title: 'Sur Ron vs Talaria 2026 : meilleur modèle, prix et données',
        description: 'Sur Ron vs Talaria : Light Bee X, Ultra Bee et Storm Bee face aux XXX, MX5 et Komodo avec prix, puissance et poids. Quelle e-moto vous convient ?'
      },
      'it': {
        title: 'Sur Ron vs Talaria 2026: il miglior modello per prezzo',
        description: 'Sur Ron vs Talaria: Light Bee X, Ultra Bee e Storm Bee contro XXX, MX5 e Komodo con prezzi, potenza e peso. Quale e-moto fa per te?'
      },
      'es': {
        title: 'Sur Ron vs Talaria 2026: mejor modelo por precio y datos',
        description: 'Sur Ron vs Talaria: Light Bee X, Ultra Bee y Storm Bee frente a XXX, MX5 y Komodo con precios, potencia y peso. ¿Qué e-moto encaja contigo?'
      },
      'pt': {
        title: 'Sur Ron vs Talaria 2026: melhor modelo por preço e dados',
        description: 'Sur Ron vs Talaria: Light Bee X, Ultra Bee e Storm Bee contra XXX, MX5 e Komodo com preços, potência e peso. Que e-moto é a tua?'
      },
      'nl': {
        title: 'Sur Ron vs Talaria 2026: beste model op prijs en specs',
        description: 'Sur Ron vs Talaria: Light Bee X, Ultra Bee en Storm Bee tegen XXX, MX5 en Komodo met prijzen, vermogen en gewicht. Welke e-moto past bij jou?'
      },
      'pl': {
        title: 'Sur Ron vs Talaria 2026: najlepszy model, ceny i dane',
        description: 'Sur Ron vs Talaria: Light Bee X, Ultra Bee i Storm Bee kontra XXX, MX5 i Komodo z cenami, mocą i masą. Który e-moto pasuje do ciebie?'
      },
      'cs': {
        title: 'Sur Ron vs Talaria 2026: nejlepší model, ceny a údaje',
        description: 'Sur Ron vs Talaria: Light Bee X, Ultra Bee a Storm Bee proti XXX, MX5 a Komodo s cenami, výkonem a hmotností. Která e-moto se hodí k vám?'
      }
    },
    'lithium-akku-kaufen': {
      'de': {
        primary: 'lithium akku kaufen',
        secondary: ['lithium ionen akku kaufen', 'sur ron akku', 'sur ron controller', '72v akku'],
        tags: ['akku versand gefahrgut', '72v batterie', '72v ladegerät', 'elektro motorrad akku', '72v lithium akku', 'sur ron akku 72v', '72v lifepo4 akku', 'talaria sting akku'],
        title: 'Lithium Akku kaufen: 72V Akku ab 1.390 € mit ADR-Versand',
        description: 'Lithium Akku kaufen: 72V-Traktionsakkus mit Molicel-Zellen und Smart-BMS im Preisvergleich, UN 38.3 erklärt, Versand nach ADR Klasse 9. 5 % Krypto-Rabatt.'
      },
      'de-CH': {
        title: 'Lithium Akku kaufen: 72V Akku ab 1.390 € mit ADR-Versand',
        description: 'Lithium Akku kaufen: 72V-Traktionsakkus mit Molicel-Zellen und Smart-BMS im Preisvergleich, UN 38.3 erklärt, Versand nach ADR Klasse 9. 5 % Krypto-Rabatt.'
      },
      'en': {
        title: 'Lithium Batteries for Sale: Buy 72V Packs from €1,390',
        description: 'Lithium batteries for sale: 72V traction packs with Molicel cells and smart BMS compared, UN 38.3 explained, ADR Class 9 freight. 5% crypto discount.'
      },
      'fr': {
        title: 'Batterie lithium ion prix : acheter une 72 V dès 1 390 €',
        description: 'Batterie lithium ion prix : batteries de traction 72 V à cellules Molicel et BMS comparées, UN 38.3 expliqué, transport ADR classe 9. 5 % de remise crypto.'
      },
      'it': {
        title: 'Batterie al litio prezzi: compra una 72 V da 1.390 €',
        description: 'Batterie al litio prezzi: batterie di trazione 72 V con celle Molicel e BMS a confronto, UN 38.3 spiegato, spedizione ADR classe 9. 5 % di sconto cripto.'
      },
      'es': {
        title: 'Comprar baterías de litio: 72 V desde 1.390 € y envío ADR',
        description: 'Comprar baterías de litio de 72 V: celdas Molicel y BMS comparadas, UN 38.3 explicado, envío según ADR clase 9 y 5 % de descuento por pago en cripto.'
      },
      'pt': {
        title: 'Comprar baterias de lítio: 72 V desde 1.390 € e envio ADR',
        description: 'Comprar baterias de lítio de 72 V: células Molicel e BMS comparadas, UN 38.3 explicado, envio segundo o ADR classe 9 e 5 % de desconto em cripto.'
      },
      'nl': {
        title: 'Lithium accu kopen: 72V-accu vanaf 1.390 € met ADR',
        description: 'Lithium accu kopen: 72V-tractieaccu\'s met Molicel-cellen en slim BMS vergeleken, UN 38.3 uitgelegd, verzending volgens ADR klasse 9. 5 % cryptokorting.'
      },
      'pl': {
        title: 'Akumulatory litowe cena: kup 72V od 1 390 €, wysyłka ADR',
        description: 'Akumulatory litowe cena: akumulator litowy 72V od 1 390 €, ogniwa Molicel i BMS w porównaniu, UN 38.3 wyjaśnione, wysyłka ADR klasa 9, 5 % rabatu za krypto.'
      },
      'cs': {
        title: 'Lithiová baterie 72V: kupte od 1 390 € s dopravou ADR',
        description: 'Lithiová baterie 72V: trakční baterie s články Molicel a BMS v porovnání, UN 38.3 vysvětleno, doprava podle ADR třída 9. Sleva 5 % za kryptoměny.'
      }
    },
    'talaria-strassenzulassung': {
      'de': {
        primary: 'talaria straßenzulassung',
        secondary: ['sur ron zulassung', 'e dirt bike straßenzulassung', 'sur ron light bee l1e', 'surron ultra bee l1e', 'talaria xxx', 'talaria sting r', 'surron straßenzulassung'],
        tags: ['sur ron l1e', 'talaria l1e', 'e dirt bike mit straßenzulassung'],
        title: 'Talaria Straßenzulassung 2026: L1e-Version richtig kaufen',
        description: 'Talaria Straßenzulassung: Welche Talaria und Sur-Ron eine L1e-B-Zulassung haben, was Kennzeichen, Versicherung und Führerschein kosten. Nur mit CoC.'
      },
      'de-CH': {
        title: 'Talaria Strassenzulassung 2026: L1e-Version richtig kaufen',
        description: 'Talaria Strassenzulassung: Welche Talaria und Sur-Ron eine L1e-B-Zulassung haben, was Kennzeichen, Versicherung und Führerschein kosten. Nur mit CoC.'
      },
      'en': {
        title: 'Best Road Legal Electric Bike UK? Buy the Right Class',
        description: 'Best road legal electric bike UK? EAPC pedelec, L1e moped or A1 bike: licence, CBT and insurance, plus why Sur-Ron and Talaria MX models stay off-road.'
      },
      'fr': {
        title: 'Talaria homologué 2026 : acheter la bonne version L1e',
        description: 'Talaria homologué ? Quels Talaria et Sur-Ron ont une réception L1e-B, ce que coûtent plaque, assurance et permis, et pourquoi les MX restent off-road.'
      },
      'it': {
        title: 'Moto cross elettrica omologata 2026: compra la L1e giusta',
        description: 'Moto cross elettrica omologata? Quali Talaria e Sur-Ron hanno l\'omologazione L1e-B, costi di targa, assicurazione e patente, e perché i MX restano off-road.'
      },
      'es': {
        title: 'Sur-Ron homologada y Talaria 2026: compra la versión L1e',
        description: '¿Sur-Ron homologada o Talaria? Qué modelos tienen homologación L1e-B, cuánto cuestan placa, seguro y permiso, y por qué los MX se quedan off-road.'
      },
      'pt': {
        title: 'Talaria homologada 2026: compre a versão L1e certa',
        description: 'Talaria homologada? Que Talaria e Sur-Ron têm homologação L1e-B, quanto custam placa, seguro e carta, e porque os modelos MX ficam off-road.'
      },
      'nl': {
        title: 'Talaria wegtoelating 2026: koop de juiste L1e-versie',
        description: 'Talaria wegtoelating? Welke Talaria en Sur-Ron een L1e-B-toelating hebben, wat plaatje, verzekering en rijbewijs kosten en waarom MX-modellen offroad blijven.'
      },
      'pl': {
        title: 'Motocykl elektryczny z homologacją 2026: kup wersję L1e',
        description: 'Motocykl elektryczny z homologacją: które Talaria i Sur-Ron mają homologację L1e-B, ile kosztują tablica, OC i prawo jazdy, i dlaczego MX zostają off-road.'
      },
      'cs': {
        title: 'Sur-Ron homologace a Talaria 2026: kupte správnou L1e',
        description: 'Sur-Ron homologace a Talaria: které modely mají homologaci L1e-B, kolik stojí značka, pojištění a řidičák a proč modely MX zůstávají off-road.'
      }
    }
  }
}

export const COMPLIANCE = {
  bannedTerms: [
    'straßenzulassung überall',
    'legal auf der straße',
    'kein führerschein nötig für 72v',
    'polizei merkt es nicht',
    'ohne drosselung legal'
  ],
  requiredFramings: [
    'Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only)',
    'Im Geltungsbereich der StVZO nicht zulässig',
    'ADR Klasse 9 Gefahrguttransport für Traktionsakkus'
  ],
  prohibitedClaims: [
    'Versprechen von Straßenzulassung für Motoren >250W ohne CoC',
    'Gefahrgut-Umgehung beim Akkuversand'
  ],
  ageGate: false,
  ageMinimum: 16,
  gdpr: true,
  disclaimer: 'WICHTIGER RECHTS- UND SICHERHEITSHINWEIS (DEUTSCHLAND / STVZO & EU): Elektrische Dirt Bikes, High-Power E-Motos und Umbausätze mit mehr als 250 Watt Nenndauerleistung, Unterstützung über 25 km/h oder Daumengas/Drehgas ohne zwingende Tretunterstützung sind reine Sportgeräte. Sie sind im Geltungsbereich der StVZO NICHT für den öffentlichen Straßenverkehr, Fahrradwege oder den öffentlichen Forstbetrieb zugelassen, es sei denn, sie verfügen ausdrücklich über eine EG-Übereinstimmungsbescheinigung (CoC) als L1e-B Kleinkraftrad. Reine Offroad-Modelle dürfen ausschließlich auf abgesperrtem Privatgelände oder speziellen Rennstrecken betrieben werden. Nur Umbausätze mit maximal 250W Nenndauerleistung und Tretunterstützung bis 25 km/h entsprechen der europäischen Norm EN 15194 und sind führerschein-, zulassungs- und helmpflichtfrei im Straßenverkehr legal fahrbar.'
};
