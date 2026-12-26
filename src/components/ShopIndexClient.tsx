'use client';

import React from 'react';
import { ProductBrowser } from '@/src/components/ProductBrowser';
import { useI18n } from '@/src/lib/cart-context';
import { Link } from '@/src/i18n/routing';

export function ShopIndexClient() {
  const { t } = useI18n();

  return (
    <div className="py-8 sm:py-12 bg-[#0C0E15]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Breadcrumb & Title */}
        <div className="space-y-3 mb-8">
          <div className="crumbs text-xs font-mono text-slate-400 flex items-center gap-1.5">
            <Link href="/" className="hover:text-white transition-colors">{t.nav?.home || 'Home'}</Link>
            <span>/</span>
            <span className="text-slate-300">{t.shopPage?.breadcrumb || 'Shop'}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            {t.shopPage?.title || 'E-Motos, Umbausätze & 72V Komponenten'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-3xl leading-relaxed">
            {t.shopPage?.subtitle || 'Wählen Sie zwischen EN-15194-konformen Pedelec-Umbausätzen (250W, EN 15194) für den Straßenverkehr und kompromisslosen Offroad-Sportgeräten (1000W–5000W, 72V) für Privatgelände.'}
          </p>
        </div>

        <ProductBrowser />

      </div>
    </div>
  );
}
