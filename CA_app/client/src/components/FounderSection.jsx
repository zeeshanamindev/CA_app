import Founder from "../assets/images/ca_Vijay.jpg";


const FOUNDER_IMAGE = Founder;
const FOUNDER_DESKS = [
  {
    title: "Direct Partner Review",
    desc: "Every tax position, audit report, and RBI filing passes through the founder's desk.",
  },
  {
    title: "Specialized Compliance Pods",
    desc: "Dedicated teams for Incorporation, GST, Direct Tax, Audit, and Virtual CFO mandates.",
  },
  {
    title: "Clear Written Trails",
    desc: "Every decision is documented via email and shared folders for future audits and diligence.",
  },
];

export default function FounderSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
          LEADERSHIP
        </span>
        <h2 className="mt-4 font-serif text-3xl text-[#0E2C59] sm:text-4xl">
          Led by the founder, backed by three desks
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-3xl bg-[#0E2C59] shadow-xl">
            <img
              src={FOUNDER_IMAGE}
              alt="CA Vijay R Singh"
              className="h-[340px] w-full object-cover object-top"
            />
            <div className="p-6 text-white">
              <h3 className="font-serif text-xl font-medium">CA Vijay R Singh</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#E5C168]">
                FOUNDER &amp; MANAGING PARTNER • FCA
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          {FOUNDER_DESKS.map((desk, idx) => (
            <div key={idx} className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8EEF7] text-[#1B4E96]">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div>
                <h4 className="text-base font-semibold text-[#0E2C59]">{desk.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{desk.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}