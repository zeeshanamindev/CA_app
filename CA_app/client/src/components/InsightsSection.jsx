import "../style/insights.css";

const INSIGHTS = [
  {
    tag: "INCORPORATION",
    title: "Pvt Ltd vs LLP for Funded Startups: A 2026 Checklist",
    desc: "Comparing equity flexibility, ESOP taxation, compliance costs, and investor readiness.",
    readTime: "6 min read",
    icon: (
      <svg className="h-7 w-7 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
        <path d="M9 22v-4h6v4" />
        <path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
      </svg>
    ),
  },
  {
    tag: "TAX & NRI",
    title: "Selling Property in India as an NRI: Lower TDS Guide",
    desc: "How Form 13 saves weeks of locked capital gains and simplifies repatriation.",
    readTime: "5 min read",
    icon: (
      <svg className="h-7 w-7 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    tag: "FEMA & RBI",
    title: "First 90 Days After Receiving Foreign Equity (FC-GPR)",
    desc: "Step-by-step FIRC, KYC, valuation report, and RBI Single Master Form timeline.",
    readTime: "7 min read",
    icon: (
      <svg className="h-7 w-7 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
];

export default function InsightsSection() {
  return (
    <section className="ins-section-bg relative overflow-hidden py-20 lg:py-14">
      {/* Subtle ambient background glow orbs */}
      <div
        aria-hidden="true"
        className="ins-orb pointer-events-none absolute -top-24 left-[8%] h-80 w-80 rounded-full bg-[#1B4E96]/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="ins-orb pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#DFB14B]/12 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#1B4E96]/15 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1B4E96] shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DFB14B]" />
            RESOURCES
          </span>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-[#0E2C59] sm:text-4xl lg:text-[2.6rem]">
            Research and insights from{" "}
            <span className="italic font-normal text-[#B88B2B]">the desk</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            Practical checklists and regulatory explainers written by our Chartered Accountants.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {INSIGHTS.map((post, idx) => (
            <article
              key={idx}
              className="ins-card group relative flex flex-col overflow-hidden rounded-2xl"
            >
              {/* Always-visible gold-to-navy top border */}
              <div className="ins-top-bar h-1 w-full" />

              {/* Styled Gradient Header Banner */}
              <div className="ins-card-banner flex h-36 items-center justify-between overflow-hidden px-6">
                <div className="ins-banner-grid pointer-events-none absolute inset-0" aria-hidden="true" />
                <div className="ins-banner-icon relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl">
                  {post.icon}
                </div>
                <span className="relative z-10 font-serif text-5xl font-bold leading-none text-white/[0.12] transition-colors group-hover:text-[#DFB14B]/25">
                  0{idx + 1}
                </span>
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#E8EEF7] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#1B4E96]">
                    {post.tag}
                  </span>
                  <span className="text-[11px] font-medium text-slate-400">
                    {post.readTime}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-[19px] font-medium leading-snug text-[#0E2C59] transition-colors group-hover:text-[#1B4E96]">
                  {post.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {post.desc}
                </p>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <a
                    href="#insights"
                    className="ins-read-link inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1B4E96] group-hover:text-[#0E2C59]"
                  >
                    Read guide
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}