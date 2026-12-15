'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAdmin } from '@/src/components/admin/AdminShell';

export default function EnquiriesPage() {
  const { api } = useAdmin();
  const [list, setList] = useState<any[]>([]);
  const [filter, setFilter] = useState<'all' | 'new' | 'replied' | 'contact' | 'wholesale'>('all');
  const [err, setErr] = useState('');
  const load = () => api<any>('/api/admin/enquiries').then((d) => setList(d.enquiries)).catch((e) => setErr(e.message));
  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);
  const shown = list.filter((e) => filter === 'all' || e.status === filter || e.type === filter);
  async function remove(id: string) {
    if (!confirm(`Delete ${id}?`)) return;
    await api(`/api/admin/enquiries/${encodeURIComponent(id)}`, { method: 'DELETE' });
    load();
  }
  return (
    <div className="space-y-4 text-slate-200">
      <h1 className="text-xl font-bold text-white">Enquiries</h1>
      <div className="flex gap-2 text-xs">{(['all', 'new', 'replied', 'contact', 'wholesale'] as const).map((f) => <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1 rounded-full border ${filter === f ? 'bg-white text-black' : 'border-white/20'}`}>{f}</button>)}</div>
      {err && <p role="alert" className="text-red-400 text-sm">{err}</p>}
      <ul className="divide-y divide-white/10 border border-white/10 rounded-xl overflow-hidden">
        {shown.map((e) => (
          <li key={e.id} className="flex items-center gap-3 p-3 bg-[#11131A] text-sm">
            <Link href={`/admin/enquiries/${encodeURIComponent(e.id)}`} className="font-mono font-bold text-[#7FA8FF]">{e.id}</Link>
            <span className="truncate">{e.name} — {e.subject}</span>
            <span className="ml-auto px-2 py-0.5 rounded bg-white/5 text-xs">{e.type}</span>
            <span className="px-2 py-0.5 rounded bg-white/5 text-xs">{e.status}</span>
            <button onClick={() => remove(e.id)} className="text-red-400 text-xs">Delete</button>
          </li>
        ))}
        {shown.length === 0 && <li className="p-4 text-slate-500 text-sm">Nothing here.</li>}
      </ul>
    </div>
  );
}
