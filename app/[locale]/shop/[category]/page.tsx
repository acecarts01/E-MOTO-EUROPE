import React from 'react';
import type { Metadata } from 'next';
import { getTranslation, localizedUrl, type Locale } from '@/src/lib/i18n';
import { lastmodOf, pageMetadata } from '@/src/lib/seo';
import { breadcrumb } from '@/src/lib/schema';
import { I18nPatch } from '@/src/lib/cart-context';
import { postTexts, productTexts } from '@/src/lib/client-messages';
import { notFound } from 'next/navigation';
import { CATEGORIES, POSTS, PRODUCTS, SITE, SEO } from '@/src/config/site';
import { JsonLd } from '@/src/components/JsonLd';
import { CategoryClient } from '@/src/components/CategoryClient';

import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/src/i18n/routing';

// Unknown addresses get the prerendered 404 page
export const dynamicParams = false;

export async function generateStaticParams() {
  const paths = [];
  for (const locale of routing.locales) {
    for (const category of CATEGORIES) {
      paths.push({ locale, category: category.slug });
    }
  }
  return paths;
}

export async function generateMetadata({ params }: { params: Promise<{ category: string, locale: string }> }): Promise<Metadata> {
  const { category: catSlug, locale } = await params;
  const category = CATEGORIES.find(c => c.slug === catSlug);
  if (!category) return {};
  const seo = (SEO.categories as Record<string, Record<string, { title: string; description: string }>>)[category.slug]?.[locale];
  return pageMetadata({
    locale,
    path: `/shop/${category.slug}`,
    title: seo?.title ?? `${category.name} | ${SITE.name}`,
    description: seo?.description ?? category.description,
    updated: lastmodOf(`category:${category.slug}`),
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string, locale: string }>;
}) {
  const { category: catSlug, locale } = await params;
  setRequestLocale(locale);
  const category = CATEGORIES.find(c => c.slug === catSlug);

  if (!category) {
    notFound();
  }

  const t = getTranslation(locale as Locale);
  const name = (t.categories || []).find((c: any) => c.slug === catSlug)?.name || category.name;
  const slugs = PRODUCTS.filter(p => p.category === catSlug).map(p => p.slug);
  const products = productTexts(locale, slugs, ['name', 'shortDescription']);
  const guides = POSTS.filter(p => (p.related || []).some(r => slugs.includes(r))).slice(0, 8).map(p => p.slug);

  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: products.length,
    itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: localizedUrl(`/shop/${catSlug}/${p.slug}`, locale) })),
  };

  return (
    <>
      <JsonLd data={breadcrumb(locale, [
        { name: t.nav?.home || 'Home', path: '/' },
        { name: t.shopPage?.breadcrumb || 'Shop', path: '/shop' },
        { name, path: `/shop/${catSlug}` },
      ])} />
      <JsonLd data={listSchema} />
      <I18nPatch products={products} posts={postTexts(locale, guides)}>
        <CategoryClient catSlug={catSlug} />
      </I18nPatch>
    </>
  );
}
