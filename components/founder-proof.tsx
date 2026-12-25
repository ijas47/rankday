import { FOUNDER_WALKTHROUGH_TITLE, FOUNDER_WALKTHROUGH_URL } from "@/lib/site";

export function FounderProof() {
  const poster = (
    <>
      <span className="play" aria-hidden="true">▶</span>
      <strong style={{ fontFamily: "var(--display)", fontSize: "1.25rem", letterSpacing: "-0.03em", lineHeight: 1.2 }}>
        {FOUNDER_WALKTHROUGH_TITLE}
      </strong>
      {/* FOUNDER_PROOF: set FOUNDER_WALKTHROUGH_URL in lib/site.ts after the Loom or YouTube walkthrough is recorded. */}
      {!FOUNDER_WALKTHROUGH_URL ? (
        <span style={{ marginTop: 8, color: "var(--on-dark-muted)", fontSize: 13 }}>Walkthrough slot. Video URL not added yet.</span>
      ) : null}
    </>
  );

  if (!FOUNDER_WALKTHROUGH_URL) {
    return <div className="video-poster">{poster}</div>;
  }

  return (
    <a className="video-poster" href={FOUNDER_WALKTHROUGH_URL} target="_blank" rel="noopener noreferrer">
      {poster}
    </a>
  );
}
