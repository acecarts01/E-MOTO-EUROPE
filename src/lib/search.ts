// src/lib/search.ts - server-only product, category and guide search in all shop languages.
// Used by /api/search/, /.well-known/search (Markdown for agents) and the MCP server.
import { CATEGORIES, POSTS, PRODUCTS, SITE } from '@/src/config/site';
import { getTranslation, localizedUrl, type Locale } from '@/src/lib/i18n';
import { routing } from '@/src/i18n/routing';
import { productIntro } from '@/src/lib/product-text';

export interface SearchHit {
  type: 'product' | 'category' | 'guide';
  slug: string;
  name: string;
  text: string;
  url: string;
  price?: number;
  category?: string;
  categoryName?: string;
  isStVZO?: boolean;
  legalNotice?: string;
}
export interface SearchOptions { q: string; lang?: string | null; category?: string | null; maxPrice?: number | null; limit?: number }

type Doc = SearchHit & { fields: [string[], number][] };

const LOCALES = routing.locales as readonly string[];
const STOP = new Set('the for and with what which can how buy der die das und mit fur ein eine welche kaufen les des une pour avec quel acheter il per con che una para con que una com uma voor met een het welke dla jaki pro jaky nebo'.split(' '));

const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/ł/g, 'l');
const words = (s: string) => norm(s).split(/[^a-z0-9]+/).filter((w) => w.length > 1 || /\d/.test(w));

const cache = new Map<string, Doc[]>();

function docsFor(locale: string): Doc[] {
  const cached = cache.get(locale);
  if (cached) return cached;
  const dict = getTranslation(locale as Locale);
  const bySlug = (list: any[]) => new Map<string, any>((list || []).map((x) => [x.slug, x]));
  const cats = bySlug(dict.categories);
  const products = bySlug(dict.products);
  const posts = bySlug(dict.posts);
  const docs: Doc[] = [];
  for (const c of CATEGORIES) {
    const l = cats.get(c.slug) || {};
    const name = l.name || c.name;
    const text = l.description || c.description;
    docs.push({ type: 'category', slug: c.slug, name, text, url: localizedUrl(`/shop/${c.slug}`, locale), fields: [[words(name), 6], [words(text), 2], [words(c.slug), 3]] });
  }
  for (const p of PRODUCTS) {
    const l = products.get(p.slug) || {};
    const name = l.name || p.name;
    const text = l.shortDescription || p.shortDescription;
    const categoryName = cats.get(p.category)?.name || p.categoryName;
    const kw = l.keywords ? [l.keywords.primary, ...(l.keywords.secondary || []), ...(l.keywords.tags || [])].join(' ') : '';
    docs.push({
      type: 'product', slug: p.slug, name, text, price: p.price, category: p.category, categoryName, isStVZO: p.isStVZO,
      legalNotice: l.legalNotice || p.legalNotice,
      url: localizedUrl(`/shop/${p.category}/${p.slug}`, locale),
      fields: [[words(`${name} ${p.slug}`), 5], [words(kw), 3], [words(`${text} ${categoryName}`), 2], [words(`${productIntro(l.description || p.description)} ${Object.values(p.specs || {}).join(' ')}`), 1]],
    });
  }
  for (const g of POSTS) {
    const l = posts.get(g.slug) || {};
    const name = l.title || g.title;
    const text = l.excerpt || g.excerpt;
    docs.push({ type: 'guide', slug: g.slug, name, text, url: localizedUrl(`/magazin/${g.slug}`, locale), fields: [[words(name), 5], [words(text), 2], [words(l.content || g.content), 0.5]] });
  }
  cache.set(locale, docs);
  return docs;
}

const hits = (list: string[], token: string) => list.some((w) => w.startsWith(token) || (token.length > 3 && w.includes(token)));

function rank(locale: string, tokens: string[], o: SearchOptions): { doc: Doc; score: number }[] {
  const out: { doc: Doc; score: number }[] = [];
  for (const doc of docsFor(locale)) {
    if (o.category && (doc.type !== 'product' || doc.category !== o.category)) continue;
    if (o.maxPrice && (doc.type !== 'product' || (doc.price ?? 0) > o.maxPrice)) continue;
    let score = 0;
    let found = 0;
    for (const token of tokens) {
      const best = doc.fields.reduce((m, [list, w]) => (w > m && hits(list, token) ? w : m), 0);
      if (best) { found += 1; score += best; }
    }
    if (tokens.length && !found) continue;
    // "sur-ron": first what is called Sur-Ron, bikes before parts, then what only fits it
    if (tokens.length && tokens.every((t, i) => doc.fields[0][0][i]?.startsWith(t))) score += 6;
    if (doc.category === 'komplette-e-motos' || doc.category === 'e-bikes-pedelecs') score += 0.5;
    out.push({ doc, score: score + (tokens.length ? (found / tokens.length) * 10 : 0) });
  }
  return out.sort((a, b) => b.score - a.score);
}

export function search(o: SearchOptions): { lang: string; total: number; hits: SearchHit[] } {
  const all = words(o.q);
  const useful = all.filter((w) => !STOP.has(w));
  const tokens = useful.length ? useful : all;
  const asked = LOCALES.find((l) => l.toLowerCase() === (o.lang || '').toLowerCase()) || LOCALES.find((l) => l === (o.lang || '').slice(0, 2).toLowerCase());
  let best = { lang: asked || 'de', list: [] as { doc: Doc; score: number }[], top: -1 };
  for (const lang of asked ? [asked] : LOCALES) {
    const list = rank(lang, tokens, o);
    const top = list.slice(0, 3).reduce((s, x) => s + x.score, 0);
    if (top > best.top) best = { lang, list, top };
  }
  const limit = Math.min(Math.max(1, o.limit || 10), 200);
  return { lang: best.lang, total: best.list.length, hits: best.list.slice(0, limit).map(({ doc: { fields: _f, ...hit } }) => hit) };
}

/** Search results as Markdown, for AI agents. */
export function searchMarkdown(o: SearchOptions): string {
  const r = search(o);
  const lines = ['# Search results', '', `Query: "${o.q.replace(/\s+/g, ' ').slice(0, 200)}" · Site: ${SITE.name} (https://${SITE.domain}/) · Language: ${r.lang} · ${r.hits.length} of ${r.total} results`, ''];
  if (!r.hits.length) lines.push('No matching products, categories or guides. Try fewer or more general words, or see https://' + SITE.domain + '/llms.txt for the full list.');
  for (const h of r.hits) {
    lines.push(`## [${h.name}](${h.url})`, '');
    if (h.type === 'product') lines.push(`- Type: product, ${h.categoryName}`, `- Price: ${h.price?.toFixed(2)} ${SITE.currency} (incl. 19% VAT, plus shipping)`, `- Legal notice: ${h.legalNotice}`);
    else lines.push(`- Type: ${h.type}`);
    lines.push('', h.text, '');
  }
  return lines.join('\n');
}
