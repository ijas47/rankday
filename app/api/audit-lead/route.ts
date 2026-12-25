import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: { name?: string; email?: string; url?: string; catalog?: string; market?: string; plan?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const email = (body.email || "").trim();
  const url = (body.url || "").trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid work email." }, { status: 400 });
  }
  if (url.length < 3) {
    return NextResponse.json({ error: "Enter the website you want audited." }, { status: 400 });
  }

  const allowedPlans = new Set(["foundation", "pipeline", "growth", "scale"]);
  const requestedPlan = (body.plan || "").trim().toLowerCase();
  const lead = {
    name: (body.name || "").trim(),
    email,
    url,
    catalog: (body.catalog || "").trim(),
    market: (body.market || "").trim(),
    plan: allowedPlans.has(requestedPlan) ? requestedPlan : "",
    source: "20-min-pipeline-audit",
    at: new Date().toISOString(),
  };

  const webhook = process.env.LEAD_WEBHOOK_URL;
  try {
    if (webhook) {
      await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(lead),
      });
    } else {
      console.log("[audit-lead]", JSON.stringify(lead));
    }
  } catch {
    return NextResponse.json({ error: "Could not store the request. Email sales@rank-day.com." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
