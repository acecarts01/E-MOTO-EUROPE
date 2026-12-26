import type { Metadata } from 'next';
import '../globals.css';
import { SITE } from '@/src/config/site';
import { HtmlShell } from '@/src/components/HtmlShell';
import { SiteShell } from '@/src/components/SiteShell';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { routing } from '@/src/i18n/routing';
import { notFound } from 'next/navigation';
import { clientMessages } from '@/src/lib/client-messages';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Defaults only; every page sets its own title, description, canonical and social tags (src/lib/seo.ts).
export const metadata: Metadata = {
  metadataBase: new URL(`https://${SITE.domain}`),
  title: SITE.name,
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '32x32 48x48' },
      { url: '/favicon.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: '/apple-touch-icon.png',
  },
  other: {
    'google-site-verification': SITE.gscVerification,
    'msvalidate.01': SITE.bingVerification,
    'indexnow': SITE.indexNowKey,
  },
};

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  // Only the 'nav' namespace is read through next-intl on the client (SiteShell skip link).
  // Everything else reaches client components through SiteShell -> CartProvider as ONE locale
  // without the product and guide texts, which each page adds itself (src/lib/client-messages.ts).
  const messages = await getMessages();

  return (
    <HtmlShell lang={locale}>
      <NextIntlClientProvider messages={{ nav: (messages as any).nav }} locale={locale}>
        <SiteShell locale={locale} messages={clientMessages(locale)}>
          {children}
        </SiteShell>
      </NextIntlClientProvider>
    </HtmlShell>
  );
}
