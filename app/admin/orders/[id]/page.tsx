'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useAdmin } from '@/src/components/admin/AdminShell';

export default function OrderDetail() {
  const { id } = useParams<{ id: string }>();
  const { api } = useAdmin();
  const [o, setO] = useState<any>(null);
  const [detail, setDetail] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [link, setLink] = useState('');

  useEffect(() => {
    api<any>(`/api/admin/orders/${encodeURIComponent(id)}`).then((d) => { setO(d.order); setDetail(d.order.paymentDetail || ''); }).catch((e) => setErr(e.message));
  }, [api, id]);

  async function send(email: boolean) {
    setErr(''); setMsg('');
    try {
      const r = await api<any>('/api/admin/send-payment-email', { method: 'POST', body: JSON.stringify({ id, paymentDetail: detail, send: email }) });
      setLink(r.link);
      setMsg(email ? (r.sent ? 'Email sent to the customer.' : r.warning || 'Saved, but the email could not be sent.') : 'Saved. Use the link or WhatsApp below.');
    } catch (e: any) { setErr(e.message); }
  }

  if (err && !o) return <p role="alert" className="text-red-400">{err}</p>;
  if (!o) return <p className="text-slate-400">Loading …</p>;
  const payLink = link || `${location.origin}/order/payment-details?id=${encodeURIComponent(o.id)}&lang=${o.locale}`;
  const phone = String(o.phone || '').replace(/[^\d]/g, '');
  const wa = `https://wa.me/${phone}?text=${encodeURIComponent(`${o.id}: €${o.finalTotal.toFixed(2)}\n${payLink}`)}`;

  return (
    <div className="space-y-6 text-slate-200 text-sm">
      <h1 className="text-xl font-bold text-white font-mono">{o.id} <span className="text-xs text-slate-400">{o.status} · {o.channel} · {o.locale}</span></h1>
      <section className="grid sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-[#11131A] border border-white/10 space-y-1">
          <div className="font-bold text-white">{o.name}</div><div>{o.email}</div><div>{o.phone}</div><div>{o.address}</div>
          <div className="text-slate-400">Payment: {o.paymentMethod}</div>
          {o.notes && <p className="text-slate-400">Notes: {o.notes}</p>}
        </div>
        <div className="p-4 rounded-xl bg-[#11131A] border border-white/10 space-y-1">
          {o.items.map((i: any, k: number) => <div key={k} className="flex justify-between"><span>{i.quantity}× {i.name}</span><span>€{(i.price * i.quantity).toFixed(2)}</span></div>)}
          <div className="flex justify-between font-bold text-white border-t border-white/10 pt-2"><span>Total</span><span>€{o.finalTotal.toFixed(2)}</span></div>
        </div>
      </section>
      <section className="space-y-2">
        <label htmlFor="pd" className="block font-bold text-white">Payment details (paste one “Label: value” per line)</label>
        <textarea id="pd" rows={7} value={detail} onChange={(e) => setDetail(e.target.value)} placeholder={'Account holder: …\nIBAN: …\nBIC: …\nBank: …'} className="w-full bg-[#171920] border border-[#2C2E35] rounded px-3 py-2 font-mono text-xs" />
        <div className="flex flex-wrap gap-2">
          <button onClick={() => send(true)} className="bg-[#285FE8] text-white font-bold rounded px-4 py-2">Save & email customer</button>
          <button onClick={() => send(false)} className="border border-white/20 rounded px-4 py-2">Save only</button>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="border border-emerald-500/40 text-emerald-300 rounded px-4 py-2">Reply via WhatsApp</a>
        </div>
        {msg && <p role="status" className="text-emerald-400">{msg}</p>}
        {err && <p role="alert" className="text-red-400">{err}</p>}
        <p className="text-slate-400 break-all">Customer page: {payLink}</p>
      </section>
    </div>
  );
}
