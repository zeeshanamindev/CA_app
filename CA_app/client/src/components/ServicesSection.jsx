import "../style/services.css";

const SERVICES = [
  {
    title: "Incorporation & Setup",
    desc: "Private limited, LLP, OPC, and foreign subsidiary incorporation with end-to-end MCA, PAN, TAN, and bank setup.",
    href: "/service/incorporation-india",
    icon: (
      <svg className="h-5 w-5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
        <path d="M9 22v-4h6v4" />
        <path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
      </svg>
    ),
  },
  {
    title: "Direct Tax & NRI Tax",
    desc: "Corporate income tax, capital gains, DTAA advisory, Form 15CA/CB, and lower deduction certificates.",
    href: "#services",
    icon: (
      <svg className="h-5 w-5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    title: "GST & Indirect Tax",
    desc: "Registration, monthly returns, ITC reconciliation, LUT filings, refunds, and GST department notices.",
    href: "#services",
    icon: (
      <svg className="h-5 w-5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    title: "Audit & Assurance",
    desc: "Statutory audit, tax audit, internal audit, and due diligence reports built for investor scrutiny.",
    href: "#services",
    icon: (
      <svg className="h-5 w-5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Virtual CFO",
    desc: "Monthly MIS, cash-flow forecasting, board packs, ESOP structuring, and fundraising financial models.",
    href: "#services",
    icon: (
      <svg className="h-5 w-5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
  {
    title: "FEMA & Cross-Border",
    desc: "FDI/ODI filings, FC-GPR, FLA returns, transfer pricing documentation, and RBI compounding.",
    href: "#services",
    icon: (
      <svg className="h-5 w-5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="srv-section-bg relative overflow-hidden py-10 lg:py-14">
      {/* Ambient background glow orbs */}
      <div
        aria-hidden="true"
        className="srv-orb pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#1B4E96]/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="srv-orb pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#DFB14B]/12 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#1B4E96]/15 bg-[#E8EEF7] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1B4E96] shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DFB14B]" />
            OUR SERVICES
          </span>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-[#0E2C59] sm:text-4xl lg:text-[2.6rem]">
            Everything your finance function{" "}
            <span className="italic font-normal text-[#B88B2B]">needs</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15.5px]">
            End-to-end execution under one roof, led by specialists who understand Indian and
            cross-border regulations.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <div
              key={idx}
              className="srv-card-3d group relative flex flex-col overflow-hidden rounded-2xl p-7"
            >
              {/* Animated gold-to-navy top accent bar */}
              <div className="srv-top-bar absolute inset-x-0 top-0 h-1" />

              <div className="flex items-start justify-between">
                <div className="srv-icon-wrap flex h-12 w-12 items-center justify-center rounded-xl">
                  {service.icon}
                </div>
                <span className="font-serif text-sm font-semibold tracking-wider text-slate-300 transition-colors group-hover:text-[#DFB14B]">
                  0{idx + 1}
                </span>
              </div>

              <h3 className="mt-5 font-serif text-xl font-medium tracking-tight text-[#0E2C59] transition-colors group-hover:text-[#1B4E96]">
                {service.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                {service.desc}
              </p>

              <div className="mt-5 border-t border-slate-100 pt-1">
                <a
                  href={service.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1B4E96] transition-colors group-hover:text-[#0E2C59]"
                >
                  Learn more
                  <svg
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="services/startup-tax"
            className="srv-cta-outline group inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-[#0E2C59]"
          >
            View all services
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}