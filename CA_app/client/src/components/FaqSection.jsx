import { useState } from "react";
import "../style/faq.css";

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
    <section className="faq-section-bg py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Heading */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B88B2B]">
                FAQ
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-tight tracking-tight text-[#0E2C59] sm:text-4xl">
                Frequently asked{" "}
                <span className="italic font-normal text-[#B88B2B]">questions</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Straight answers on how we work, pricing transparency, and onboarding.
              </p>
              <div className="faq-eyebrow-line mt-6 h-[2px] w-14 rounded-full" />

              <div className="mt-8 hidden rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-xs lg:block">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0E2C59]">
                  Still have a question?
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  Write to us directly and get a written reply from our CA team the same working day.
                </p>
                <a
                  href="#book"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4E96] transition hover:text-[#0E2C59]"
                >
                  Book a scoping call →
                </a>
              </div>
            </div>
          </div>

          {/* Right Smooth Editorial Accordion */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-slate-200/90 border-y border-slate-200/90">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className={`faq-item group ${isOpen ? "is-open" : ""}`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-serif text-sm font-semibold transition-colors ${
                            isOpen
                              ? "text-[#B88B2B]"
                              : "text-slate-300 group-hover:text-[#DFB14B]"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={`text-base font-medium leading-snug transition-colors sm:text-[17px] ${
                            isOpen
                              ? "text-[#0E2C59]"
                              : "text-slate-800 group-hover:text-[#0E2C59]"
                          }`}
                        >
                          {faq.q}
                        </span>
                      </div>

                      <span
                        className={`faq-toggle-btn flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                          isOpen
                            ? "border-[#0E2C59] bg-[#0E2C59] text-[#E8C97A]"
                            : "border-slate-300 bg-white text-slate-500 group-hover:border-[#0E2C59] group-hover:text-[#0E2C59]"
                        }`}
                      >
                        <svg
                          className="h-3.5 w-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        >
                          <line x1="5" y1="12" x2="19" y2="12" />
                          {!isOpen && <line x1="12" y1="5" x2="12" y2="19" />}
                        </svg>
                      </span>
                    </button>

                    <div className="faq-answer-wrapper">
                      <div className="faq-answer-inner">
                        <p className="pb-6 pl-8 pr-10 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}