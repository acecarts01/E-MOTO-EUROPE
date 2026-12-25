import React from 'react';
import { Metadata } from 'next';
import { POSTS, PRODUCTS } from '@/src/config/site';
import { SearchClient } from '@/src/components/SearchClient';
import { I18nPatch } from '@/src/lib/cart-context';
import { postTexts, productTexts } from '@/src/lib/client-messages';
import { setRequestLocale } from 'next-intl/server';
import { localizedUrl } from '@/src/lib/i18n';
import { infoMetadata } from '@/src/lib/seo';

// Search results are a tool for visitors, not a page for search engines: links are followed, the page is not indexed.
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { ...infoMetadata(locale, 'search'), alternates: { canonical: localizedUrl('/search', locale) }, robots: { index: false, follow: true } };
}

export default async function SearchPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <I18nPatch
      products={productTexts(locale, PRODUCTS.map((p) => p.slug), ['name', 'shortDescription'])}
      posts={postTexts(locale, POSTS.map((p) => p.slug), ['title', 'excerpt'])}
    >
      <SearchClient />
    </I18nPatch>
  );
}
