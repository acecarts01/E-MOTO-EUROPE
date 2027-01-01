'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Link, useRouter } from '@/src/i18n/routing';
import { useCart } from '@/src/lib/cart-context';
import { SHOP, SITE, CONTACT, PRODUCTS } from '@/src/config/site-client';
import { isOffroad } from '@/src/lib/road-status';
import { shippingFor, countryFromPostcode, COUNTRIES, type ShipClass } from '@/src/lib/shipping';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Zap,
  Truck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';

export function CartDrawer() {
  const router = useRouter();
  const {
    items,
    isCartOpen,
    closeCart,
    removeItem,
    updateQuantity,
    subtotal,
    isFreeShipping,
    freeShippingGap,
    cryptoDiscountAmount,
    clearCart,
    t,
    locale
  } = useCart();
  const regionName = (code: string, fallback: string) => { try { return new Intl.DisplayNames([locale], { type: 'region' }).of(code) || fallback; } catch { return fallback; } };

  // Items keep the name from the page they were added on; show them in the current language
  const catalogue = Object.values((t as any).products || {}) as { slug: string; name: string }[];
  const itemName = (i: { slug: string; name: string }) => catalogue.find((p) => p.slug === i.slug)?.name || i.name;

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('sepa-vorkasse');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    zip: '',
    country: 'Deutschland',
    notes: '',
    ageConfirmed: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Shipping depends on the delivery country chosen in the form
  const shipLines = items.map((i) => ({ price: i.price, quantity: i.quantity, ship: (PRODUCTS.find((p) => p.slug === i.slug)?.ship ?? 'parcel') as ShipClass }));
  const quote = shippingFor(shipLines, formData.country, formData.zip, SHOP);
  const needsQuote = quote === null;
  const shippingFee = quote ?? 0;
  const total = subtotal + shippingFee;
  const cryptoTotal = subtotal - cryptoDiscountAmount + shippingFee;
  const hasFreight = shipLines.some((l) => l.ship !== 'parcel');
  const countryOptions = COUNTRIES.map(([code, value]) => ({ value, label: regionName(code, value) }))
    .sort((a, b) => a.label.localeCompare(b.label, locale));

  if (!isCartOpen) return null;

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name || !formData.email || !formData.street || !formData.city || !formData.zip) {
      setErrorMsg((t.cart as any).errFields || 'Please fill in all required delivery details.');
      return;
    }

    if (needsQuote) {
      setErrorMsg((t.cart as any).shipQuote);
      return;
    }

    if (!formData.ageConfirmed) {
      setErrorMsg((t.cart as any).errAge || 'You must confirm that you are at least 16 years old.');
      return;
    }

    setIsSubmitting(true);

    try {
      // If WhatsApp Concierge is chosen, open WhatsApp directly with prefilled draft
      if (selectedPayment === 'whatsapp-concierge') {
        const itemSummary = items.map(i => `${i.quantity}x ${itemName(i)} (€${(i.price * i.quantity).toFixed(2)})`).join('\n');
        const text = ((t.cart as any).waGreeting || 'Hello {shop} workshop,\nI would like to enquire about:\n\n{items}\n\nTotal: €{total}\nName: {name}\nDelivery to: {place}').replace('{shop}', SITE.name).replace('{items}', itemSummary).replace('{total}', total.toFixed(2)).replace('{name}', formData.name).replace('{place}', `${formData.zip} ${formData.city}, ${countryOptions.find((o) => o.value === formData.country)?.label || formData.country}`);
        // Save the order to the dashboard first, so WhatsApp checkout is never a bare chat link.
        let savedRef = '';
        let confirmation = `/order-confirmation/?method=whatsapp-concierge&total=${total.toFixed(2)}&name=${encodeURIComponent(formData.name)}`;
        try {
          const saved = await fetch('/api/forms/order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              ...formData,
              locale,
              paymentMethod: selectedPayment,
              items,
              total: subtotal,
              cryptoDiscount: 0,
              finalTotal: total,
            }),
          }).then(r => r.json());
          if (saved?.orderNumber) savedRef = saved.orderNumber;
          if (saved?.redirect) confirmation = saved.redirect;
        } catch { /* WhatsApp still opens */ }
        const waText = savedRef ? `${text}\n#${savedRef}` : text;
        window.open(`https://wa.me/${CONTACT.whatsappClean}?text=${encodeURIComponent(waText)}`, '_blank');
        clearCart();
        closeCart();
        router.push(confirmation as any);
        return;
      }

      const response = await fetch('/api/forms/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          locale,
          paymentMethod: selectedPayment,
          items,
          total: subtotal,
          cryptoDiscount: selectedPayment.startsWith('crypto') ? cryptoDiscountAmount : 0,
          finalTotal: selectedPayment.startsWith('crypto') ? cryptoTotal : total
        })
      });

      const resData = await response.json();
      if (resData.success) {
        clearCart();
        closeCart();
        router.push((resData.redirect || '/thank-you-order/') as any);
      } else {
        setErrorMsg((t as any).ui.sendError);
      }
    } catch {
      setErrorMsg((t as any).ui.sendError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#12141B] border-l border-[#26282F] text-white flex flex-col shadow-2xl">
          
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-[#24262D] flex items-center justify-between bg-[#15171E]">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#7FA8FF]" />
              <h2 id="cart-drawer-title" className="text-base font-bold font-mono tracking-wide">{t.cart.title}</h2>
              <span className="bg-[#24262D] text-slate-300 text-xs px-2 py-0.5 rounded-full font-mono">
                {items.length}
              </span>
            </div>
            <button
              type="button"
              onClick={closeCart}
              className="p-2.5 text-slate-400 hover:text-white hover:bg-[#202229] rounded-md transition-colors"
              aria-label={t.a11y?.closeCart || 'Close cart'}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Meter */}
          <div className="px-5 py-3 bg-[#171920] border-b border-[#24262D] text-xs">
            {hasFreight ? (
              <div className="flex items-center gap-2 text-slate-300">
                <Truck className="w-4 h-4 shrink-0 text-[#7FA8FF]" />
                <span>{(t.cart as any).freightNote}</span>
              </div>
            ) : isFreeShipping ? (
              <div className="flex items-center gap-2 text-emerald-400 font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{(t.cart as any).freeReached}</span>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between text-slate-300 mb-1.5 font-mono">
                  <span>{String((t.cart as any).freeGap).replace('{amount}', freeShippingGap.toFixed(2))}</span>
                  <Truck className="w-3.5 h-3.5 text-[#7FA8FF]" />
                </div>
                <div className="w-full h-1.5 bg-[#25272E] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#285FE8] transition-all duration-300 rounded-full"
                    style={{ width: `${Math.min(100, (subtotal / SHOP.freeShippingThreshold) * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {items.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#1A1C23] flex items-center justify-center text-slate-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div className="text-slate-300 font-medium">{t.cart.empty}</div>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  {t.cart.emptySub}
                </p>
                <button
                  type="button"
                  onClick={closeCart}
                  className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold text-white bg-[#285FE8] hover:bg-[#2459E0] rounded-md transition-colors"
                >
                  {t.cart.startShopping}
                </button>
              </div>
            ) : !isCheckingOut ? (
              <div className="space-y-3">
                {items.map(item => (
                  <div
                    key={item.slug}
                    className="bg-[#171920] border border-[#26282F] rounded-lg p-3 flex gap-3 relative group"
                  >
                    <div className="w-16 h-16 bg-[#0F1118] rounded overflow-hidden shrink-0 relative">
                      <Image
                        src={item.image || '/favicon.svg'}
                        alt={itemName(item)}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0 pr-6">
                      <h4 className="text-xs font-bold text-slate-100 line-clamp-2 leading-tight">
                        {itemName(item)}
                      </h4>
                      <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                        {item.isStVZO ? (
                          <span className="text-emerald-400 font-semibold">EN 15194 Pedelec</span>
                        ) : isOffroad(item) ? (
                          <span className="text-amber-400 font-semibold">{(t as any).ui?.statusOffroad}</span>
                        ) : (
                          <span className="text-[#7FA8FF] font-semibold">{item.categoryName}</span>
                        )}
                      </div>
                      <div className="text-xs font-extrabold text-[#7FA8FF] font-mono mt-1">
                        €{(item.price * item.quantity).toFixed(2)}
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center border border-[#2E3037] bg-[#11131A] rounded">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.slug, -1)}
                            className="p-2.5 hover:text-[#7FA8FF] transition-colors"
                            aria-label={((t.cart as any).qtyDec || 'Decrease quantity of {name}').replace('{name}', item.name)}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-mono font-bold">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.slug, 1)}
                            className="p-2.5 hover:text-[#7FA8FF] transition-colors"
                            aria-label={((t.cart as any).qtyInc || 'Increase quantity of {name}').replace('{name}', item.name)}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Delete Item Button */}
                    <button
                      type="button"
                      onClick={() => removeItem(item.slug)}
                      className="absolute top-2 right-2 text-slate-400 hover:text-red-400 p-1"
                      aria-label={String((t.cart as any).removeItem).replace('{name}', item.name)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                {/* 5% Crypto Notice Card */}
                <div className="bg-[#1A1C23] border border-[#2F3138] p-3 rounded-lg text-xs space-y-1">
                  <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                    <Zap className="w-3.5 h-3.5 fill-current" />
                    <span>{(t.cart as any).cryptoTitle}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">
                    {((t.cart as any).cryptoText || '').replace('{amount}', cryptoDiscountAmount.toFixed(2))}
                  </p>
                </div>
              </div>
            ) : (
              /* Inline Checkout Form */
              <form onSubmit={handleCheckoutSubmit} className="space-y-4 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-[#24262D]">
                  <span className="font-bold text-white font-mono uppercase tracking-wider">
                    {(t.cart as any).prepareOrder}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsCheckingOut(false)}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    {(t.cart as any).backToCart}
                  </button>
                </div>

                {errorMsg && (
                  <div className="p-2.5 bg-red-950/80 border border-red-800 rounded text-red-200 text-xs flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="space-y-2">
                  <div>
                    <label htmlFor="co-name" className="block text-[11px] text-slate-300 font-medium mb-1">
                      {t.checkout.name} *
                    </label>
                    <input
                      id="co-name"
                      autoComplete="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Max Mustermann"
                      className="w-full bg-[#171920] border border-[#2C2E35] rounded px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-[#2F6BFF]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label htmlFor="co-email" className="block text-[11px] text-slate-300 font-medium mb-1">
                        {t.checkout.email} *
                      </label>
                      <input
                        id="co-email"
                        autoComplete="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        placeholder="ihre@email.de"
                        className="w-full bg-[#171920] border border-[#2C2E35] rounded px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-[#2F6BFF]"
                      />
                    </div>
                    <div>
                      <label htmlFor="co-phone" className="block text-[11px] text-slate-300 font-medium mb-1">
                        {t.checkout.phone} *
                      </label>
                      <input
                        id="co-phone"
                        autoComplete="tel"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+49 170 1234567"
                        className="w-full bg-[#171920] border border-[#2C2E35] rounded px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-[#2F6BFF]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="co-street" className="block text-[11px] text-slate-300 font-medium mb-1">
                      {t.checkout.address} *
                    </label>
                    <input
                      id="co-street"
                      autoComplete="street-address"
                      type="text"
                      required
                      value={formData.street}
                      onChange={e => setFormData({ ...formData, street: e.target.value })}
                      placeholder={(t.cart as any).phStreet}
                      className="w-full bg-[#171920] border border-[#2C2E35] rounded px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-[#2F6BFF]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label htmlFor="co-zip" className="block text-[11px] text-slate-300 font-medium mb-1">
                        {t.checkout.zip} *
                      </label>
                      <input
                        id="co-zip"
                        autoComplete="postal-code"
                        type="text"
                        required
                        value={formData.zip}
                        onChange={e => {
                          const zip = e.target.value;
                          // A postcode that only fits one country selects it
                          const found = COUNTRIES.find(([code]) => code === countryFromPostcode(zip));
                          setFormData({ ...formData, zip, country: found ? found[1] : formData.country });
                        }}
                        placeholder="80331"
                        className="w-full bg-[#171920] border border-[#2C2E35] rounded px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-[#2F6BFF]"
                      />
                    </div>
                    <div>
                      <label htmlFor="co-city" className="block text-[11px] text-slate-300 font-medium mb-1">
                        {t.checkout.city} *
                      </label>
                      <input
                        id="co-city"
                        autoComplete="address-level2"
                        type="text"
                        required
                        value={formData.city}
                        onChange={e => setFormData({ ...formData, city: e.target.value })}
                        placeholder={(t.cart as any).phCity}
                        className="w-full bg-[#171920] border border-[#2C2E35] rounded px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-[#2F6BFF]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="co-country" className="block text-[11px] text-slate-300 font-medium mb-1">
                      {t.checkout.country}
                    </label>
                    <select
                      id="co-country"
                      autoComplete="country-name"
                      value={formData.country}
                      onChange={e => setFormData({ ...formData, country: e.target.value })}
                      className="w-full bg-[#171920] border border-[#2C2E35] rounded px-3 py-2 text-white focus:outline-none focus:border-[#2F6BFF]"
                    >
                      {countryOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                  </div>

                  {/* Payment Method Selector */}
                  <div className="pt-2">
                    <label className="block text-[11px] text-slate-300 font-medium mb-1.5">
                      {(t.cart as any).choosePayment}
                    </label>
                    <div className="space-y-1.5">
                      {SHOP.paymentMethods.map(m => (
                        <label
                          key={m.id}
                          className={`flex items-start gap-2 p-2.5 rounded border cursor-pointer transition-colors ${
                            selectedPayment === m.id
                              ? 'bg-[#22242B] border-[#2F6BFF]'
                              : 'bg-[#171920] border-[#292B32] hover:border-slate-500'
                          }`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            checked={selectedPayment === m.id}
                            onChange={() => setSelectedPayment(m.id)}
                            className="mt-0.5 accent-[#2F6BFF]"
                          />
                          <div className="flex-1">
                            <div className="text-xs font-bold text-white flex items-center justify-between">
                              <span>{(t as any).payMethods?.[m.id]?.name || m.name}</span>
                              {m.id.startsWith('crypto') && (
                                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded font-mono">
                                  -5%
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-400 mt-0.5">{(t as any).payMethods?.[m.id]?.note || m.note}</div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Age Confirmation (16+) */}
                  <div className="pt-2">
                    <label className="flex items-start gap-2 cursor-pointer bg-[#181A21] p-2.5 rounded border border-[#2B2D34]">
                      <input
                        type="checkbox"
                        checked={formData.ageConfirmed}
                        onChange={e => setFormData({ ...formData, ageConfirmed: e.target.checked })}
                        className="mt-0.5 accent-[#2F6BFF]"
                        required
                      />
                      <span className="text-[11px] text-slate-300 leading-snug">
                        {(t.cart as any).ageFull || 'I confirm that I am at least 16 years old and that vehicles and kits above 250 W are for private land and race tracks only (off-road only).'}
                      </span>
                    </label>
                  </div>
                </div>

                {/* Order summary directly above the order button (§ 312j BGB) */}
                <div className="bg-[#171920] border border-[#2C2E35] rounded p-2.5 space-y-1 text-[11px] text-slate-300">
                  {items.map(item => (
                    <div key={item.slug} className="flex justify-between gap-3">
                      <span>{item.quantity} × {itemName(item)}</span>
                      <span className="shrink-0 font-mono">€{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="flex justify-between gap-3">
                    <span>{t.cart.shipping}</span>
                    <span className="shrink-0 font-mono">{needsQuote ? '—' : shippingFee === 0 ? (t.cart as any).free : `€${shippingFee.toFixed(2)}`}</span>
                  </div>
                  {selectedPayment.startsWith('crypto') && (
                    <div className="flex justify-between gap-3 text-emerald-400">
                      <span>{(t.cart as any).cryptoLine}</span>
                      <span className="shrink-0 font-mono">-€{cryptoDiscountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between gap-3 border-t border-[#2C2E35] pt-1 font-bold text-white text-xs">
                    <span>{(t.cart as any).total || (t.cart as any).regularTotal}</span>
                    <span className="shrink-0 font-mono">€{(selectedPayment.startsWith('crypto') ? cryptoTotal : total).toFixed(2)}</span>
                  </div>
                  <div className="text-[10px] text-slate-400">{String(t.product?.vatNotice || SHOP.taxNotice).split(/[,;]/)[0]}</div>
                </div>

                {needsQuote && (
                  <p role="status" className="text-[11px] text-amber-300">
                    {(t.cart as any).shipQuote}{' '}
                    <Link href="/contact" onClick={closeCart} className="underline">{(t.nav as any).contactShort}</Link>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting || needsQuote}
                  className="w-full py-3 bg-[#285FE8] hover:bg-[#2459E0] disabled:opacity-50 text-white rounded font-bold font-mono tracking-wide text-xs transition-colors flex items-center justify-center gap-2 mt-4"
                >
                  {isSubmitting ? (
                    <span>{t.checkout.submitting}</span>
                  ) : (
                    <span>
                      {(t.cart as any).submitOrder} —{' '}
                      {selectedPayment.startsWith('crypto') ? `€${cryptoTotal.toFixed(2)}` : `€${total.toFixed(2)}`}
                    </span>
                  )}
                </button>

                {/* Terms, privacy and withdrawal must be reachable before the order is sent */}
                <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-[11px]">
                  {([['/agb', 'terms'], ['/datenschutz', 'privacy'], ['/widerruf', 'revocation']] as const).map(([href, key]) => (
                    <Link key={href} href={href} onClick={closeCart} className="text-slate-300 underline hover:text-white py-1">
                      {(t as any).footer?.[key]}
                    </Link>
                  ))}
                </div>
              </form>
            )}
          </div>

          {/* Drawer Footer with Calculations */}
          {items.length > 0 && !isCheckingOut && (
            <div className="p-4 sm:p-5 bg-[#15171E] border-t border-[#24262D] space-y-3">
              <div className="space-y-1.5 text-xs text-slate-300 font-mono">
                <div className="flex justify-between">
                  <span>{t.cart.subtotal}:</span>
                  <span>€{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-400 text-[11px]">
                  <span>{t.cart.shipping}:</span>
                  <span className="text-right">{(t.cart as any).shipCalc}</span>
                </div>
                <div className="flex justify-between text-emerald-400 text-[11px]">
                  <span>{(t.cart as any).cryptoLine}</span>
                  <span>-€{cryptoDiscountAmount.toFixed(2)} (5%)</span>
                </div>
                <div className="border-t border-[#26282F] pt-2 flex justify-between items-baseline font-bold text-white text-sm">
                  <span>{(t.cart as any).regularTotal}</span>
                  <span className="text-base text-[#7FA8FF]">€{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[11px] text-amber-300 font-bold bg-[#21232A] p-1.5 rounded">
                  <span>{(t.cart as any).cryptoSaved}</span>
                  <span>€{(subtotal - cryptoDiscountAmount).toFixed(2)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsCheckingOut(true)}
                className="w-full py-3 bg-[#285FE8] hover:bg-[#2459E0] text-white font-bold font-mono tracking-wide rounded-md text-xs transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <span>{t.cart.checkoutBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[10px] text-center text-slate-400 font-mono">
                {t.product?.vatNotice || SHOP.taxNotice}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
