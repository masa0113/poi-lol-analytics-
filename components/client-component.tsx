"use client";

import useSWR from "swr";
import { fetcher } from "@/lib/clientFetcher";
import { Match } from "@/types/match";

interface ClientComponentProps {
  summoner: string;
}

export function ClientComponent({ summoner }: ClientComponentProps) {
  const { data } = useSWR(
    `/api/matches/${encodeURIComponent(summoner)}`,
    fetcher,
    {
      revalidateOnFocus: false,
    }
  );

  return (
    <main style={{ maxWidth: 720, margin: "40px auto", padding: 16 }}>
      <h2>{decodeURIComponent(summoner)} の直近マッチ（ダミー）</h2>
      <ul style={{ marginTop: 16 }}>
        {data?.map((m: Match) => (
          <li
            key={m.id}
            style={{ padding: "8px 0", borderBottom: "1px solid #eee" }}
          >
            <strong>{m.champion}</strong> — {m.kills}/{m.deaths}/{m.assists}
          </li>
        ))}
      </ul>
    </main>
  );
}
