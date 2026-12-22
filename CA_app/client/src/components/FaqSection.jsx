import { useState } from "react";

const FAQS = [
  {
    q: "How do I start working with Vijay R Singh & Co.?",
    a: "Book a 15-minute scoping call using the button below. We understand your structure, confirm the scope, and send a written fixed-fee quote the same working day.",
  },
  {
    q: "Do you work with clients outside Mumbai and abroad?",
    a: "Yes. Our workflow is 100% digital. We serve startups, SMEs, and NRIs across India and 6+ countries including the US, UK, UAE, and Singapore.",
  },
  {
    q: "Are your fees fixed or hourly?",
    a: "For incorporation, monthly retainers, audits, and standard filings, we agree on fixed fees in writing before starting. Complex advisory is quoted transparently upfront.",
  },
  {
    q: "Will I get a dedicated point of contact?",
    a: "Yes. You get a dedicated compliance manager backed directly by our Fellow Chartered Accountant for technical reviews and strategic calls.",
  },
  {
    q: "Can you take over from our existing CA mid-year?",
    a: "Absolutely. We handle a smooth, professional handover of tally data, portal credentials, and pending filings with zero disruption to your business.",
  },
];

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
            FAQ
          </span>
          <h2 className="mt-4 font-serif text-3xl text-[#0E2C59] sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="overflow-hidden rounded-xl border border-slate-200/80 bg-[#F8FAFC]">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-semibold text-[#0E2C59] sm:text-base"
                >
                  {faq.q}
                  <svg
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                {isOpen && (
                  <div className="border-t border-slate-200/60 bg-white px-6 py-4 text-sm leading-relaxed text-slate-600">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}