import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Founder from "../../assets/images/ca_Vijay.jpg";
import "../../style/returningNriRnor.css";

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
  { value: "2 – 3 Yrs", label: "RNOR Tax Window" },
  { value: "Sec 6(6)", label: "Residency Mapping" },
  { value: "Schedule FA", label: "Foreign Asset Compliance" },
  { value: "Since 2013", label: "Direct Partner Oversight" },
];

const STRATEGIC_FITS = [
  {
    icon: "✈️",
    title: "Planned Return",
    desc: "NRIs planning to return to India within the next 6 to 12 months and wanting to time the move tax-efficiently.",
  },
  {
    icon: "💼",
    title: "RSU / ESOP Holders",
    desc: "Returning professionals with unvested foreign employer RSUs, stock options, or deferred bonuses.",
  },
  {
    icon: "🏦",
    title: "Retirees & Pensions",
    desc: "NRIs retiring to India with overseas pensions, 401(k)/IRA balances, UK SIPPs, or social security benefits.",
  },
  {
    icon: "📈",
    title: "Foreign Investments",
    desc: "Holding US/UK equities, ETFs, brokerage accounts, or Singapore/UAE portfolios that need restructuring.",
  },
  {
    icon: "🏠",
    title: "Foreign Property",
    desc: "Currently holding overseas real estate and planning rental income or eventual sale timing.",
  },
  {
    icon: "🛡️",
    title: "Pre-Move Advice",
    desc: "Wanting a written action plan on NRE/FCNR/RFC conversion and day-count tracking before boarding the flight.",
  },
];

const DELIVERABLES = [
  { num: "01", title: "5-Year Residency Projection", desc: "Exact NRI, RNOR & ROR status mapping." },
  { num: "02", title: "Account Conversion Plan", desc: "NRE/NRO to Resident & RFC account guidance." },
  { num: "03", title: "Foreign Asset Restructure", desc: "Realising gains tax-free inside RNOR." },
  { num: "04", title: "RSU / ESOP Tax Calendar", desc: "Vesting, DTAA credit & remittance planning." },
  { num: "05", title: "Sec 89A Retirement Filing", desc: "Deferring tax on overseas 401(k)/IRA/SIPP." },
  { num: "06", title: "Schedule FA Readiness", desc: "Full disclosure setup before ROR starts." },
  { num: "07", title: "ITR-2 / ITR-3 Filing", desc: "Clean annual returns across transition years." },
  { num: "08", title: "Direct Partner Advisory", desc: "Ongoing calls as your income evolves." },
];

const RESIDENCY_MODEL = [
  {
    stage: "Stage 1 — NRI",
    tag: "Before Return",
    border: "border-t-[#0E2C59]",
    badge: "bg-[#E8EEF7] text-[#0E2C59]",
    desc: "Only India-sourced income is taxable in India. Foreign salary, overseas investments, and NRE/FCNR interest remain exempt in India.",
  },
  {
    stage: "Stage 2 — RNOR (Golden Window)",
    tag: "2 – 3 Financial Years",
    border: "border-t-[#15803d]",
    badge: "bg-emerald-50 text-[#15803d]",
    desc: "Under Sec 6(6), foreign-sourced income generally remains exempt in India (unless from an Indian-controlled business), and Schedule FA disclosure is not required. Ideal time to rebalance overseas portfolios.",
  },
  {
    stage: "Stage 3 — ROR",
    tag: "Full Resident",
    border: "border-t-[#DFB14B]",
    badge: "bg-amber-50 text-[#B88B2B]",
    desc: "Global income becomes taxable in India, and mandatory Schedule FA disclosure applies to every foreign bank account, stock, RSU, and property. DTAA & Form 67 credits prevent double taxation.",
  },
];

const LIFECYCLE = [
  { step: "Step 01", activity: "Pre-Return Scoping (Travel Dates, Assets, Employer RSUs)", timeline: "Day 1" },
  { step: "Step 02", activity: "5-Year Residency Projection (Sec 6 & RNOR Window Mapping)", timeline: "2 – 3 Days" },
  { step: "Step 03", activity: "Written Transition Action Plan (Accounts, Gains, Pensions)", timeline: "5 Days" },
  { step: "Step 04", activity: "NRE / FCNR / RFC Conversion & Remittance Guidance", timeline: "Pre-Arrival" },
  { step: "Step 05", activity: "RNOR Execution (Portfolio Reset & Sec 89A Planning)", timeline: "Year 1 – 2" },
  { step: "Step 06", activity: "Annual ITR-2 / ITR-3 Filing & DTAA Credit Claims", timeline: "Annual" },
  { step: "Step 07", activity: "ROR Transition & Schedule FA Compliance Setup", timeline: "On ROR Year" },
];

const FEES_LIST = [
  "No government fee for residency planning or ITR filing on the portal",
  "Clear written quote before any planning or filing work begins",
  "Transparent scoping based on number of countries, RSUs, and assets",
  "Includes Form 10EE / Sec 89A analysis where overseas retirement accounts apply",
  "Ongoing year-by-year support available from RNOR straight through to ROR",
];

const FAQS = [
  {
    q: "How is RNOR status actually calculated?",
    a: "Sec 6(6): you are RNOR if (a) NR in 9 of 10 preceding FYs, OR (b) stay in India in preceding 7 FYs is <=729 days. Most multi-year NRIs qualify for 2-3 years before ROR.",
  },
  {
    q: "I am returning in September 2026. Which financial year will be my first RNOR year?",
    a: "Depends on day count in FY 2026-27. If you stay through 31 March, likely 180-200+ days – resident under Sec 6(1). Then check 6(6) RNOR test.",
  },
  {
    q: "Should I sell my US/foreign stocks before or during the RNOR window?",
    a: "US 401k withdrawals are US-taxable on withdrawal. Indian tax depends on residency at withdrawal. Withdrawn while RNOR – not Indian-taxable. Withdrawn while ROR – Indian-taxable with FTC.",
  },
  {
    q: "My RSUs vest after I return to India. Can I still use the RNOR benefit?",
    a: "If exercise terms allow, yes – typically the right move. Perquisite tax governed by residency at exercise date. RNOR + foreign employment = foreign-source perquisite, not Indian-taxable.",
  },
  {
    q: "What is Form 10EE / Section 89A for overseas retirement accounts?",
    a: "Foreign assets disclosure schedule in ITR. Applies to every Resident (ROR+RNOR in modified form). Penalty under Black Money Act for incomplete is materially severe (300% of tax + prosecution).",
  },
  {
    q: "Can I keep my NRE account after returning to India?",
    a: "NRE must be converted to Resident Rupee or closed on becoming resident. NRE exemption Sec 10(4)(ii) available only while NRI. RFC opened on return holds foreign currency.",
  },
];

export default function ReturningNriRnor() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="min-h-screen bg-[#F5F7FB] font-sans text-[#0E2442] antialiased">
      {/* 1. MODERN SPLIT HERO */}
      <header className="rn-modern-hero relative overflow-hidden text-white">
        <div className="rn-hero-grid pointer-events-none absolute inset-0" />
        <div className="rn-glow-orb pointer-events-none absolute -top-24 right-10 h-80 w-80 rounded-full" />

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
            <span className="text-[#E8C97A]">Returning NRI – RNOR Planning</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8C97A]/30 bg-white/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C97A] backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Returning NRI &amp; Cross-Border Desk
              </div>

              <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.3rem]">
                Returning NRI —{" "}
                <span className="block italic font-normal text-[#E8C97A]">
                  RNOR Status &amp; Tax Planning
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                The 2–3 year residency transition window when you return to India. Plan your
                travel dates, NRE/RFC account conversions, foreign RSUs, 401(k)/pension
                withdrawals, and Schedule FA compliance before you land.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate("/appointment")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-7 py-3.5 text-sm font-semibold text-[#081B36] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ECC262]"
                >
                  Schedule a Planning Call
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#residency-model"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#E8C97A] hover:bg-white/10"
                >
                  3-Stage Residency Model
                </a>
              </div>
            </div>

            {/* Right Glassmorphic Founder Card */}
            <div className="lg:col-span-5">
              <div className="rn-glass-panel rounded-3xl p-6">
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
                      FRN 136869W • Mumbai &amp; Global NRIs
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-[#E8C97A]/25 bg-white/5 p-4 text-xs leading-relaxed text-[#E2E8F0]">
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#E8C97A]">
                    Quick Summary
                  </p>
                  Most returning NRIs miss the planning window inside RNOR — their 2–3 year
                  tax transition window where foreign-sourced income generally stays exempt
                  in India. We time your return, sequence RFC/NRE conversions, and prepare
                  you cleanly before ROR global taxation begins.
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {["Sec 6(6)", "RNOR Window", "Sec 89A", "RFC Account", "Schedule FA"].map(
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
          <span className="rn-pill">WHO WE SERVE</span>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
            Strategic fit:{" "}
            <span className="italic font-normal text-[#B88B2B]">is this right for you?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STRATEGIC_FITS.map((item) => (
            <div
              key={item.title}
              className="rn-card rounded-2xl border border-slate-200/90 bg-white p-6"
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
      <section className="rn-dark-section relative overflow-hidden py-16 text-white lg:py-20">
        <div className="rn-hero-grid pointer-events-none absolute inset-0 opacity-60" />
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
              <div key={item.num} className="rn-bento-card rounded-2xl p-5 transition duration-300">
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

      {/* 5. THREE-STAGE RESIDENCY MODEL */}
      <section id="residency-model" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="rn-pill">RESIDENCY TRANSITION</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              Understanding the{" "}
              <span className="italic font-normal text-[#B88B2B]">
                three-stage residency model
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {RESIDENCY_MODEL.map((item) => (
              <div
                key={item.stage}
                className={`rn-card rounded-2xl border border-slate-200/90 border-t-4 bg-white p-7 ${item.border}`}
              >
                <span
                  className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${item.badge}`}
                >
                  {item.tag}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-medium text-[#081B36]">
                  {item.stage}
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
          <span className="rn-pill">OUR PROCESS</span>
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
                <th className="w-40 px-6 py-4 font-semibold">Typical Timeline</th>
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
          <span className="rn-pill">PRICING</span>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
            Costs and <span className="italic font-normal text-[#B88B2B]">fees</span>
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Transparent advisory fees — zero hidden portal charges.
          </p>

          <div className="mx-auto mt-8 max-w-2xl space-y-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 text-left sm:p-8">
            {FEES_LIST.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#15803d]" />
                <span className="text-sm font-medium text-slate-700">{item}</span>
              </div>
            ))}
          </div>

          <div className="rn-cta-banner mt-10 rounded-3xl px-7 py-12 text-center text-white shadow-2xl sm:px-12">
            <h3 className="font-serif text-2xl font-medium sm:text-3xl">
              Quoted per{" "}
              <span className="italic font-normal text-[#E8C97A]">engagement</span>
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD5E1]">
              We plan your return end-to-end — residential status projection, RNOR window
              mapping, foreign assets, and account conversions — scoped cleanly during an
              initial call.
            </p>
            <button
              type="button"
              onClick={() => navigate("/appointment")}
              className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-8 py-3.5 text-sm font-semibold text-[#081B36] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ECC262]"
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
            <span className="rn-pill">FAQ</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              Frequently asked{" "}
              <span className="italic font-normal text-[#B88B2B]">questions</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Clear answers on RNOR day-count rules, RSUs, foreign stocks, Sec 89A, and NRE
              account conversion.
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
          advice. Residential status, RNOR eligibility, Section 89A rules, and FEMA account
          redesignation are subject to prevailing provisions of the Income-tax Act, 1961
          and RBI guidelines.
        </div>
      </section>
    </div>
  );
}