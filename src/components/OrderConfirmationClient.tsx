'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  Mail,
  Zap,
  MessageCircle,
  Copy,
  Check,
  Printer,
  ArrowRight,
  ShieldAlert,
  Truck
} from 'lucide-react';
import { SITE, CONTACT } from '@/src/config/site-client';
import { useCart } from '@/src/lib/cart-context';
import { Link } from '@/src/i18n/routing';

interface OrderConfirmationClientProps {
  params: { locale: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

export function OrderConfirmationClient({ params, searchParams }: OrderConfirmationClientProps) {
  const { t, locale } = useCart();
  const orderNumber = String(searchParams.order || '');
  const paymentMethod = String(searchParams.method || '');
  const customerName = (searchParams.name as string) || (((t as any).ui?.u4 ?? 'Customer'));

  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, fieldId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    setTimeout(() => setCopiedField(null), 2000);
  };

  // "total" is the amount to pay; for crypto the discount is already taken off and passed separately.
  const payable = parseFloat(String(searchParams.total || '')) || 0;
  const cryptoDiscount = parseFloat(String(searchParams.discount || '')) || 0;
  const isCrypto = paymentMethod.startsWith('crypto') && cryptoDiscount > 0;
  const finalPayable = payable.toFixed(2);
  const vatAmount = (payable * 0.19 / 1.19).toFixed(2);
  const netAmount = (payable - parseFloat(vatAmount)).toFixed(2);
  const methodName = (t as any).payMethods?.[paymentMethod]?.name as string | undefined;
  const reference = [orderNumber, searchParams.name].filter(Boolean).join(' - ');

  const whatsappMessage = String((t.confirmation as any)?.waMessage || '').replace('{shop}', SITE.name).replace('{order}', orderNumber).replace('{total}', `€${finalPayable}`);

  return (
    <div className="py-12 sm:py-20 bg-[#070910] text-slate-100 min-h-screen font-mono uppercase tracking-tight text-xs sm:text-sm">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Top Header Card */}
        <div className="bg-[#11131A] border border-white/10 rounded-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#2F6BFF]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0 shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-[0.2em] text-emerald-400 mb-1">
                  {t.confirmation?.orderSubtitle || 'AUFTRAGSERFASSUNG ERFOLGREICH'}
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tighter">
                  {t.confirmation?.orderRef || 'Auftrag'} {orderNumber}
                </h1>
              </div>
            </div>

            <div className="text-left sm:text-right space-y-1">
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{((t as any).ui?.u5 ?? 'Issued by:')}</div>
              <div className="text-xs font-bold text-white">{SITE.legalName}</div>
              <div className="text-[10px] text-slate-400">{((t as any).ui?.u6 ?? 'Central Depot: Munich')}</div>
            </div>
          </div>

          <div className="mt-8 text-sm text-slate-300 leading-relaxed font-sans normal-case">
            {(((t as any).ui?.ordGreeting) || 'Dear {name}, thank you for your order draft with {shop}.').split('{name}').flatMap((part: string, i: number, arr: string[]) => i < arr.length - 1 ? [part.replace('{shop}', SITE.name), <strong key={i}>{customerName}</strong>] : [part.replace('{shop}', SITE.name)])}
          </div>
        </div>

        {/* Itemized Calculation & Line Breakdown */}
        {payable > 0 && (
        <div className="bg-[#11131A] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
          <h2 className="text-sm font-bold text-white uppercase tracking-[0.2em] flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFB020]" />
            <span>{t.confirmation?.orderTitle || 'Kostenaufstellung'}</span>
            <span className="text-[10px] font-normal text-slate-400 tracking-normal">({SITE.currency} EUR)</span>
          </h2>

          <div className="overflow-x-auto text-[11px]">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 tracking-widest uppercase">
                  <th className="py-4 font-bold">{t.confirmation?.productCol || 'POSITION'}</th>
                  <th className="py-4 font-bold text-right">{t.confirmation?.totalCol || 'BETRAG'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                <tr>
                  <td className="py-5">
                    <div className="font-bold text-white">{((t as any).ui?.u7 ?? 'E-MOTO Powertrain Components')}</div>
                    <div className="text-[10px] text-slate-400 mt-1 font-sans normal-case">{((t as any).ui?.u8 ?? 'Order-specific picking and packing')}</div>
                  </td>
                  <td className="py-5 text-right font-bold text-white text-sm">€{(isCrypto ? payable + cryptoDiscount : payable).toFixed(2)}</td>
                </tr>

                {isCrypto && (
                  <tr className="text-emerald-400 bg-emerald-500/5">
                    <td className="py-4 px-3 rounded-l-lg">
                      <div className="font-bold flex items-center gap-2">
                        <Zap className="w-4 h-4 fill-current" />
                        <span>{t.confirmation?.cryptoNotice || '5% Krypto-Sofortrabatt'}</span>
                      </div>
                    </td>
                    <td className="py-4 px-3 text-right font-bold rounded-r-lg">-€{cryptoDiscount.toFixed(2)}</td>
                  </tr>
                )}

                <tr>
                  <td className="py-4 text-slate-400">{((t as any).ui?.u9 ?? 'Subtotal (Net)')}</td>
                  <td className="py-4 text-right text-slate-400">€{netAmount}</td>
                </tr>

                <tr>
                  <td className="py-4 text-slate-400">{((t as any).ui?.u10 ?? 'Statutory VAT (19%)')}</td>
                  <td className="py-4 text-right text-slate-400">€{vatAmount}</td>
                </tr>

                <tr className="border-t-2 border-white/20">
                  <td className="py-6 font-black text-white text-sm uppercase">{((t as any).ui?.u11 ?? 'TOTAL PAYABLE AMOUNT')}</td>
                  <td className="py-6 text-right font-black text-[#FFB020] text-xl">€{finalPayable}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        )}

        {/* Step-by-Step Payment Instructions */}
        <div className="bg-[#11131A] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
          <h2 className="text-sm font-bold text-white uppercase tracking-[0.2em] flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#285FE8]" />
            <span>{((t as any).ui?.u12 ?? '2. Payment Instructions')}</span>
          </h2>

          {/* The shop sends the payment details by email from /admin after checking the order */}
          <div className="space-y-6 text-[11px]">
            <div className="p-5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl space-y-3">
              <div className="font-bold text-emerald-400 text-xs flex items-center gap-2">
                <Mail className="w-5 h-5 shrink-0" />
                <span>{(t as any).ui.payTitle}</span>
              </div>
              <p className="text-sm text-slate-300 font-sans normal-case tracking-normal leading-relaxed">{(t as any).ui.payText}</p>
            </div>

            {methodName && (
              <div className="p-5 bg-white/[0.02] border border-white/10 rounded-xl space-y-2">
                <div className="text-slate-400 font-bold tracking-widest uppercase">{(t as any).ui.payMethod}</div>
                <div className="font-bold text-white text-sm">{methodName}</div>
              </div>
            )}

            {orderNumber && (
              <div className="p-5 bg-[#11131A] border border-[#FFB020]/30 rounded-xl space-y-2">
                <div className="text-[#FFB020] font-bold tracking-widest uppercase">{((t as any).ui?.u15 ?? 'PAYMENT REFERENCE (REQUIRED):')}</div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-black text-white text-base tracking-widest uppercase break-all">{reference}</span>
                  <button type="button" aria-label="Copy" onClick={() => copyToClipboard(reference, 'ref')} className="p-2 bg-white/10 rounded-lg text-[#FFB020] shrink-0">
                    {copiedField === 'ref' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* VIP WhatsApp Concierge Jump Button */}
        <div className="bg-[#11131A] border border-emerald-500/30 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl font-sans uppercase">
          <div className="space-y-2 text-center sm:text-left">
            <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-[0.2em] flex items-center justify-center sm:justify-start gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{((t as any).ui?.u16 ?? 'Direct Engineering Concierge')}</span>
            </div>
            <h3 className="text-xl font-black text-white">
              {((t as any).ui?.u17 ?? 'Verify Order via WhatsApp')}
            </h3>
            <p className="text-xs text-slate-400 font-sans normal-case tracking-normal">
              {((t as any).ui?.u18 ?? 'Send your order reference for instant clearance.')}
            </p>
          </div>

          <a
            href={`https://wa.me/${CONTACT.whatsappClean}?text=${encodeURIComponent(whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-10 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-xl shadow-emerald-600/20 flex items-center justify-center gap-3 shrink-0"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>WhatsApp Fast-Lane</span>
          </a>
        </div>

        {/* Actions Bar */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
          <button
            type="button"
            onClick={() => window.print()}
            className="px-6 py-3.5 bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 rounded-xl text-xs font-bold text-slate-300 transition-all flex items-center gap-3 uppercase tracking-widest"
          >
            <Printer className="w-5 h-5" />
            <span>{t.confirmation?.printReceipt || 'Print'}</span>
          </button>

          <Link
            href="/shop"
            className="px-8 py-3.5 bg-[#285FE8] hover:bg-[#2459E0] text-white rounded-xl text-xs font-bold transition-all flex items-center gap-3 shadow-xl shadow-[#2F6BFF]/20 uppercase tracking-widest"
          >
            <span>{t.confirmation?.continueShopping || 'Back to Store'}</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Legal Disclaimer */}
        <div className="p-4 bg-[#0E1017] border border-white/5 rounded-xl text-[11px] text-slate-400 font-mono leading-relaxed text-center uppercase tracking-tight">
          <ShieldAlert className="w-4 h-4 inline mr-1 text-amber-400" />
          {((t as any).ui?.u19 ?? 'Hazmat transport certified under ADR Class 9 (UN 3480/3481) for traction batteries. 2-year EU statutory warranty applies.')}
        </div>
      </div>
    </div>
  );
}
