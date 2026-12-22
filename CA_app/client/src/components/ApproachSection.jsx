import Founder from "../assets/images/ca_Vijay.jpg";


const FOUNDER_IMAGE =
  Founder;

export default function ApproachSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="relative mx-auto w-full max-w-sm lg:col-span-5">
          <div className="absolute inset-0 -rotate-3 rounded-3xl bg-[#0E2C59]" />
          <div className="relative overflow-hidden rounded-3xl bg-white p-2 shadow-xl">
            <img
              src={FOUNDER_IMAGE}
              alt="CA Vijay R Singh"
              className="h-[380px] w-full rounded-2xl object-cover object-top"
            />
          </div>
          <div className="absolute -right-4 -bottom-4 rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-lg">
            <p className="font-serif text-base font-semibold text-[#0E2C59]">Since 2013</p>
            <p className="text-[11px] uppercase tracking-wider text-slate-500">Fellow Chartered Accountant</p>
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-8">
          <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
            OUR APPROACH
          </span>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-[#0E2C59] sm:text-4xl">
            Built around startups and growing businesses
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Most firms treat compliance as a once-a-year data-entry chore. We work as your extended finance office — combining statutory rigor with fast, practical advice written in plain English.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              "Same-day written responses",
              "Dedicated compliance manager",
              "Fixed, transparent retainers",
              "Investor diligence ready",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2.5 text-sm font-medium text-[#0E2C59]">
                <svg className="h-4 w-4 shrink-0 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {item}
              </div>
            ))}
          </div>
          <div className="mt-8">
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full bg-[#0E2C59] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#163F7A]"
            >
              About the firm
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}