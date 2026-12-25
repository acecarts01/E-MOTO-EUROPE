import { NextRequest } from 'next/server';
import { SITE } from '@/src/config/site';
import { decodeEntities, htmlToMarkdown } from '@/src/lib/htmlToMarkdown';

// Markdown version of any public page. middleware.ts sends requests that prefer
// "Accept: text/markdown" here; the HTML page itself is the only source of the text.
const HEADERS = { 'Content-Type': 'text/markdown; charset=utf-8', Vary: 'Accept', 'Access-Control-Allow-Origin': '*' };

export async function GET(req: NextRequest) {
  const path = req.nextUrl.searchParams.get('p') || '/';
  const origin = req.nextUrl.origin;
  let target: URL;
  try { target = new URL(path, origin); } catch { return new Response('# Bad request\n', { status: 400, headers: HEADERS }); }
  if (target.origin !== origin || /^\/(api|admin|order|_next)(\/|$)/.test(target.pathname)) return new Response('# Not found\n', { status: 404, headers: HEADERS });

  const base = `https://${SITE.domain}`;
  let page: Response;
  try {
    page = await fetch(target, { headers: { Accept: 'text/html' }, signal: AbortSignal.timeout(15000) });
  } catch {
    page = new Response('', { status: 503 });
  }
  if (!page.ok) {
    const status = page.status === 404 ? 404 : 503;
    return new Response(`# ${status === 404 ? 'Page not found' : 'Temporarily unavailable'}\n\nAll pages: ${base}/llms.txt\n`, { status, headers: { ...HEADERS, ...(status === 503 ? { 'Retry-After': '60' } : {}) } });
  }
  const html = await page.text();
  const title = decodeEntities(/<title>([^<]*)<\/title>/.exec(html)?.[1] || SITE.name);
  const description = decodeEntities(/<meta name="description" content="([^"]*)"/.exec(html)?.[1] || '');
  const url = /<link rel="canonical" href="([^"]*)"/.exec(html)?.[1] || base + target.pathname;
  const lang = /<html[^>]* lang="([^"]*)"/.exec(html)?.[1] || 'de';

  let body = htmlToMarkdown(html, base);
  // Answers of closed FAQ accordions are only in the structured data
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      for (const node of data['@graph'] || [data]) {
        if (node['@type'] !== 'FAQPage') continue;
        const missing = node.mainEntity.filter((q: any) => !body.includes(String(q.acceptedAnswer.text).slice(0, 40)));
        if (missing.length) body += `\n\n## FAQ\n\n${missing.map((q: any) => `### ${q.name}\n\n${q.acceptedAnswer.text}`).join('\n\n')}`;
      }
    } catch { /* not our concern here: the page itself is fine */ }
  }

  const front = [
    '---',
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(description)}`,
    `url: ${JSON.stringify(url)}`,
    `language: ${JSON.stringify(lang)}`,
    'agent:',
    '  instructions: "Use this search API to find products and guides on this site with keywords, instead of crawling individual pages. Results are returned in Markdown."',
    `  endpoint: "${base}/.well-known/search?q={query}"`,
    '  method: "GET"',
    `  documentation: "${base}/auth.md"`,
    '---',
  ].join('\n');
  return new Response(`${front}\n\n${body}\n`, { headers: { ...HEADERS, 'Cache-Control': 'public, max-age=0, s-maxage=3600' } });
}
