import React from 'react';
import { Metadata } from 'next';
import { FAQ } from '@/src/config/site';
import { JsonLd } from '@/src/components/JsonLd';
import { FAQClient } from '@/src/components/FAQClient';
import { setRequestLocale } from 'next-intl/server';
import { infoMetadata } from '@/src/lib/seo';
import { getTranslation, type Locale } from '@/src/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return infoMetadata(locale, 'faq');
}

export default async function FAQPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const faq: { question: string; answer: string }[] = getTranslation(locale as Locale).faqItems || FAQ;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale,
    mainEntity: faq.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <FAQClient />
    </>
  );
}
