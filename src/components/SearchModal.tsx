'use client';

import { useI18n } from '@/src/lib/cart-context';

import React, { useState, useEffect } from 'react';
import { Link, useRouter } from '@/src/i18n/routing';
import { PRODUCTS, CATEGORIES, POSTS } from '@/src/config/site-client';
import { isOffroad } from '@/src/lib/road-status';
import { Search, X, Zap, ArrowRight, ShieldCheck, AlertTriangle } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const { t, locale } = useI18n();
  const [texts, setTexts] = useState<{ products: any[]; posts: any[] }>({ products: [], posts: [] });
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [filterStVZO, setFilterStVZO] = useState<'all' | 'stvzo' | 'offroad'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || texts.products.length) return;
    fetch(`/api/search-index/${locale}/`).then((r) => (r.ok ? r.json() : null)).then((d) => d && setTexts(d)).catch(() => {});
  }, [isOpen, locale, texts.products.length]);

  if (!isOpen) return null;

  const categoryName = (slug: string) => (t.categories || []).find((c: any) => c.slug === slug)?.name;

  const filteredProducts = PRODUCTS.map(p => {
    const loc = texts.products.find((x) => x.slug === p.slug);
    return { ...p, name: loc?.name || p.name, shortDescription: loc?.shortDescription || '', categoryName: categoryName(p.category) || p.categoryName };
  }).filter(p => {
    const q = query.toLowerCase().trim();
    const matchesQ = !q ||
      p.name.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.badge.toLowerCase().includes(q);

    const matchesStVZO = filterStVZO === 'all'
      ? true
      : filterStVZO === 'stvzo'
      ? p.isStVZO
      : isOffroad(p);

    const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;

    return matchesQ && matchesStVZO && matchesCat;
  });

  const filteredPosts = POSTS.map(p => {
    const loc = texts.posts.find((x) => x.slug === p.slug);
    return { ...p, title: loc?.title || p.title, excerpt: loc?.excerpt || '' };
  }).filter(post => {
    const q = query.toLowerCase().trim();
    return q && (post.title.toLowerCase().includes(q) || post.excerpt.toLowerCase().includes(q));
  });

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onClose();
      router.push({ pathname: "/search", query: { q: query.trim() } } as any);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 lg:p-20 bg-black/80 backdrop-blur-sm flex items-start justify-center" role="dialog" aria-modal="true" aria-label={(t as any).ui?.searchPlaceholder || 'Search'}>
      <div className="w-full max-w-2xl bg-[#13151C] border border-[#2B2D34] rounded-xl shadow-2xl overflow-hidden text-white animate-in fade-in zoom-in-95">
        
        {/* Search Input Bar */}
        <form onSubmit={handleSearchSubmit} className="p-4 border-b border-[#24262D] flex items-center gap-3 bg-[#171920]">
          <Search className="w-5 h-5 text-[#7FA8FF] shrink-0" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={(t as any).ui?.searchPlaceholder}
            className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1 text-slate-400 hover:text-white"
              aria-label={t.a11y?.clearSearch || 'Clear search text'}
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded ml-1"
            aria-label={t.a11y?.closeSearch || 'Close search'}
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        {/* Filter Controls (Segmented Tabs - compliant with zero-pill rule) */}
        <div className="p-3 bg-[#101219] border-b border-[#24262D] flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1 bg-[#191B22] p-1 rounded-md border border-[#26282F]">
            <button
              type="button"
              onClick={() => setFilterStVZO('all')}
              className={`px-2.5 py-1 rounded transition-colors text-[11px] font-medium ${
                filterStVZO === 'all' ? 'bg-[#285FE8] text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              {(t as any).ui?.allSystems}
            </button>
            <button
              type="button"
              onClick={() => setFilterStVZO('stvzo')}
              className={`px-2.5 py-1 rounded transition-colors text-[11px] font-medium flex items-center gap-1 ${
                filterStVZO === 'stvzo' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3 h-3" />
              <span>EN 15194 Pedelec</span>
            </button>
            <button
              type="button"
              onClick={() => setFilterStVZO('offroad')}
              className={`px-2.5 py-1 rounded transition-colors text-[11px] font-medium flex items-center gap-1 ${
                filterStVZO === 'offroad' ? 'bg-amber-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <AlertTriangle className="w-3 h-3" />
              <span>Offroad Sport</span>
            </button>
          </div>

          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            aria-label={(t as any).ui?.allCategories}
            className="bg-[#191B22] border border-[#26282F] text-slate-300 text-[11px] rounded px-2.5 py-1 focus:outline-none"
          >
            <option value="all">{(t as any).ui?.allCategories}</option>
            {CATEGORIES.map(c => (
              <option key={c.slug} value={c.slug}>{categoryName(c.slug) || c.name}</option>
            ))}
          </select>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-3">
          {filteredProducts.length === 0 && filteredPosts.length === 0 ? (
            <div className="py-10 text-center text-slate-400 text-xs">
              {((t as any).ui?.searchNone || '').replace('{q}', query)}
            </div>
          ) : (
            <>
              {filteredProducts.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider px-1">
                    {t.searchPage?.productsFound || 'Produkte'} ({filteredProducts.length})
                  </div>
                  {filteredProducts.map(p => (
                    <Link
                      key={p.slug}
                      href={`/shop/${p.category}/${p.slug}` as any}
                      onClick={onClose}
                      className="flex items-center justify-between p-3 bg-[#181A21] hover:bg-[#202229] border border-[#282A31] rounded-lg transition-colors group"
                    >
                      <div className="min-w-0 pr-4">
                        <div className="text-xs font-bold text-white group-hover:text-[#7FA8FF] transition-colors truncate">
                          {p.name}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate mt-0.5">
                          {p.categoryName}{p.isStVZO ? ` · ${(t as any).ui?.statusPedelec}` : isOffroad(p) ? ` · ${(t as any).ui?.statusOffroad}` : ''}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xs font-extrabold text-[#7FA8FF] font-mono">
                          €{p.price.toFixed(2)}
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">{String(t.product?.vatNotice || 'inkl. 19% MwSt.').split(/[,;]/)[0]}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {filteredPosts.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-[#22242B]">
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider px-1">
                    {t.searchPage?.articlesFound || 'Magazin'} ({filteredPosts.length})
                  </div>
                  {filteredPosts.map(post => (
                    <Link
                      key={post.slug}
                      href={`/magazin/${post.slug}` as any}
                      onClick={onClose}
                      className="block p-3 bg-[#181A21] hover:bg-[#202229] border border-[#282A31] rounded-lg transition-colors"
                    >
                      <div className="text-xs font-bold text-white hover:text-[#7FA8FF] transition-colors">
                        {post.title}
                      </div>
                      <div className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                        {post.excerpt}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-[#0F1118] border-t border-[#24262D] text-center">
          <Link
            href={{ pathname: "/search", query: { q: query } } as any}
            onClick={onClose}
            className="text-xs text-slate-400 hover:text-white inline-flex items-center gap-1 font-mono"
          >
            <span>{t.searchPage?.title || 'Suche'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </div>
  );
}
