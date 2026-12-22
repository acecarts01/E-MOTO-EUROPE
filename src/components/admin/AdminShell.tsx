'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import Link from 'next/link';

interface Ctx { api: <T = any>(path: string, init?: RequestInit) => Promise<T>; signOut: () => void }
const AdminCtx = createContext<Ctx | null>(null);
export const useAdmin = () => useContext(AdminCtx)!;

const KEY = 'emo-admin-passcode';

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [code, setCode] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [ready, setReady] = useState(false);

  useEffect(() => { setCode(sessionStorage.getItem(KEY)); setReady(true); }, []);

  const api = useCallback(async <T,>(path: string, init: RequestInit = {}): Promise<T> => {
    const res = await fetch(path, { ...init, headers: { 'Content-Type': 'application/json', 'X-Admin-Passcode': code || '', ...(init.headers || {}) } });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) { sessionStorage.removeItem(KEY); setCode(null); throw new Error('Wrong passcode'); }
    if (!res.ok) throw new Error(data.error || `Error ${res.status}`);
    return data as T;
  }, [code]);

  const signOut = () => { sessionStorage.removeItem(KEY); setCode(null); };

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const res = await fetch('/api/admin/orders', { headers: { 'X-Admin-Passcode': input } });
    if (res.ok) { sessionStorage.setItem(KEY, input); setCode(input); }
    else setError(res.status === 503 ? 'ADMIN_PASSCODE is not set on the server.' : 'Wrong passcode.');
  }

  if (!ready) return null;
  if (!code) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4">
        <form onSubmit={login} className="w-full max-w-sm space-y-4 bg-[#11131A] border border-white/10 rounded-xl p-6">
          <h1 className="text-lg font-bold text-white">Admin</h1>
          <label className="block text-xs text-slate-400" htmlFor="pc">Passcode</label>
          <input id="pc" type="password" autoFocus value={input} onChange={(e) => setInput(e.target.value)} className="w-full bg-[#171920] border border-[#2C2E35] rounded px-3 py-2 text-white" />
          {error && <p role="alert" className="text-xs text-red-400">{error}</p>}
          <button className="w-full bg-[#285FE8] text-white font-bold rounded py-2">Sign in</button>
        </form>
      </main>
    );
  }
  return (
    <AdminCtx.Provider value={{ api, signOut }}>
      <div className="max-w-5xl mx-auto p-4 space-y-6">
        <nav aria-label="Admin" className="flex items-center gap-4 text-sm border-b border-white/10 pb-3">
          <Link href="/admin" className="font-bold text-white">Dashboard</Link>
          <Link href="/admin/orders" className="text-slate-300 hover:text-white">Orders</Link>
          <Link href="/admin/enquiries" className="text-slate-300 hover:text-white">Enquiries</Link>
          <button onClick={signOut} className="ml-auto text-slate-400 hover:text-white">Sign out</button>
        </nav>
        {children}
      </div>
    </AdminCtx.Provider>
  );
}
