'use client';

import React, { useState } from 'react';
import { SITE } from '@/src/config/site-client';
import { useCart } from '@/src/lib/cart-context';
import { Calculator, CheckCircle2, Info, ArrowRight, Zap, ShieldCheck } from 'lucide-react';
import { Link } from '@/src/i18n/routing';

export function SubsidyClient() {
  const { locale, t } = useCart();
  const regionName = (code: string, fallback: string) => { try { return new Intl.DisplayNames([locale], { type: 'region' }).of(code) || fallback; } catch { return fallback; } };
  const [purchasePrice, setPurchasePrice] = useState<number>(1490);
  const [entityType, setEntityType] = useState<'private' | 'business'>('business');
  const [region, setRegion] = useState<'bayern' | 'bawue' | 'nrw' | 'other_de' | 'austria'>('bayern');
  const [bikeType, setBikeType] = useState<'pedelec' | 'cargo' | 'conversion'>('pedelec');

  // Calculation logic based on German municipal / state subsidy schemes
  let subsidyPercent = 0;
  let maxSubsidy = 0;

  if (bikeType === 'cargo') {
    subsidyPercent = entityType === 'business' ? 25 : 20;
    maxSubsidy = 1500;
  } else if (bikeType === 'conversion' || bikeType === 'pedelec') {
    if (region === 'bayern' || region === 'bawue') {
      subsidyPercent = entityType === 'business' ? 20 : 15;
      maxSubsidy = 500;
    } else {
      subsidyPercent = 15;
      maxSubsidy = 300;
    }
  }

  const calculatedSubsidy = Math.min(maxSubsidy, purchasePrice * (subsidyPercent / 100));
  const effectiveCost = Math.max(0, purchasePrice - calculatedSubsidy);
  const vatDeduction = entityType === 'business' ? purchasePrice * (19 / 119) : 0;
  const netEffectiveCost = entityType === 'business' ? effectiveCost - vatDeduction : effectiveCost;

  return (
    <div className="py-12 bg-[#0C0E15]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Breadcrumb */}
        <nav aria-label={t.a11y?.breadcrumb || 'Breadcrumb'} className="crumbs text-xs font-mono text-slate-400 flex items-center gap-1.5">
          <Link href="/" className="hover:text-white transition-colors">{t.nav?.home || 'Home'}</Link>
          <span>/</span>
          <span className="text-slate-300">{t.nav.subsidies}</span>
        </nav>

        {/* Title */}
        <div className="space-y-3">
          <div className="inline-block px-2.5 py-1 bg-[#191B22] border border-[#2B2D34] text-slate-300 text-xs font-mono rounded">
            {((t as any).ui?.u23 ?? 'STATE & MUNICIPAL SUBSIDIES 2026')}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            {((t as any).ui?.u24 ?? 'E-Mobility Subsidy Calculator')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-3xl leading-relaxed">
            {((t as any).ui?.u25 ?? 'Calculate state subsidies from municipalities, states, and BAFA for commercial use and EN 15194 pedelec systems.')}
          </p>
        </div>

        {/* Interactive Calculator Box */}
        <div className="bg-[#13151C] border border-[#26282F] rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start shadow-2xl">
          
          {/* Controls */}
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-sm font-bold text-white font-mono uppercase tracking-wide flex items-center gap-2">
              <Calculator className="w-4 h-4 text-[#7FA8FF]" />
              <span>{((t as any).ui?.u26 ?? 'Configure Parameters')}</span>
            </h2>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1.5">
                {((t as any).ui?.u27 ?? 'Purchase Price (incl. VAT)')}: €{purchasePrice}
              </label>
              <input
                type="range"
                min="500"
                max="5000"
                step="50"
                value={purchasePrice}
                onChange={e => setPurchasePrice(parseInt(e.target.value))}
                className="w-full accent-[#2F6BFF] bg-[#1F2128] h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1">
                <span>€500</span>
                <span>€2.500</span>
                <span>€5.000</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
              <div>
                <label className="block text-slate-400 mb-1">{((t as any).ui?.u28 ?? 'Buyer Type:')}</label>
                <div className="flex-wrap flex rounded border border-[#2A2C33] bg-[#171920] p-1">
                  <button
                    type="button"
                    onClick={() => setEntityType('business')}
                    className={`flex-1 min-w-fit max-[319px]:basis-full px-2 py-2 text-center rounded transition-colors ${
                      entityType === 'business' ? 'bg-[#285FE8] text-white font-bold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {((t as any).ui?.u29 ?? 'Business')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEntityType('private')}
                    className={`flex-1 min-w-fit max-[319px]:basis-full px-2 py-2 text-center rounded transition-colors ${
                      entityType === 'private' ? 'bg-[#285FE8] text-white font-bold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {((t as any).ui?.u30 ?? 'Private')}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">{((t as any).ui?.u31 ?? 'Vehicle Class:')}</label>
                <select
                  value={bikeType}
                  onChange={e => setBikeType(e.target.value as 'pedelec' | 'cargo' | 'conversion')}
                  className="w-full bg-[#171920] border border-[#2A2C33] text-slate-200 rounded px-3 py-1.5 focus:outline-none"
                >
                  <option value="pedelec">250W StVZO Pedelec</option>
                  <option value="conversion">{((t as any).ui?.u32 ?? 'Conversion Kit (Legal)')}</option>
                  <option value="cargo">{((t as any).ui?.u33 ?? 'E-Cargo Bike')}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">
                {((t as any).ui?.u34 ?? 'Region / Subsidy Zone:')}
              </label>
              <select
                value={region}
                onChange={e => setRegion(e.target.value as 'bayern' | 'bawue' | 'nrw' | 'other_de' | 'austria')}
                className="w-full bg-[#171920] border border-[#2A2C33] text-slate-200 rounded px-3 py-2 text-xs font-mono focus:outline-none"
              >
                <option value="bayern">Bayern (DE)</option>
                <option value="bawue">Baden-Württemberg (DE)</option>
                <option value="nrw">Nordrhein-Westfalen (DE)</option>
                <option value="other_de">{(t as any).ui?.restDE}</option>
                <option value="austria">{regionName('AT', 'Österreich')} (AT)</option>
              </select>
            </div>

            <div className="p-3 bg-[#16181F] border border-[#26282F] rounded text-[11px] text-slate-400 leading-snug flex items-start gap-2">
              <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <span>
                {((t as any).ui?.u35 ?? 'Note: Subsidy programs always refer to EN 15194 pedelecs or commercial cargo bikes. Pure off-road sporting gear is not eligible.')}
              </span>
            </div>
          </div>

          {/* Results Summary Box */}
          <div className="lg:col-span-5 bg-[#181A21] border border-[#2F3138] rounded-xl p-6 space-y-5">
            <h3 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
              {((t as any).ui?.u36 ?? 'Result & Savings')}
            </h3>

            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between text-slate-400">
                <span>{((t as any).ui?.u37 ?? 'Gross Price:')}</span>
                <span>€{purchasePrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-emerald-400 font-bold">
                <span>{((t as any).ui?.u38 ?? 'Estimated Subsidy:')}</span>
                <span>-€{calculatedSubsidy.toFixed(2)}</span>
              </div>
              {entityType === 'business' && (
                <div className="flex justify-between text-sky-400 text-[11px]">
                  <span>{((t as any).ui?.u39 ?? 'VAT Deduction (19%):')}</span>
                  <span>-€{vatDeduction.toFixed(2)}</span>
                </div>
              )}

              <div className="pt-3 border-t border-[#2B2D34] flex justify-between items-baseline">
                <span className="font-bold text-white text-sm">{((t as any).ui?.u40 ?? 'Effective Net Cost:')}</span>
                <span className="text-xl font-extrabold text-[#7FA8FF]">
                  €{netEffectiveCost.toFixed(2)}
                </span>
              </div>
            </div>

            <div className="p-3 bg-[#12141B] rounded border border-[#22242B] text-[11px] text-slate-400 space-y-1 font-mono">
              <div className="text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{((t as any).ui?.u41 ?? 'Up to {n}% total savings').replace('{n}', String(Math.round(((purchasePrice - netEffectiveCost) / purchasePrice) * 100)))}</span>
              </div>
              <p className="font-sans leading-tight">
                {((t as any).ui?.u42 ?? 'Additionally, commercial customers can benefit from specific tax deductions for e-bikes.')}
              </p>
            </div>

            <Link
              href={"/shop/e-bike-umbausaetze/250w-pedelec-umbausatz-en-15194" as any}
              className="w-full py-3 bg-[#285FE8] hover:bg-[#2459E0] text-white font-mono font-bold text-xs uppercase tracking-wider rounded text-center block transition-colors"
            >
              {((t as any).ui?.u43 ?? 'View Eligible 250W Kit')}
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}
