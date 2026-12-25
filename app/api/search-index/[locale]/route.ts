import { POSTS, PRODUCTS } from '@/src/config/site';
import { postTexts, productTexts } from '@/src/lib/client-messages';
import { routing } from '@/src/i18n/routing';

// Product and guide texts of one language for the instant search window (loaded when it is opened).
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return Response.json({
    products: productTexts(locale, PRODUCTS.map((p) => p.slug), ['name', 'shortDescription']),
    posts: postTexts(locale, POSTS.map((p) => p.slug), ['title', 'excerpt']),
  });
}
