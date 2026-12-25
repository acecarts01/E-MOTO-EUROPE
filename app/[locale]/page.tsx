import React from 'react';
import { Metadata } from 'next';
import { SITE, BRAND, CONTACT, PRODUCTS, FAQ, SEO } from '@/src/config/site';
import { localizedUrl } from '@/src/lib/i18n';
import { lastmodOf, pageMetadata } from '@/src/lib/seo';
import { returnPolicy, SHIPS_TO } from '@/src/lib/schema';
import { I18nPatch } from '@/src/lib/cart-context';
import { productTexts } from '@/src/lib/client-messages';
import { FEATURED_SLUGS } from '@/src/lib/featured';
import { JsonLd } from '@/src/components/JsonLd';
import { HomeClient } from '@/src/components/HomeClient';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/src/i18n/routing';

const PRICES = PRODUCTS.map(p => p.price);
const MIN_PRICE = Math.min(...PRICES);
const MAX_PRICE = Math.max(...PRICES);

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const seo = (SEO.home as Record<string, { title: string; description: string }>)[locale] ?? SEO.home.de;
  return pageMetadata({ locale, path: '/', title: seo.title, description: seo.description, updated: lastmodOf('/') });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as any)) notFound();
  
  // Enable static rendering
  setRequestLocale(locale);
  const msgs = (await import(`@/src/messages/${locale}.json`)).default as any;
  const faqList: { question: string; answer: string }[] = msgs.faqItems?.length ? msgs.faqItems : FAQ;

  // Unified Organization + Store + WebSite + SearchAction + FAQ Schema
  const homeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Store', 'Organization'],
        '@id': `https://${SITE.domain}/#organization`,
        name: SITE.name,
        legalName: SITE.legalName,
        url: `https://${SITE.domain}/`,
        description: BRAND.description,
        foundingDate: BRAND.foundingYear,
        foundingLocation: {
          '@type': 'Place',
          name: BRAND.foundingLocation,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Industriepark Süd 14',
          addressLocality: 'Freising',
          postalCode: '85356',
          addressRegion: 'Bayern',
          addressCountry: 'DE',
        },
        telephone: CONTACT.phone,
        email: 'support&#64;emoto-europe.com',
        priceRange: `€${MIN_PRICE} - €${MAX_PRICE}`,
        areaServed: SHIPS_TO,
        hasMerchantReturnPolicy: returnPolicy(locale),
        numberOfItems: PRODUCTS.length,
        knowsAbout: [
          'Electric Off-Road Motorbikes',
          'E-Bikes and Pedelecs EN 15194',
          'Lithium-Traction Batteries ADR Class 9',
          'E-Bike Conversion Kits',
          'StVZO Regulations EN 15194',
          'Field-Oriented Control Sine-Wave Controllers'
        ],
        sameAs: BRAND.sameAs,
        makesOffer: {
          '@type': 'AggregateOffer',
          priceCurrency: SITE.currency,
          lowPrice: MIN_PRICE,
          highPrice: MAX_PRICE,
          offerCount: PRODUCTS.length,
        },
      },
      {
        '@type': 'WebSite',
        '@id': `https://${SITE.domain}/#website`,
        url: `https://${SITE.domain}/`,
        name: SITE.name,
        publisher: { '@id': `https://${SITE.domain}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${localizedUrl('/search', locale)}?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `https://${SITE.domain}/#faq`,
        mainEntity: faqList.map(item => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={homeSchema} />
      <I18nPatch products={productTexts(locale, FEATURED_SLUGS, ['name', 'shortDescription'])}>
        <HomeClient />
      </I18nPatch>
    </>
  );
}
