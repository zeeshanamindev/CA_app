import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Founder from "../../assets/images/ca_Vijay.jpg";
import "../../style/indiaEntrySubsidiary.css";

function ArrowRight({ className = "h-4 w-4" }) {
  return (
    <svg
      className={className}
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
  );
}

function CheckCircleIcon({ className = "h-4 w-4 text-[#15803d]" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

const TRUST_STATS = [
  { value: "100% FDI", label: "Automatic Route (Most Sectors)" },
  { value: "WOS / BO / LO", label: "All Entry Structures" },
  { value: "FC-GPR & FEMA", label: "RBI Reporting Included" },
  { value: "Since 2013", label: "Direct Partner Oversight" },
];

const STRATEGIC_FITS = [
  {
    icon: "🇮🇳",
    title: "First Indian Operations",
    desc: "Foreign companies setting up their first Indian presence.",
  },
  {
    icon: "🏢",
    title: "Foreign-Owned Subsidiaries",
    desc: "Foreign headquarters in India range from tech to manufacturing operations.",
  },
  {
    icon: "💻",
    title: "GCC / R&D Centre Setup",
    desc: "Global firms building Indian engineering and support teams.",
  },
  {
    icon: "🏭",
    title: "Foreign Manufacturers",
    desc: "Setting up Indian assembly, plant, or supply-chain operations.",
  },
  {
    icon: "🛍️",
    title: "D2C / E-Commerce Brands",
    desc: "Global consumer brands entering the Indian retail and online market.",
  },
  {
    icon: "🤝",
    title: "Liaison / Project Office",
    desc: "Short-term presence for market research or contract execution without a full subsidiary.",
  },
];

const DELIVERABLES = [
  { num: "01", title: "Entry structure advisory", desc: "WOS vs Branch vs Liaison vs Project Office." },
  { num: "02", title: "Sectoral FDI analysis", desc: "Automatic vs approval route eligibility." },
  { num: "03", title: "Apostille & consular guidance", desc: "Parent board resolution & KYC legalization." },
  { num: "04", title: "DIN & DSC for directors", desc: "Foreign & Indian resident director setup." },
  { num: "05", title: "COI, PAN, TAN & GSTIN", desc: "SPICe+ filing with MCA & tax portals." },
  { num: "06", title: "FIRC & bank coordination", desc: "Capital remittance into Indian bank account." },
  { num: "07", title: "Share certificates & registers", desc: "Statutory allotment & board minutes." },
  { num: "08", title: "RBI FC-GPR filing", desc: "Mandatory reporting within 30 days of allotment." },
];

const ENTRY_ROUTES = [
  {
    title: "WOS (Private Limited)",
    tag: "Most Popular",
    border: "border-t-[#0E2C59]",
    badge: "bg-[#E8EEF7] text-[#0E2C59]",
    desc: "Separate Indian legal entity with 100% foreign ownership in most sectors under automatic route. Can invoice locally, hire freely, and repatriate dividends.",
  },
  {
    title: "Branch Office (BO)",
    tag: "RBI Approval",
    border: "border-t-[#15803d]",
    badge: "bg-emerald-50 text-[#15803d]",
    desc: "Extension of the foreign parent company — not a separate legal entity. Permitted for export/import, consultancy, R&D, and parent representation (no retail manufacturing).",
  },
  {
    title: "Liaison / Project Office",
    tag: "Limited Scope",
    border: "border-t-[#DFB14B]",
    badge: "bg-amber-50 text-[#B88B2B]",
    desc: "LO acts as a communication channel only (no commercial revenue). PO executes a specific awarded contract in India. Both require RBI / AD Bank approval.",
  },
];

const LIFECYCLE = [
  { step: "Step 01", activity: "Scoping Call (Business model, FDI sector, route selection)", timeline: "Day 1" },
  { step: "Step 02", activity: "Structure Memo (WOS vs BO/LO, tax & FEMA roadmap)", timeline: "1 – 2 Weeks" },
  { step: "Step 03", activity: "Apostille + Legalization (Parent docs & foreign director KYC)", timeline: "2 – 4 Weeks" },
  { step: "Step 04", activity: "DIN + DSC (Director Identification & Digital Signatures)", timeline: "1 – 2 Weeks" },
  { step: "Step 05", activity: "Incorporation (SPICe+ filing, MoA/AoA, PAN, TAN, COI)", timeline: "2 – 3 Weeks" },
  { step: "Step 06", activity: "Bank Account & Capital (Open account & receive FDI remittance)", timeline: "2 – 4 Weeks" },
  { step: "Step 07", activity: "RBI Reporting (FC-GPR filing within 30 days of share allotment)", timeline: "30 Days Post-Allotment" },
  { step: "Step 08", activity: "Ongoing Compliance (GST, TDS, TP/3CEB, ROC & FLA return)", timeline: "Ongoing" },
];

const FEES_LIST = [
  "DSC for foreign directors: approx. ₹4,000 – ₹6,000 per director (valid 2 years)",
  "SPICe+ / MCA incorporation fees & state stamp duty (varies by capital & state)",
  "RBI / FEMA portal filings (FC-GPR / FLA): no government filing fee",
  "Apostille / notarization / embassy legalization charges at actuals in home country",
  "Clear written quote agreed upfront — zero hidden fees",
];

const FAQS = [
  {
    q: "Can a foreign company own 100% of an Indian Private Limited company?",
    a: "Yes. Under India's FDI Policy, 100% foreign ownership is permitted under the automatic route in most sectors (including IT, SaaS, consulting, e-commerce B2B, and manufacturing). Certain regulated sectors require prior government approval.",
  },
  {
    q: "How long does it take to incorporate a foreign subsidiary?",
    a: "Typically 6 to 8 weeks end-to-end, largely depending on how quickly parent company documents and foreign director KYC are apostilled or consularized in the home country.",
  },
  {
    q: "Can the foreign parent be the only shareholder?",
    a: "An Indian Private Limited company requires a minimum of 2 shareholders. The foreign parent can hold 99.99% (or all shares except 1), with a nominee shareholder (individual or group entity) holding the remaining nominal share.",
  },
  {
    q: "Do we need an Indian resident director?",
    a: "Yes. Under Section 149(3) of the Companies Act, 2013, at least one director must be resident in India (stayed in India for at least 182 days during the financial year).",
  },
  {
    q: "What is the difference between a Liaison Office (LO) and a Branch Office (BO)?",
    a: "A Liaison Office cannot earn any income or enter into commercial contracts in India — it only acts as a communication channel. A Branch Office can undertake permitted commercial activities like consultancy, export/import, and technical support, and is taxed at foreign company rates.",
  },
  {
    q: "How do we repatriate profits from an Indian subsidiary?",
    a: "Profits earned after corporate tax can be repatriated as dividends to the foreign parent subject to applicable withholding tax (lowered under DTAA where TRC/Form 10F are available) and standard FEMA bank reporting.",
  },
];

export default function IndiaEntrySubsidiary() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="min-h-screen bg-[#F5F7FB] font-sans text-[#0E2442] antialiased">
      {/* 1. MODERN SPLIT HERO */}
      <header className="ie-modern-hero relative overflow-hidden text-white">
        <div className="ie-hero-grid pointer-events-none absolute inset-0" />
        <div className="ie-glow-orb pointer-events-none absolute -top-24 right-10 h-80 w-80 rounded-full" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-10 pb-24 lg:px-8 lg:pt-12 lg:pb-28">
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex flex-wrap items-center gap-2 text-xs font-medium text-[#CBD5E1]"
          >
            <Link to="/" className="transition hover:text-[#E8C97A]">
              Home
            </Link>
            <span className="text-[#DFB14B]">/</span>
            <Link to="/services" className="transition hover:text-[#E8C97A]">
              Services
            </Link>
            <span className="text-[#DFB14B]">/</span>
            <span className="text-[#E8C97A]">India Entry – Foreign Subsidiary Setup</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8C97A]/30 bg-white/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C97A] backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                FDI • FEMA • Companies Act 2013
              </div>

              <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.3rem]">
                India Entry —{" "}
                <span className="block italic font-normal text-[#E8C97A]">
                  Foreign Subsidiary Setup
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                End-to-end entry advisory and incorporation for foreign companies setting up
                in India — subsidiary, branch office, liaison office, or project office —
                under Companies Act, FEMA, RBI, and cross-border tax compliance from one
                desk.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate("/appointment")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-7 py-3.5 text-sm font-semibold text-[#081B36] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ECC262]"
                >
                  Schedule a Call
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#entry-routes"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#E8C97A] hover:bg-white/10"
                >
                  Compare Entry Routes
                </a>
              </div>
            </div>

            {/* Right Glassmorphic Founder Card */}
            <div className="lg:col-span-5">
              <div className="ie-glass-panel rounded-3xl p-6">
                <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                  <img
                    src={Founder}
                    alt="CA Vijay R Singh"
                    className="h-14 w-14 rounded-2xl border border-[#DFB14B]/50 object-cover object-top"
                  />
                  <div>
                    <p className="font-serif text-lg font-medium text-white">
                      CA Vijay R Singh, FCA
                    </p>
                    <p className="text-xs text-[#E8C97A]">
                      Chartered Accountants • Mumbai • Since 2013
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-[#E8C97A]/25 bg-white/5 p-4 text-xs leading-relaxed text-[#E2E8F0]">
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#E8C97A]">
                    Quick Summary
                  </p>
                  Foreign companies entering India choose from four primary routes — each
                  with different taxation, liability, and operational flexibility. We handle
                  structure selection, apostille guidance, SPICe+ incorporation, bank
                  capital remittance, and RBI FC-GPR filings end-to-end.
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {["WOS Pvt Ltd", "Branch Office", "Liaison Office", "FC-GPR", "FLA Return"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-[#CBD5E1]"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. OVERLAPPING STATS BAR */}
      <section className="relative z-20 mx-auto -mt-12 max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-x divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_20px_50px_rgba(8,27,54,0.08)] md:grid-cols-4 md:divide-y-0">
          {TRUST_STATS.map((stat) => (
            <div key={stat.label} className="px-5 py-5 text-center">
              <p className="font-serif text-xl font-medium text-[#081B36] sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. STRATEGIC FIT */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="mb-12 text-center">
          <span className="ie-pill">WHO WE SERVE</span>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
            Strategic fit:{" "}
            <span className="italic font-normal text-[#B88B2B]">is this right for you?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STRATEGIC_FITS.map((item) => (
            <div
              key={item.title}
              className="ie-card rounded-2xl border border-slate-200/90 bg-white p-6"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF3FA] text-lg">
                {item.icon}
              </div>
              <h3 className="text-base font-bold text-[#081B36]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FINAL DELIVERABLES (Dark Navy Glassmorphic Bento) */}
      <section className="ie-dark-section relative overflow-hidden py-16 text-white lg:py-20">
        <div className="ie-hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full border border-[#E8C97A]/30 bg-white/5 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C97A]">
              Final Deliverables
            </span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-white sm:text-4xl">
              Final deliverables{" "}
              <span className="italic font-normal text-[#E8C97A]">checklist</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERABLES.map((item) => (
              <div key={item.num} className="ie-bento-card rounded-2xl p-5 transition duration-300">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-serif text-lg font-medium text-[#E8C97A]">
                    {item.num}
                  </span>
                  <CheckCircleIcon className="h-4 w-4 text-emerald-400" />
                </div>
                <h3 className="text-sm font-bold text-white">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. UNDERSTANDING THE FOUR ENTRY ROUTES */}
      <section id="entry-routes" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="ie-pill">ENTRY OPTIONS</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              Understanding the{" "}
              <span className="italic font-normal text-[#B88B2B]">four entry routes</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {ENTRY_ROUTES.map((item) => (
              <div
                key={item.title}
                className={`ie-card rounded-2xl border border-slate-200/90 border-t-4 bg-white p-7 ${item.border}`}
              >
                <span
                  className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${item.badge}`}
                >
                  {item.tag}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-medium text-[#081B36]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ENGAGEMENT LIFECYCLE TABLE */}
      <section className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
        <div className="mb-8 text-center">
          <span className="ie-pill">OUR PROCESS</span>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
            The engagement{" "}
            <span className="italic font-normal text-[#B88B2B]">lifecycle</span>
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="bg-[#081B36] text-xs uppercase tracking-wider text-white">
                <th className="w-28 px-6 py-4 font-semibold">Step</th>
                <th className="px-6 py-4 font-semibold">Activity</th>
                <th className="w-48 px-6 py-4 font-semibold">Typical Timeline</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {LIFECYCLE.map((row, idx) => (
                <tr
                  key={row.step}
                  className={`transition-colors hover:bg-[#F0F5FC] ${
                    idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"
                  }`}
                >
                  <td className="px-6 py-4 font-bold text-[#081B36]">{row.step}</td>
                  <td className="px-6 py-4 text-slate-700">{row.activity}</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-[#EEF3FA] px-3 py-1 text-xs font-semibold text-[#1B4E96]">
                      {row.timeline}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. COSTS & FEES + DARK CTA BANNER */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <span className="ie-pill">PRICING</span>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
            Costs and <span className="italic font-normal text-[#B88B2B]">fees</span>
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Statutory &amp; regulatory costs — pass-through only; not our fee.
          </p>

          <div className="mx-auto mt-8 max-w-2xl space-y-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 text-left sm:p-8">
            {FEES_LIST.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#15803d]" />
                <span className="text-sm font-medium text-slate-700">{item}</span>
              </div>
            ))}
          </div>

          <div className="ie-cta-banner mt-10 rounded-3xl px-7 py-12 text-center text-white shadow-2xl sm:px-12">
            <h3 className="font-serif text-2xl font-medium sm:text-3xl">
              Engagement &amp;{" "}
              <span className="italic font-normal text-[#E8C97A]">Fees</span>
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD5E1]">
              We run your India entry end-to-end — entry-route assessment (subsidiary,
              branch, liaison, or project office), statutory setup, FEMA filings, and tax
              registrations — with a clear written quote before any work begins.
            </p>
            <p className="mt-5 font-serif text-2xl font-medium text-[#E8C97A]">
              Quoted per Engagement
            </p>
            <button
              type="button"
              onClick={() => navigate("/appointment")}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-8 py-3.5 text-sm font-semibold text-[#081B36] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ECC262]"
            >
              Schedule a Call
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 8. SPLIT FAQ ACCORDION */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="ie-pill">FAQ</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              Frequently asked{" "}
              <span className="italic font-normal text-[#B88B2B]">questions</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Clear answers on 100% FDI ownership, resident directors, timelines, LO vs BO,
              and profit repatriation.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`overflow-hidden rounded-2xl border bg-white transition ${
                    isOpen ? "border-[#DFB14B]/60 shadow-sm" : "border-slate-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between px-6 py-4 text-left"
                  >
                    <span className="pr-4 text-sm font-bold text-[#081B36] sm:text-[15px]">
                      {faq.q}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                        isOpen ? "bg-[#081B36] text-[#E8C97A]" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-6 pb-5 pt-3 text-sm leading-relaxed text-slate-600">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. DISCLAIMER */}
      <section className="mx-auto max-w-5xl px-6 pb-16 lg:px-8">
        <div className="rounded-2xl border border-slate-200 border-l-4 border-l-[#DFB14B] bg-white px-5 py-4 text-xs leading-relaxed text-slate-600">
          <strong className="text-[#081B36]">Disclaimer:</strong> Content on this page is
          for informational purposes only and does not constitute formal legal or tax
          advice. FDI sectoral caps, Companies Act procedures, and RBI/FEMA reporting
          requirements are subject to prevailing statutory notifications.
        </div>
      </section>
    </div>
  );
}