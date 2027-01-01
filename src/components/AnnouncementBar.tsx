'use client';

import React, { useState, useEffect } from 'react';
import { useCart } from '@/src/lib/cart-context';
import { SHOP, CONTACT } from '@/src/config/site-client';
import { Zap, Truck, ShieldCheck, MessageCircle, ChevronLeft, ChevronRight, Star } from 'lucide-react';

export function AnnouncementBar() {
  const { t, locale } = useCart();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      icon: <Zap className="w-3.5 h-3.5 text-[#7FA8FF]" />,
      text: t.announcements?.cryptoDiscount || '5% Sofortrabatt bei Zahlung mit Krypto (Bitcoin & USDT)'
    },
    {
      icon: <Zap className="w-3.5 h-3.5 text-[#FFB020]" />,
      text: t.announcements?.payments || 'Pay by SEPA, SEPA Instant, credit card or crypto: 5% off with BTC & USDT'
    },
    {
      icon: <Truck className="w-3.5 h-3.5 text-[#7FA8FF]" />,
      text: t.announcements?.freeShipping || `Versandkostenfrei ab ${SHOP.freeShippingThreshold} € für Zubehör & Komponenten`
    },
    {
      icon: <Truck className="w-3.5 h-3.5 text-[#7FA8FF]" />,
      text: t.announcements?.shipEU || 'Shipping to Germany, all EU-27 states, Switzerland and the United Kingdom'
    },
    {
      icon: <ShieldCheck className="w-3.5 h-3.5 text-[#7FA8FF]" />,
      text: t.announcements?.adrSafety || 'Gefahrgut-Zertifiziert: Gesetzeskonformer ADR Klasse 9 Versand für Traktionsakkus'
    },
    {
      icon: <ShieldCheck className="w-3.5 h-3.5 text-[#7FA8FF]" />,
      text: t.announcements?.offroad || 'E-motos for private land and race tracks only (off-road only)'
    },
    {
      icon: <Star className="w-3.5 h-3.5 text-[#00b67a] fill-[#00b67a]" />,
      text: (((t as any).ui?.tpAnnounce) || 'Trustpilot: 4.9 / 5.0 Excellent ({n}+ verified reviews)').replace('{n}', '487')
    },
    {
      icon: <MessageCircle className="w-3.5 h-3.5 text-[#7FA8FF]" />,
      text: t.announcements?.whatsappAdvice || `Technische Werkstattberatung per WhatsApp: ${CONTACT.whatsapp}`
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="bg-[#0A0C13] border-b border-[#21232A] text-slate-300 text-xs py-2 px-4 select-none relative z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <button
          onClick={() => setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length)}
          className="p-2.5 -my-1.5 shrink-0 hover:text-white transition-colors"
          aria-label={t.a11y?.prevAnnouncement || 'Previous announcement'}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center justify-center gap-2 overflow-hidden text-center mx-2 font-medium">
          {slides[currentSlide].icon}
          <span className="truncate">{slides[currentSlide].text}</span>
        </div>

        <button
          onClick={() => setCurrentSlide(prev => (prev + 1) % slides.length)}
          className="p-2.5 -my-1.5 shrink-0 hover:text-white transition-colors"
          aria-label={t.a11y?.nextAnnouncement || 'Next announcement'}
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
