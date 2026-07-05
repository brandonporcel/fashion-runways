"use client";

import { useState } from "react";
import { searchRunways } from "./actions";

export default function Home() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const response = await searchRunways(query);

    setResult(response);
  }

  return (
    <main
      style={{
        display: "grid",
        placeItems: "center",
        height: "100vh",
        gap: 20,
      }}
    >
      <form onSubmit={handleSubmit}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
        />

        <button>Ask AI</button>
      </form>

      <pre>{result}</pre>
    </main>
  );
}
