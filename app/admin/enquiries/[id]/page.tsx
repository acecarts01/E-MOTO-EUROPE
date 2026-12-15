'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useAdmin } from '@/src/components/admin/AdminShell';

export default function EnquiryDetail() {
  const { id } = useParams<{ id: string }>();
  const { api } = useAdmin();
  const [e, setE] = useState<any>(null);
  const [reply, setReply] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => { api<any>(`/api/admin/enquiries/${encodeURIComponent(id)}`).then((d) => setE(d.enquiry)).catch((x) => setErr(x.message)); }, [api, id]);

  async function send() {
    setErr(''); setMsg('');
    try { await api('/api/admin/reply-enquiry', { method: 'POST', body: JSON.stringify({ id, message: reply }) }); setMsg('Reply sent.'); setE({ ...e, status: 'replied' }); setReply(''); }
    catch (x: any) { setErr(x.message); }
  }

  if (err && !e) return <p role="alert" className="text-red-400">{err}</p>;
  if (!e) return <p className="text-slate-400">Loading …</p>;
  const wa = `https://wa.me/${String(e.phone || '').replace(/[^\d]/g, '')}`;
  return (
    <div className="space-y-5 text-slate-200 text-sm">
      <h1 className="text-xl font-bold text-white font-mono">{e.id} <span className="text-xs text-slate-400">{e.type} · {e.status} · {e.locale}</span></h1>
      <div className="p-4 rounded-xl bg-[#11131A] border border-white/10 space-y-1">
        <div className="font-bold text-white">{e.name} — {e.email} {e.phone && `· ${e.phone}`}</div>
        <div className="text-slate-400">{e.subject}</div>
        {e.extra && Object.entries(e.extra).map(([k, v]) => <div key={k} className="text-slate-400">{k}: {String(v)}</div>)}
        <p className="whitespace-pre-wrap pt-2">{e.message}</p>
      </div>
      <label htmlFor="rp" className="block font-bold text-white">Reply</label>
      <textarea id="rp" rows={7} value={reply} onChange={(x) => setReply(x.target.value)} className="w-full bg-[#171920] border border-[#2C2E35] rounded px-3 py-2" />
      <div className="flex gap-2">
        <button onClick={send} className="bg-[#2F6BFF] text-white font-bold rounded px-4 py-2">Send reply by email</button>
        {e.phone && <a href={wa} target="_blank" rel="noopener noreferrer" className="border border-emerald-500/40 text-emerald-300 rounded px-4 py-2">WhatsApp</a>}
      </div>
      {msg && <p role="status" className="text-emerald-400">{msg}</p>}
      {err && <p role="alert" className="text-red-400">{err}</p>}
    </div>
  );
}
