'use client';

import React from 'react';
import { Link } from '@/src/i18n/routing';
import { useCart, useI18n } from '@/src/lib/cart-context';
import { ShieldCheck, Cookie } from 'lucide-react';

export function CookieBanner() {
  const { t } = useI18n();
  const { cookieConsent, acceptCookies, declineCookies, mounted } = useCart();

  if (!mounted || cookieConsent !== null) return null;

  return (
    <div
      role="region"
      aria-label={t.a11y?.privacySettings || 'Privacy settings'}
      className="fixed bottom-0 inset-x-0 z-50 p-4 bg-[#0F1118]/98 border-t border-[#2A2C33] text-white shadow-2xl backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        
        <div className="flex items-start gap-3 max-w-4xl text-xs text-slate-300">
          <div className="p-2 bg-[#1B1D24] rounded border border-[#2E3037] text-[#7FA8FF] shrink-0">
            <Cookie className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="font-bold text-white font-mono flex items-center gap-2">
              <span>{t.compliance?.cookieTitle}</span>
              <span className="text-[10px] text-emerald-400 font-normal border border-emerald-500/30 px-1.5 py-0.2 rounded">
                {t.compliance?.noTrackers}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              {t.compliance?.cookieText}{' '}
              <Link prefetch={false} href={'/datenschutz' as any} className="text-white underline hover:text-[#7FA8FF]">
                {t.footer?.privacy}
              </Link>{' · '}
              <Link prefetch={false} href={'/impressum' as any} className="text-white underline hover:text-[#7FA8FF]">
                {t.legalContent?.impressumTitle}
              </Link>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 w-full md:w-auto">
          <button
            type="button"
            onClick={acceptCookies}
            className="flex-1 md:flex-none py-2 px-4 bg-[#285FE8] hover:bg-[#2459E0] text-white font-mono text-xs font-bold rounded transition-colors"
          >
            {t.compliance?.cookieAccept}
          </button>
          <button
            type="button"
            onClick={declineCookies}
            className="flex-1 md:flex-none py-2 px-4 bg-[#1D1F26] hover:bg-[#282A31] text-slate-300 hover:text-white font-mono text-xs rounded transition-colors border border-[#303239]"
          >
            {t.compliance?.cookieNecessary}
          </button>
        </div>

      </div>
    </div>
  );
}
