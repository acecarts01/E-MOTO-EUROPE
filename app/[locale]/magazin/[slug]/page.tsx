import React from 'react';
import { getHrefLangAlternates, localizedUrl } from '@/src/lib/i18n';
import { notFound } from 'next/navigation';
import { POSTS, SITE, SEO } from '@/src/config/site';
import { JsonLd } from '@/src/components/JsonLd';
import { BlogPostClient } from '@/src/components/BlogPostClient';
import { I18nPatch } from '@/src/lib/cart-context';
import { fullPost } from '@/src/lib/client-messages';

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

export async function generateStaticParams() {
  const paths = [];
  for (const locale of routing.locales) {
    for (const post of POSTS) {
      paths.push({ locale, slug: post.slug });
    }
  }
  return paths;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string, locale: string }> }) {
  const { slug, locale } = await params;
  const post = POSTS.find(p => p.slug === slug);
  if (!post) return {};
  const seo = (SEO.posts as Record<string, Record<string, { title: string; description: string }>>)[post.slug]?.[locale];
  const lp = await localizedPost(locale, slug);
  const ogTitle = lp.title || post.title;
  const ogDesc = lp.excerpt || post.excerpt;
  const deTags = (locale === 'de' || locale === 'de-CH') && post.tags?.length ? post.tags : null;

  return {
    title: seo?.title ?? `${post.title} | ${SITE.name}`,
    description: seo?.description ?? post.excerpt,
    ...(deTags ? { keywords: deTags } : {}),
    alternates: getHrefLangAlternates(`/magazin/${post.slug}`, locale),
    openGraph: {
      type: 'article',
      title: ogTitle,
      description: ogDesc,
      images: [{ url: `https://${SITE.domain}${post.image}` }],
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
    },
    other: {
      'og:updated_time': new Date().toISOString(),
    },
  };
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
      <I18nPatch posts={[fullPost(locale, slug)]}>
        <BlogPostClient slug={slug} />
      </I18nPatch>
    </>
  );
}
