import React from 'react';
import { Metadata } from 'next';
import { SITE } from '@/src/config/site';
import { ShopIndexClient } from '@/src/components/ShopIndexClient';
import { setRequestLocale } from 'next-intl/server';
import { getHrefLangAlternates, pageMeta, getTranslation, type Locale } from '@/src/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const alternates = getHrefLangAlternates('/shop', locale);
  
  return {
    ...pageMeta(locale, 'shop'),
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
    other: {
      'og:updated_time': new Date().toISOString(),
    },
  };
}

export default async function ShopIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ShopIndexClient />;
}
