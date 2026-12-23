import "../style/hero.css";

const HERO_IMAGE =
  "https://singh-client-connect.lovable.app/__l5e/assets-v1/fbaeb316-ac73-4c29-83a6-d01f478471e2/hero-finance-3d.jpg";

const STATS = [
  { value: "450+", label: "ACTIVE CLIENTS TODAY" },
  { value: "Since 2013", label: "FOUNDER-LED PRACTICE" },
  { value: "6 countries", label: "CROSS-BORDER DESKS" },
  { value: "FCA", label: "FELLOW CHARTERED ACCOUNTANT" },
];

export default function HeroSection() {
  return (
    <div className="relative bg-[#F8FAFC] pb-16">
      <section className="hero-bg-mesh relative overflow-hidden bg-[#0E2C59] text-[#F7F6F1]">
        {/* Subtle grid depth overlay */}
        <div className="hero-grid-overlay pointer-events-none absolute inset-0" aria-hidden="true" />

        {/* Animated blurred glow orbs */}
        <div
          aria-hidden="true"
          className="hero-orb-blue pointer-events-none absolute -top-28 right-[8%] h-[420px] w-[420px] rounded-full bg-[#3B82F6]/28 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="hero-orb-purple pointer-events-none absolute -bottom-32 -left-20 h-[380px] w-[380px] rounded-full bg-[#7C3AED]/22 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="hero-orb-gold pointer-events-none absolute top-[22%] left-[42%] h-64 w-64 rounded-full bg-[#E5C168]/12 blur-[100px]"
        />

        {/* Bottom fade into stats card */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#06142B]/65 to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-16 pb-28 sm:pt-20 sm:pb-32 lg:pt-24 lg:pb-36">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Content */}
            <div className="lg:col-span-6">
              <div className="hero-enter inline-flex items-center gap-2 rounded-full border border-[#E5C168]/45 bg-[#123A72]/65 px-4 py-1.5 shadow-[0_0_24px_rgba(229,193,104,0.16)] backdrop-blur-md">
                <svg
                  className="h-3.5 w-3.5 shrink-0 text-[#E5C168]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F1D58A] sm:text-[11px]">
                  CHARTERED ACCOUNTANTS • MUMBAI • SINCE 2013
                </span>
              </div>

              <h1 className="hero-enter-delay-1 mt-6 font-serif text-4xl leading-[1.07] tracking-tight text-white sm:text-5xl lg:text-[62px]">
                A finance office.{" "}
                <span className="hero-gold-text italic font-normal">
                  Not
                  <br />a filing vendor.
                </span>
              </h1>

              <p className="hero-enter-delay-2 mt-6 max-w-xl text-base leading-relaxed text-[#E2E8F0]/95 sm:text-[17px]">
                Founder-led advisory for startups, growing businesses and NRIs. Incorporation, tax,
                audit and cross-border compliance, handled by a Fellow Chartered Accountant and
                answered in writing.
              </p>

              <div className="hero-enter-delay-3 mt-8 flex w-full flex-nowrap items-center gap-2 sm:w-auto sm:gap-4">
                <a
                  href="/appointment"
                  className="hero-cta-gold inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-3 text-[11px] font-semibold text-[#0B2244] shadow-lg shadow-black/25 sm:flex-none sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-sm"
                >
                  <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  Book Appointment
                </a>
                <a
                  href="#services"
                  className="group inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/[0.07] px-2.5 py-3 text-[11px] font-medium text-white backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#E5C168]/55 hover:bg-white/[0.14] sm:flex-none sm:gap-2 sm:px-7 sm:py-3.5 sm:text-sm"
                >
                  Explore Services
                  <svg
                    className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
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

              <div className="hero-enter-delay-3 mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#CBD5E1] sm:text-[13px]">
                {[
                  "Written reply the same working day",
                  "Fees agreed in advance",
                  "100% digital workflow",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <svg
                      className="h-4 w-4 shrink-0 text-[#E5C168]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 3D Image + Floating Glassmorphic Badges */}
            <div className="hero-enter-delay-2 lg:col-span-6">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Soft outer halo behind image frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[#3B82F6]/22 via-[#7C3AED]/16 to-[#E5C168]/22 blur-2xl"
                />

                <div className="hero-image-3d relative rounded-3xl border border-white/15 bg-white/[0.06] p-3.5 backdrop-blur-md">
                  <div className="relative overflow-hidden rounded-2xl bg-[#071836]">
                    <img
                      src={HERO_IMAGE}
                      alt="Vijay R Singh & Co. Financial Advisory"
                      className="h-[290px] w-full object-cover transition-transform duration-700 hover:scale-[1.03] sm:h-[340px] lg:h-[370px]"
                    />
                    {/* Glossy hover sheen */}
                    <div
                      aria-hidden="true"
                      className="hero-image-shine pointer-events-none absolute inset-0"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#071836]/40 via-transparent to-[#1B4E96]/15" />
                  </div>
                </div>

                {/* Top Floating Badge: ICAI REGISTERED / FRN 136818W */}
                <div className="hero-float-badge-top hero-glass-badge absolute -top-5 -left-2 z-20 rounded-2xl px-4 py-3 sm:-left-6">
                  <div className="flex items-center gap-2">
                    <span className="hero-live-dot flex h-2 w-2 rounded-full bg-emerald-400" />
                    <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#CBD5E1]">
                      ICAI REGISTERED
                    </p>
                  </div>
                  <p className="mt-1 text-sm font-bold tracking-wide text-white">FRN 136818W</p>
                </div>

                {/* Bottom Floating Badge: FIRST STEP */}
                <div className="hero-float-badge-bottom hero-glass-badge absolute -right-2 -bottom-5 z-20 flex items-center gap-3 rounded-2xl px-4 py-3 sm:-right-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#DFB14B]/20 text-[#E8C97A] ring-1 ring-[#E5C168]/40">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#E5C168]">
                      FIRST STEP
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-white">15-minute scoping call</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Floating Stats Card */}
      <div className="relative z-20 mx-auto -mt-16 max-w-6xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_22px_55px_rgba(14,44,89,0.13)]">
          {/* Always-visible gold-to-navy top accent bar */}
          <div className="hero-stats-accent h-1 w-full" />
          <div className="grid grid-cols-2 divide-y divide-slate-200/80 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {STATS.map((stat, idx) => (
              <div
                key={idx}
                className="hero-stat-item flex flex-col items-center justify-center px-4 py-6 text-center sm:py-8"
              >
                <span className="font-serif text-2xl font-medium tracking-tight text-[#0E2C59] sm:text-3xl">
                  {stat.value}
                </span>
                <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 sm:text-[11px]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}