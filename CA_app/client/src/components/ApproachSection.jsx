import Founder from "../assets/images/ca_Vijay.jpg";
import "../style/approach.css";

const FOUNDER_IMAGE = Founder;

const FEATURES = [
  "Same-day written responses",
  "Dedicated compliance manager",
  "Fixed, transparent retainers",
  "Investor diligence ready",
];

export default function ApproachSection() {
  return (
    <section className="app-section-bg overflow-hidden py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Portrait Image with 3D Hover + Shine Effect */}
          <div className="lg:col-span-5">
            <div className="app-image-group relative mx-auto w-full max-w-sm">
              {/* Tilted decorative backdrop layers */}
              <div
                aria-hidden="true"
                className="app-backdrop-navy absolute inset-0 rounded-3xl"
              />
              <div
                aria-hidden="true"
                className="app-backdrop-gold pointer-events-none absolute -inset-2 rounded-3xl"
              />

              {/* Main Image Frame */}
              <div className="app-image-frame relative overflow-hidden rounded-3xl p-2">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={FOUNDER_IMAGE}
                    alt="CA Vijay R Singh"
                    className="app-image-el h-[380px] w-full object-cover object-top"
                  />
                  {/* Glossy light sweep on hover */}
                  <div
                    aria-hidden="true"
                    className="app-image-shine pointer-events-none absolute inset-0"
                  />
                  {/* Subtle bottom gradient for depth */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0E2C59]/35 to-transparent"
                  />
                </div>
              </div>

              {/* Floating "Since 2013" Badge */}
              <div className="app-float-badge absolute -right-4 -bottom-5 z-20 rounded-2xl px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#DFB14B]" />
                  <p className="font-serif text-base font-semibold text-[#0E2C59]">
                    Since 2013
                  </p>
                </div>
                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                  Fellow Chartered Accountant
                </p>
              </div>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-7 lg:pl-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1B4E96]/15 bg-[#E8EEF7] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1B4E96]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#DFB14B]" />
              OUR APPROACH
            </span>

            <h2 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tight text-[#0E2C59] sm:text-4xl lg:text-[2.6rem]">
              Built around startups and{" "}
              <span className="italic font-normal text-[#B88B2B]">
                growing businesses
              </span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Most firms treat compliance as a once-a-year data-entry chore. We work as
              your extended finance office — combining statutory rigor with fast,
              practical advice written in plain English.
            </p>

            {/* Feature Items Grid */}
            <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {FEATURES.map((item, i) => (
                <div
                  key={i}
                  className="app-feature-item flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#0E2C59]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FDFBF5] text-[#DFB14B] ring-1 ring-[#DFB14B]/40">
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <a
                href="#about"
                className="app-cta-btn group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white"
              >
                About the firm
                <svg
                  className="h-4 w-4 text-[#E8C97A] transition-transform duration-300 group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}