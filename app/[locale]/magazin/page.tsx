import React from 'react';
import { Metadata } from 'next';
import { POSTS } from '@/src/config/site';
import { I18nPatch } from '@/src/lib/cart-context';
import { postTexts } from '@/src/lib/client-messages';
import { breadcrumb } from '@/src/lib/schema';
import { JsonLd } from '@/src/components/JsonLd';
import { MagazineIndexClient } from '@/src/components/MagazineIndexClient';
import { setRequestLocale } from 'next-intl/server';
import { getTranslation, type Locale } from '@/src/lib/i18n';
import { infoMetadata } from '@/src/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return infoMetadata(locale, 'magazin');
}

export default async function MagazineIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = getTranslation(locale as Locale);

  return (
    <>
      <JsonLd data={breadcrumb(locale, [{ name: t.nav?.home || 'Home', path: '/' }, { name: t.ui?.u94 || 'Magazine', path: '/magazin' }])} />
      <I18nPatch posts={postTexts(locale, POSTS.map((p) => p.slug), ['title', 'excerpt', 'category', 'readTime'])}>
        <MagazineIndexClient />
      </I18nPatch>
    </>
  );
}
