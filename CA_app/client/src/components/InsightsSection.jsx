const INSIGHTS = [
  {
    tag: "INCORPORATION",
    title: "Pvt Ltd vs LLP for Funded Startups: A 2026 Checklist",
    desc: "Comparing equity flexibility, ESOP taxation, compliance costs, and investor readiness.",
  },
  {
    tag: "TAX & NRI",
    title: "Selling Property in India as an NRI: Lower TDS Guide",
    desc: "How Form 13 saves weeks of locked capital gains and simplifies repatriation.",
  },
  {
    tag: "FEMA & RBI",
    title: "First 90 Days After Receiving Foreign Equity (FC-GPR)",
    desc: "Step-by-step FIRC, KYC, valuation report, and RBI Single Master Form timeline.",
  },
];

export default function InsightsSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
          RESOURCES
        </span>
        <h2 className="mt-4 font-serif text-3xl text-[#0E2C59] sm:text-4xl">
          Research and insights from the desk
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {INSIGHTS.map((post, idx) => (
          <div key={idx} className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:shadow-md">
            <div className="flex h-28 items-center justify-center bg-gradient-to-br from-[#163F7A] to-[#0A2044] text-[#E5C168]">
              <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </div>
            <div className="p-6">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
                {post.tag}
              </span>
              <h3 className="mt-2 font-serif text-lg font-medium leading-snug text-[#0E2C59]">
                {post.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{post.desc}</p>
              <a href="#insights" className="mt-4 inline-block text-xs font-semibold text-[#1B4E96] hover:underline">
                Read guide →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}