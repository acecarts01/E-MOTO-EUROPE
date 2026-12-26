'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, ShoppingBag, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS, type ClientProduct } from '@/src/config/site-client';
import { SmartImage } from '@/src/components/SmartImage';
import { useCart, useI18n } from '@/src/lib/cart-context';
import { brandOf } from '@/src/lib/brands';
import { isOffroad } from '@/src/lib/road-status';
import { Link } from '@/src/i18n/routing';

/** Fills complete rows with 2, 3 and 4 columns. */
export const PAGE_SIZE = 12;

const PRICES: [number, number][] = [[0, 200], [200, 1000], [1000, 3000], [3000, 6000], [6000, Infinity]];
const priceLabel = ([lo, hi]: [number, number]) => (lo === 0 ? `≤ €${hi}` : hi === Infinity ? `≥ €${lo}` : `€${lo} – €${hi}`);
const BRANDS_SHOWN = 8;

type Status = 'all' | 'stvzo' | 'offroad';
type Sort = 'featured' | 'price-asc' | 'price-desc';
interface Filter { cat: string; status: Status; brands: string[]; price: number; sort: Sort }
type Item = ClientProduct & { shortDescription: string; specs: Record<string, string>; brand?: string };

const EMPTY: Filter = { cat: 'all', status: 'all', brands: [], price: -1, sort: 'featured' };

function readUrl(fixed: boolean): { filter: Filter; page: number } {
  const q = new URLSearchParams(window.location.search);
  const cat = q.get('category') || 'all';
  const price = Number(q.get('price') ?? -1);
  const status = q.get('status');
  const sort = q.get('sort');
  return {
    filter: {
      cat: !fixed && CATEGORIES.some((c) => c.slug === cat) ? cat : 'all',
      status: status === 'stvzo' || status === 'offroad' ? status : 'all',
      brands: (q.get('brand') || '').split(',').filter(Boolean),
      price: PRICES[price] ? price : -1,
      sort: sort === 'price-asc' || sort === 'price-desc' ? sort : 'featured',
    },
    page: Math.max(1, Math.floor(Number(q.get('page')) || 1)),
  };
}

function toQuery(f: Filter, page: number): string {
  const q = new URLSearchParams();
  if (f.cat !== 'all') q.set('category', f.cat);
  if (f.status !== 'all') q.set('status', f.status);
  if (f.brands.length) q.set('brand', f.brands.join(','));
  if (f.price >= 0) q.set('price', String(f.price));
  if (f.sort !== 'featured') q.set('sort', f.sort);
  if (page > 1) q.set('page', String(page));
  const s = q.toString();
  return s ? `?${s}` : '';
}

const matches = (p: Item, f: Filter, skip?: keyof Filter) =>
  (skip === 'cat' || f.cat === 'all' || p.category === f.cat) &&
  (skip === 'status' || f.status === 'all' || (f.status === 'stvzo' ? !!p.isStVZO : isOffroad(p))) &&
  (skip === 'brands' || !f.brands.length || (!!p.brand && f.brands.includes(p.brand))) &&
  (skip === 'price' || f.price < 0 || (p.price >= PRICES[f.price][0] && p.price < PRICES[f.price][1]));

/** 1 … 4 5 6 … 19 */
function pageList(page: number, pages: number): (number | null)[] {
  const keep = [1, page - 1, page, page + 1, pages].filter((n, i, a) => n >= 1 && n <= pages && a.indexOf(n) === i);
  const out: (number | null)[] = [];
  keep.forEach((n, i) => {
    if (i && n - keep[i - 1] === 2) out.push(n - 1);
    else if (i && n - keep[i - 1] > 2) out.push(null);
    out.push(n);
  });
  return out;
}

/** Page numbers with previous and next. With `href` they are real links (Ctrl+click opens a tab), without it plain buttons. */
export function Pager({ current, pages, href, onGo }: { current: number; pages: number; href?: (n: number) => string; onGo: (n: number) => void }) {
  const { t } = useI18n();
  const b = (t.shopPage as any)?.browser || {};
  if (pages < 2) return null;
  const base = 'flex h-11 min-w-11 items-center justify-center rounded-md border px-2 font-mono text-sm transition-colors';
  const idle = 'border-[#2C2E35] bg-[#15171E] text-slate-200 hover:border-[#2F6BFF] hover:text-white';
  const step = (n: number, label: string, body: React.ReactNode, rel?: string) => {
    const on = n === current && !rel;
    const props = { 'aria-label': label, 'aria-current': on ? ('page' as const) : undefined, className: `${base} ${on ? 'border-[#285FE8] bg-[#285FE8] font-bold text-white' : idle}` };
    return href
      ? <a key={rel || n} href={href(n)} rel={rel} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); onGo(n); }} {...props}>{body}</a>
      : <button key={rel || n} type="button" onClick={() => onGo(n)} {...props}>{body}</button>;
  };
  return (
    <nav aria-label={b.pages || 'Seiten'} className="mt-8 flex flex-wrap items-center justify-center gap-1.5">
      {current > 1 && step(current - 1, b.prev || 'Zurück', <ChevronLeft className="h-5 w-5" />, 'prev')}
      {pageList(current, pages).map((n, i) => (n === null
        ? <span key={`gap-${i}`} className="px-0.5 text-slate-400" aria-hidden="true">…</span>
        : step(n, (b.page || 'Seite {n}').replace('{n}', String(n)), n)))}
      {current < pages && step(current + 1, b.next || 'Weiter', <ChevronRight className="h-5 w-5" />, 'next')}
    </nav>
  );
}

/**
 * Product list with filters (sticky on the left on large screens, a sheet on phones and tablets) and 12 products per page.
 * With `category` the list is limited to that category, and all its products stay in the HTML so that search engines
 * reach every product page from its category page.
 */
export function ProductBrowser({ category }: { category?: string }) {
  const { t } = useI18n();
  const { addItem } = useCart();
  const s = (t.shopPage || {}) as any;
  const b = s.browser || {};
  const [filter, setFilter] = useState<Filter>(EMPTY);
  const [page, setPage] = useState(1);
  const [allBrands, setAllBrands] = useState(false);
  const [addedSlug, setAddedSlug] = useState<string | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);

  const items: Item[] = useMemo(() => {
    const texts = new Map((t.products || []).map((p: any) => [p.slug, p]));
    const cats = new Map((t.categories || []).map((c: any) => [c.slug, c.name]));
    return PRODUCTS.filter((p) => !category || p.category === category).map((p) => {
      const l: any = texts.get(p.slug) || {};
      return { ...p, name: l.name || p.name, shortDescription: l.shortDescription || '', specs: l.specs || {}, categoryName: (cats.get(p.category) as string) || p.categoryName, brand: brandOf(p.slug) };
    });
  }, [t.products, t.categories, category]);

  // The address keeps the filters and the page, so that Back, reload and shared links work.
  useEffect(() => {
    const load = () => { const u = readUrl(!!category); setFilter(u.filter); setPage(u.page); };
    load();
    window.addEventListener('popstate', load);
    return () => window.removeEventListener('popstate', load);
  }, [category]);

  const found = useMemo(() => {
    const list = items.filter((p) => matches(p, filter));
    if (filter.sort === 'price-asc') return list.sort((x, y) => x.price - y.price);
    if (filter.sort === 'price-desc') return list.sort((x, y) => y.price - x.price);
    return list.sort((x, y) => (y.featured ? 1 : 0) - (x.featured ? 1 : 0));
  }, [items, filter]);

  const pages = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const from = (current - 1) * PAGE_SIZE;
  const visible = found.slice(from, from + PAGE_SIZE);
  const shown = new Set(visible.map((p) => p.slug));
  const hidden = category ? items.filter((p) => !shown.has(p.slug)) : [];
  const active = (filter.cat !== 'all' ? 1 : 0) + (filter.status !== 'all' ? 1 : 0) + filter.brands.length + (filter.price >= 0 ? 1 : 0);

  const count = useCallback((skip: keyof Filter, test: (p: Item) => boolean) => items.filter((p) => matches(p, filter, skip) && test(p)).length, [items, filter]);

  const brands = useMemo(() => {
    const n = new Map<string, number>();
    items.filter((p) => p.brand && matches(p, filter, 'brands')).forEach((p) => n.set(p.brand!, (n.get(p.brand!) || 0) + 1));
    filter.brands.forEach((x) => n.has(x) || n.set(x, 0));
    return [...n].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0]));
  }, [items, filter]);
  const brandList = allBrands ? brands : brands.filter(([name], i) => i < BRANDS_SHOWN || filter.brands.includes(name));

  const change = (patch: Partial<Filter>) => {
    const next = { ...filter, ...patch };
    setFilter(next);
    setPage(1);
    window.history.replaceState(null, '', window.location.pathname + toQuery(next, 1));
  };

  const go = (n: number) => {
    setPage(n);
    window.history.pushState(null, '', window.location.pathname + toQuery(filter, n));
    top.current?.scrollIntoView({ block: 'start' });
  };

  const add = (p: Item) => {
    addItem({ slug: p.slug, name: p.name, price: p.price, image: p.images[0], category: p.category, categoryName: p.categoryName, isStVZO: p.isStVZO });
    setAddedSlug(p.slug);
    setTimeout(() => setAddedSlug(null), 2000);
  };

  const option = (on: boolean) =>
    `flex w-full min-h-11 lg:min-h-8 items-center justify-between gap-2 rounded-md px-2 py-1 text-left text-sm lg:text-xs transition-colors ${on ? 'bg-[#285FE8] font-bold text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`;
  const num = (on: boolean, n: number) => <span className={`shrink-0 font-mono text-[11px] ${on ? 'text-white' : 'text-slate-400'}`}>{n}</span>;
  const group = 'border-t border-[#24262D] pt-4 mt-4 first:border-0 first:pt-0 first:mt-0';
  const heading = 'mb-1.5 px-2 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400';

  const sortSelect = (id: string, cls: string) => (
    <select id={id} aria-label={s.sortBy || 'Sort by'} value={filter.sort} onChange={(e) => change({ sort: e.target.value as Sort })} className={`min-w-0 rounded-md border border-[#2C2E35] bg-[#15171E] px-2 text-xs text-slate-200 ${cls}`}>
      <option value="featured">{s.sortFeatured || 'Empfohlen'}</option>
      <option value="price-asc">{s.sortPriceAsc || 'Preis aufsteigend'}</option>
      <option value="price-desc">{s.sortPriceDesc || 'Preis absteigend'}</option>
    </select>
  );

  const panel = (
    <div>
      <div className={group}>
        <div className={heading}>{b.category || 'Kategorie'}</div>
        <ul>
          <li>
            {category ? (
              <Link href="/shop" className={option(false)}><span>{s.filterAll || 'Alle'}</span>{num(false, PRODUCTS.length)}</Link>
            ) : (
              <button type="button" aria-pressed={filter.cat === 'all'} onClick={() => change({ cat: 'all' })} className={option(filter.cat === 'all')}>
                <span>{s.filterAll || 'Alle'}</span>{num(filter.cat === 'all', count('cat', () => true))}
              </button>
            )}
          </li>
          {CATEGORIES.map((c) => {
            const on = category ? category === c.slug : filter.cat === c.slug;
            const n = category ? PRODUCTS.filter((p) => p.category === c.slug).length : count('cat', (p) => p.category === c.slug);
            return (
              <li key={c.slug}>
                <Link
                  href={`/shop/${c.slug}` as any}
                  prefetch={false}
                  aria-current={on ? 'true' : undefined}
                  onClick={category ? undefined : (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); change({ cat: on ? 'all' : c.slug }); }}
                  className={option(on)}
                >
                  <span>{(t.categories || []).find((x: any) => x.slug === c.slug)?.name || c.name}</span>{num(on, n)}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className={group}>
        <div className={heading}>{b.legal || 'Zulassung'}</div>
        <ul>
          {([['all', s.filterStVZOAll || 'Alle'], ['stvzo', s.filterStVZOOnly || 'EN 15194 Pedelec'], ['offroad', s.filterOffroadOnly || 'Offroad Sport']] as [Status, string][]).map(([v, label]) => (
            <li key={v}>
              <button type="button" aria-pressed={filter.status === v} onClick={() => change({ status: v })} className={option(filter.status === v)}>
                <span>{label}</span>{num(filter.status === v, count('status', (p) => v === 'all' || (v === 'stvzo' ? !!p.isStVZO : isOffroad(p))))}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className={group}>
        <div className={heading}>{b.price || 'Preis'}</div>
        <ul>
          {[-1, 0, 1, 2, 3, 4].map((v) => {
            const n = count('price', (p) => v < 0 || (p.price >= PRICES[v][0] && p.price < PRICES[v][1]));
            if (!n && filter.price !== v) return null;
            return (
              <li key={v}>
                <button type="button" aria-pressed={filter.price === v} onClick={() => change({ price: v })} className={option(filter.price === v)}>
                  <span>{v < 0 ? b.allPrices || 'Alle Preise' : priceLabel(PRICES[v])}</span>{num(filter.price === v, n)}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {brands.length > 1 && (
        <div className={group}>
          <div className={heading}>{b.brand || 'Marke'}</div>
          <ul>
            {brandList.map(([name, n]) => {
              const on = filter.brands.includes(name);
              return (
                <li key={name}>
                  <button type="button" aria-pressed={on} onClick={() => change({ brands: on ? filter.brands.filter((x) => x !== name) : [...filter.brands, name] })} className={option(on)}>
                    <span>{name}</span>{num(on, n)}
                  </button>
                </li>
              );
            })}
          </ul>
          {brands.length > BRANDS_SHOWN && (
            <button type="button" aria-expanded={allBrands} onClick={() => setAllBrands(!allBrands)} className="min-h-11 lg:min-h-8 px-2 text-xs font-bold text-[#7FA8FF] hover:text-white">
              {allBrands ? b.fewer || 'Weniger anzeigen' : `${b.allBrands || 'Alle Marken anzeigen'} (${brands.length})`}
            </button>
          )}
        </div>
      )}
    </div>
  );

  const resetButton = active > 0 && (
    <button type="button" onClick={() => change({ ...EMPTY, sort: filter.sort })} className="min-h-11 lg:min-h-8 text-xs font-bold text-[#FFB020] hover:text-white">
      {b.reset || 'Filter zurücksetzen'}
    </button>
  );

  const rangeText = (b.range || '{from}–{to} / {n}').replace('{from}', String(found.length ? from + 1 : 0)).replace('{to}', String(from + visible.length)).replace('{n}', String(found.length));

  const card = (p: Item, i: number, isHidden: boolean) => (
    <li key={p.slug} hidden={isHidden} className={isHidden ? undefined : '@container group relative flex flex-col overflow-hidden rounded-xl border border-[#25272E] bg-[#13151C] shadow-lg transition-colors hover:border-[#2F6BFF]'}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <SmartImage src={p.images[0]} alt={p.name} aspectRatio="4/3" priority={!isHidden && i < 2} sizes="(max-width: 359px) 92vw, (max-width: 767px) 46vw, (max-width: 1023px) 31vw, 300px" />
        <div className="absolute left-2 top-2 max-w-[calc(100%-1rem)] truncate rounded bg-[#285FE8] px-2 py-0.5 font-mono text-[10px] font-bold text-white">{s.badges?.[p.badge] || p.badge}</div>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-3 p-2.5 @min-[210px]:p-4">
        <div>
          <div className={`truncate text-[10px] font-mono font-bold ${p.isStVZO ? 'text-emerald-400' : isOffroad(p) ? 'text-amber-400' : 'text-[#7FA8FF]'}`}>
            {p.isStVZO ? s.filterStVZOOnly || 'EN 15194 Pedelec' : isOffroad(p) ? s.filterOffroadOnly || 'Offroad Sport' : p.categoryName}
          </div>
          <h2 className="mt-1 text-xs font-bold leading-snug text-white transition-colors line-clamp-3 group-hover:text-[#7FA8FF]">
            <Link prefetch={false} href={`/shop/${p.category}/${p.slug}` as any} className="after:absolute after:inset-0">{p.name}</Link>
          </h2>
          <p className="mt-1.5 hidden text-[11px] leading-snug text-slate-400 @min-[210px]:line-clamp-2">{p.shortDescription}</p>
          {(p.specs.power || p.specs.torque) && (
            <dl className="mt-3 hidden space-y-0.5 rounded bg-[#171920] p-2 font-mono text-[10px] @min-[210px]:block">
              {p.specs.power && <div className="flex justify-between gap-2"><dt className="shrink-0 text-slate-400">{(t.product as any)?.specLabels?.power || 'Leistung'}:</dt><dd className="text-right font-medium text-white">{p.specs.power}</dd></div>}
              {p.specs.torque && <div className="flex justify-between gap-2"><dt className="shrink-0 text-slate-400">{(t as any).ui?.u22 ?? 'Torque'}:</dt><dd className="text-right font-medium text-[#7FA8FF]">{p.specs.torque}</dd></div>}
            </dl>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#202229] pt-2">
          <div className="font-mono">
            <div className="text-sm font-extrabold text-white">€{p.price.toFixed(2)}</div>
            <div className="text-[10px] text-slate-400">{s.cryptoPrice || 'Krypto'}: €{(p.price * 0.95).toFixed(2)}</div>
          </div>
          <div className="relative z-10 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => add(p)}
              className={`flex h-9 w-9 items-center justify-center rounded text-white transition-colors ${addedSlug === p.slug ? 'bg-emerald-600' : 'bg-[#285FE8] hover:bg-[#2459E0]'}`}
              aria-label={`${addedSlug === p.slug ? s.addedToCart : s.addToCart}: ${p.name}`}
            >
              {addedSlug === p.slug ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
            </button>
            <Link prefetch={false} href={`/shop/${p.category}/${p.slug}` as any} tabIndex={-1} className="flex h-9 w-9 items-center justify-center rounded bg-[#1F2128] text-slate-300 transition-colors hover:bg-[#282A31] hover:text-white" aria-label={`${s.viewProduct}: ${p.name}`}>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </li>
  );

  return (
    <div ref={top} className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-8">
      {/* Large screens: the filters stay in view on the left */}
      <aside aria-label={b.filters || 'Filter'} className="hidden lg:block">
        <div className="sticky top-[calc(var(--header-h)+1rem)] max-h-[calc(100dvh-var(--header-h)-2rem)] overflow-y-auto overscroll-contain rounded-xl border border-[#24262D] bg-[#13151C] p-3">
          <div className="flex min-h-8 items-center justify-between px-2 pb-2">
            <span className="flex items-center gap-2 text-sm font-bold text-white"><SlidersHorizontal className="h-4 w-4 text-[#7FA8FF]" />{b.filters || 'Filter'}</span>
          </div>
          {resetButton && <div className="px-2 pb-2">{resetButton}</div>}
          {panel}
        </div>
      </aside>

      <div>
        {/* Phones and tablets: filter button and sorting stay under the header */}
        <div className="sticky top-[var(--header-h)] z-30 -mx-4 mb-4 flex items-center gap-2 border-b border-[#21232A] bg-[#0C0E15]/95 px-4 py-2 backdrop-blur-md sm:-mx-6 sm:px-6 lg:hidden [@media(max-height:480px)]:static">
          <button type="button" aria-haspopup="dialog" onClick={() => sheet.current?.showModal()} className="flex h-11 flex-[2] items-center justify-center gap-2 rounded-md bg-[#285FE8] px-3 text-sm font-bold text-white hover:bg-[#2459E0]">
            <SlidersHorizontal className="h-4 w-4 shrink-0" />
            <span className="truncate">{b.filters || 'Filter'}{active ? ` (${active})` : ''}</span>
          </button>
          {sortSelect('sort-phone', 'h-11 flex-[3]')}
        </div>

        <div className="mb-4 flex items-center justify-between gap-4">
          <p aria-live="polite" className="text-xs font-mono text-slate-400">{rangeText}</p>
          <div className="hidden items-center gap-2 lg:flex">
            <span className="text-[11px] font-mono uppercase text-slate-400">{s.sortBy || 'Sortierung'}:</span>
            {sortSelect('sort-desktop', 'h-9')}
          </div>
        </div>

        {!found.length && (
          <div className="rounded-xl border border-[#25272E] bg-[#13151C] p-8 text-center text-sm text-slate-300">
            <p className="mb-3">{b.none || 'Keine Produkte gefunden.'}</p>
            {resetButton}
          </div>
        )}

        <ul className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
          {visible.map((p, i) => card(p, i, false))}
          {hidden.map((p, i) => card(p, i, true))}
        </ul>

        <Pager current={current} pages={pages} href={(n) => toHref(filter, n)} onGo={go} />
      </div>

      {/* Filter sheet for phones and tablets: a native dialog keeps the focus inside and closes with Esc */}
      <dialog
        ref={sheet}
        aria-label={b.filters || 'Filter'}
        onClick={(e) => { if (e.target === sheet.current) sheet.current?.close(); }}
        className="m-0 mt-auto max-h-[88dvh] w-full max-w-none flex-col overflow-hidden rounded-t-2xl border-t border-[#2D2F36] bg-[#13151C] p-0 text-white backdrop:bg-black/70 open:flex sm:mx-auto sm:max-w-lg lg:hidden"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-[#24262D] px-4 py-2">
          <span className="text-base font-bold">{b.filters || 'Filter'}</span>
          <div className="flex items-center gap-3">
            {resetButton}
            <button type="button" onClick={() => sheet.current?.close()} aria-label={b.close || 'Filter schließen'} className="flex h-11 w-11 items-center justify-center rounded-md text-slate-300 hover:text-white"><X className="h-5 w-5" /></button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-3 py-4">{panel}</div>
        <div className="shrink-0 border-t border-[#24262D] p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <button type="button" onClick={() => { sheet.current?.close(); top.current?.scrollIntoView({ block: 'start' }); }} className="h-12 w-full rounded-md bg-[#285FE8] text-sm font-bold text-white hover:bg-[#2459E0]">
            {(b.show || '{n} Produkte anzeigen').replace('{n}', String(found.length))}
          </button>
        </div>
      </dialog>
    </div>
  );
}

/** Relative address of a list page: works in every language and keeps the filters. */
function toHref(f: Filter, page: number): string {
  return toQuery(f, page) || '?page=1';
}
