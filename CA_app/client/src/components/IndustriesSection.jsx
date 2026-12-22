const INDUSTRIES = [
  { title: "Startups & SaaS", desc: "DPIIT, ESOPs, seed to Series B compliance" },
  { title: "D2C & E-Commerce", desc: "Marketplace GST, inventory & margin MIS" },
  { title: "NRIs & Global Indians", desc: "DTAA, repatriation & property tax" },
  { title: "Foreign Subsidiaries", desc: "India entry, FEMA & transfer pricing" },
  { title: "SMEs & Family Businesses", desc: "Statutory audit, tax & succession" },
  { title: "Doctors & Consultants", desc: "Retainer tax planning & LLP setup" },
  { title: "Real Estate & Infra", desc: "RERA, capital gains & SPV structuring" },
  { title: "NGOs & Section 8", desc: "12A, 80G, CSR-1 & FCRA compliance" },
];

export default function IndustriesSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
          INDUSTRIES &amp; CLIENTS
        </span>
        <h2 className="mt-4 font-serif text-3xl text-[#0E2C59] sm:text-4xl">
          Who the firm works with
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {INDUSTRIES.map((ind, idx) => (
          <div key={idx} className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md">
            <span className="inline-block h-2 w-2 rounded-full bg-[#DFB14B]" />
            <h3 className="mt-3 text-base font-semibold text-[#0E2C59]">{ind.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">{ind.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}