'use client';

import React, { useState } from 'react';
import { useCart } from '@/src/lib/cart-context';
import { Truck, Search, AlertTriangle, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Link } from '@/src/i18n/routing';

export function TrackingClient() {
  const { locale, t } = useCart();
  const [trackingNumber, setTrackingNumber] = useState('');
  const [result, setResult] = useState<null | {
    carrier: string;
    status: string;
    step: number;
    destination: string;
    details: string;
  }>(null);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber.trim()) return;

    const tn = trackingNumber.toUpperCase();
    if (tn.startsWith('DAC') || tn.startsWith('SCH') || tn.startsWith('TQE') || tn.startsWith('EMO')) {
      setResult({
        carrier: ((t as any).ui?.u44 ?? 'Dachser Logistics (ADR Class 9 Hazmat)'),
        status: ((t as any).ui?.u45 ?? 'Out for delivery — Recipient will be called'),
        step: 3,
        destination: 'EU / Central Depot',
        details: ((t as any).ui?.u46 ?? 'Hazmat traction battery UN 3480 in specialized container. Signature required.')
      });
    } else {
      setResult({
        carrier: 'DHL Paket Express',
        status: ((t as any).ui?.u47 ?? 'Processed at parcel center'),
        step: 2,
        destination: 'Europe',
        details: ((t as any).ui?.u48 ?? 'Parcel shipping for accessories and small components.')
      });
    }
  };

  return (
    <div className="py-12 bg-[#0C0E15]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Breadcrumb */}
        <nav aria-label={t.a11y?.breadcrumb || 'Breadcrumb'} className="crumbs text-xs font-mono text-slate-400 flex items-center gap-1.5">
          <Link href="/" className="hover:text-white transition-colors">{t.nav?.home || 'Home'}</Link>
          <span>/</span>
          <span className="text-slate-300">{t.nav.tracking}</span>
        </nav>

        {/* Title */}
        <div className="space-y-3">
          <div className="inline-block px-2.5 py-1 bg-[#191B22] border border-[#2B2D34] text-slate-300 text-xs font-mono rounded">
            {((t as any).ui?.u49 ?? 'LOGISTICS & FREIGHT TRACKING')}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            {((t as any).ui?.u50 ?? 'Shipment Tracking')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
            {((t as any).ui?.u51 ?? 'Track your order for small parts (DHL) or heavy e-motos and traction batteries (Dachser / DB Schenker).')}
          </p>
        </div>

        {/* Lookup Box */}
        <div className="bg-[#13151C] border border-[#26282F] rounded-xl p-6 sm:p-8 shadow-xl space-y-6">
          <form onSubmit={handleLookup} className="space-y-4">
            <label className="block text-xs font-mono text-slate-300">
              {((t as any).ui?.u52 ?? 'Enter tracking or order number:')}
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                required
                value={trackingNumber}
                onChange={e => setTrackingNumber(e.target.value)}
                placeholder="z. B. EMO-261230-7K4QM-EU"
                className="flex-1 bg-[#171920] border border-[#2C2E35] rounded px-4 py-3 text-white text-xs font-mono uppercase placeholder-slate-400 focus:outline-none focus:border-[#2F6BFF]"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#285FE8] hover:bg-[#2459E0] text-white font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" />
                <span>{((t as any).ui?.u53 ?? 'Check Status')}</span>
              </button>
            </div>
          </form>

          {/* Tracking Result View */}
          {result && (
            <div className="pt-6 border-t border-[#24262D] space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">{((t as any).ui?.u54 ?? 'Carrier')}:</span>
                <span className="text-white font-bold">{result.carrier}</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">{((t as any).ui?.u55 ?? 'Status')}:</span>
                <span className="text-emerald-400 font-bold">{result.status}</span>
              </div>

              {/* Progress Steps */}
              <div className="grid grid-cols-3 gap-2 py-3 text-center text-[10px] font-mono">
                <div className="p-2 rounded bg-emerald-950/60 border border-emerald-800 text-emerald-300">
                  1. {((t as any).ui?.u56 ?? 'Dispatch')}
                </div>
                <div className="p-2 rounded bg-emerald-950/60 border border-emerald-800 text-emerald-300">
                  2. {((t as any).ui?.u57 ?? 'Transit')}
                </div>
                <div className="p-2 rounded bg-[#1E2027] border border-[#2E3037] text-slate-300">
                  3. {((t as any).ui?.u58 ?? 'Delivery')}
                </div>
              </div>

              <div className="p-3 bg-[#171920] rounded border border-[#272930] text-xs text-slate-300 leading-snug">
                {result.details}
              </div>
            </div>
          )}
        </div>

        {/* Speditions-Hinweise */}
        <div className="bg-[#11131A] border border-[#21232A] rounded-xl p-6 text-xs text-slate-400 space-y-3">
          <h2 className="text-sm font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2">
            <Truck className="w-4 h-4 text-amber-500" />
            <span>{((t as any).ui?.u59 ?? 'Freight Shipping Notes')}</span>
          </h2>
          <p className="leading-relaxed">
            {((t as any).ui?.u60 ?? 'Freight deliveries (e.g. complete bikes or batteries) are made via truck with hydraulic tail-lift. The carrier will call you to schedule delivery.')}
          </p>
        </div>

      </div>
    </div>
  );
}
