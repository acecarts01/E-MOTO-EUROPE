'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { CartProvider, useCart } from '@/src/lib/cart-context';
import { AnnouncementBar } from '@/src/components/AnnouncementBar';
import { Nav } from '@/src/components/Nav';
import { Footer } from '@/src/components/Footer';
import { ChatHub } from '@/src/components/ChatHub';
import { CookieBanner } from '@/src/components/CookieBanner';
import { useTranslations } from 'next-intl';

// Closed until the visitor opens them (or, for the review note, until it is due), so their code is not
// part of the first page load.
const CartDrawer = dynamic(() => import('@/src/components/CartDrawer').then((m) => m.CartDrawer), { ssr: false });
const SearchModal = dynamic(() => import('@/src/components/SearchModal').then((m) => m.SearchModal), { ssr: false });
const ReviewPopupToast = dynamic(() => import('@/src/components/ReviewPopupToast').then((m) => m.ReviewPopupToast), { ssr: false });

function LazyCart() {
  const { isCartOpen } = useCart();
  const [used, setUsed] = useState(false);
  useEffect(() => { if (isCartOpen) setUsed(true); }, [isCartOpen]);
  return used || isCartOpen ? <CartDrawer /> : null;
}

export function SiteShell({ children, locale, messages }: { children: React.ReactNode, locale: string, messages: any }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchUsed, setSearchUsed] = useState(false);
  const t = useTranslations('nav');

  return (
    <CartProvider initialLocale={locale as any} messages={messages}>
      <div className="min-h-screen flex flex-col bg-[#0C0E15] text-slate-100 antialiased selection:bg-[#285FE8] selection:text-white">
        
        {/* Skip to Main Link for WCAG 2.2 AA */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 bg-[#285FE8] text-white px-4 py-2 rounded-md font-mono text-xs font-bold shadow-xl"
        >
          {t('skipToMain') || 'Zum Hauptinhalt springen'}
        </a>

        {/* Top Announcements */}
        <AnnouncementBar />

        {/* Global Navigation */}
        <Nav onOpenSearch={() => { setSearchUsed(true); setSearchOpen(true); }} />

        {/* Main Viewport Content */}
        <main id="main" className="flex-1">
          {children}
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Slide-over Cart Drawer */}
        <LazyCart />

        {/* Live Chat Hub (Native GDPR Compliant) */}
        <ChatHub />

        {/* Strict TTDSG / DSGVO Cookie Banner */}
        <CookieBanner />

        {/* Real-Time Trustpilot Review Pop-up (every 2 minutes) */}
        <ReviewPopupToast />

        {/* Client-side Instant Search Modal */}
        {searchUsed && <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />}

      </div>
    </CartProvider>
  );
}
