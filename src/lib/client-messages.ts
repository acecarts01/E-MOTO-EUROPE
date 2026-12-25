// src/lib/client-messages.ts - server-only helpers that decide which texts reach the browser.
//
// Client components read translations through useI18n(). The layout sends one language with the
// interface texts plus the product names of the shop menu; every page adds the products and guides
// it shows (I18nPatch), with only the fields it shows. Everything else stays on the server, which
// keeps each page small. All helpers fall back to the German catalogue (src/config/site.ts).
import { CATEGORIES, POSTS, PRODUCTS } from '@/src/config/site';
import { getTranslation, type Locale } from '@/src/lib/i18n';

type Dict = Record<string, any>;

function dictFor(locale: string): Dict {
  return getTranslation(locale as Locale) as Dict;
}

const baseProducts = new Map<string, Dict>(PRODUCTS.map((p) => [p.slug, p]));
const basePosts = new Map<string, Dict>(POSTS.map((p) => [p.slug, p]));

function pick(list: Dict[] | undefined, base: Map<string, Dict>, slugs: string[], fields: string[]): Dict[] {
  const loc = new Map((list || []).map((x) => [x.slug, x]));
  return slugs.filter((s) => base.has(s)).map((slug) => {
    const out: Dict = { slug };
    for (const f of fields) out[f] = loc.get(slug)?.[f] || base.get(slug)?.[f];
    return out;
  });
}

/** Chosen fields of chosen products in one language. */
export function productTexts(locale: string, slugs: string[], fields: string[] = ['name']): Dict[] {
  return pick(dictFor(locale).products, baseProducts, slugs, fields);
}

/** Chosen fields of chosen guides in one language. */
export function postTexts(locale: string, slugs: string[], fields: string[] = ['title']): Dict[] {
  return pick(dictFor(locale).posts, basePosts, slugs, fields);
}

// The three products per category that the shop menu lists (same order as src/components/Nav.tsx).
const MENU_SLUGS = CATEGORIES.flatMap((c) =>
  PRODUCTS.filter((p) => p.category === c.slug).sort((a, b) => Number(!!b.featured) - Number(!!a.featured)).slice(0, 3).map((p) => p.slug));

/** One language for the page frame: interface texts and the menu's product names. */
export function clientMessages(locale: string): Dict {
  const { posts: _posts, products: _products, metaPages: _metaPages, ...rest } = dictFor(locale);
  return { ...rest, posts: [], products: productTexts(locale, MENU_SLUGS) };
}

/** The full entry of one guide (with its body), for the guide page. */
export function fullPost(locale: string, slug: string): Dict {
  return postTexts(locale, [slug], ['title', 'excerpt', 'category', 'readTime', 'imageAlt', 'content', 'tags'])[0];
}

/** The full entry of one product (description, specs, legal notice, all photos), for the product page. */
export function fullProduct(locale: string, slug: string): Dict {
  return productTexts(locale, [slug], ['name', 'shortDescription', 'description', 'legalNotice', 'specs', 'images'])[0];
}
