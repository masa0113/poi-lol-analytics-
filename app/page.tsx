"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const r = useRouter();
  const [name, setName] = useState("");

  return (
    <main style={{ maxWidth: 640, margin: "40px auto", padding: 16 }}>
      <h1>LoL Analysis JP（ローカル確認用）</h1>
      <p>サモナー名を入力して、最近の試合を表示します（ダミーデータ）。</p>
      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        <input
          placeholder="summoner name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ flex: 1, padding: "8px 12px" }}
        />
        <button
          onClick={() => name && r.push(`/${encodeURIComponent(name)}`)}
          style={{ padding: "8px 16px" }}
        >
          表示
        </button>
      </div>
      <p style={{ marginTop: 16, color: "#666" }}>
        例: <button onClick={() => r.push("/Faker")}>Faker</button>
      </p>
    </main>
  );
}
