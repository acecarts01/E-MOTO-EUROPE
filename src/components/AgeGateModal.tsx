'use client';

import React from 'react';
import { useCart, useI18n } from '@/src/lib/cart-context';
import { AlertTriangle, ShieldAlert, Check } from 'lucide-react';

export function AgeGateModal() {
  const { isAgeVerified, verifyAge, locale, mounted } = useCart();
  const { t } = useI18n();
  const c = t.compliance || ({} as any);

  if (!mounted || isAgeVerified) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="age-gate-title">
      <div className="w-full max-w-lg bg-[#13151C] border-2 border-[#2F6BFF] rounded-xl p-6 text-white shadow-2xl space-y-4">
        
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#2F6BFF]/20 border border-[#2F6BFF] flex items-center justify-center text-[#7FA8FF] shrink-0">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h2 id="age-gate-title" className="text-base font-extrabold font-mono tracking-wide text-white uppercase">
              {c.ageGateTitle}
            </h2>
            <div className="text-[11px] text-slate-400 font-mono">
              {c.ageGateSubtitle}
            </div>
          </div>
        </div>

        <div className="bg-[#1A1C23] border border-[#2C2E35] rounded-lg p-3.5 text-xs text-slate-300 space-y-2 leading-relaxed">
          <p>
            {c.ageGateText}
          </p>
          <div className="flex items-start gap-2 text-amber-400 text-[11px]">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              {t.legalBanner?.offroadWarning}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={verifyAge}
            className="flex-1 py-3 px-4 bg-[#285FE8] hover:bg-[#2459E0] text-white font-bold font-mono text-xs rounded-md transition-colors flex items-center justify-center gap-2 shadow-lg"
          >
            <Check className="w-4 h-4" />
            <span>{c.ageGateConfirm}</span>
          </button>
          
          <button
            type="button"
            onClick={() => {
              window.location.href = 'https://www.google.de';
            }}
            className="py-3 px-4 bg-[#1D1F26] hover:bg-[#25272E] text-slate-400 hover:text-white font-mono text-xs rounded-md transition-colors"
          >
            {c.ageGateLeave}
          </button>
        </div>

      </div>
    </div>
  );
}
