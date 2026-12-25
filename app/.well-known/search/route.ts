import { NextRequest } from 'next/server';
import { SITE } from '@/src/config/site';
import { searchMarkdown } from '@/src/lib/search';

// Search for agents: GET /.well-known/search?q=... answers in Markdown.
const HEADERS = { 'Content-Type': 'text/markdown; charset=utf-8', 'Access-Control-Allow-Origin': '*' };

export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const q = (p.get('q') || '').trim().slice(0, 300);
  if (!q) return new Response(`# Missing query\n\nUse https://${SITE.domain}/.well-known/search?q={query}. Optional: lang (de, en, fr, it, es, pt, nl, pl, cs, de-CH), category, max_price, limit.\n`, { status: 400, headers: HEADERS });
  const body = searchMarkdown({ q, lang: p.get('lang'), category: p.get('category'), maxPrice: Number(p.get('max_price')) || null, limit: Math.min(Number(p.get('limit')) || 10, 50) });
  return new Response(body, { headers: { ...HEADERS, 'Cache-Control': 'public, max-age=300, s-maxage=3600' } });
}
