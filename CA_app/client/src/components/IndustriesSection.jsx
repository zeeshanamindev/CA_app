import "../style/industries.css";

const INDUSTRIES = [
  {
    title: "Startups & SaaS",
    desc: "DPIIT, ESOPs, seed to Series B compliance",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    ),
  },
  {
    title: "D2C & E-Commerce",
    desc: "Marketplace GST, inventory & margin MIS",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    ),
  },
  {
    title: "NRIs & Global Indians",
    desc: "DTAA, repatriation & property tax",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    title: "Foreign Subsidiaries",
    desc: "India entry, FEMA & transfer pricing",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
        <path d="M9 22v-4h6v4" />
        <path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
      </svg>
    ),
  },
  {
    title: "SMEs & Family Businesses",
    desc: "Statutory audit, tax & succession",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
  {
    title: "Doctors & Consultants",
    desc: "Retainer tax planning & LLP setup",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M19 8v6M22 11h-6" />
      </svg>
    ),
  },
  {
    title: "Real Estate & Infra",
    desc: "RERA, capital gains & SPV structuring",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: "NGOs & Section 8",
    desc: "12A, 80G, CSR-1 & FCRA compliance",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

export default function IndustriesSection() {
  return (
    <section className="ind-section-bg relative overflow-hidden py-20 lg:py-24">
      {/* Ambient background glow orbs */}
      <div
        aria-hidden="true"
        className="ind-orb-slow pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#1B4E96]/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="ind-orb-slow pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#DFB14B]/12 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#1B4E96]/15 bg-[#E8EEF7] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1B4E96] shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DFB14B]" />
            INDUSTRIES &amp; CLIENTS
          </span>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-[#0E2C59] sm:text-4xl lg:text-[2.6rem]">
            Who the firm{" "}
            <span className="italic font-normal text-[#B88B2B]">works with</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            Sector-focused advisory tailored to regulatory, tax, and growth requirements across India and overseas.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((ind, idx) => (
            <div
              key={idx}
              className="ind-card-glass group relative overflow-hidden rounded-2xl p-6"
            >
              {/* Animated gold-to-navy top accent bar */}
              <div className="ind-top-bar absolute inset-x-0 top-0 h-1" />

              <div className="flex items-start justify-between">
                <div className="ind-icon-box flex h-12 w-12 items-center justify-center rounded-xl text-[#1B4E96]">
                  {ind.icon}
                </div>
                <span className="font-serif text-xs font-semibold tracking-wider text-slate-300 transition-colors group-hover:text-[#DFB14B]">
                  0{idx + 1}
                </span>
              </div>

              <h3 className="mt-5 text-[15.5px] font-bold tracking-tight text-[#0E2C59] transition-colors group-hover:text-[#1B4E96]">
                {ind.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500 sm:text-[13px]">
                {ind.desc}
              </p>

              {/* Subtle gold indicator dot */}
              <div className="mt-4 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#DFB14B] transition-all duration-300 group-hover:w-5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}