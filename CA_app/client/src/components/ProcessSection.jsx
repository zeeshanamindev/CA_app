import "../style/process.css";

const STEPS = [
  {
    num: "01",
    title: "15-min scoping call",
    desc: "Share your business structure, current compliance status, and immediate priorities.",
    icon: (
      <svg className="h-5 w-5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Written scope & quote",
    desc: "Receive a clear checklist, timeline, and fixed fee proposal within 24 hours.",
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
    num: "03",
    title: "Digital onboarding",
    desc: "Upload documents securely and get assigned a dedicated partner-led desk.",
    icon: (
      <svg className="h-5 w-5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Ongoing execution",
    desc: "Monthly MIS, timely filings, and written advisory whenever decisions arise.",
    icon: (
      <svg className="h-5 w-5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

export default function ProcessSection() {
  return (
    <section className="proc-section-bg relative overflow-hidden py-20 lg:py-24">
      {/* Subtle animated background glow orbs */}
      <div
        aria-hidden="true"
        className="proc-orb pointer-events-none absolute -top-24 right-[6%] h-72 w-72 rounded-full bg-[#1B4E96]/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="proc-orb pointer-events-none absolute -bottom-24 left-[4%] h-72 w-72 rounded-full bg-[#DFB14B]/12 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#1B4E96]/15 bg-[#E8EEF7] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1B4E96] shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DFB14B]" />
            OUR PROCESS
          </span>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-[#0E2C59] sm:text-4xl lg:text-[2.6rem]">
            How we <span className="italic font-normal text-[#B88B2B]">engage</span>
          </h2>
        </div>

        {/* Connected Timeline Wrapper */}
        <div className="relative mt-14">
          {/* Animated horizontal connecting line (desktop) */}
          <div
            aria-hidden="true"
            className="proc-connector-line pointer-events-none absolute top-[54px] right-[12%] left-[12%] hidden h-[2px] rounded-full lg:block"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, idx) => (
              <div
                key={idx}
                className="proc-card-3d group relative flex flex-col overflow-hidden rounded-2xl p-6"
              >
                {/* Hover top gradient accent */}
                <div className="proc-top-accent absolute inset-x-0 top-0 h-1" />

                {/* Step icon + number header */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="proc-icon-wrap flex h-12 w-12 items-center justify-center rounded-xl">
                    {step.icon}
                  </div>
                  <span className="proc-num-gradient font-serif text-3xl font-bold tracking-tight">
                    {step.num}
                  </span>
                </div>

                {/* Timeline indicator dot (desktop) */}
                <div className="mt-5 flex items-center gap-2">
                  <span className="proc-node-dot h-2.5 w-2.5 rounded-full bg-[#DFB14B]" />
                  <div className="h-px flex-1 bg-gradient-to-r from-[#DFB14B]/40 to-transparent" />
                </div>

                {/* Text content */}
                <h3 className="mt-4 text-[16px] font-bold tracking-tight text-[#0E2C59] transition-colors group-hover:text-[#1B4E96]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}