import React from 'react';
import { Metadata } from 'next';
import { SITE, CONTACT } from '@/src/config/site';
import { JsonLd } from '@/src/components/JsonLd';
import { ContactClient } from '@/src/components/ContactClient';
import { setRequestLocale } from 'next-intl/server';
import { getHrefLangAlternates, localizedUrl, pageMeta, getTranslation, type Locale } from '@/src/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const alternates = getHrefLangAlternates('/contact', locale);
  
  return {
    ...pageMeta(locale, 'contact'),
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
    other: {
      'og:updated_time': new Date().toISOString(),
    },
  };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  
  // Enable static rendering
  setRequestLocale(locale);

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: SITE.name,
    description: pageMeta(locale, 'contact').description as string,
    url: localizedUrl('/contact', locale),
    mainEntity: {
      '@type': 'Organization',
      name: SITE.name,
      telephone: CONTACT.phone,
      email: CONTACT.emailEncoded,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Industriepark Süd 14',
        postalCode: '85356',
        addressLocality: 'Freising / München',
        addressCountry: 'DE'
      }
    }
  };

  return (
    <>
      <JsonLd data={contactSchema} />
      <ContactClient />
    </>
  );
}
