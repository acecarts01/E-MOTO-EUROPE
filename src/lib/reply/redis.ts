import { Redis } from '@upstash/redis';

let client: Redis | null | undefined;

/** Upstash / Vercel KV credentials: checks the common env var prefixes. */
export function getRedis(): Redis | null {
  if (client !== undefined) return client;
  const e = process.env;
  const url = e.UPSTASH_REDIS_REST_URL || e.KV_REST_API_URL || e.STORAGE_REST_API_URL || e.REDIS_REST_API_URL || e.UPSTASH_REST_URL;
  const token = e.UPSTASH_REDIS_REST_TOKEN || e.KV_REST_API_TOKEN || e.STORAGE_REST_API_TOKEN || e.REDIS_REST_API_TOKEN || e.UPSTASH_REST_TOKEN;
  client = url && token ? new Redis({ url, token }) : null;
  return client;
}
