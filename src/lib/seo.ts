// src/lib/seo.ts - server-only: one place that builds title, description, canonical, hreflang and
// social tags for every page type, in the language of the page.
import type { Metadata } from 'next';
import { SITE } from '@/src/config/site';
import lastmod from '@/src/config/lastmod.json';
import { getHrefLangAlternates, getTranslation, localizedUrl, pageMeta, type Locale } from '@/src/lib/i18n';

const OG_LOCALE: Record<string, string> = {
  de: 'de_DE', 'de-CH': 'de_CH', en: 'en_GB', fr: 'fr_FR', it: 'it_IT', es: 'es_ES', pt: 'pt_PT', nl: 'nl_NL', pl: 'pl_PL', cs: 'cs_CZ',
};
const DEFAULT_IMAGE = { url: `https://${SITE.domain}/images/og-home.jpg`, width: 1200, height: 630, alt: SITE.name };

/** Date of the last content change (src/config/lastmod.json, kept up to date by `npm run gen`). */
export function lastmodOf(key: string): string {
  return (lastmod as Record<string, { d: string }>)[key]?.d ?? '2026-12-25';
}

export function pageMetadata(o: {
  locale: string;
  path: string;
  title: string;
  description: string;
  updated: string;
  image?: { url: string; alt?: string };
  article?: { published: string };
  keywords?: string[];
}): Metadata {
  const image = o.image ?? DEFAULT_IMAGE;
  const og = {
    title: o.title,
    description: o.description,
    url: localizedUrl(o.path, o.locale),
    siteName: SITE.name,
    locale: OG_LOCALE[o.locale] ?? 'de_DE',
    alternateLocale: Object.entries(OG_LOCALE).filter(([l]) => l !== o.locale).map(([, v]) => v),
    images: [image],
  };
  return {
    title: o.title,
    description: o.description,
    ...(o.keywords?.length ? { keywords: o.keywords } : {}),
    alternates: getHrefLangAlternates(o.path, o.locale),
    openGraph: o.article
      ? { ...og, type: 'article', publishedTime: o.article.published, modifiedTime: o.updated }
      : { ...og, type: 'website' },
    twitter: { card: 'summary_large_image', title: o.title, description: o.description, images: [image.url] },
    other: { 'og:updated_time': o.updated },
  };
}

/** Metadata of an info page whose texts are in the `metaPages` dictionary section. */
export function infoMetadata(locale: string, id: string): Metadata {
  return pageMetadata({ locale, path: `/${id}`, ...pageMeta(locale, id), updated: lastmodOf(`/${id}`) });
}

// Shorter wording for descriptions that would be cut off in search results. Applied one by one, only when needed.
const SHORTER: Record<string, [string, string][]> = {
  de: [['Höchstgeschwindigkeit 25 km/h', 'bis 25 km/h'], ['Schweiz', 'CH']],
  en: [['Switzerland', 'CH'], ['Buy at', 'At']],
  fr: [['Royaume-Uni', 'UK'], ['Suisse', 'CH']],
  it: [['Regno Unito', 'UK'], ['Svizzera', 'CH']],
  es: [['Reino Unido', 'UK'], ['Suiza', 'CH']],
  pt: [['Reino Unido', 'UK'], ['Suíça', 'CH']],
  nl: [['Zwitserland', 'CH'], ['Koop bij', 'Bij']],
  pl: [['Wielka Brytania', 'UK'], ['Szwajcaria', 'CH']],
  cs: [['Spojené království', 'UK'], ['Švýcarsko', 'CH']],
};

/** Meta description of a product: its short description, fitted to about 110-160 characters. */
export function productDescription(locale: string, text: string): string {
  let out = text.trim();
  for (const [long, short] of SHORTER[locale === 'de-CH' ? 'de' : locale] ?? []) {
    if (out.length > 160) out = out.replace(long, short);
  }
  if (out.length > 160) out = `${out.slice(0, 158).replace(/\s+\S*$/, '')} …`;
  if (out.length < 110) {
    const stock = String(getTranslation(locale as Locale)?.product?.inStock ?? '');
    const more = `${out}${/[.!?]$/.test(out) ? '' : '.'} ${stock}.`;
    if (stock && more.length <= 160) out = more;
  }
  return out;
}
