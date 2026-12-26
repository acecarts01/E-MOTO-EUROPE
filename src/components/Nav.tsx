'use client';

import React, { useState, useEffect } from 'react';
import { Link, usePathname, useRouter } from '@/src/i18n/routing';
import { useCart } from '@/src/lib/cart-context';
import { SITE, CATEGORIES, PRODUCTS, CONTACT } from '@/src/config/site-client';
import type { Locale } from '@/src/lib/i18n';
import { LocaleSwitcher } from '@/src/components/LocaleSwitcher';
import {
  Zap,
  ShoppingBag,
  Search,
  Menu,
  X,
  ChevronDown,
  Globe,
  SlidersHorizontal,
  Scale,
  Star,
  MessageCircle
} from 'lucide-react';

export function Nav({ onOpenSearch }: { onOpenSearch?: () => void }) {
  const { itemCount, openCart, locale, t, mounted } = useCart();
  const pathname = usePathname();
  const router = useRouter();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopMenuOpen, setShopMenuOpen] = useState(false);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!(event.target as Element).closest?.('[data-shop-menu]')) {
        setShopMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const menu = (
    <>
    
    <Link
      href="/"
      className="shrink-0 py-3 min-[1120px]:py-2 text-sm font-medium text-slate-200 hover:text-white transition-colors"
    >
      {t.nav.home || 'Home'}
    </Link>

    {/* Shop Mega Dropdown Trigger */}
    <div data-shop-menu className="shrink-0">
      <button
        type="button"
        onClick={() => setShopMenuOpen(!shopMenuOpen)}
        className="flex items-center gap-1 md:gap-1.5 text-sm font-medium text-slate-200 hover:text-white transition-colors py-3 min-[1120px]:py-2 focus-visible:ring-1 focus-visible:ring-[#2F6BFF]"
        aria-expanded={shopMenuOpen}
        aria-haspopup="true"
      >
        <span>{t.nav.shopShort || t.nav.shop}</span>
        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${shopMenuOpen ? 'rotate-180 text-[#7FA8FF]' : 'text-slate-400'}`} />
      </button>

      {shopMenuOpen && (
        <div className="absolute left-0 right-0 top-full mx-auto mt-1 w-[min(960px,calc(100vw-2rem))] max-h-[80vh] overflow-y-auto bg-[#15171E] border border-[#2D2F36] rounded-xl shadow-2xl p-5 z-50 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center justify-between border-b border-[#24262D] pb-3 mb-4">
            <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">{t.nav.allCategories}</div>
            <Link
              href="/shop"
              onClick={() => setShopMenuOpen(false)}
              className="text-xs font-mono font-bold text-[#7FA8FF] hover:text-white transition-colors"
            >
              {(t.nav.viewAll || 'View all {n} products').replace('{n}', String(PRODUCTS.length))} →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-6">
            {CATEGORIES.map(cat => {
              const catProducts = PRODUCTS.filter(p => p.category === cat.slug);
              const top = [...catProducts].sort((x, y) => Number(!!y.featured) - Number(!!x.featured)).slice(0, 3);
              return (
                <div key={cat.slug} className="min-w-0">
                  <Link
                    href={`/shop/${cat.slug}` as any}
                    onClick={() => setShopMenuOpen(false)}
                    className="group block"
                  >
                    <div className="text-sm font-bold text-white group-hover:text-[#7FA8FF] transition-colors">
                      {t.categories.find((c: any) => c.slug === cat.slug)?.name || cat.name}
                      <span className="ml-1.5 text-[11px] font-mono font-normal text-slate-400">({catProducts.length})</span>
                    </div>
                  </Link>
                  <ul className="mt-2 space-y-1 border-l border-[#23252C] pl-3">
                    {top.map(p => (
                      <li key={p.slug}>
                        <Link
                          href={`/shop/${cat.slug}/${p.slug}` as any}
                          onClick={() => setShopMenuOpen(false)}
                          className="block truncate py-1.5 md:py-0 text-xs text-slate-300 hover:text-white transition-colors"
                        >
                          {(t.products || []).find((lp: any) => lp.slug === p.slug)?.name || p.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>

    <Link
      href="/magazin"
      className="shrink-0 py-3 min-[1120px]:py-2 text-sm font-medium text-slate-200 hover:text-white transition-colors"
    >
      {t.nav.blog || 'Blog'}
    </Link>

    <Link
      href="/about"
      className="shrink-0 py-3 min-[1120px]:py-2 text-sm font-medium text-slate-200 hover:text-white transition-colors"
    >
      {t.nav.aboutShort || t.nav.about}
    </Link>

    <Link
      href="/contact"
      className="shrink-0 py-3 min-[1120px]:py-2 text-sm font-medium text-slate-200 hover:text-white transition-colors"
    >
      {t.nav.contactShort || t.nav.contact}
    </Link>
    </>
  );

  return (
    <>
    <header className="sticky top-0 z-40 bg-[#0E1017]/95 backdrop-blur-md border-b border-[#21232A] text-white">
      <nav aria-label={t.a11y?.mainNav || 'Main navigation'} className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between min-[1120px]:h-20 max-[319px]:h-auto max-[319px]:flex-wrap max-[319px]:py-1.5">
          
          {/* Logo & Brand Wordmark */}
          <Link href="/" className="flex shrink-0 items-center gap-1.5 min-[380px]:gap-2 md:gap-3 group focus-visible:ring-2 focus-visible:ring-[#2F6BFF] focus:outline-none">
            <div className="w-8 h-8 md:w-10 md:h-10 shrink-0 rounded-full bg-[#285FE8] flex items-center justify-center text-[#FFB020] ring-2 ring-[#2F6BFF]/40 volt-glow transition-transform group-hover:scale-105">
              <Zap className="w-4 h-4 md:w-5 md:h-5 fill-current" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold uppercase tracking-wide md:tracking-wider text-base md:text-xl lg:text-2xl text-white max-[359px]:w-min group-hover:text-[#7FA8FF] transition-colors font-display leading-none">
                E-MOTO <span className="text-[#7FA8FF]">EUROPE</span>
              </span>
              <span className="hidden lg:block text-[10px] text-slate-400 tracking-widest font-mono uppercase">
                {((t as any).ui?.u3 ?? 'EUROPE HQ · HIGH PERFORMANCE')}
              </span>
            </div>
          </Link>

          {/* Main menu (large screens; phones and tablets have it below the header) */}
          <div className="hidden min-[1120px]:flex items-center gap-4 xl:gap-6 whitespace-nowrap">
            {menu}
          </div>

          {/* Action Icons: Search, Language Switcher, Cart Button */}
          <div className="flex shrink-0 items-center gap-0.5 min-[430px]:gap-1.5 md:gap-3">
            
            {/* Search Trigger */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="p-2 text-slate-300 hover:text-white hover:bg-[#191B22] rounded-lg transition-colors focus-visible:ring-1 focus-visible:ring-[#2F6BFF]"
              aria-label={t.a11y?.openSearch || 'Open product search'}
            >
              <Search className="w-5 h-5" />
            </button>

            <LocaleSwitcher />

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${CONTACT.whatsappClean}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex p-2 md:p-2.5 text-[#25D366] bg-[#25D366]/10 border border-[#25D366]/30 hover:text-white hover:bg-[#25D366]/25 rounded-lg transition-colors focus-visible:ring-1 focus-visible:ring-[#2F6BFF]"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
            </a>

            {/* Cart Button */}
            <button
              type="button"
              onClick={openCart}
              className="relative flex min-h-9 items-center gap-1 md:gap-2 px-2.5 md:px-3 py-1.5 max-md:mx-0.5 bg-[#285FE8] hover:bg-[#2459E0] text-white rounded-md text-xs font-bold transition-all shadow-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2F6BFF]"
              aria-label={(t.a11y?.openCart || 'Open cart ({n} items)').replace('{n}', String(mounted ? itemCount : 0))}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline font-mono">{t.nav.cart}</span>
              {mounted && itemCount > 0 && (
                <span className="bg-white text-[#1E4FD8] text-[11px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center font-mono ml-0.5">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-[1120px]:hidden p-2 text-slate-300 hover:text-white hover:bg-[#191B22] rounded-lg transition-colors"
              aria-label={mobileMenuOpen ? (t.a11y?.closeMenu || 'Close menu') : (t.a11y?.openMenu || 'Open menu')}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 min-[380px]:w-6 min-[380px]:h-6" /> : <Menu className="w-5 h-5 min-[380px]:w-6 min-[380px]:h-6" />}
            </button>

          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="min-[1120px]:hidden bg-[#0E1017] border-b border-[#21232A] px-4 pt-2 pb-6 space-y-1 max-h-[calc(100dvh-var(--header-h)-2.5rem)] overflow-y-auto overscroll-contain animate-in fade-in">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-base font-semibold text-white hover:text-[#7FA8FF]"
          >
            {t.nav.home || 'Home'}
          </Link>
          <div className="border-b border-[#21232A] pb-3 mb-3">
            <Link
              href="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-base font-semibold text-white hover:text-[#7FA8FF]"
            >
              {t.nav.shop}
            </Link>
            <div className="pl-3 mt-1 border-l border-[#23252C]">
              {CATEGORIES.map(c => (
                <Link
                  key={c.slug}
                  href={`/shop/${c.slug}` as any}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2.5 text-sm text-slate-300 hover:text-white"
                >
                  {t.categories.find((cat: any) => cat.slug === c.slug)?.name || c.name}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href={"/shop/e-bike-umbausaetze" as any}
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-sm font-medium text-slate-300 hover:text-white"
          >
            {t.nav.kits}
          </Link>
          <Link
            href="/magazin"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-sm font-medium text-slate-300 hover:text-white"
          >
            {t.nav.blog || 'Blog'}
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-sm font-medium text-slate-300 hover:text-white"
          >
            {t.nav.about}
          </Link>
          <Link
            href="/compare"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-sm font-medium text-slate-300 hover:text-white"
          >
            {t.nav.compare}
          </Link>
          <Link
            href="/subsidies"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-sm font-medium text-slate-300 hover:text-white"
          >
            {t.nav.subsidies}
          </Link>
          <Link
            href="/wholesale"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-sm font-medium text-slate-300 hover:text-white"
          >
            {t.nav.b2b}
          </Link>
          <Link
            href="/faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-sm font-medium text-slate-300 hover:text-white"
          >
            {t.nav.faq}
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-sm font-medium text-slate-300 hover:text-white"
          >
            {t.nav.contact}
          </Link>

          <Link
            href={{ pathname: '/', hash: 'reviews' }}
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 py-2 px-3 rounded-lg bg-[#00b67a]/10 border border-[#00b67a]/20 text-xs font-mono text-[#00b67a] font-bold"
          >
            <Star className="w-3.5 h-3.5 fill-[#00b67a]" />
            <span>{(((t as any).ui?.tpNav) || '4.9 / 5.0 Trustpilot ({n}+ reviews)').replace('{n}', '487')}</span>
          </Link>

          <div className="pt-3 border-t border-[#21232A]">
            <div className="text-[11px] font-mono text-slate-400 mb-2">{t.nav?.lang || 'Sprache'}:</div>
            <LocaleSwitcher />
          </div>
        </div>
      )}
    </header>

    {/* Main menu (phones and tablets): below the sticky logo row, can be swiped sideways */}
    <nav aria-label={t.a11y?.mainNav || 'Main navigation'} className="relative z-[35] min-[1120px]:hidden bg-[#0E1017] border-b border-[#21232A] text-white px-4">
      <div className="nav-row mx-auto flex max-w-2xl items-center justify-between gap-4 overflow-x-auto whitespace-nowrap">
        {menu}
      </div>
    </nav>
    </>
  );
}
