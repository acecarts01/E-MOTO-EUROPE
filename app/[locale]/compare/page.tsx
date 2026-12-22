import React from 'react';
import { Metadata } from 'next';
import { SITE, PRODUCTS } from '@/src/config/site';
import { ShieldCheck, AlertTriangle, ArrowRight } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';
import { getHrefLangAlternates, getTranslation, pageMeta, type Locale } from '@/src/lib/i18n';
import { Link } from '@/src/i18n/routing';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const alternates = getHrefLangAlternates('/compare', locale);

  return {
    ...pageMeta(locale, 'compare'),
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
    other: {
      'og:updated_time': new Date().toISOString(),
    },
  };
}

// Locale-neutral technical data. Prices come from the catalog (PRODUCTS); all wording comes from the dictionary.
const COMPARE = [
  { slug: '250w-pedelec-umbausatz-en-15194', power: '250 W', torque: '55 Nm', battery: '36V 14Ah (504Wh)', speed: { cut: true }, offroad: false, helmet: 'hlmRec', use: 'use1' },
  { slug: 'hyper-drive-2000w-motor-52v-akku-bundle', power: '2000 W / 1500 W', torque: '125 Nm', battery: '52V 20Ah (1040Wh)', speed: { v: '55–60' }, offroad: true, helmet: 'hlmFull', use: 'use2' },
  { slug: 'ultra-drive-3000w-motor-72v-batterie-bundle', power: '5000 W / 3000 W', torque: '165 Nm', battery: '72V 28Ah (2016Wh)', speed: { v: '70–75' }, offroad: true, helmet: 'hlmEce', use: 'use3' },
  { slug: '2026-etm-rtr-sport-elektro-dirt-bike', power: '8000 W', torque: '280 Nm', battery: '72V 35Ah (2520Wh)', speed: { v: '85' }, offroad: true, helmet: 'hlmMx', use: 'use4' },
  { slug: 'strike-cycles-shadow-72v-7kw-dirt-bike', power: '7000 W', torque: '250 Nm', battery: '72V 32Ah (2304Wh)', speed: { v: '80' }, offroad: true, helmet: 'hlmMx', use: 'use5' },
] as const;

export default async function ComparePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const dict: any = getTranslation(locale as Locale);
  const rows = dict.compareMatrix.rows;
  const cells = dict.compareMatrix.cells;
  const ui = dict.ui || {};
  const money = (n: number) => new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }).format(n);

  const items = COMPARE.map((c) => {
    const product = PRODUCTS.find((p) => p.slug === c.slug);
    const localized = (dict.products || []).find((p: any) => p.slug === c.slug);
    const price = product?.price ?? 0;
    return {
      ...c,
      category: product?.category ?? 'e-bike-umbausaetze',
      name: localized?.name || product?.name || c.slug,
      price: money(price),
      cryptoPrice: money(Math.round(price * 0.95 * 100) / 100),
      speedText: 'cut' in c.speed ? cells.speedCut : cells.speedApprox.replace('{v}', (c.speed as any).v),
    };
  });

  return (
    <div className="py-12 bg-[#0C0E15]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Breadcrumb */}
        <nav aria-label={dict.a11y?.breadcrumb || 'Breadcrumb'} className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
          <Link href="/" className="hover:text-white transition-colors">{dict.nav?.home || 'Home'}</Link>
          <span>/</span>
          <span className="text-slate-300">{dict.comparePage?.breadcrumb}</span>
        </nav>

        {/* Header */}
        <div className="space-y-3">
          <div className="inline-block px-2.5 py-1 bg-[#191B22] border border-[#2B2D34] text-slate-300 text-xs font-mono rounded">
            {ui.u82}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{ui.u83}</h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-3xl leading-relaxed">{ui.u84}</p>
        </div>

        {/* Comparison Table */}
        <div className="bg-[#13151C] border border-[#26282F] rounded-xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#171920] border-b border-[#282A31] text-white font-mono">
                  <th scope="col" className="p-4 font-bold text-slate-300 min-w-[180px]">{rows.feature}</th>
                  {items.map((item) => (
                    <th scope="col" key={item.slug} className="p-4 font-bold min-w-[200px]">
                      <div>{item.name}</div>
                      <div className="text-[11px] text-[#7FA8FF] mt-0.5">{item.price}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#202229] font-sans text-slate-300">

                <tr className="bg-[#15171E]">
                  <th scope="row" className="p-4 text-left font-bold font-mono text-white">{rows.status}</th>
                  {items.map((item) => (
                    <td key={item.slug} className="p-4">
                      {!item.offroad ? (
                        <div className="flex items-start gap-1.5 text-emerald-400 font-bold font-mono text-[11px]">
                          <ShieldCheck className="w-4 h-4 shrink-0" />
                          <span>{cells.stPedelec}</span>
                        </div>
                      ) : (
                        <div className="flex items-start gap-1.5 text-amber-400 font-bold font-mono text-[11px]">
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                          <span>{cells.stOff}</span>
                        </div>
                      )}
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-left font-bold font-mono text-slate-400">{rows.power}</th>
                  {items.map((item) => (<td key={item.slug} className="p-4 font-mono font-medium text-white">{item.power}</td>))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-left font-bold font-mono text-slate-400">{rows.torque}</th>
                  {items.map((item) => (<td key={item.slug} className="p-4 font-mono text-[#7FA8FF] font-bold">{item.torque}</td>))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-left font-bold font-mono text-slate-400">{rows.battery}</th>
                  {items.map((item) => (<td key={item.slug} className="p-4 font-mono">{item.battery}</td>))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-left font-bold font-mono text-slate-400">{rows.speed}</th>
                  {items.map((item) => (<td key={item.slug} className="p-4 font-mono">{item.speedText}</td>))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-left font-bold font-mono text-slate-400">{rows.license}</th>
                  {items.map((item) => (<td key={item.slug} className="p-4 text-xs">{item.offroad ? cells.licOff : cells.licPedelec}</td>))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-left font-bold font-mono text-slate-400">{rows.gear}</th>
                  {items.map((item) => (<td key={item.slug} className="p-4 text-xs">{cells[item.helmet]}</td>))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-left font-bold font-mono text-slate-400">{rows.hazmat}</th>
                  {items.map((item) => (<td key={item.slug} className="p-4 font-mono text-[11px] text-amber-300">{cells.adr}</td>))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-left font-bold font-mono text-slate-400">{rows.crypto}</th>
                  {items.map((item) => (<td key={item.slug} className="p-4 font-mono font-bold text-emerald-400">{item.cryptoPrice}</td>))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-left font-bold font-mono text-slate-400">{rows.use}</th>
                  {items.map((item) => (<td key={item.slug} className="p-4 text-xs text-slate-400">{cells[item.use]}</td>))}
                </tr>

                <tr className="bg-[#15171E]">
                  <th scope="row" className="p-4 text-left font-bold font-mono text-white">{rows.page}</th>
                  {items.map((item) => (
                    <td key={item.slug} className="p-4">
                      <Link
                        href={`/shop/${item.category}/${item.slug}` as any}
                        className="inline-flex items-center gap-1 text-[#7FA8FF] hover:text-white font-mono font-bold text-xs"
                      >
                        <span>{ui.u85}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  ))}
                </tr>

              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
