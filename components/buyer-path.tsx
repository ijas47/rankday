const steps = [
  {
    n: "01",
    title: "Query",
    body: "A buyer asks Google or an AI answer engine for a certified supplier.",
    chip: "ISO 9001, bulk supply",
  },
  {
    n: "02",
    title: "Spec page",
    body: "One product URL states grade, size, standard, and MOQ in HTML.",
    chip: "HTML spec table",
  },
  {
    n: "03",
    title: "Citation",
    body: "A certificate, plant page, or trade directory backs the claim.",
    chip: "Second source",
  },
  {
    n: "04",
    title: "Shortlist",
    body: "The supplier is named before the request for quote is sent.",
    chip: "Named on the list",
  },
];

export function BuyerPath() {
  return (
    <figure className="buyer-path">
      <div className="buyer-path-head">
        <span className="eyebrow">Buyer path</span>
        <h2>How buyers build a supplier shortlist</h2>
      </div>
      <ol className="buyer-steps">
        {steps.map((step) => (
          <li key={step.n} className="buyer-step">
            <span className="num">{step.n}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
            <span className="buyer-chip">{step.chip}</span>
          </li>
        ))}
      </ol>
      <figcaption className="buyer-note">
        Sample query. Diagram of a typical buying path. Client names are published after an engagement is approved.
      </figcaption>
    </figure>
  );
}
