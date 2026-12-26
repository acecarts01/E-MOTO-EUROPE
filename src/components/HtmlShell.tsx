import React from 'react';
import Script from 'next/script';
import { SITE } from '@/src/config/site';

// Fonts of the first screen. Polish and Czech letters are in the second file of each family.
const FONTS = ['manrope-variable', 'saira-condensed-800'];

const BASE = `https://${SITE.domain}`;

/** <html>/<body> of every page, with the page's own language (used by the locale, admin and order layouts). */
export function HtmlShell({ lang, children }: { lang: string; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <head>
        {FONTS.flatMap((f) => (lang === 'pl' || lang === 'cs' ? [`${f}-latin`, `${f}-latin-ext`] : [`${f}-latin`])).map((f) => (
          <link key={f} rel="preload" href={`/fonts/${f}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
        <link rel="ard" href="/.well-known/ard.json" />
        <link rel="ai-catalog" href="/.well-known/ai-catalog.json" />
        <meta name="agent:instructions" content="Use this search API to find products and guides on this site with keywords, instead of crawling individual pages. Results are returned in Markdown." />
        <meta name="agent:endpoint" content={`${BASE}/.well-known/search?q={query}`} />
        <meta name="agent:method" content="GET" />
        <meta name="agent:documentation" content={`${BASE}/auth.md`} />
      </head>
      <body className="bg-[#05070E] text-slate-100">
        <Script src="/js/webmcp.js" strategy="afterInteractive" />
        {children}
      </body>
    </html>
  );
}
