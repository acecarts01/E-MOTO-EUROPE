import { NextRequest, NextResponse } from 'next/server';
import { SITE } from '@/src/config/site';
import { search } from '@/src/lib/search';

// GET /api/search/?q=&category=&max_price=&lang=&limit=  (public, read-only JSON)
export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const q = (p.get('q') || '').trim().slice(0, 300);
  const category = p.get('category');
  const maxPrice = Number(p.get('max_price')) || null;
  const asked = Boolean(q || category || maxPrice);
  const r = asked ? search({ q, category, maxPrice, lang: p.get('lang'), limit: Number(p.get('limit')) || 200 }) : { lang: 'de', total: 0, hits: [] };

  const products = r.hits.filter((h) => h.type === 'product').map((h) => ({ type: 'product', slug: h.slug, name: h.name, price: h.price, currency: SITE.currency, category: h.category, categoryName: h.categoryName, isStVZO: h.isStVZO, legalNotice: h.legalNotice, url: h.url }));
  const posts = r.hits.filter((h) => h.type === 'guide').map((h) => ({ type: 'post', slug: h.slug, title: h.name, excerpt: h.text, url: h.url }));
  const categories = r.hits.filter((h) => h.type === 'category').map((h) => ({ type: 'category', slug: h.slug, name: h.name, url: h.url }));
  return NextResponse.json({
    query: q,
    language: r.lang,
    counts: { products: products.length, posts: posts.length, categories: categories.length, total: r.total },
    results: { products, posts, categories },
  }, { headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'public, max-age=60' } });
}
