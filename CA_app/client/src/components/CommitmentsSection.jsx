import "../style/commitments.css";

const COMMITMENTS = [
  {
    title: "Partner-led accountability",
    desc: "Every mandate is reviewed and signed off by a Fellow Chartered Accountant — never handed off blindly.",
    icon: (
      <svg className="h-5 w-5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Written replies in 1 day",
    desc: "Clear, documented guidance delivered the same working day so your team can move without guesswork.",
    icon: (
      <svg className="h-5 w-5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    title: "Transparent fixed fees",
    desc: "Scope and professional fees are agreed in writing before work begins. No surprise billing.",
    icon: (
      <svg className="h-5 w-5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    title: "100% digital workflow",
    desc: "Secure cloud document rooms, e-signing, and automated compliance calendars accessible anywhere.",
    icon: (
      <svg className="h-5 w-5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
      </svg>
    ),
  },
  {
    title: "Proactive deadline tracking",
    desc: "We track MCA, GST, TDS, and RBI calendars ahead of time so penalties never occur.",
    icon: (
      <svg className="h-5 w-5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <path d="m9 16 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Cross-border readiness",
    desc: "Experience supporting founders and NRIs across India, US, UK, UAE, Singapore, and Europe.",
    icon: (
      <svg className="h-5 w-5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
];

export default function CommitmentsSection() {
  return (
    <section className="com-section-bg relative overflow-hidden py-20 text-white lg:py-24">
      {/* Subtle architectural grid overlay */}
      <div className="com-grid-overlay pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Animated blurred glow orbs */}
      <div
        aria-hidden="true"
        className="com-orb pointer-events-none absolute -top-28 right-[8%] h-80 w-80 rounded-full bg-[#3B82F6]/22 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="com-orb pointer-events-none absolute -bottom-28 left-[6%] h-80 w-80 rounded-full bg-[#7C3AED]/18 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E5C168]/40 bg-white/[0.06] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F1D58A] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DFB14B]" />
            WHY CHOOSE US
          </span>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight sm:text-4xl lg:text-[2.6rem]">
            Six commitments you can{" "}
            <span className="italic font-normal text-[#E8C97A]">hold us to</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMMITMENTS.map((item, idx) => (
            <div
              key={idx}
              className="com-card-glass group relative overflow-hidden rounded-2xl p-6"
            >
              {/* Always-visible gold top accent line */}
              <div className="com-top-accent absolute inset-x-0 top-0 h-[2px]" />

              <div className="flex items-start justify-between">
                <div className="com-icon-wrap flex h-11 w-11 items-center justify-center rounded-xl">
                  {item.icon}
                </div>
                <span className="font-serif text-sm font-semibold tracking-wider text-white/25 transition-colors group-hover:text-[#E8C97A]/80">
                  0{idx + 1}
                </span>
              </div>

              <h3 className="mt-5 text-[16.5px] font-semibold tracking-tight text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}