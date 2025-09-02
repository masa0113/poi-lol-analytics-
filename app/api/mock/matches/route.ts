export const runtime = "edge";

type Match = {
  id: string;
  champion: string;
  kills: number;
  deaths: number;
  assists: number;
};

function fakeMatches(name: string): Match[] {
  const champs = ["Ahri", "Yasuo", "Lux", "LeeSin", "Jinx", "Zed"];
  const seed = Array.from(name).reduce((a, c) => a + c.charCodeAt(0), 0);
  const rand = (i: number) => (seed * (i + 73)) % 10;

  return Array.from({ length: 10 }).map((_, i) => ({
    id: `${name}-${i}`,
    champion: champs[(seed + i) % champs.length],
    kills: 3 + rand(i),
    deaths: 1 + (rand(i + 1) % 6),
    assists: 2 + (rand(i + 2) % 12),
  }));
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const summoner = searchParams.get("summoner") || "someone";
  // 少しだけ遅延して「取得感」を演出
  await new Promise((r) => setTimeout(r, 120));
  return new Response(JSON.stringify({ matches: fakeMatches(summoner) }), {
    headers: { "Content-Type": "application/json" },
  });
}
