'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { PRODUCTS, POSTS } from '@/src/config/site-client';
import { SmartImage } from '@/src/components/SmartImage';
import { PAGE_SIZE, Pager } from '@/src/components/ProductBrowser';
import { isOffroad } from '@/src/lib/road-status';
import { Search, ShieldCheck, AlertTriangle, ChevronRight, FileText, ShoppingBag } from 'lucide-react';
import { useI18n } from '@/src/lib/cart-context';
import { Link } from '@/src/i18n/routing';

/** Copies ?q= from the address into the search field (separate, so that the page itself is prerendered). */
function QueryFromUrl({ onQuery }: { onQuery: (q: string) => void }) {
  const q = useSearchParams().get('q') || '';
  useEffect(() => onQuery(q), [q, onQuery]);
  return null;
}

export function SearchClient() {
  const { t } = useI18n();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStVZO, setSelectedStVZO] = useState<'all' | 'stvzo' | 'offroad'>('all');

  const [page, setPage] = useState(1);
  const results = useRef<HTMLDivElement>(null);

  const q = searchTerm.toLowerCase().trim();
  useEffect(() => setPage(1), [q, selectedStVZO]);

  // Use localized products and posts from the dictionary
  const localizedProducts = t.products || [];
  const localizedPosts = t.posts || [];

  const displayProducts = PRODUCTS.map(p => {
    const loc = localizedProducts.find((lp: any) => lp.slug === p.slug) || ({} as any);
    return {
      ...p,
      name: loc.name || p.name,
      shortDescription: loc.shortDescription || '',
      categoryName: (t.categories || []).find((c: any) => c.slug === p.category)?.name || p.categoryName,
    };
  });

  const matchingProducts = displayProducts.filter(p => {
    const matchesQ = !q ||
      p.name.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q) ||
      (p.isStVZO && q.includes('stvzo')) ||
      (isOffroad(p) && (q.includes('offroad') || q.includes('72v')));

    const matchesStVZO = selectedStVZO === 'all'
      ? true
      : selectedStVZO === 'stvzo'
      ? p.isStVZO
      : isOffroad(p);

    return matchesQ && matchesStVZO;
  });

  const pages = Math.max(1, Math.ceil(matchingProducts.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const pageProducts = matchingProducts.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const displayPosts = POSTS.map(p => {
    const loc = localizedPosts.find((lp: any) => lp.slug === p.slug) || ({} as any);
    return {
      ...p,
      title: loc.title || p.title,
      excerpt: loc.excerpt || '',
    };
  });

  const matchingPosts = displayPosts.filter(post => {
    return q && (post.title.toLowerCase().includes(q) || post.excerpt.toLowerCase().includes(q));
  });

  return (
    <div className="py-12 bg-[#070910]">
      <Suspense fallback={null}><QueryFromUrl onQuery={setSearchTerm} /></Suspense>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="crumbs text-xs font-mono text-slate-400 flex items-center gap-1.5 mb-6">
          <Link href="/" className="hover:text-white transition-colors">
            {t.nav?.home || 'Home'}
          </Link>
          <span>/</span>
          <span className="text-slate-300">{t.searchPage?.breadcrumb || 'Search'}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white mb-3 font-mono tracking-tight">
          {t.searchPage?.title || 'Suche & Katalog-Index'}
        </h1>
        <p className="text-sm sm:text-base text-slate-400 mb-10 max-w-2xl font-sans">
          {t.searchPage?.subtitle || 'Finden Sie E-Motos, Umbausätze und Fachratgeber.'}
        </p>

        {/* Search Input Box */}
        <div className="bg-[#11131A] border border-white/10 rounded-2xl p-6 sm:p-8 mb-12 space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#2F6BFF]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10">
            <Search className="w-5 h-5 text-[#7FA8FF] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder={t.searchPage?.placeholder || "Suchbegriff..."}
              className="w-full bg-white/[0.02] border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white text-base focus:outline-none focus:border-[#2F6BFF] transition-colors font-sans"
            />
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap items-center gap-3 pt-2 text-[10px] font-mono relative z-10 uppercase tracking-widest">
            <span className="text-slate-400">{t.searchPage?.filterLabel || 'Filter:'}</span>
            <button
              type="button"
              onClick={() => setSelectedStVZO('all')}
              className={`px-4 py-1.5 rounded-lg border transition-all ${
                selectedStVZO === 'all' 
                  ? 'bg-[#285FE8] border-[#2F6BFF] text-white font-bold' 
                  : 'bg-white/[0.03] border-white/5 text-slate-400 hover:text-white'
              }`}
            >
              {((t as any).ui?.u21 ?? 'All')} ({matchingProducts.length})
            </button>
            <button
              type="button"
              onClick={() => setSelectedStVZO('stvzo')}
              className={`px-4 py-1.5 rounded-lg border transition-all flex items-center gap-2 ${
                selectedStVZO === 'stvzo' 
                  ? 'bg-emerald-600 border-emerald-600 text-white font-bold' 
                  : 'bg-white/[0.03] border-white/5 text-slate-400 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{t.shopPage?.filterStVZOOnly || 'EN 15194 Pedelec'}</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedStVZO('offroad')}
              className={`px-4 py-1.5 rounded-lg border transition-all flex items-center gap-2 ${
                selectedStVZO === 'offroad' 
                  ? 'bg-amber-600 border-amber-600 text-white font-bold' 
                  : 'bg-white/[0.03] border-white/5 text-slate-400 hover:text-white'
              }`}
            >
              <AlertTriangle className="w-4 h-4" />
              <span>{t.shopPage?.filterOffroadOnly || 'Offroad'}</span>
            </button>
          </div>
        </div>

        {/* Results Sections */}
        <div className="space-y-16">
          
          {/* Products Results */}
          <div ref={results}>
            <div className="text-xs font-bold text-white font-mono uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
              <ShoppingBag className="w-4 h-4 text-[#7FA8FF]" />
              <span>{t.searchPage?.productsFound || 'Produkte'} ({matchingProducts.length})</span>
            </div>

            {matchingProducts.length === 0 ? (
              <div className="bg-[#11131A] border border-white/5 rounded-2xl p-12 text-center text-slate-400 text-xs font-mono uppercase tracking-widest shadow-inner">
                {t.searchPage?.noResults || 'Keine Treffer.'}
              </div>
            ) : (
              <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
                {pageProducts.map(p => (
                  <div
                    key={p.slug}
                    className="bg-[#11131A] border border-white/5 rounded-2xl overflow-hidden hover:border-[#2F6BFF] transition-all flex flex-col group shadow-xl"
                  >
                    <div className="relative aspect-[4/3] bg-black overflow-hidden">
                      <SmartImage
                        src={p.images[0]}
                        alt={p.name}
                        aspectRatio="4/3"
                      />
                      <div className="absolute top-2.5 left-2.5 bg-[#285FE8] text-white text-[11px] font-mono font-bold px-2 py-0.5 rounded shadow-lg uppercase">
                        {(t.shopPage as any)?.badges?.[p.badge] || p.badge}
                      </div>
                      <div className="absolute bottom-2.5 left-2.5 max-w-[calc(100%-1.25rem)] truncate bg-black/80 backdrop-blur-sm px-2 py-0.5 rounded text-[11px] font-mono border border-white/10">
                        {p.isStVZO ? (
                          <span className="text-emerald-400 font-bold">EN 15194 Pedelec</span>
                        ) : (
                          <span className={`${isOffroad(p) ? 'text-amber-400' : 'text-[#7FA8FF]'} font-bold`}>{isOffroad(p) ? 'OFFROAD' : p.categoryName}</span>
                        )}
                      </div>
                    </div>

                    <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h2 className="text-xs font-bold text-white group-hover:text-[#7FA8FF] transition-colors line-clamp-2 leading-snug font-mono">
                          <Link prefetch={false} href={`/shop/${p.category}/${p.slug}` as any}>
                            {p.name}
                          </Link>
                        </h2>
                        <p className="text-[10px] text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                          {p.shortDescription}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-2">
                        <div className="text-sm font-extrabold text-white font-mono">
                          €{p.price.toFixed(2)}
                        </div>
                        <Link
                          prefetch={false}
                          href={`/shop/${p.category}/${p.slug}` as any}
                          className="px-3 py-1.5 bg-white/[0.03] hover:bg-[#285FE8] text-slate-300 hover:text-white text-[10px] font-mono font-bold rounded-lg border border-white/5 transition-all"
                        >
                          {t.shopPage?.details || 'Details'}
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <Pager current={current} pages={pages} onGo={(n) => { setPage(n); results.current?.scrollIntoView({ block: 'start' }); }} />
          </div>

          {/* Posts & Legal Guides Results */}
          {matchingPosts.length > 0 && (
            <div className="pt-12 border-t border-white/5">
              <div className="text-xs font-bold text-white font-mono uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                <FileText className="w-4 h-4 text-[#FFB020]" />
                <span>{t.searchPage?.articlesFound || 'Magazin'} ({matchingPosts.length})</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {matchingPosts.map(post => (
                    <Link
                    key={post.slug}
                    href={`/magazin/${post.slug}` as any}
                    className="p-5 bg-[#11131A] border border-white/5 rounded-2xl hover:border-[#2F6BFF] transition-all block group shadow-lg"
                  >
                    <div className="text-sm font-bold text-white group-hover:text-[#7FA8FF] transition-colors font-mono">
                      {post.title}
                    </div>
                    <div className="text-xs text-slate-400 mt-2 line-clamp-2 font-sans leading-relaxed">
                      {post.excerpt}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
