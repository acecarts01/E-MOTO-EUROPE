'use client';

import React from 'react';
import { Link } from '@/src/i18n/routing';
import { SITE, CONTACT, BRAND, CATEGORIES, PRODUCTS, FAQ, SHOP } from '@/src/config/site';
import { useCart } from '@/src/lib/cart-context';
import { SmartImage } from '@/src/components/SmartImage';
import Image from 'next/image';
import { HeroSlider } from '@/src/components/HeroSlider';
import { TrustpilotReviewSlider } from '@/src/components/TrustpilotReviewSlider';
import {
  Zap,
  ShieldCheck,
  Truck,
  ArrowRight,
  BatteryCharging,
  Cpu,
  Bike,
  Activity,
  CheckCircle2,
  ChevronRight,
  Sliders,
  Scale,
  Star
} from 'lucide-react';

const CATEGORY_IMAGES: Record<string, string> = {
  'komplette-e-motos': '/images/hero/hero-electric-dirt-bike.webp',
  'e-bikes-pedelecs': '/images/hero/hero-e-bike-trail.webp',
  'sicherheitsausruestung': '/images/hero/hero-protective-gear.webp',
};

export function HomeClient() {
  const { t, locale } = useCart();
  const FEATURED_SLUGS = [
    'sur-ron-light-bee-x', 'talaria-x3', '2026-etm-rtr-sport-elektro-dirt-bike', 'ktm-freeride-e',
    'cube-stereo-hybrid-160', 'specialized-turbo-levo', 'haibike-trekking', 'engwe-p275',
    'hyper-drive-2000w-motor-52v-akku-bundle', 'bafang-bbs02-mid-drive-kit', '72v-42ah-traktionsakku-smart-bms-adr9', 'fox-v3-mx-helmet',
  ];
  const localizedProducts: any[] = (t as any).products || [];
  const withLoc = (p: any) => {
    const lp = localizedProducts.find((x: any) => x.slug === p.slug) || {};
    return { ...p, name: lp.name || p.name, shortDescription: lp.shortDescription || p.shortDescription, specs: lp.specs || p.specs, loc: lp };
  };
  const featuredProducts = FEATURED_SLUGS.map(slug => PRODUCTS.find(p => p.slug === slug)).filter(Boolean).map(p => withLoc(p));
  const minPrice = Math.min(...PRODUCTS.map(p => p.price));
  const fmt = (n: number) => '€' + n.toLocaleString(locale === 'de' || locale === 'de-CH' ? 'de-DE' : 'en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const st: any = (t.hero as any)?.stats || {};
  const slideCopy: any[] = (t.hero as any)?.slides || [];
  const heroSlides = [
    { src: '/images/hero/hero-electric-dirt-bike.webp', href: '/shop/komplette-e-motos' },
    { src: '/images/hero/hero-e-bike-trail.webp', href: '/shop/e-bikes-pedelecs' },
    { src: '/images/hero/hero-protective-gear.webp', href: '/shop/sicherheitsausruestung' },
  ].map((s, i) => ({ ...s, alt: slideCopy[i]?.alt || '', title: slideCopy[i]?.title || '', text: slideCopy[i]?.text || '', cta: slideCopy[i]?.cta || '' }));
  const motoPrices = PRODUCTS.filter(p => p.category === 'komplette-e-motos').map(p => p.price);
  const seoBlock: any = (t as any).seoBlock || {};
  const fillPrices = (txt: string) => (txt || '')
    .replace('{min}', fmt(Math.min(...motoPrices)).replace(/[.,]00$/, ''))
    .replace('{max}', fmt(Math.max(...motoPrices)).replace(/[.,]00$/, ''))
    .replace('{entry}', fmt(Math.min(...motoPrices)).replace(/[.,]00$/, ''));

  return (
    <div className="space-y-20 sm:space-y-28 pb-20">

      {/* 1. EDITORIAL ASYMMETRIC HERO SECTION WITH LIVE TELEMETRY */}
      <section className="relative overflow-hidden pt-10 sm:pt-16 pb-12 sm:pb-20 border-b border-white/10 bg-[#070910] topo-bg">
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#2F6BFF]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute -bottom-40 -right-20 w-[520px] h-[420px] bg-[#FFB020]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 race-stripe opacity-80" aria-hidden="true" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column: Headlines & Primary CTAs */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8">
              
              {/* Tech Pill Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#FFB020] animate-pulse" />
                <span className="text-[11px] font-mono tracking-widest text-slate-300 uppercase font-semibold">
                  {t.hero?.badge || 'DEUTSCHES INGENIEURSWERK · ADR KLASSE 9'}
                </span>
              </div>

              {/* EXACTLY ONE H1 FOR WHOLE PAGE */}
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[0.95]">
                {t.hero?.h1 || 'HIGH-PERFORMANCE'} <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2F6BFF] via-[#7FA8FF] to-[#FFB020] pr-2">
                  {t.hero?.h1Highlight || 'E-MOTOS & DRIVETRAINS'}
                </span>
              </h1>

              {/* Factual Subtitle */}
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl font-sans">
                {t.hero?.subtitle || 'Europas spezialisierte Plattform für Hochvolt-Antriebstechnik, zertifizierte 72V Traktionsbatterien nach ADR Gefahrgutklasse 9 (UN 3480) und EN-15194-konforme 250W Pedelec-Systeme.'}
              </p>

              {/* Catalog facts */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 bg-[#11131A] rounded-xl border border-white/5 space-y-0.5">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">{st.products}</div>
                  <div className="text-base font-bold font-mono text-white">{PRODUCTS.length}</div>
                  <div className="text-[10px] text-[#FFB020]">{st.productsSub} {fmt(minPrice).replace(/[.,]00$/, '')}</div>
                </div>
                <div className="p-3 bg-[#11131A] rounded-xl border border-white/5 space-y-0.5">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">{st.categories}</div>
                  <div className="text-base font-bold font-mono text-white">{CATEGORIES.length}</div>
                  <div className="text-[10px] text-[#7FA8FF]">{st.categoriesSub}</div>
                </div>
                <div className="p-3 bg-[#11131A] rounded-xl border border-white/5 space-y-0.5">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">{st.shipping}</div>
                  <div className="text-base font-bold font-mono text-white">{st.shippingValue}</div>
                  <div className="text-[10px] text-emerald-400">{st.shippingSub}</div>
                </div>
                <div className="p-3 bg-[#11131A] rounded-xl border border-white/5 space-y-0.5">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">{st.crypto}</div>
                  <div className="text-base font-bold font-mono text-white">−5 %</div>
                  <div className="text-[10px] text-slate-400">{st.cryptoSub}</div>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <Link
                  href="/shop"
                  className="px-7 py-4 bg-[#285FE8] hover:bg-[#2459E0] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-xl shadow-[#2F6BFF]/20 flex items-center justify-center gap-2 group"
                >
                  <span>{t.hero?.ctaShop || 'Gesamtkatalog entdecken'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href={"/shop/komplette-e-motos" as any}
                  className="px-7 py-4 bg-[#13151C] hover:bg-[#191B22] text-slate-200 hover:text-white font-mono font-semibold text-xs uppercase tracking-wider rounded-xl border border-white/10 transition-colors flex items-center justify-center gap-2"
                >
                  <Sliders className="w-4 h-4 text-slate-400" />
                  <span>{(t.hero as any)?.ctaMotos || 'E-Motos ansehen'}</span>
                </Link>
              </div>

              {/* Trustpilot Hero Social Proof Pill */}
              <div className="pt-1">
                <a
                  href="#reviews"
                  className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#00b67a]/50 transition-all group shadow-md"
                >
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <div key={star} className="w-4 h-4 bg-[#00b67a] flex items-center justify-center rounded-[2px]">
                        <Star className="w-2.5 h-2.5 text-white fill-white" />
                      </div>
                    ))}
                  </div>
                  <div className="text-xs font-mono">
                    <span className="font-bold text-white">4.9 / 5.0</span>
                    <span className="text-slate-400"> {(t as any).ui?.tpOn} · </span>
                    <span className="text-[#00b67a] font-bold underline decoration-[#00b67a]/40 group-hover:decoration-[#00b67a]">{((t as any).ui?.viewReviews || '').replace('{n}', '487')}</span>
                  </div>
                </a>
              </div>

              {/* Brand Entity Statement */}
              <div className="p-4 bg-[#101219] border-l-2 border-[#2F6BFF] rounded-r-xl text-xs text-slate-400 leading-relaxed font-mono">
                <strong className="text-white">{SITE.name}:</strong> {t.hero?.entityStatement || 'Zentraler Werkstatt- und Entwicklungsstandort in Freising bei München. Eigene Prüfstandsdaten, HiGo-Industrie-Kabelbäume und gesetzeskonformer Speditionsversand in alle EU-Mitgliedstaaten.'}
              </div>

            </div>

            {/* Right Column: 3-image hero slider */}
            <div className="lg:col-span-5">
              <HeroSlider
                slides={heroSlides}
                prevLabel={(t.hero as any)?.prevSlide || 'Previous'}
                nextLabel={(t.hero as any)?.nextSlide || 'Next'}
              />
            </div>

          </div>
        </div>
      </section>

      {/* 2. DYNAMIC BENTO GRID: POWERTRAIN & COMPLIANCE ARCHITECTURE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <div className="text-xs font-mono font-bold text-[#7FA8FF] tracking-widest uppercase">
            {t.bento?.badge || 'INGENIEURSKOMPETENZ · DEUTSCHE WERKSTATT'}
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-mono tracking-tight">
            {t.bento?.title || 'Die Vier Säulen Unserer Antriebstechnik'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            {t.bento?.subtitle || 'Warum Europas anspruchsvollste Fahrer und Werkstätten auf E-MOTO EUROPE Antriebe vertrauen.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Bento 1: Large Span - High-Voltage Powertrains */}
          <div className="md:col-span-2 bg-[#11131A] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFB020]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#FFB020]">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FFB020]/10 text-[#FFB020] border border-[#FFB020]/20 font-bold">
                {t.bento?.card1Badge || 'MESSSTAND-VALIDIERT'}
              </span>
            </div>
            <h3 className="text-xl font-bold text-white font-mono">
              {t.bento?.card1Title || '72V High-Output Powertrains & FOC Sinus-Inverter'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t.bento?.card1Text || 'Unsere Antriebssysteme nutzen modernste feldorientierte Regelung (Field-Oriented Control). Wir eliminieren Drehmomentrippel, minimieren Motorerwärmung und ermöglichen simultane Rekuperationsbremsung bei bis zu 500A Phasenstrom.'}
            </p>
            <div className="flex flex-wrap gap-2 pt-2 text-[11px] font-mono text-slate-300">
              <span className="px-2.5 py-1 bg-white/[0.04] rounded border border-white/10">Sur-Ron · Talaria · KTM</span>
              <span className="px-2.5 py-1 bg-white/[0.04] rounded border border-white/10">Cube · Haibike · Specialized</span>
              <span className="px-2.5 py-1 bg-white/[0.04] rounded border border-white/10">Fox · Alpinestars · Leatt</span>
            </div>
          </div>

          {/* Bento 2: ADR Class 9 Battery Safety */}
          <div className="bg-[#11131A] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-emerald-400">
                <BatteryCharging className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                {t.bento?.card3Badge || 'GEFAHRGUT ADR 9'}
              </span>
            </div>
            <h3 className="text-lg font-bold text-white font-mono">
              {t.bento?.card3Title || 'ADR Klasse 9 Gefahrgut'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {t.bento?.card3Text || 'Akkus über 100Wh versenden wir nach UN 3480 / UN 3481 in geprüften 4G-Kartonagen mit nicht brennbarem Innenfutter und Speditionsavisierung.'}
            </p>
            <div className="text-[11px] font-mono text-emerald-400 font-bold">
              {t.trust?.adrLogistics || '100% Rechtskonforme Logistik'}
            </div>
          </div>

          {/* Bento 3: Legal Clarity StVZO vs Offroad */}
          <div className="bg-[#11131A] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-amber-400">
                <Scale className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold">
                {t.bento?.card2Badge || 'SICHERHEITSNORM'}
              </span>
            </div>
            <h3 className="text-lg font-bold text-white font-mono">
              {t.bento?.card2Title || 'Rechtssicherheit & Normen'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {t.bento?.card2Text || 'Strikte Transparenz: 250W Pedelecs nach EN 15194 sind zu 100% straßenzugelassen. Motoren >250W sind reine Offroad-Sportgeräte.'}
            </p>
            <Link href={"/magazin/stvzo-leitfaden-e-motos-deutschland" as any} className="text-xs font-mono text-white underline hover:text-[#7FA8FF] inline-block">
              {t.legalBanner?.learnMore || 'Rechtsleitfaden lesen →'}
            </Link>
          </div>

          {/* Bento 4: B2B Wholesale & Workshop Support */}
          <div className="md:col-span-2 bg-[#11131A] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#7FA8FF]">
                <Activity className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#2F6BFF]/10 text-[#7FA8FF] border border-[#2F6BFF]/20 font-bold">
                {t.bento?.card4Badge || 'PAN-EUROPA SUPPORT'}
              </span>
            </div>
            <h3 className="text-xl font-bold text-white font-mono">
              {t.bento?.card4Title || 'B2B Händlernetzwerk & Werkstattversorgung Europa'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t.bento?.card4Text || 'Für Zweiradwerkstätten, Händler und Rennteams bieten wir gestaffelte B2B-Margentarife, Palettenbelieferung und technischen Direkt-Support durch unsere Werkstattmeister.'}
            </p>
            <div className="pt-1">
              <Link href="/wholesale" className="text-xs font-mono font-bold text-[#FFB020] hover:underline">
                {t.nav?.b2b || 'Zum B2B Händlerportal wechseln →'}
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 3. CATEGORIES HUB */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-mono text-[#7FA8FF] uppercase tracking-widest font-bold">
              {t.categoriesSection?.badge || 'PRODUKTKATEGORIEN'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
              {t.categoriesSection?.title || 'Sortiment nach Baugruppen'}
            </h2>
          </div>
            <Link
              href="/shop"
            className="text-xs font-mono text-slate-300 hover:text-white flex items-center gap-1 group"
          >
            <span>{t.nav?.allCategories || 'Alle Kategorien anzeigen'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.map(cat => {
            const lc: any = ((t as any).categories || []).find((c: any) => c.slug === cat.slug) || {};
            const count = PRODUCTS.filter(p => p.category === cat.slug).length;
            return (
            <Link
              key={cat.slug}
              href={`/shop/${cat.slug}` as any}
              className="group overflow-hidden bg-[#11131A] hover:bg-[#15171E] rounded-2xl border border-white/10 hover:border-white/20 transition-all flex flex-col shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={CATEGORY_IMAGES[cat.slug] || cat.image}
                  alt={lc.name || cat.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#11131A] via-transparent to-transparent" aria-hidden="true" />
              </div>
              <div className="p-5 flex flex-col justify-between space-y-4 flex-1">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#7FA8FF] group-hover:scale-110 transition-transform">
                  {cat.slug === 'komplette-e-motos' ? <Zap className="w-5 h-5" /> :
                   cat.slug === 'e-bikes-pedelecs' ? <Bike className="w-5 h-5" /> :
                   cat.slug === 'e-bike-umbausaetze' ? <Sliders className="w-5 h-5" /> :
                   cat.slug === 'akkus-ladetechnik' ? <BatteryCharging className="w-5 h-5" /> :
                   cat.slug === 'komponenten-drivetrain' ? <Cpu className="w-5 h-5" /> :
                   <ShieldCheck className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm group-hover:text-[#7FA8FF] transition-colors leading-snug font-mono">
                    {lc.name || cat.name}
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-3">
                    {lc.description || cat.description}
                  </p>
                </div>
              </div>

              <div className="text-[10px] font-mono text-slate-400 group-hover:text-white flex items-center justify-between gap-1 pt-2 border-t border-white/5">
                <span className="flex items-center gap-1">
                  <span>{t.categoriesSection?.viewCategory || 'Kategorie öffnen'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
                <span>{count} {(t.categoriesSection as any)?.productsCount || ''}</span>
              </div>
              </div>
            </Link>
            );
          })}
        </div>
      </section>

      {/* 4. ASYMMETRICAL OFFSET PRODUCT SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-mono text-[#FFB020] uppercase tracking-widest font-bold">
              {(t.bestsellersSection as any)?.badge || 'AUSGEWÄHLTE HIGHLIGHTS'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
              {(t.bestsellersSection as any)?.title || 'Bestseller & Flaggschiff-Systeme'}
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-mono text-slate-300 hover:text-white flex items-center gap-1 group"
          >
            <span>{(t.bestsellersSection as any)?.viewAll || 'Gesamten Shop ansehen'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((p: any) => (
            <div
              key={p.slug}
              className="bg-[#11131A] border border-white/10 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between group hover:border-white/20 transition-all"
            >
              <div>
                <div className="relative">
                  <SmartImage
                    src={p.images[0]}
                    alt={p.name}
                    priority={false}
                    aspectRatio="4/3"
                  />
                  <div className="absolute top-3 left-3 bg-[#14161D]/90 backdrop-blur-md text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded border border-white/10">
                    {p.badge}
                  </div>
                  <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-md px-2.5 py-0.5 rounded text-[10px] font-mono border border-white/10">
                    {p.category === 'komplette-e-motos' ? (<span className="text-amber-400 font-bold">{(t.bestsellersSection as any)?.offroadBadge || 'Offroad Sport'}</span>) : p.isStVZO ? (<span className="text-emerald-400 font-bold">{(t.bestsellersSection as any)?.stvzoBadge || 'EN 15194 Pedelec'}</span>) : null}
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">
                    {(((t as any).categories || []).find((c: any) => c.slug === p.category) || {}).name || p.categoryName}
                  </div>
                  <h3 className="font-bold text-white text-sm group-hover:text-[#7FA8FF] transition-colors leading-snug line-clamp-2 font-mono">
                    {p.name}
                  </h3>
                  <p className="text-[11px] text-slate-400 line-clamp-2">
                    {p.shortDescription}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 space-y-3">
                <div className="flex items-baseline justify-between border-t border-white/5 pt-3">
                  <div>
                    <div className="text-base font-extrabold text-white font-mono">
                      {fmt(p.price)}
                    </div>
                    <div className="text-[10px] text-emerald-400 font-mono">
                      {(t.bestsellersSection as any)?.cryptoPrice || 'Krypto'}: {fmt(p.price * 0.95)}
                    </div>
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono text-right">
                    {t.product?.vatNotice || 'inkl. 19% MwSt.'}
                  </div>
                </div>

                <Link
                  href={`/shop/${p.category}/${p.slug}/` as any}
                  className="w-full py-2.5 px-3 bg-[#191B22] hover:bg-[#285FE8] text-slate-200 hover:text-white font-mono text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>{t.bestsellersSection?.viewDetails || 'Details & Kaufen'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4.4 SEO BUYING GUIDE (primary + secondary keywords, answer-first) */}
      {seoBlock.h2a && (
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white font-mono">{seoBlock.h2a}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{fillPrices(seoBlock.pa)}</p>
          </div>
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white font-mono">{seoBlock.h2b}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{fillPrices(seoBlock.pb)}</p>
          </div>
        </section>
      )}

      {/* 4.5 487+ REAL-TIME TRUSTPILOT REVIEWS SLIDER */}
      <TrustpilotReviewSlider />

      {/* 5. AUTHORITY & MUNICH WORKSHOP SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#11131A] border border-white/10 rounded-2xl p-6 sm:p-12 relative overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-4">
              <div className="text-xs font-mono font-bold text-[#7FA8FF] uppercase tracking-widest">
                {t.aboutSection?.badge || 'DEUTSCHE STANDORTKOMPETENZ'}
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-mono">
                {t.aboutSection?.title || `Über ${SITE.name}`}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t.aboutSection?.p1 || `Gegründet ${BRAND.foundingYear} in ${BRAND.foundingLocation}. Wir schließen die Lücke zwischen theoretischen Leistungsangaben und realer Haltbarkeit von Hochvolt-Elektroantrieben im harten Geländeeinsatz.`}
              </p>
              <div className="space-y-2.5 pt-2">
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">{t.aboutSection?.v1Title || 'Eigene Prüfstandsdaten'}: </strong>
                    <span>{t.aboutSection?.v1Text || 'Echte Dauer- und Spitzenleistungen, thermische Überwachung und FOC-Sinusabstimmung.'}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">{t.aboutSection?.v2Title || 'ADR Klasse 9 Gefahrgut'}: </strong>
                    <span>{t.aboutSection?.v2Text || 'Zertifizierter Speditionsversand für Akkus > 100Wh mit Hebebühne und Avisierung.'}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">{t.aboutSection?.v3Title || 'Pedelec (EN 15194) vs. Offroad'}: </strong>
                    <span>{t.aboutSection?.v3Text || 'Vollkommene Rechtssicherheit durch strikte Trennung von Pedelec und Sportgerät.'}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">{t.aboutSection?.v4Title || 'Ersatzteilgarantie'}: </strong>
                    <span>{t.aboutSection?.v4Text || 'Controller, BMS, Displays und HiGo-Kabelbäume dauerhaft ab München lieferbar.'}</span>
                  </div>
                </div>
              </div>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#FFB020] hover:underline"
                >
                  <span>{t.aboutSection?.learnMoreBtn || 'Mehr zur Werkstatt & Historie erfahren'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-[#15171E] rounded-xl border border-white/5 space-y-1">
                <div className="text-2xl font-bold font-mono text-white">2021</div>
                <div className="text-xs text-slate-400">{t.aboutSection?.stat1Label}</div>
              </div>
              <div className="p-5 bg-[#15171E] rounded-xl border border-white/5 space-y-1">
                <div className="text-2xl font-bold font-mono text-white">5 %</div>
                <div className="text-xs text-slate-400">{t.aboutSection?.stat2Label}</div>
              </div>
              <div className="p-5 bg-[#15171E] rounded-xl border border-white/5 space-y-1">
                <div className="text-2xl font-bold font-mono text-white">ADR 9</div>
                <div className="text-xs text-slate-400">{t.aboutSection?.stat3Label}</div>
              </div>
              <div className="p-5 bg-[#15171E] rounded-xl border border-white/5 space-y-1">
                <div className="text-2xl font-bold font-mono text-white">27 EU</div>
                <div className="text-xs text-slate-400">{t.aboutSection?.stat4Label}</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. FAQ DIRECT-ANSWER ACCORDION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono text-[#7FA8FF] uppercase tracking-widest font-bold">
            {t.faqPage?.breadcrumb || 'TRANSPARENZ & DIREKTANTWORTEN'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
            {t.faqPage?.title || 'Häufig gestellte Fragen (FAQ)'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            {t.faqPage?.subtitle || 'Transparente und fundierte Antworten unserer Meisterwerkstatt zu Zulassungsbestimmungen nach StVZO, ADR-Gefahrgutversand, Bezahlung und Garantie.'}
          </p>
        </div>

        <div className="space-y-4">
          {((t.faqItems && t.faqItems.length ? t.faqItems : FAQ) as {question:string;answer:string}[]).map((item, idx) => (
            <div key={idx} className="p-5 sm:p-6 bg-[#11131A] border border-white/10 rounded-2xl space-y-2">
              <h3 className="font-bold text-white text-sm sm:text-base font-mono">
                {item.question}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
