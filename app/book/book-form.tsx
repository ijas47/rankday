"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { BOOK_URL, SITE, catalogScale, plans } from "@/lib/site";

const PLAN_LABELS: Record<string, string> = {
  ...Object.fromEntries(plans.map((plan) => [plan.id, plan.name])),
  scale: catalogScale.name,
};

export function BookForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState("");

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("plan") || "";
    if (PLAN_LABELS[requested]) setPlan(requested);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      url: String(form.get("url") || ""),
      catalog: String(form.get("catalog") || ""),
      market: String(form.get("market") || ""),
      plan,
    };
    try {
      const res = await fetch("/api/audit-lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Could not send. Use email or WhatsApp.");
      else setSent(true);
    } catch {
      setError("Could not send. Use email or WhatsApp.");
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return <p style={{ marginTop: 24, fontWeight: 600 }}>Received. We reply from {SITE.email} with two time options.</p>;
  }

  return (
    <form onSubmit={onSubmit} style={{ display: "grid", gap: 10, marginTop: 28 }}>
      {plan ? (
        <p className="mono" style={{ margin: 0, color: "var(--muted)" }}>
          Plan: {PLAN_LABELS[plan]}
        </p>
      ) : null}
      <input name="name" required placeholder="Name" aria-label="Name" style={field} />
      <input name="email" type="email" required placeholder="Work email" aria-label="Work email" style={field} />
      <input name="url" required placeholder="Website" aria-label="Website" style={field} />
      <input name="catalog" placeholder="Rough SKU count or catalog type" aria-label="Catalog" style={field} />
      <input name="market" placeholder="Markets you sell into" aria-label="Markets" style={field} />
      {error ? <p style={{ color: "#b91c1c", margin: 0 }}>{error}</p> : null}
      <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? "Sending" : "Request the audit"}</button>
      <p style={{ margin: 0, color: "var(--muted)", fontSize: 14 }}>
        Or <a href={BOOK_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a> / <a href={`mailto:${SITE.email}`}>email {SITE.email}</a>.
      </p>
    </form>
  );
}

const field: CSSProperties = {
  padding: "14px 12px",
  border: "1px solid #e4e2dd",
  borderRadius: 6,
  fontSize: 16,
  color: "#111214",
  background: "#fff",
};
