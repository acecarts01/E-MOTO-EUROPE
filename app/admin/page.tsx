'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAdmin } from '@/src/components/admin/AdminShell';

export default function AdminHome() {
  const { api } = useAdmin();
  const [orders, setOrders] = useState<any[]>([]);
  const [enq, setEnq] = useState<any[]>([]);
  const [storage, setStorage] = useState(true);
  const [err, setErr] = useState('');

  useEffect(() => {
    Promise.all([api<any>('/api/admin/orders'), api<any>('/api/admin/enquiries')])
      .then(([o, e]) => { setOrders(o.orders); setEnq(e.enquiries); setStorage(o.storage); })
      .catch((e) => setErr(e.message));
  }, [api]);

  return (
    <div className="space-y-6 text-slate-200">
      {!storage && <p className="p-3 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 text-sm">Storage is not connected. Add an Upstash Redis database (Vercel → Storage) so orders and enquiries are saved.</p>}
      {err && <p role="alert" className="text-red-400 text-sm">{err}</p>}
      <div className="grid grid-cols-2 gap-4">
        <Link href="/admin/orders" className="p-5 rounded-xl bg-[#11131A] border border-white/10"><div className="text-3xl font-black text-white">{orders.length}</div><div className="text-xs text-slate-400">Orders · {orders.filter((o) => o.status === 'new').length} new</div></Link>
        <Link href="/admin/enquiries" className="p-5 rounded-xl bg-[#11131A] border border-white/10"><div className="text-3xl font-black text-white">{enq.length}</div><div className="text-xs text-slate-400">Enquiries · {enq.filter((e) => e.status === 'new').length} new</div></Link>
      </div>
    </div>
  );
}
