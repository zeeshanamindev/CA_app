import React, { useState } from "react";
import { Link } from "react-router-dom";
import Founder from "../assets/images/ca_Vijay.jpg";
import "../style/about.css";

const AboutPage = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const stats = [
    { value: "450+", label: "ACTIVE CLIENTS TODAY" },
    { value: "Since 2013", label: "FOUNDED IN MUMBAI" },
    { value: "Andheri East", label: "MUMBAI OFFICE" },
    { value: "FCA", label: "M. NO. 158086 • FRN 136818W" },
  ];

  const practiceAreas = [
    "Startup incorporation, DPIIT recognition & the 80-IAC tax holiday",
    "Fundraising support — share issues, valuations & ROC compliance",
    "Foreign & NRI investment — FDI, FEMA, FC-GPR / FLA",
    "ESOP design & taxation",
    "Founder pay, cap-table & equity tax planning",
    "Virtual CFO & investor-ready MIS",
    "Cross-border structuring & transfer pricing",
    "Capital gains & exit planning",
  ];

  const clientTypes = [
    "Technology startups",
    "NRIs & overseas founders",
    "Corporates & SMEs",
    "LLPs & partnerships",
    "Co-operative housing societies",
    "Doctors & healthcare professionals",
  ];

  const credentials = [
    {
      title: "Fellow Chartered Accountant (FCA)",
      description:
        "Fellow member of the Institute of Chartered Accountants of India. Membership No. 158086.",
    },
    {
      title: "Firm registered with ICAI",
      description:
        "Vijay R Singh & Co., Chartered Accountants. Firm Registration No. 136818W, in practice since 2013.",
    },
    {
      title: "Certifying CA — MCA/ROC & FEMA",
      description:
        "Certification work for MCA / ROC filings and FEMA reporting (FC-GPR, FLA) signed under the same firm.",
    },
    {
      title: "Published tax research",
      description:
        "Authored working papers on Indian tax law and policy, including a comparative study of the presumptive taxation regime under the Income-tax Act, 2025.",
    },
  ];

  const faqs = [
    {
      question: "Who is CA Vijay R Singh?",
      answer:
        "CA Vijay R Singh is a Fellow Chartered Accountant (FCA, M.No. 158086) and founder of Vijay R Singh & Co., Chartered Accountants (FRN 136818W), a Mumbai firm established in 2013. Based in Andheri East, he advises startups, founders, NRIs and growing businesses on tax, fundraising, FEMA and virtual-CFO matters.",
    },
    {
      question: "Does the firm work with startups and growing businesses?",
      answer:
        "Yes, the practice is built around startups and growing businesses—supporting them from incorporation and DPIIT recognition through fundraising, ESOP structuring, virtual CFO services, and eventual exits.",
    },
    {
      question: "Can the firm help with fundraising, DPIIT / 80-IAC and ESOPs?",
      answer:
        "Absolutely. We provide end-to-end advisory for share issues, valuations, ROC compliance, DPIIT startup recognition, 80-IAC tax holiday applications, and ESOP design & taxation.",
    },
    {
      question: "Does the firm work with NRIs and foreign companies investing in India?",
      answer:
        "Yes. We handle cross-border structuring, transfer pricing, FDI compliance, and FEMA reporting including FC-GPR and FLA filings for NRIs and overseas founders.",
    },
    {
      question: "Where is the firm located and how do I reach it?",
      answer:
        "Our office is located in Andheri East, Mumbai (400093). You can reach us at +91 98692 22555 or email info@cavijaysingh.com, or book a 15-minute discovery call directly through the website.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#0E2442] antialiased">
      {/* CLEAN BREADCRUMB HEADER (Replaces Hero Section) */}
      <section className="about-breadcrumb-bg relative overflow-hidden text-white">
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-12 sm:py-16 lg:px-8">
          {/* Breadcrumb Trail */}
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs font-medium text-[#CBD5E1] sm:text-sm">
            <Link to="/" className="transition hover:text-[#E8C97A]">
              Home
            </Link>
            <svg
              className="h-3.5 w-3.5 text-[#E8C97A]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
            <span className="text-[#E8C97A]">About Us</span>
          </nav>

          {/* Compact Page Title */}
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h1 className="font-serif text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl">
                About <span className="italic font-normal text-[#E8C97A]">CA Vijay R Singh</span>
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm text-[#CBD5E1] sm:text-base">
                Fellow Chartered Accountant (FCA) · Mumbai · In practice since 2013
              </p>
            </div>

            <div className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#DFB14B]" />
              FRN 136818W · M.No. 158086
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING STATS STRIP */}
      <div className="relative z-20 mx-auto -mt-8 max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 divide-y divide-slate-200/80 rounded-2xl border border-slate-200/60 bg-white px-4 py-5 shadow-[0_18px_45px_rgba(14,44,89,0.1)] sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:px-6 sm:py-7">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center px-3 py-3 text-center sm:py-1"
            >
              <span className="font-serif text-2xl font-medium tracking-tight text-[#0E2C59] sm:text-3xl">
                {stat.value}
              </span>
              <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-slate-500 sm:text-[11px]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-6xl space-y-20 px-6 py-16 lg:py-20">
        {/* FOUNDER PROFILE + ABOUT NARRATIVE */}
        <section className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Founder Image Card */}
          <div className="lg:col-span-5">
            <div className="about-photo-frame mx-auto max-w-sm">
              <div className="absolute -inset-2.5 -rotate-3 rounded-3xl bg-gradient-to-br from-[#0E2C59] to-[#1B4E96] opacity-90" />
              <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white p-2.5 shadow-2xl">
                <img
                  src={Founder}
                  alt="CA Vijay R Singh, FCA"
                  className="h-[360px] w-full rounded-2xl object-cover object-top"
                />
                <div className="mt-3 flex items-center justify-between px-2 pb-1">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#0E2C59]">
                      CA Vijay R Singh, FCA
                    </h3>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-slate-500">
                      Founder &amp; Managing Partner
                    </p>
                  </div>
                  <span className="rounded-full bg-[#E8EEF7] px-3 py-1 text-[10px] font-semibold text-[#1B4E96]">
                    Since 2013
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
              THE STORY
            </span>
            <h2 className="mt-4 font-serif text-3xl text-[#0E2C59] sm:text-4xl">
              About CA Vijay R Singh
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-[15.5px]">
              <p>
                CA Vijay R Singh, FCA, is the founder of Vijay R Singh &amp; Co., Chartered
                Accountants — a Mumbai practice he established in 2013. A Fellow member of the
                Institute of Chartered Accountants of India (M.No. 158086; FRN 136818W), he has
                spent over 13 years turning complex tax and compliance into something founders,
                NRIs and businesses can actually run on.
              </p>
              <p>
                From a single-desk practice in Andheri East, the firm today serves 450+ active
                clients and has worked with well over 1,250 businesses, startups and NRIs since
                2013 — across income tax, GST, audit, FEMA, ROC and virtual-CFO work. Vijay is a
                certifying CA for MCA/ROC filings and FEMA certifications, and he personally
                reviews the engagements filed under his signature.
              </p>
              <p>
                Before founding the firm, he worked in industry — experience that still shapes
                how the practice thinks: not just whether a filing is correct, but whether the
                numbers help the founder make a better decision.
              </p>
            </div>
          </div>
        </section>

        {/* AREAS OF PRACTICE */}
        <section>
          <div className="mb-10">
            <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
              EXPERTISE
            </span>
            <h2 className="mt-4 font-serif text-3xl text-[#0E2C59] sm:text-4xl">
              Areas of practice
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Built around startups and growing businesses — from incorporation and the first
              round to an exit.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="about-card-3d rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
              <ul className="divide-y divide-slate-100">
                {practiceAreas.map((area, idx) => (
                  <li
                    key={idx}
                    className="group flex items-start gap-3.5 py-4 text-sm text-[#0E2C59] first:pt-1 last:pb-1 sm:text-[15px]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E8EEF7] text-[#1B4E96] transition group-hover:bg-[#DFB14B] group-hover:text-[#0B2244]">
                      <svg
                        className="h-3 w-3"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </span>
                    <span className="leading-relaxed">{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="about-cta-glow rounded-3xl border border-white/10 p-7 text-white shadow-xl">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DFB14B]/20 text-[#E8C97A]">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#E2E8F0]">
                  Plus the everyday compliance, fully handled: GST returns &amp; advisory ·
                  income-tax &amp; ITR filing · TDS compliance · ROC annual filings from annual
                  statutory &amp; tax audit to co-operative housing-society audit.
                </p>
              </div>

              <div className="about-card-3d rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm">
                <h3 className="font-serif text-xl font-medium text-[#0E2C59]">
                  Who the firm works with
                </h3>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {clientTypes.map((client, idx) => (
                    <span
                      key={idx}
                      className="rounded-full border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-xs font-medium text-[#0E2C59] transition duration-200 hover:-translate-y-0.5 hover:border-[#1B4E96]/40 hover:bg-[#E8EEF7] hover:text-[#1B4E96]"
                    >
                      {client}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROFESSIONAL CREDENTIALS */}
        <section>
          <div className="mb-10">
            <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
              RECOGNITION
            </span>
            <h2 className="mt-4 font-serif text-3xl text-[#0E2C59] sm:text-4xl">
              Professional credentials
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {credentials.map((cred, idx) => (
              <div
                key={idx}
                className="about-card-3d rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0E2C59] text-[#E5C168]">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                  </svg>
                </div>
                <h3 className="mt-5 font-serif text-xl font-medium text-[#0E2C59]">
                  {cred.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {cred.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <section>
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
                FAQ
              </span>
              <h2 className="mt-4 font-serif text-3xl text-[#0E2C59] sm:text-4xl">
                Frequently asked questions
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:border-[#1B4E96]/30"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-slate-50/70"
                    >
                      <span className="text-sm font-semibold text-[#0E2C59] sm:text-base">
                        {faq.question}
                      </span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E8EEF7] text-[#1B4E96]">
                        <svg
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-100 bg-[#F8FAFC]/60 px-6 py-4 text-sm leading-relaxed text-slate-600">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="mt-8 text-center text-xs leading-relaxed text-slate-400">
              Vijay R Singh &amp; Co., Chartered Accountants • FRN 136818W • M.No. 158086 • Andheri
              East, Mumbai • In practice since 2013. Information on this page is for general
              information and is not a substitute for tailored tax advice.
            </p>
          </div>
        </section>

        {/* BOTTOM CTA BANNER */}
        <section>
          <div className="about-cta-glow relative overflow-hidden rounded-3xl px-8 py-14 text-white shadow-2xl sm:px-14">
            <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h2 className="font-serif text-3xl font-medium sm:text-4xl">
                  Talk to CA Vijay R Singh
                </h2>
                <p className="mt-2 text-sm text-[#CBD5E1] sm:text-base">
                  A 15-minute call is enough to know your next step with clarity.
                </p>
              </div>
              <a
                href="#book"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#DFB14B] px-7 py-3.5 text-sm font-semibold text-[#0B2244] shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#ECC262]"
              >
                Book a 15-minute call
                <svg
                  className="h-4 w-4"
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
          </div>
        </section>
      </main>

      {/* FLOATING ACTION BUTTONS */}
      <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3">
        <a
          href="https://wa.me/919869222555"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#1EBE5D]"
        >
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
        </a>
        <a
          href="#book"
          className="rounded-full bg-[#DFB14B] px-5 py-2.5 text-xs font-bold text-[#0B2244] shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#ECC262]"
        >
          Book a Call
        </a>
      </div>
    </div>
  );
};

export default AboutPage;