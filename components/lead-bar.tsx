"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "rankday-lead-bar-dismissed";

export function LeadBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(window.localStorage.getItem(KEY) !== "1");
  }, []);

  if (!visible) return null;

  return (
    <aside className="lead-bar" aria-label="Free shortlist check">
      <p>
        Prefer to start solo? Run the 20-prompt Industrial AI Shortlist Check free with your work email.{" "}
        <Link href="/tools/ai-visibility-report">Open the check</Link>
      </p>
      <button
        type="button"
        className="btn btn-ghost btn-sm"
        style={{ color: "#f9f8f6", borderColor: "#2a2d33" }}
        onClick={() => {
          window.localStorage.setItem(KEY, "1");
          setVisible(false);
        }}
      >
        Dismiss
      </button>
    </aside>
  );
}
