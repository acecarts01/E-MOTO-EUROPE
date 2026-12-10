import Script from 'next/script';
import { Saira_Condensed, Manrope, IBM_Plex_Mono } from 'next/font/google';

const display = Saira_Condensed({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700', '800', '900'],
  variable: '--nf-display',
  display: 'swap',
});
const body = Manrope({ subsets: ['latin', 'latin-ext'], variable: '--nf-body', display: 'swap' });
const mono = IBM_Plex_Mono({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700'], variable: '--nf-mono', display: 'swap' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="bg-[#05070E] text-slate-100">
        <Script src="/js/webmcp.js" strategy="afterInteractive" />
        {children}
      </body>
    </html>
  );
}
