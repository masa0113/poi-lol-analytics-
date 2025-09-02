export const runtime = "edge";

import { kvGet, kvSet } from "@/lib/kv";
import { fetchJSON } from "@/lib/fetcher";
import { Match, MatchesResponse, CachedMatchesResponse } from "@/types/match";

const TTL = 60; // 新鮮さ（秒）
const STALE_TTL = 300; // KVの寿命（秒）

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ summoner: string }> }
) {
  const { summoner: summonerParam } = await params;
  const summoner = decodeURIComponent(summonerParam);
  const key = `matches:${summoner}`;

  // 1) KVヒットなら即返す & 裏で更新
  const cached = await kvGet<CachedMatchesResponse>(key);
  if (cached) {
    refreshIfStale(key, summoner, cached.__fetchedAt).catch(() => {});
    return json(cached.matches);
  }

  // 2) ミス → 外部（いまはローカルのモック）に取りにいく
  const base = process.env.NEXT_PUBLIC_BASE_URL!;
  const data = await fetchJSON<MatchesResponse>(
    `${base}/api/mock/matches?summoner=${encodeURIComponent(summoner)}`,
    { revalidate: TTL, cacheTags: [`matches:${summoner}`] }
  );

  await kvSet(
    key,
    { matches: data.matches, __fetchedAt: Date.now() },
    STALE_TTL
  );
  return json(data.matches);
}

function json(data: Match[]) {
  return new Response(JSON.stringify(data), {
    headers: { "Content-Type": "application/json" },
  });
}

async function refreshIfStale(
  key: string,
  summoner: string,
  fetchedAt: number
) {
  if (Date.now() - fetchedAt < TTL * 1000) return;
  const base = process.env.NEXT_PUBLIC_BASE_URL!;
  const fresh = await fetchJSON<MatchesResponse>(
    `${base}/api/mock/matches?summoner=${encodeURIComponent(summoner)}`,
    { revalidate: TTL, cacheTags: [`matches:${summoner}`] }
  );
  await kvSet(
    key,
    { matches: fresh.matches, __fetchedAt: Date.now() },
    STALE_TTL
  );
}
