type Opts = { revalidate?: number; cacheTags?: string[] };

export async function fetchJSON<T>(url: string, opts: Opts = {}): Promise<T> {
  const { revalidate = 60, cacheTags } = opts;

  let res = await fetch(url, { next: { revalidate, tags: cacheTags } });
  // 429/5xx は2回まで指数バックオフ
  for (let i = 0; i < 2 && (res.status === 429 || res.status >= 500); i++) {
    const wait = 300 * 2 ** i;
    await new Promise((r) => setTimeout(r, wait));
    res = await fetch(url, { next: { revalidate, tags: cacheTags } });
  }
  if (!res.ok) throw new Error(`Fetch failed: ${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}
