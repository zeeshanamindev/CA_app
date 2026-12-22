const TESTIMONIALS = [
  {
    quote:
      "They turned our messy startup compliance into a clockwork system before our Series A diligence. Zero red flags from investor counsel.",
    author: "Founder, B2B SaaS Startup",
    location: "Bengaluru",
  },
  {
    quote:
      "Finally a CA office that answers in writing on the same day. Our India subsidiary FEMA and transfer pricing filings have been spotless.",
    author: "Finance Director, Tech Subsidiary",
    location: "Singapore / Mumbai",
  },
  {
    quote:
      "Clear fee structure upfront and patient, practical advice on my NRI property sale and Form 15CA/CB repatriation.",
    author: "Senior Consultant (NRI)",
    location: "Dubai",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
            TESTIMONIALS
          </span>
          <h2 className="mt-4 font-serif text-3xl text-[#0E2C59] sm:text-4xl">
            What working with us feels like
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6">
              <p className="font-serif text-3xl leading-none text-[#DFB14B]">“</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{t.quote}</p>
              <div className="mt-5 border-t border-slate-200/70 pt-4">
                <p className="text-sm font-semibold text-[#0E2C59]">{t.author}</p>
                <p className="text-xs text-slate-500">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}