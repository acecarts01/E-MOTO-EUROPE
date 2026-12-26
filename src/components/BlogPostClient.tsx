'use client';

import React from 'react';
import { Link } from '@/src/i18n/routing';
import { POSTS, PRODUCTS } from '@/src/config/site-client';
import { SmartImage } from '@/src/components/SmartImage';
import { useI18n } from '@/src/lib/cart-context';
import { Calendar, Clock, ArrowLeft, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { PostContent, extractHeadings } from '@/src/lib/postMarkdown';

export function BlogPostClient({ slug }: { slug: string }) {
  const { t, locale } = useI18n();

  // Find the base post data
  const basePost = POSTS.find(p => p.slug === slug);
  if (!basePost) return null;

  // Find the localized post metadata from the dictionary
  const localizedPosts = t.posts || [];
  const loc = localizedPosts.find((lp: any) => lp.slug === slug) || ({} as any);

  // Merge base data with localized metadata
  // (the page sends the full entry of this one guide, already with its German fallback)
  const post = {
    ...basePost,
    title: loc.title || basePost.title,
    excerpt: loc.excerpt || '',
    category: loc.category || '',
    readTime: loc.readTime || '',
    content: (loc.content || '') as string,
    tags: (loc.tags || []) as string[],
    imageAlt: loc.imageAlt || loc.title || basePost.title,
  };

  const h2s = extractHeadings(post.content).filter((h) => h.level === 2);
  const tocItems = h2s.length >= 3 ? h2s : extractHeadings(post.content).filter((h) => h.level === 3);
  const updated = basePost.updated || basePost.date;
  const fmt = (d: string) => new Date(d).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const otherPosts = POSTS.filter((p) => p.slug !== slug).map((p) => {
    const l = localizedPosts.find((lp: any) => lp.slug === p.slug) || ({} as any);
    return { slug: p.slug, title: l.title || p.title };
  });

  const localizedProducts = t.products || [];
  const relatedList = basePost.related && basePost.related.length
    ? basePost.related.map((rs: string) => PRODUCTS.find((pp) => pp.slug === rs)).filter(Boolean) as typeof PRODUCTS
    : PRODUCTS.slice(0, 3);
  const relatedProducts = relatedList.map(rp => {
    const rLoc = localizedProducts.find((lp: any) => lp.slug === rp.slug) || ({} as any);
    return { ...rp, name: rLoc.name || rp.name, categoryName: (t.categories || []).find((c: any) => c.slug === rp.category)?.name || rp.categoryName };
  });

  return (
    <div className="py-12 bg-[#070910]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label={t.a11y?.breadcrumb || 'Breadcrumb'} className="crumbs text-xs font-mono text-slate-400 flex items-center gap-1.5 mb-8">
          <Link href="/" className="hover:text-white transition-colors">
            {t.nav?.home || 'Home'}
          </Link>
          <span>/</span>
          <Link href="/magazin" className="hover:text-white transition-colors">{t.magazine?.breadcrumb || 'Magazine'}</Link>
          <span>/</span>
          <span className="text-slate-300 truncate">{post.title}</span>
        </nav>

        {/* Article Header */}
        <header className="space-y-4 mb-8">
          <div className="inline-block px-2.5 py-1 bg-white/[0.03] border border-white/10 text-[#FFB020] text-[10px] font-mono font-bold rounded uppercase tracking-widest">
            {post.category}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight font-mono tracking-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-[10px] font-mono text-slate-400 pt-2 border-b border-white/5 pb-6">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span>{t.magazine?.publishedOn || 'Veröffentlicht am'} {new Date(post.date).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</span>
            </span>
            <span>·</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-400" />
              <span>{t.magazine?.readTime || 'Lesezeit:'} {post.readTime}</span>
            </span>
            <span>·</span>
            <span className="flex items-center gap-1.5">
              <time dateTime={updated}>{t.magazine?.updatedOn || 'Aktualisiert am'} {fmt(updated)}</time>
            </span>
            <span>·</span>
            <Link href={'/about' as any} rel="author" className="inline-flex min-h-7 items-center text-slate-400 hover:text-white uppercase tracking-tighter underline-offset-2 hover:underline">{post.author}</Link>
          </div>
        </header>

        {/* Featured Image */}
        <div className="bg-[#11131A] border border-white/10 rounded-2xl overflow-hidden mb-10 shadow-2xl relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#2F6BFF]/5 rounded-full blur-3xl pointer-events-none" />
          <SmartImage
            src={post.image}
            alt={post.imageAlt}
            priority={true}
            sizes="(max-width: 896px) 100vw, 832px"
            aspectRatio="16/9"
          />
        </div>

        {/* Article Content */}
        <div className="bg-[#11131A] border border-white/10 rounded-2xl p-6 sm:p-12 text-slate-300 text-sm sm:text-base leading-relaxed space-y-8 font-sans shadow-2xl relative overflow-hidden">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#FFB020]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="p-6 bg-white/[0.02] border-l-4 border-[#2F6BFF] rounded-r-xl text-xs sm:text-sm text-slate-200 font-mono relative z-10">
            <strong className="text-white uppercase tracking-wider">{t.magazine?.summary || 'Zusammenfassung'}:</strong> <br className="mb-2" />
            {post.excerpt}
          </div>

          {tocItems.length >= 3 && (
            <nav aria-label={t.magazine?.toc || 'Inhaltsverzeichnis'} className="p-5 bg-white/[0.02] border border-white/10 rounded-xl relative z-10">
              <div className="text-[11px] font-mono font-bold text-white uppercase tracking-widest mb-3">{t.magazine?.toc || 'Inhaltsverzeichnis'}</div>
              <ol className="list-decimal pl-5 space-y-1.5 text-sm">
                {tocItems.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="text-[#7FA8FF] hover:text-white underline-offset-2 hover:underline">{h.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <PostContent content={post.content} />

          {(locale === 'de' || locale === 'de-CH') && post.tags.length > 0 && (
            <div className="post-tags mt-8 flex flex-wrap gap-2" aria-label="Tags">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400 mr-1 self-center">Schlagwörter:</span>
              {post.tags.map((tag: string) => (
                <span key={tag} className="text-xs px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.03] text-slate-300">{tag}</span>
              ))}
            </div>
          )}

          {/* Compliance Reminder Box */}
          <div className="p-6 bg-white/[0.03] border border-white/10 rounded-xl space-y-3 mt-10 relative z-10 shadow-inner">
            <div className="font-bold text-white font-mono text-xs flex items-center gap-2 uppercase tracking-widest">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>{t.magazine?.disclaimerTitle || 'Gesetzlicher Hinweis'}</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              {t.magazine?.disclaimerText || 'Alle Angaben erfolgen nach bestem Wissen auf Basis der aktuellen gesetzlichen Bestimmungen.'}
            </p>
          </div>
        </div>

        {/* Related Products Recommendation */}
        <div className="mt-20 pt-10 border-t border-white/5 space-y-8">
          <h2 className="text-lg font-bold text-white font-mono uppercase tracking-widest">
            {t.magazine?.relatedProducts || 'Passende Systeme & Komponenten'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map(p => (
              <Link
                key={p.slug}
                href={`/shop/${p.category}/${p.slug}/` as any}
                className="bg-[#11131A] border border-white/5 rounded-2xl p-5 hover:border-[#2F6BFF] transition-all flex flex-col justify-between group shadow-xl"
              >
                <div className="space-y-3">
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-widest">
                    {p.categoryName}
                  </div>
                  <h3 className="text-sm font-bold text-white group-hover:text-[#7FA8FF] transition-colors line-clamp-2 leading-snug font-mono">
                    {p.name}
                  </h3>
                </div>
                <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-white">€{p.price.toFixed(2)}</span>
                  <span className="text-[11px] text-[#FFB020] uppercase tracking-widest font-bold">{t.shopPage?.details || 'Details'} →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* More articles (inbound internal links) */}
        {otherPosts.length > 0 && (
          <div className="mt-16 pt-10 border-t border-white/5 space-y-5">
            <h2 className="text-lg font-bold text-white font-mono uppercase tracking-widest">{t.magazine?.moreArticles || 'Weitere Beiträge'}</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {otherPosts.map((op) => (
                <li key={op.slug}>
                  <Link href={`/magazin/${op.slug}/` as any} className="block bg-[#11131A] border border-white/5 rounded-xl p-4 text-sm text-slate-200 hover:border-[#2F6BFF] hover:text-white transition-all">{op.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Back to Magazine */}
        <div className="mt-16 text-center">
          <Link
            href="/magazin"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white/[0.03] hover:bg-white/[0.06] text-slate-300 hover:text-white rounded-xl text-xs font-mono border border-white/10 transition-all uppercase tracking-widest font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.magazine?.backToOverview || 'Zurück zum Magazin'}</span>
          </Link>
        </div>

      </div>
    </div>
  );
}
