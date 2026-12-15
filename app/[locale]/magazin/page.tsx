import React from 'react';
import { Metadata } from 'next';
import { SITE } from '@/src/config/site';
import { JsonLd } from '@/src/components/JsonLd';
import { MagazineIndexClient } from '@/src/components/MagazineIndexClient';
import { setRequestLocale } from 'next-intl/server';
import { getHrefLangAlternates, localizedUrl, pageMeta, getTranslation, type Locale } from '@/src/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const alternates = getHrefLangAlternates('/magazin', locale);
  
  return {
    ...pageMeta(locale, 'magazin'),
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
    other: {
      'og:updated_time': new Date().toISOString(),
    },
  };
}

export default async function MagazineIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: ((getTranslation(locale as Locale)?.nav?.home) || 'Home'),
        item: `https://${SITE.domain}/`
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: ((getTranslation(locale as Locale)?.ui?.u94) ?? 'Magazine & Law'),
        item: localizedUrl('/magazin', locale)
      }
    ]
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <MagazineIndexClient />
    </>
  );
}
