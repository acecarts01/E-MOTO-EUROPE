import React from 'react';
import type { Metadata } from 'next';
import { localizedUrl } from '@/src/lib/i18n';
import { pageMetadata } from '@/src/lib/seo';
import { ORG_ID } from '@/src/lib/schema';
import { notFound } from 'next/navigation';
import { POSTS, PRODUCTS, SITE, SEO } from '@/src/config/site';
import { JsonLd } from '@/src/components/JsonLd';
import { BlogPostClient } from '@/src/components/BlogPostClient';
import { I18nPatch } from '@/src/lib/cart-context';
import { fullPost, postTexts, productTexts } from '@/src/lib/client-messages';

import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/src/i18n/routing';
import { extractFaq, countWords } from '@/src/lib/postMarkdown';

async function localizedPost(locale: string, slug: string): Promise<any> {
  try {
    const msgs = (await import(`@/src/messages/${locale}.json`)).default as any;
    return (msgs.posts || []).find((p: any) => p.slug === slug) || {};
  } catch {
    return {};
  }
}

// Unknown addresses get the prerendered 404 page
export const dynamicParams = false;

export async function generateStaticParams() {
  const paths = [];
  for (const locale of routing.locales) {
    for (const post of POSTS) {
      paths.push({ locale, slug: post.slug });
    }
  }
  return paths;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string, locale: string }> }): Promise<Metadata> {
  const { slug, locale } = await params;
  const post = POSTS.find(p => p.slug === slug);
  if (!post) return {};
  const seo = (SEO.posts as Record<string, Record<string, { title: string; description: string }>>)[post.slug]?.[locale];
  const lp = await localizedPost(locale, slug);
  const deTags = (locale === 'de' || locale === 'de-CH') && post.tags?.length ? post.tags : null;

  return pageMetadata({
    locale,
    path: `/magazin/${post.slug}`,
    title: seo?.title ?? `${lp.title || post.title} | ${SITE.name}`,
    description: seo?.description ?? (lp.excerpt || post.excerpt),
    updated: post.updated || post.date,
    image: { url: `https://${SITE.domain}${post.image}`, alt: lp.imageAlt || lp.title || post.title },
    article: { published: post.date },
    keywords: deTags ?? undefined,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string, locale: string }> }) {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  const post = POSTS.find(p => p.slug === slug);

  if (!post) {
    notFound();
  }

  const lp = await localizedPost(locale, slug);
  const content: string = lp.content || post.content;
  const faq = extractFaq(content);
  const url = localizedUrl(`/magazin/${post.slug}`, locale);

  // Schemas: BlogPosting
  const postSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': localizedUrl(`/magazin/${post.slug}`, locale)
    },
    headline: lp.title || post.title,
    description: lp.excerpt || post.excerpt,
    inLanguage: locale,
    wordCount: countWords(content),
    image: `https://${SITE.domain}${post.image}`,
    datePublished: post.date,
    author: {
      '@type': 'Organization',
      name: 'E-MOTO Europe Redaktion',
      url: localizedUrl('/about', locale)
    },
    publisher: {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: SITE.legalName,
      url: `https://${SITE.domain}/`
    },
    dateModified: post.updated || post.date,
    ...((locale === 'de' || locale === 'de-CH') && post.tags?.length ? { keywords: post.tags.join(', ') } : {})
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE.name, item: localizedUrl('/', locale) },
      { '@type': 'ListItem', position: 2, name: lp.category || post.category, item: localizedUrl('/magazin', locale) },
      { '@type': 'ListItem', position: 3, name: lp.title || post.title, item: url },
    ],
  };

  const faqSchema = faq.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }
    : null;

  return (
    <>
      <JsonLd data={postSchema} />
      <JsonLd data={breadcrumbSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}
      <I18nPatch posts={[fullPost(locale, slug), ...postTexts(locale, POSTS.map(p => p.slug).filter(s => s !== slug))]} products={productTexts(locale, post.related || PRODUCTS.slice(0, 3).map(p => p.slug))}>
        <BlogPostClient slug={slug} />
      </I18nPatch>
    </>
  );
}
