import "../style/testimonials.css";

const TESTIMONIALS = [
  {
    quote:
      "They turned our messy startup compliance into a clockwork system before our Series A diligence. Zero red flags from investor counsel.",
    author: "Founder, B2B SaaS Startup",
    location: "Bengaluru",
    initials: "BS",
  },
  {
    quote:
      "Finally a CA office that answers in writing on the same day. Our India subsidiary FEMA and transfer pricing filings have been spotless.",
    author: "Finance Director, Tech Subsidiary",
    location: "Singapore / Mumbai",
    initials: "FD",
  },
  {
    quote:
      "Clear fee structure upfront and patient, practical advice on my NRI property sale and Form 15CA/CB repatriation.",
    author: "Senior Consultant (NRI)",
    location: "Dubai",
    initials: "SC",
  },
];

function StarRow() {
  return (
    <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className="h-4 w-4 text-[#DFB14B]"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="tst-section-bg relative overflow-hidden py-20 lg:py-14">
      {/* Ambient background glow orbs */}
      <div
        aria-hidden="true"
        className="tst-orb pointer-events-none absolute -top-24 right-[8%] h-80 w-80 rounded-full bg-[#1B4E96]/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="tst-orb pointer-events-none absolute -bottom-24 left-[6%] h-80 w-80 rounded-full bg-[#DFB14B]/12 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#1B4E96]/15 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1B4E96] shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DFB14B]" />
            TESTIMONIALS
          </span>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-[#0E2C59] sm:text-4xl lg:text-[2.6rem]">
            What working with us{" "}
            <span className="italic font-normal text-[#B88B2B]">feels like</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            Trusted by founders, global subsidiaries, and NRIs across India and overseas.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="tst-card-3d group relative flex flex-col overflow-hidden rounded-2xl p-7"
            >
              {/* Always-visible top gradient border */}
              <div className="tst-top-bar absolute inset-x-0 top-0 h-1" />

              {/* Decorative background quote watermark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-5 select-none font-serif text-7xl leading-none text-[#0E2C59]/[0.05] transition-colors duration-300 group-hover:text-[#DFB14B]/20"
              >
                “
              </span>

              {/* Stars + Verified badge */}
              <div className="relative z-10 flex items-center justify-between">
                <StarRow />
                <span className="rounded-full bg-[#E8EEF7] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#1B4E96]">
                  Verified Client
                </span>
              </div>

              {/* Quote */}
              <p className="relative z-10 mt-5 flex-1 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                “{t.quote}”
              </p>

              {/* Author Footer */}
              <div className="relative z-10 mt-6 flex items-center gap-3.5 border-t border-slate-100 pt-1">
                <div className="tst-avatar flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-bold tracking-wider text-[#E8C97A]">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0E2C59]">{t.author}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                    <svg
                      className="h-3.5 w-3.5 text-[#DFB14B]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {t.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}