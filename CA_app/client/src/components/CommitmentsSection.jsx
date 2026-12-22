const COMMITMENTS = [
  {
    title: "Partner-led accountability",
    desc: "Every mandate is reviewed and signed off by a Fellow Chartered Accountant — never handed off blindly.",
  },
  {
    title: "Written replies in 1 day",
    desc: "Clear, documented guidance delivered the same working day so your team can move without guesswork.",
  },
  {
    title: "Transparent fixed fees",
    desc: "Scope and professional fees are agreed in writing before work begins. No surprise billing.",
  },
  {
    title: "100% digital workflow",
    desc: "Secure cloud document rooms, e-signing, and automated compliance calendars accessible anywhere.",
  },
  {
    title: "Proactive deadline tracking",
    desc: "We track MCA, GST, TDS, and RBI calendars ahead of time so penalties never occur.",
  },
  {
    title: "Cross-border readiness",
    desc: "Experience supporting founders and NRIs across India, US, UK, UAE, Singapore, and Europe.",
  },
];

export default function CommitmentsSection() {
  return (
    <section className="relative overflow-hidden bg-[#0E2C59] py-20 text-white lg:py-24">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 80% 70% at 80% 20%, #1B4E96 0%, #0E2C59 55%, #081C3B 100%)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#E5C168]/40 bg-white/5 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F1D58A]">
            WHY CHOOSE US
          </span>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
            Six commitments you can hold us to
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMMITMENTS.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm transition hover:border-[#E5C168]/40 hover:bg-white/[0.09]"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#DFB14B]/20 text-[#E5C168]">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}