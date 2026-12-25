"use client";

import { useState } from "react";

const QUERY = "ISO 9001 precision cut-off wheel manufacturer bulk supply";

export function BuyerPreview() {
  const [tab, setTab] = useState<"google" | "ai">("google");

  return (
    <div className="preview" aria-label="Live buyer search preview">
      <div className="preview-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === "google"} className={tab === "google" ? "active" : ""} onClick={() => setTab("google")}>
          Google search
        </button>
        <button type="button" role="tab" aria-selected={tab === "ai"} className={tab === "ai" ? "active" : ""} onClick={() => setTab("ai")}>
          ChatGPT / Perplexity
        </button>
      </div>
      <div className="query-bar">{QUERY}</div>
      <div className="preview-body">
        {tab === "google" ? (
          <article className="serp">
            <div className="serp-url">northline-abrasives.example/cut-off-wheels</div>
            <h3>ISO 9001 precision cut-off wheels for bulk supply</h3>
            <p>Type 1 and Type 41 wheels. Diameter, thickness, bore, grain, and max RPM in an HTML spec table. MOQ stated. Request a quote with quantity and ship-to region.</p>
            <div className="pills">
              <span className="pill-spec">ISO 9001</span>
              <span className="pill-spec">MOQ</span>
              <span className="pill-spec">Spec sheet</span>
              <span className="pill-spec">Request quote</span>
            </div>
          </article>
        ) : (
          <article className="serp">
            <p style={{ fontFamily: "var(--mono)", fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase" }}>Example shortlist card</p>
            <h3 style={{ color: "#f9f8f6" }}>Northline Abrasives (sample supplier card)</h3>
            <p>Named for ISO 9001 precision cut-off wheels with published MOQ, grain spec, and a quote path. Sources the model can cite:</p>
            <div className="cite-row">
              <span>Spec page</span>
              <span>Technical comparison</span>
              <span>Trade directory</span>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
