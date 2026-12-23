import Founder from "../assets/images/ca_Vijay.jpg";
import "../style/founder.css";

const FOUNDER_IMAGE = Founder;
const FOUNDER_DESKS = [
  {
    title: "Direct Partner Review",
    desc: "Every tax position, audit report, and RBI filing passes through the founder's desk.",
    icon: (
      <svg className="h-5 w-5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Specialized Compliance Pods",
    desc: "Dedicated teams for Incorporation, GST, Direct Tax, Audit, and Virtual CFO mandates.",
    icon: (
      <svg className="h-5 w-5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "Clear Written Trails",
    desc: "Every decision is documented via email and shared folders for future audits and diligence.",
    icon: (
      <svg className="h-5 w-5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
];

export default function FounderSection() {
  return (
    <section className="fnd-section-bg relative overflow-hidden py-20 lg:py-24">
      {/* Subtle ambient background glow orbs */}
      <div
        aria-hidden="true"
        className="fnd-orb pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#1B4E96]/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="fnd-orb pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#DFB14B]/12 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#1B4E96]/15 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1B4E96] shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DFB14B]" />
            LEADERSHIP
          </span>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-[#0E2C59] sm:text-4xl lg:text-[2.6rem]">
            Led by the founder, backed by{" "}
            <span className="italic font-normal text-[#B88B2B]">three desks</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Founder Portrait Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Subtle offset gold border frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full rounded-3xl border-2 border-[#DFB14B]/45"
              />

              <div className="fnd-portrait-card relative overflow-hidden rounded-3xl">
                <div className="fnd-gold-line h-1 w-full" />
                <div className="overflow-hidden">
                  <img
                    src={FOUNDER_IMAGE}
                    alt="CA Vijay R Singh"
                    className="fnd-portrait-img h-[340px] w-full object-cover object-top"
                  />
                </div>
                <div className="relative p-6 text-white">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-2xl font-medium tracking-tight">
                        CA Vijay R Singh
                      </h3>
                      <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8C97A]">
                        FOUNDER &amp; MANAGING PARTNER • FCA
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-[#DFB14B]/40 bg-[#DFB14B]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#F1D58A]">
                      Since 2013
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Three Desks Cards */}
          <div className="space-y-5 lg:col-span-7">
            {FOUNDER_DESKS.map((desk, idx) => (
              <div
                key={idx}
                className="fnd-desk-card group relative flex items-start gap-5 overflow-hidden rounded-2xl p-6 pl-7"
              >
                {/* Always-visible vertical gold-to-navy accent bar */}
                <div className="fnd-desk-accent absolute inset-y-0 left-0 w-1" />

                <div className="fnd-icon-wrap flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
                  {desk.icon}
                </div>

                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="text-base font-bold text-[#0E2C59] transition-colors group-hover:text-[#1B4E96]">
                      {desk.title}
                    </h4>
                    <span className="font-serif text-xs font-semibold tracking-wider text-slate-300 transition-colors group-hover:text-[#DFB14B]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{desk.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}