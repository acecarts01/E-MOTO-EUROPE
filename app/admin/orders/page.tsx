'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAdmin } from '@/src/components/admin/AdminShell';

export default function OrdersPage() {
  const { api } = useAdmin();
  const [orders, setOrders] = useState<any[]>([]);
  const [err, setErr] = useState('');
  const load = () => api<any>('/api/admin/orders').then((d) => setOrders(d.orders)).catch((e) => setErr(e.message));
  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);
  async function remove(id: string) {
    if (!confirm(`Delete order ${id}?`)) return;
    await api(`/api/admin/orders/${encodeURIComponent(id)}`, { method: 'DELETE' });
    load();
  }
  return (
    <div className="space-y-4 text-slate-200">
      <h1 className="text-xl font-bold text-white">Orders</h1>
      {err && <p role="alert" className="text-red-400 text-sm">{err}</p>}
      <ul className="divide-y divide-white/10 border border-white/10 rounded-xl overflow-hidden">
        {orders.map((o) => (
          <li key={o.id} className="flex items-center gap-3 p-3 bg-[#11131A] text-sm">
            <Link href={`/admin/orders/${encodeURIComponent(o.id)}`} className="font-mono font-bold text-[#7FA8FF]">{o.id}</Link>
            <span className="truncate">{o.name}</span>
            <span className="ml-auto text-slate-400">€{o.finalTotal.toFixed(2)}</span>
            <span className="px-2 py-0.5 rounded bg-white/5 text-xs">{o.channel}</span>
            <span className="px-2 py-0.5 rounded bg-white/5 text-xs">{o.status}</span>
            <button onClick={() => remove(o.id)} className="text-red-400 text-xs">Delete</button>
          </li>
        ))}
        {orders.length === 0 && <li className="p-4 text-slate-500 text-sm">No orders yet.</li>}
      </ul>
    </div>
  );
}
