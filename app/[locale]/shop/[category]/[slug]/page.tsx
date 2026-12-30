import React from 'react';
import type { Metadata } from 'next';
import { getTranslation, localizedUrl, type Locale } from '@/src/lib/i18n';
import { lastmodOf, pageMetadata, productDescription } from '@/src/lib/seo';
import { brandOf, breadcrumb, ORG_ID, returnPolicy, shippingDetails } from '@/src/lib/schema';
import { relatedSlugs } from '@/src/lib/related';
import { notFound, permanentRedirect } from 'next/navigation';
import { POSTS, PRODUCTS, SITE } from '@/src/config/site';
import { JsonLd } from '@/src/components/JsonLd';
import { ProductClient } from '@/src/components/ProductClient';
import { I18nPatch } from '@/src/lib/cart-context';
import { fullProduct, postTexts, productTexts } from '@/src/lib/client-messages';
import { plainDescription } from '@/src/lib/product-text';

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
}): Promise<Metadata> {
  const { slug, locale } = await params;
  const product = PRODUCTS.find(p => p.slug === slug);
  if (!product) return {};
  const loc = getTranslation(locale as Locale).products?.find((p: any) => p.slug === slug) || {};
  const kw = loc.keywords;

  // The shop name is appended only while the whole title stays within 60 characters.
  const base: string = loc.metaTitle || product.name;
  const withShop = `${base} | ${SITE.name}`;

  return pageMetadata({
    locale,
    path: `/shop/${product.category}/${product.slug}`,
    title: withShop.length <= 60 ? withShop : base,
    description: productDescription(locale, loc.shortDescription || product.shortDescription),
    updated: lastmodOf(`product:${slug}`),
    image: { url: `https://${SITE.domain}${product.images[0]}`, alt: loc.name || product.name },
    keywords: kw ? [kw.primary, ...(kw.secondary || []), ...(kw.tags || [])] : undefined,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string; locale: string }>;
}) {
  const { category, slug, locale } = await params;
  setRequestLocale(locale);
  const product = PRODUCTS.find(p => p.slug === slug);

  if (!product) {
    notFound();
  }
  if (category !== product.category) permanentRedirect(new URL(localizedUrl(`/shop/${product.category}/${slug}`, locale)).pathname);

  const t = getTranslation(locale as Locale);
  const full = fullProduct(locale, slug);
  const path = `/shop/${product.category}/${slug}`;
  const categoryName = (t.categories || []).find((c: any) => c.slug === product.category)?.name || product.categoryName;
  const related = relatedSlugs(slug);
  const guides = POSTS.filter(p => (p.related || []).includes(slug)).slice(0, 4).map(p => p.slug);
  const brand = brandOf(slug);
  const shipping = shippingDetails(product);

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${localizedUrl(path, locale)}#product`,
    name: full.name,
    description: plainDescription(full.description),
    image: product.images.map(img => `https://${SITE.domain}${img}`),
    sku: `EMO-${product.slug.toUpperCase()}`,
    category: categoryName,
    ...(brand ? { brand: { '@type': 'Brand', name: brand } } : {}),
    additionalProperty: Object.entries(full.specs as Record<string, string>).map(([k, v]) => ({ '@type': 'PropertyValue', name: t.product?.specLabels?.[k] || k, value: v })),
    offers: {
      '@type': 'Offer',
      url: localizedUrl(path, locale),
      priceCurrency: SITE.currency,
      price: product.price.toFixed(2),
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@type': 'Organization', '@id': ORG_ID, name: SITE.legalName },
      hasMerchantReturnPolicy: returnPolicy(locale),
      ...(shipping ? { shippingDetails: shipping } : {}),
    },
  };

  return (
    <>
      <JsonLd data={productSchema} />
      <JsonLd data={breadcrumb(locale, [
        { name: t.nav?.home || 'Home', path: '/' },
        { name: t.shopPage?.breadcrumb || 'Shop', path: '/shop' },
        { name: categoryName, path: `/shop/${product.category}` },
        { name: full.name, path },
      ])} />
      <I18nPatch products={[full, ...productTexts(locale, related)]} posts={postTexts(locale, guides)}>
        <ProductClient slug={slug} related={related} />
      </I18nPatch>
    </>
  );
}
