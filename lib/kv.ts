import { kv as vercelKv } from "@vercel/kv";

const mem = new Map<string, { v: string; exp?: number }>();

function nowSec() {
  return Math.floor(Date.now() / 1000);
}

export async function kvGet<T>(key: string): Promise<T | null> {
  if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
    const json = await vercelKv.get<string>(key);
    return json ? (JSON.parse(json) as T) : null;
  }
  const hit = mem.get(key);
  if (!hit) return null;
  if (hit.exp && hit.exp < nowSec()) {
    mem.delete(key);
    return null;
  }
  return JSON.parse(hit.v) as T;
}

export async function kvSet(key: string, value: unknown, ttlSec?: number) {
  if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
    await vercelKv.set(
      key,
      JSON.stringify(value),
      ttlSec ? { ex: ttlSec } : undefined
    );
    return;
  }
  mem.set(key, {
    v: JSON.stringify(value),
    exp: ttlSec ? nowSec() + ttlSec : undefined,
  });
}
