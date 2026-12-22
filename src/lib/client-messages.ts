// src/lib/client-messages.ts - server-only helpers that decide which translations reach the browser.
//
// Client components read translations through useI18n(). Shipping every locale (or even one locale
// with every blog body and full product description) to every page made each page download ~1 MB of
// JavaScript and spend seconds parsing it on a phone. So the layout sends one locale with the long
// fields stripped, and the product / blog-post pages add back just the one item they show.
import { getTranslation, type Locale } from '@/src/lib/i18n';

type Dict = Record<string, any>;

function dictFor(locale: string): Dict {
  return getTranslation(locale as Locale) as Dict;
}

/** One locale, minus blog bodies, full product descriptions and server-only page meta. */
export function clientMessages(locale: string): Dict {
  const { posts = [], products = [], metaPages: _metaPages, ...rest } = dictFor(locale);
  return {
    ...rest,
    posts: (posts as Dict[]).map(({ content: _content, ...p }) => p),
    products: (products as Dict[]).map(({ description: _description, metaTitle: _metaTitle, ...p }) => p),
  };
}

/** The full localized entry for one blog post (with its body), for the post page. */
export function fullPost(locale: string, slug: string): Dict | undefined {
  return ((dictFor(locale).posts || []) as Dict[]).find((p) => p.slug === slug);
}

/** The full localized entry for one product (with its description), for the product page. */
export function fullProduct(locale: string, slug: string): Dict | undefined {
  return ((dictFor(locale).products || []) as Dict[]).find((p) => p.slug === slug);
}
