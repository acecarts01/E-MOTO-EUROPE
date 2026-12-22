'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { rt, normLocale } from '@/src/lib/reply/text';

function CopyField({ label, value, copied, onCopy }: { label: string; value: string; copied: string; onCopy: () => void }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" onClick={() => { navigator.clipboard?.writeText(value); setDone(true); onCopy(); setTimeout(() => setDone(false), 2000); }}
      className="w-full text-left p-3 rounded-lg bg-[#171920] border border-[#2C2E35] hover:border-[#2F6BFF] min-h-[44px]">
      <div className="text-[11px] text-slate-400">{label}{done && <span className="ml-2 text-emerald-400">{copied}</span>}</div>
      <div className="font-mono text-white break-all">{value}</div>
    </button>
  );
}

function Content() {
  const sp = useSearchParams();
  const id = sp.get('id') || '';
  const [lang, setLang] = useState(normLocale(sp.get('lang')));
  const [data, setData] = useState<any>(null);
  const [state, setState] = useState<'loading' | 'ok' | 'missing'>('loading');
  const [paid, setPaid] = useState(false);

  useEffect(() => {
    fetch(`/api/order/payment-details?id=${encodeURIComponent(id)}`).then(async (r) => {
      if (!r.ok) return setState('missing');
      const d = await r.json(); setData(d); setLang(normLocale(sp.get('lang') || d.locale)); setState('ok');
    }).catch(() => setState('missing'));
  }, [id, sp]);

  async function iPaid() {
    await fetch('/api/order/confirm-payment', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) });
    setPaid(true);
  }

  return (
    <div className="w-full max-w-md space-y-4">
      <h1 className="text-xl font-bold text-white">{rt(lang, 'pageTitle')}</h1>
      {state === 'loading' && <p className="text-slate-400">{rt(lang, 'loading')}</p>}
      {state === 'missing' && <p role="alert" className="text-red-400">{rt(lang, 'notFound')}</p>}
      {state === 'ok' && (
        <>
          <p className="text-xs text-slate-400">{rt(lang, 'tapToCopy')}</p>
          <CopyField label={rt(lang, 'payAmount')} value={`€${data.amount}`} copied={rt(lang, 'copied')} onCopy={() => {}} />
          <CopyField label={rt(lang, 'payReference')} value={data.id} copied={rt(lang, 'copied')} onCopy={() => {}} />
          {data.fields.map((f: any, i: number) => <CopyField key={i} label={f.label || ''} value={f.value} copied={rt(lang, 'copied')} onCopy={() => {}} />)}
          {paid || data.status === 'paid-claimed'
            ? <p role="status" className="text-emerald-400">{rt(lang, 'paidThanks')}</p>
            : <button onClick={iPaid} className="w-full bg-[#285FE8] text-white font-bold rounded py-3">{rt(lang, 'iHavePaid')}</button>}
        </>
      )}
    </div>
  );
}

export default function PaymentDetailsPage() {
  return <Suspense fallback={null}><Content /></Suspense>;
}
