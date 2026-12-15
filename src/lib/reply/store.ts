import { getRedis } from './redis';

export interface StoredOrder {
  id: string;
  createdAt: string;
  locale: string;
  channel: 'email' | 'whatsapp';
  status: 'new' | 'payment-sent' | 'paid-claimed';
  name: string;
  email: string;
  phone: string;
  address: string;
  paymentMethod: string;
  items: { name: string; quantity: number; price: number }[];
  subtotal: number;
  cryptoDiscount: number;
  finalTotal: number;
  notes: string;
  paymentDetail?: string;
  paymentSentAt?: string;
  paidClaimedAt?: string;
}

export interface StoredEnquiry {
  id: string;
  createdAt: string;
  locale: string;
  type: 'contact' | 'wholesale';
  status: 'new' | 'replied';
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  extra?: Record<string, string>;
  repliedAt?: string;
}

const ORDERS = 'emo:orders';
const ENQ = 'emo:enquiries';

export const storageConfigured = () => !!getRedis();

async function put(key: string, id: string, v: unknown) {
  const r = getRedis();
  if (!r) return false;
  await r.hset(key, { [id]: JSON.stringify(v) });
  return true;
}
async function get<T>(key: string, id: string): Promise<T | null> {
  const r = getRedis();
  if (!r) return null;
  const v = await r.hget<unknown>(key, id);
  if (!v) return null;
  return (typeof v === 'string' ? JSON.parse(v) : v) as T;
}
async function list<T extends { createdAt: string }>(key: string): Promise<T[]> {
  const r = getRedis();
  if (!r) return [];
  const all = await r.hgetall<Record<string, unknown>>(key);
  if (!all) return [];
  return Object.values(all)
    .map((v) => (typeof v === 'string' ? JSON.parse(v) : v) as T)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
async function del(key: string, id: string) {
  const r = getRedis();
  if (!r) return;
  await r.hdel(key, id);
}

export const saveOrder = (o: StoredOrder) => put(ORDERS, o.id, o);
export const getOrder = (id: string) => get<StoredOrder>(ORDERS, id);
export const listOrders = () => list<StoredOrder>(ORDERS);
export const deleteOrder = (id: string) => del(ORDERS, id);
export const saveEnquiry = (e: StoredEnquiry) => put(ENQ, e.id, e);
export const getEnquiry = (id: string) => get<StoredEnquiry>(ENQ, id);
export const listEnquiries = () => list<StoredEnquiry>(ENQ);
export const deleteEnquiry = (id: string) => del(ENQ, id);
