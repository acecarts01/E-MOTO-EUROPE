import React from 'react';
import { getHrefLangAlternates, localizedUrl } from '@/src/lib/i18n';
import { notFound } from 'next/navigation';
import { POSTS, SITE, SEO } from '@/src/config/site';
import { JsonLd } from '@/src/components/JsonLd';
import { BlogPostClient } from '@/src/components/BlogPostClient';

import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/src/i18n/routing';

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

  return {
    title: seo?.title ?? `${post.title} | ${SITE.name}`,
    description: seo?.description ?? post.excerpt,
    alternates: getHrefLangAlternates(`/magazin/${post.slug}`, locale),
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      images: [{ url: `https://${SITE.domain}${post.image}` }],
      publishedTime: post.date,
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

  // Schemas: BlogPosting
  const postSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': localizedUrl(`/magazin/${post.slug}`, locale)
    },
    headline: post.title,
    description: post.excerpt,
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
    dateModified: post.date
  };

  return (
    <>
      <JsonLd data={postSchema} />
      <BlogPostClient slug={slug} />
    </>
  );
}
