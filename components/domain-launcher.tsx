"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function DomainLauncher() {
  const router = useRouter();
  const [domain, setDomain] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = domain.trim();
    if (!value) return;
    router.push(`/tools/aeo-score?url=${encodeURIComponent(value)}`);
  }

  return (
    <div className="launcher">
      <p>Test your domain in 30 seconds</p>
      <form onSubmit={onSubmit}>
        <input
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="manufacturer.com"
          aria-label="Domain to score"
          inputMode="url"
        />
        <button className="btn btn-primary btn-sm" type="submit">Check score</button>
      </form>
    </div>
  );
}
