import React from 'react';
import { Metadata } from 'next';
import { PRODUCTS } from '@/src/config/site';
import { JsonLd } from '@/src/components/JsonLd';
import { I18nPatch } from '@/src/lib/cart-context';
import { productTexts } from '@/src/lib/client-messages';
import { breadcrumb } from '@/src/lib/schema';
import { getTranslation, type Locale } from '@/src/lib/i18n';
import { ShopIndexClient } from '@/src/components/ShopIndexClient';
import { setRequestLocale } from 'next-intl/server';
import { infoMetadata } from '@/src/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return infoMetadata(locale, 'shop');
}

export default async function ShopIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = getTranslation(locale as Locale);
  const products = productTexts(locale, PRODUCTS.map((p) => p.slug), ['name', 'shortDescription']).map((p) => {
    const { power, torque } = PRODUCTS.find((x) => x.slug === p.slug)!.specs;
    return power || torque ? { ...p, specs: { power, torque } } : p;
  });

  return (
    <>
      <JsonLd data={breadcrumb(locale, [{ name: t.nav?.home || 'Home', path: '/' }, { name: t.shopPage?.breadcrumb || 'Shop', path: '/shop' }])} />
      <I18nPatch products={products}>
        <ShopIndexClient />
      </I18nPatch>
    </>
  );
}
