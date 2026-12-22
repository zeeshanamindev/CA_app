const SERVICES = [
  {
    title: "Incorporation & Setup",
    desc: "Private limited, LLP, OPC, and foreign subsidiary incorporation with end-to-end MCA, PAN, TAN, and bank setup.",
    href: "/service/incorporation-india",
  },
  {
    title: "Direct Tax & NRI Tax",
    desc: "Corporate income tax, capital gains, DTAA advisory, Form 15CA/CB, and lower deduction certificates.",
    href: "#services",
  },
  {
    title: "GST & Indirect Tax",
    desc: "Registration, monthly returns, ITC reconciliation, LUT filings, refunds, and GST department notices.",
    href: "#services",
  },
  {
    title: "Audit & Assurance",
    desc: "Statutory audit, tax audit, internal audit, and due diligence reports built for investor scrutiny.",
    href: "#services",
  },
  {
    title: "Virtual CFO",
    desc: "Monthly MIS, cash-flow forecasting, board packs, ESOP structuring, and fundraising financial models.",
    href: "#services",
  },
  {
    title: "FEMA & Cross-Border",
    desc: "FDI/ODI filings, FC-GPR, FLA returns, transfer pricing documentation, and RBI compounding.",
    href: "#services",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
            OUR SERVICES
          </span>
          <h2 className="mt-4 font-serif text-3xl text-[#0E2C59] sm:text-4xl">
            Everything your finance function needs
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            End-to-end execution under one roof, led by specialists who understand Indian and cross-border regulations.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <div
              key={idx}
              className="group rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6 transition hover:-translate-y-1 hover:border-[#1B4E96]/30 hover:bg-white hover:shadow-lg"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0E2C59] text-[#E5C168]">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2 2 7l10 5 10-5-10-5Z" />
                  <path d="m2 17 10 5 10-5" />
                  <path d="m2 12 10 5 10-5" />
                </svg>
              </div>
              <h3 className="mt-5 font-serif text-xl font-medium text-[#0E2C59]">{service.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{service.desc}</p>
              <a
                href={service.href}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4E96] group-hover:underline"
              >
                Learn more →
              </a>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#all-services"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-medium text-[#0E2C59] transition hover:border-[#0E2C59]"
          >
            View all services →
          </a>
        </div>
      </div>
    </section>
  );
}