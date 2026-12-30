import { NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './src/i18n/routing-config';

const intlMiddleware = createMiddleware(routing);

export const config = {
  matcher: ['/', '/(de|en|fr|it|es|pt|nl|pl|cs|de-CH)/:path*', '/((?!api|admin|order/|_next|_vercel|\\.well-known|.*\\..*).*)'],
};

function prefersMarkdownOverHtml(accept: string): boolean {
  let mdQ = -1;
  let htmlQ = -1;
  for (const part of accept.split(',')) {
    const [type, ...params] = part.trim().split(';').map(s => s.trim());
    let q = 1;
    for (const p of params) {
      const m = /^q=([\d.]+)$/.exec(p);
      if (m) q = parseFloat(m[1]);
    }
    if (type === 'text/markdown') mdQ = Math.max(mdQ, q);
    if (type === 'text/html') htmlQ = Math.max(htmlQ, q);
  }
  return mdQ > -1 && mdQ > htmlQ;
}

export async function middleware(request: NextRequest) {
  const accept = request.headers.get('accept') || '';

  if (prefersMarkdownOverHtml(accept)) {
    // Every page has a Markdown version for AI agents (app/api/md/route.ts)
    const md = new URL('/api/md/', request.url);
    md.searchParams.set('p', request.nextUrl.pathname);
    return NextResponse.rewrite(md);
  }

  const response = intlMiddleware(request);
  response.headers.append('Vary', 'Accept');
  return response;
}
