import { MetadataRoute } from 'next';
import { SITE, PRODUCTS, CATEGORIES, POSTS } from '@/src/config/site';
import { routing } from '@/src/i18n/routing';
import { lastmodOf } from '@/src/lib/seo';

// Single sitemap served at /sitemap.xml (referenced by robots.txt).
// Index-style pages use the translated paths from routing.pathnames; categories, products
// and magazine posts use the shared /shop/... and /magazin/... paths in every language.
// Dates come from src/config/lastmod.json (last real content change).
// Confirmation, thank-you, search and tracking pages are intentionally left out (noindex/utility).

const BASE = `https://${SITE.domain}`;
const locales = routing.locales as readonly string[];
const defaultLocale = routing.defaultLocale as string;

const INDEXED = ['/', '/shop', '/about', '/contact', '/faq', '/magazin', '/wholesale', '/agb', '/datenschutz', '/impressum', '/widerruf', '/batteriehinweise', '/compare', '/subsidies'] as const;

const prefix = (l: string) => (l === defaultLocale ? '' : `/${l}`);
const withSlash = (p: string) => (p.endsWith('/') ? p : `${p}/`);

function localizedPath(key: string, locale: string): string {
  if (key === '/') return '/';
  const entry = (routing.pathnames as Record<string, string | Record<string, string>>)[key];
  if (!entry) return key;
  return typeof entry === 'string' ? entry : entry[locale] || entry[defaultLocale] || key;
}

type Entry = MetadataRoute.Sitemap[number];

function entriesFor(
  pathFor: (locale: string) => string,
  base: Omit<Entry, 'url' | 'alternates'>,
): Entry[] {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = `${BASE}${withSlash(`${prefix(l)}${pathFor(l)}`).replace('//', '/')}`;
  languages['x-default'] = languages[defaultLocale];
  return locales.map((l) => ({
    ...base,
    url: languages[l],
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const out: Entry[] = [];

  for (const key of INDEXED) {
    out.push(
      ...entriesFor((l) => localizedPath(key, l), {
        lastModified: lastmodOf(key),
        changeFrequency: key === '/' || key === '/shop' ? 'daily' : 'monthly',
        priority: key === '/' ? 1 : key === '/shop' ? 0.9 : key === '/magazin' ? 0.8 : 0.6,
      }),
    );
  }

  for (const c of CATEGORIES) {
    out.push(...entriesFor(() => `/shop/${c.slug}`, { lastModified: lastmodOf(`category:${c.slug}`), changeFrequency: 'weekly', priority: 0.8 }));
  }

  for (const p of PRODUCTS) {
    out.push(
      ...entriesFor(() => `/shop/${p.category}/${p.slug}`, {
        lastModified: lastmodOf(`product:${p.slug}`),
        changeFrequency: 'weekly',
        priority: 0.9,
        images: (p.images || []).slice(0, 3).map((img) => `${BASE}${img}`),
      }),
    );
  }

  for (const post of POSTS) {
    out.push(
      ...entriesFor(() => `/magazin/${post.slug}`, {
        lastModified: post.updated || post.date,
        changeFrequency: 'monthly',
        priority: 0.7,
        images: post.image ? [`${BASE}${post.image}`] : undefined,
      }),
    );
  }

  return out;
}
