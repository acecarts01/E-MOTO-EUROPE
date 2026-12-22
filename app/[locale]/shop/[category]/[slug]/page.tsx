import React from 'react';
import { getHrefLangAlternates, localizedUrl } from '@/src/lib/i18n';
import { notFound } from 'next/navigation';
import { PRODUCTS, SITE } from '@/src/config/site';
import { JsonLd } from '@/src/components/JsonLd';
import { ProductClient } from '@/src/components/ProductClient';
import { I18nPatch } from '@/src/lib/cart-context';
import { fullProduct } from '@/src/lib/client-messages';

import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/src/i18n/routing';

export async function generateStaticParams() {
  const paths = [];
  for (const locale of routing.locales) {
    for (const p of PRODUCTS) {
      paths.push({ locale, category: p.category, slug: p.slug });
    }
  }
  return paths;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const product = PRODUCTS.find(p => p.slug === slug);
  if (!product) return {};

  let loc: any = {};
  try {
    const msgs = (await import(`@/src/messages/${locale}.json`)).default as any;
    loc = (msgs.products || []).find((p: any) => p.slug === slug) || {};
  } catch {}
  const heading = loc.metaTitle || product.name;
  const desc = loc.shortDescription || product.shortDescription;
  const kw: string[] = loc.keywords ? [loc.keywords.primary, ...(loc.keywords.secondary || []), ...(loc.keywords.tags || [])] : [];

  return {
    title: `${heading} | ${SITE.name}`,
    description: desc,
    ...(kw.length ? { keywords: kw } : {}),
    alternates: getHrefLangAlternates(`/shop/${product.category}/${product.slug}`, locale),
    openGraph: {
      title: `${heading} | ${SITE.name}`,
      description: desc,
      images: [{ url: `https://${SITE.domain}${product.images[0]}` }],
    },
    other: {
      'og:updated_time': new Date().toISOString(),
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  const product = PRODUCTS.find(p => p.slug === slug);

  if (!product) {
    notFound();
  }

  // Schema: Product
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images.map(img => `https://${SITE.domain}${img}`),
    sku: `EMO-${product.slug.toUpperCase()}`,
    brand: {
      '@type': 'Brand',
      name: SITE.name
    },
    offers: {
      '@type': 'Offer',
      url: localizedUrl(`/shop/${product.category}/${product.slug}`, locale),
      priceCurrency: SITE.currency,
      price: product.price.toFixed(2),
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: SITE.legalName
      }
    }
  };

  return (
    <>
      <JsonLd data={productSchema} />
      <I18nPatch products={[fullProduct(locale, slug)]}>
        <ProductClient slug={slug} />
      </I18nPatch>
    </>
  );
}
