'use client';

import React from 'react';
import { CONTACT, SITE } from '@/src/config/site-client';
import { useCart } from '@/src/lib/cart-context';

/** Live chat: one floating WhatsApp button, bottom right. A plain link, so no third-party script loads. */
export function ChatHub() {
  const { t } = useCart();
  const label = t.chat?.whatsappFastLane || 'WhatsApp Werkstatt-Chat';

  return (
    <a
      href={`https://wa.me/${CONTACT.whatsappClean}?text=${encodeURIComponent((((t as any).ui?.waChat) || 'Hello {shop} workshop, I need advice.').replace('{shop}', SITE.name))}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed bottom-6 right-4 sm:right-6 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-[#08210F] shadow-2xl transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
    >
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.16-1.5A9.94 9.94 0 1 0 12.04 2Zm0 1.8a8.13 8.13 0 1 1-4.15 15.12l-.3-.18-3.06.9.92-2.98-.2-.31A8.13 8.13 0 0 1 12.04 3.8Zm-3.1 3.9c-.17 0-.45.06-.68.32-.24.26-.9.88-.9 2.14s.92 2.49 1.05 2.66c.13.17 1.78 2.85 4.4 3.88 2.18.86 2.62.69 3.1.65.47-.05 1.52-.62 1.74-1.22.21-.6.21-1.11.15-1.22-.07-.11-.24-.17-.5-.3l-1.73-.85c-.24-.09-.41-.13-.58.13-.17.26-.67.84-.82 1.01-.15.17-.3.2-.56.07-.26-.13-1.09-.4-2.08-1.28a7.8 7.8 0 0 1-1.44-1.79c-.15-.26-.02-.4.11-.53l.39-.45c.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.45l-.79-1.9c-.2-.5-.42-.43-.58-.44h-.52Z" />
      </svg>
      <span className="sr-only">{label} {SITE.name}</span>
    </a>
  );
}
