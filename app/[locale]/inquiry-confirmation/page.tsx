import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { SITE, CONTACT } from '@/src/config/site';
import { CheckCircle2, MessageCircle, ArrowRight } from 'lucide-react';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/src/i18n/routing';
import { getTranslation, pageMeta, type Locale } from '@/src/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { ...pageMeta(locale, 'inquiry'), robots: { index: false, follow: true } };
}

async function InquiryConfirmationContent({ 
  params, 
  searchParams 
}: { 
  params: { locale: string }, 
  searchParams: { [key: string]: string | string[] | undefined } 
}) {
  const t = await getTranslations('confirmation');
  const locale = params.locale;
  const dict: any = getTranslation(locale as Locale);
  const u = dict?.ui || {};
  const name = (searchParams.name as string) || u.defName;
  const ticketId = (searchParams.ticket as string) || 'EMO-REQ-PENDING';

  return (
    <div className="py-24 bg-[#070910] text-slate-100 min-h-screen font-mono uppercase tracking-tight">
      <div className="max-w-3xl mx-auto px-4 text-center space-y-12">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mb-4 shadow-2xl">
          <CheckCircle2 className="w-12 h-12" />
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter">
            {t('inquiryTitle')}
          </h1>
          <p className="text-emerald-400 font-bold tracking-widest">
            {t('inquirySubtitle')}
          </p>
        </div>

        <div className="bg-[#11131A] border border-white/10 rounded-2xl p-8 space-y-6 text-left normal-case font-sans shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[80px] pointer-events-none" />
          
          <p className="text-slate-300 leading-relaxed text-lg">
            {(u.inqGreeting || '').split('{name}').flatMap((p: string, i: number, a: string[]) => i < a.length - 1 ? [p, <strong key={i}>{name}</strong>] : [p])}
          </p>

          <div className="p-4 bg-white/5 border border-white/10 rounded-xl space-y-1">
            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{u.ticketId}</div>
            <div className="text-xl font-black text-white font-mono uppercase">{ticketId}</div>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-white uppercase text-sm tracking-widest">{u.inqNext}</h3>
            <ul className="list-disc list-inside text-slate-400 space-y-2 text-sm">
              <li>{u.inqN1}</li>
              <li>{u.inqN2}</li>
              <li>{u.inqN3}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`https://wa.me/${CONTACT.whatsappClean}?text=${encodeURIComponent((u.waInquiry || '').replace('{shop}', SITE.name).replace('{ticket}', ticketId))}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-10 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-xl shadow-emerald-600/20 flex items-center justify-center gap-3"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>{u.waFast}</span>
          </a>

          <Link
            href="/shop"
            className="w-full sm:w-auto px-10 py-4 bg-[#2F6BFF] hover:bg-[#2459E0] text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-xl shadow-[#2F6BFF]/20 flex items-center justify-center gap-3"
          >
            <span>{t('continueShopping')}</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default async function InquiryConfirmationPage({ 
  params, 
  searchParams 
}: { 
  params: Promise<{ locale: string }>, 
  searchParams: Promise<{ [key: string]: string | string[] | undefined }> 
}) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  setRequestLocale(resolvedParams.locale);

  return (
    <Suspense fallback={<div className="p-16 text-center text-slate-400 font-mono uppercase tracking-widest">…</div>}>
      <InquiryConfirmationContent params={resolvedParams} searchParams={resolvedSearchParams} />
    </Suspense>
  );
}
