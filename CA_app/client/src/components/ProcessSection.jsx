const STEPS = [
  {
    num: "01",
    title: "15-min scoping call",
    desc: "Share your business structure, current compliance status, and immediate priorities.",
  },
  {
    num: "02",
    title: "Written scope & quote",
    desc: "Receive a clear checklist, timeline, and fixed fee proposal within 24 hours.",
  },
  {
    num: "03",
    title: "Digital onboarding",
    desc: "Upload documents securely and get assigned a dedicated partner-led desk.",
  },
  {
    num: "04",
    title: "Ongoing execution",
    desc: "Monthly MIS, timely filings, and written advisory whenever decisions arise.",
  },
];

export default function ProcessSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
            OUR PROCESS
          </span>
          <h2 className="mt-4 font-serif text-3xl text-[#0E2C59] sm:text-4xl">How we engage</h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6">
              <span className="font-serif text-3xl font-semibold text-[#DFB14B]">{step.num}</span>
              <h3 className="mt-3 text-base font-semibold text-[#0E2C59]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}