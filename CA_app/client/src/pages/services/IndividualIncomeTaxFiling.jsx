import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Founder from "../../assets/images/ca_Vijay.jpg";
import "../../style/individualTaxFiling.css";

function CheckCircleIcon({ className = "h-5 w-5 text-[#15803d]" }) {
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

const IndividualIncomeTaxFiling = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);

  const heroStats = [
    { value: "ITR-1 to 4", label: "Forms Covered" },
    { value: "AIS / 26AS", label: "100% Reconciled" },
    { value: "Old vs New", label: "Regime Optimization" },
    { value: "Since 2013", label: "CA Partner Oversight" },
  ];

  const strategicFits = [
    {
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      ),
      title: "Salaried Professionals",
      desc: "Single or multiple employers, RSUs/ESOPs, allowances, HRA, and Form 16 reconciliation.",
    },
    {
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      ),
      title: "Doctors & Consultants",
      desc: "Presumptive taxation under Section 44ADA with clean expense & receipt structuring.",
    },
    {
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      ),
      title: "Freelancers & Creators",
      desc: "Domestic & export income, PayPal/Wise payouts, Section 44ADA, and GST alignment.",
    },
    {
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="1" x2="12" y2="23" />
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
      title: "Active Investors & Traders",
      desc: "Equities, mutual funds, F&O, intraday, bonds, and capital gains loss carry-forward.",
    },
    {
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
      title: "Foreign Income & Assets",
      desc: "Overseas bank accounts, ESOPs, RSUs, Schedule FA disclosures, and DTAA tax credits.",
    },
    {
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
      title: "Senior Citizens & Landlords",
      desc: "Pension, FD interest, rental income deductions, and capital gains exemption planning.",
    },
  ];

  const deliverables = [
    { num: "01", title: "Filed ITR Acknowledgement (ITR-V)", desc: "Official verified e-Filing acknowledgment." },
    { num: "02", title: "Tax Computation Sheet", desc: "Detailed working of income, deductions & tax." },
    { num: "03", title: "AIS / TIS / 26AS Reconciliation", desc: "Zero-mismatch cross-check before submission." },
    { num: "04", title: "Old vs New Regime Report", desc: "Side-by-side comparison to pick the lowest tax." },
    { num: "05", title: "Capital Gains Statement", desc: "STCG / LTCG working for stocks, MFs & property." },
    { num: "06", title: "Loss Carry-Forward Working", desc: "Proper schedule filing for future set-offs." },
    { num: "07", title: "Guided E-Verification", desc: "Instant OTP / net-banking verification support." },
    { num: "08", title: "Refund & CPC Tracking", desc: "Follow-up alerts until refund hits your bank." },
  ];

  const presumptiveSchemes = [
    {
      section: "Section 44AD",
      applicability: "Eligible small businesses with turnover up to ₹2 Cr (or ₹3 Cr if 95%+ receipts are digital).",
      presumedIncome: "8% of turnover (6% for digital receipts)",
    },
    {
      section: "Section 44ADA",
      applicability: "Specified professionals (doctors, engineers, consultants, IT freelancers) up to ₹50L (₹75L if 95%+ digital).",
      presumedIncome: "50% of gross receipts",
    },
    {
      section: "Section 44AB (Audit)",
      applicability: "Mandatory tax audit when turnover/receipts exceed prescribed limits or profit declared is lower than presumptive rate.",
      presumedIncome: "Books & Tax Audit Report (Form 3CD)",
    },
  ];

  const regimes = [
    {
      title: "Old Regime",
      tag: "With Deductions",
      border: "border-t-[#0E2C59]",
      badge: "bg-[#E8EEF7] text-[#0E2C59]",
      desc: "Best if you claim substantial deductions under 80C, 80D, HRA, home loan interest (24b), NPS, and LTA. We compute the exact net tax before choosing.",
    },
    {
      title: "New Regime (Default)",
      tag: "Lower Slab Rates",
      border: "border-t-[#15803d]",
      badge: "bg-emerald-50 text-[#15803d]",
      desc: "Default regime with lower slab rates and standard deduction, ideal if you have fewer deductions or prefer simpler, cleaner compliance.",
    },
    {
      title: "Choice Flexibility",
      tag: "Year-on-Year",
      border: "border-t-[#DFB14B]",
      badge: "bg-amber-50 text-[#B88B2B]",
      desc: "Salaried individuals can switch between regimes every year. Business/professional taxpayers have specific rules under Form 10-IEA—we guide you clearly.",
    },
  ];

  const lifecycle = [
    { step: "Step 01", activity: "Intake & Income Scope Review (Salary, Business, Gains, Foreign)", timeline: "Day 1" },
    { step: "Step 02", activity: "Document Collection (Form 16, Bank, Broker P&L, AIS/26AS)", timeline: "Day 1 – 2" },
    { step: "Step 03", activity: "AIS, TIS & Form 26AS Reconciliation + Mismatch Check", timeline: "Day 2 – 3" },
    { step: "Step 04", activity: "Old vs New Regime Tax Computation & Draft Sharing", timeline: "Day 3 – 4" },
    { step: "Step 05", activity: "Final Client Approval & Challan Payment (if tax payable)", timeline: "Day 4 – 5" },
    { step: "Step 06", activity: "ITR Filing (ITR-1 / 2 / 3 / 4) & E-Verification", timeline: "Same Day" },
    { step: "Step 07", activity: "Post-Filing CPC Intimation & Refund Status Support", timeline: "Year-Round" },
  ];

  const feesList = [
    "No hidden charges — fixed fee agreed in writing before filing starts",
    "Covers AIS/26AS reconciliation and Old vs New Regime comparison",
    "Separate transparent quote for complex capital gains, F&O, or Schedule FA",
    "Direct CA partner review before submission to avoid CPC notices",
    "Post-filing rectification support for clerical mismatches included",
  ];

  const faqs = [
    {
      q: "Which ITR form should I file — ITR-1, ITR-2, ITR-3, or ITR-4?",
      a: "ITR-1 is for simple salaried individuals up to ₹50L income. ITR-2 applies if you have capital gains, multiple properties, or foreign assets. ITR-3 is for business/professional income or F&O trading. ITR-4 is for presumptive schemes (44AD/44ADA).",
    },
    {
      q: "How do I decide between the Old and New Tax Regime?",
      a: "We prepare a side-by-side computation using your actual Form 16, HRA, 80C/80D, and home loan numbers so you can see the exact rupee difference before selecting the better option.",
    },
    {
      q: "What if there is a mismatch between my Form 16 and AIS / Form 26AS?",
      a: "We reconcile every entry across Form 16, AIS, TIS, and 26AS. Filing without resolving mismatches is the #1 trigger for automated CPC demand notices under Section 143(1).",
    },
    {
      q: "Do I need to declare foreign bank accounts or overseas ESOPs/RSUs?",
      a: "Yes. If you are a Resident and Ordinarily Resident (ROR), disclosing all foreign assets and bank accounts in Schedule FA is mandatory, even if no income was earned in India from them.",
    },
    {
      q: "Can I revise my return if I missed a deduction or interest entry?",
      a: "Yes, a revised return can be filed before the statutory deadline of December 31 of the relevant assessment year (or before assessment completion, whichever is earlier).",
    },
    {
      q: "Is the entire filing process online?",
      a: "Yes. You can share documents securely online, review the draft computation over email/call, approve, and e-verify via OTP from anywhere in India or abroad.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#0E2442] antialiased">
      {/* 1. COMPACT BREADCRUMB + HERO HEADER */}
      <section className="ind-hero-bg relative overflow-hidden text-white">
        <div className="ind-hero-grid pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-10 pb-20 lg:px-8 lg:pt-12 lg:pb-24">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#CBD5E1]"
          >
            <Link to="/" className="transition hover:text-[#E8C97A]">
              Home
            </Link>
            <span className="text-[#DFB14B]">/</span>
            <Link to="/services" className="transition hover:text-[#E8C97A]">
              Services
            </Link>
            <span className="text-[#DFB14B]">/</span>
            <span className="text-[#E8C97A]">Individual Income Tax Filing</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="ind-glass-pill mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8C97A]">
                <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                Chartered Accountants • Mumbai &amp; Pan-India
              </div>

              <h1 className="font-serif text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[3.1rem]">
                Income Tax Filing for{" "}
                <span className="italic font-normal text-[#E8C97A]">Individuals</span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                Accurate ITR-1 to ITR-4 filing for salaried professionals, freelancers, doctors,
                and investors — reconciled against AIS, TIS &amp; Form 26AS before submission.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => navigate("/appointment")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-7 py-3.5 text-sm font-semibold text-[#081B36] shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#ECC262]"
                >
                  Book a Consultation
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#lifecycle"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#E8C97A] hover:bg-white/10"
                >
                  View Process
                </a>
              </div>
            </div>

            {/* Right Founder & ITR Badge Card */}
            <div className="flex justify-center lg:col-span-5">
              <div className="relative w-full max-w-sm">
                <div className="pointer-events-none absolute -top-3 -right-3 h-20 w-20 rounded-tr-3xl border-t-2 border-r-2 border-[#DFB14B]/50" />
                <div className="pointer-events-none absolute -bottom-3 -left-3 h-20 w-20 rounded-bl-3xl border-b-2 border-l-2 border-[#DFB14B]/50" />

                <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#081B36] p-3 shadow-2xl">
                  <div className="relative overflow-hidden rounded-xl bg-[#0E2C59]">
                    <img
                      src={Founder}
                      alt="CA Vijay R Singh"
                      className="h-64 w-full object-cover object-top"
                    />
                    <div className="absolute right-3 bottom-3 left-3 rounded-xl border border-white/15 bg-[#081B36]/90 px-4 py-2.5 backdrop-blur-md">
                      <p className="font-serif text-sm font-medium text-white">
                        CA Vijay R Singh, FCA
                      </p>
                      <p className="text-[11px] text-[#E8C97A]">
                        Direct Partner Oversight • ITR-1 / 2 / 3 / 4
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between px-2 py-1 text-[11px] text-[#CBD5E1]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                      100% Online Filing
                    </span>
                    <span className="font-semibold text-[#E8C97A]">FY 2025–26 / 2026–27</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERLAPPING STATS BAR */}
      <section className="relative z-20 mx-auto -mt-10 max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-x divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_20px_50px_rgba(8,27,54,0.1)] md:grid-cols-4 md:divide-y-0">
          {heroStats.map((stat, idx) => (
            <div key={idx} className="px-5 py-4 text-center sm:py-5">
              <p className="font-serif text-lg font-medium text-[#081B36] sm:text-xl">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. QUICK SUMMARY CALLOUT */}
      <section className="ind-soft-section pt-12 pb-6">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="rounded-2xl border border-[#DFB14B]/40 border-l-4 border-l-[#DFB14B] bg-[#FDFBF5] p-6 shadow-sm">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B88B2B]">
              Quick Summary
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-[15.5px]">
              Individual income tax filing goes beyond uploading Form 16. We review salary,
              business/freelance receipts, capital gains, bank interest, and foreign assets —
              reconcile every entry with AIS/26AS, compare Old vs New Regimes, and file your
              return accurately with year-round CPC support.
            </p>
          </div>
        </div>
      </section>

      {/* 4. STRATEGIC FIT GRID */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="ind-section-pill">WHO WE SERVE</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              Strategic fit:{" "}
              <span className="italic font-normal text-[#B88B2B]">is this right for you?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {strategicFits.map((item, idx) => (
              <div
                key={idx}
                className="ind-card-3d rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#081B36] shadow-md">
                  {item.icon}
                </div>
                <h3 className="text-base font-bold text-[#081B36]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FINAL DELIVERABLES (Dark Navy Glassmorphic Section) */}
      <section className="ind-dark-section relative overflow-hidden py-16 text-white lg:py-20">
        <div className="ind-hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="ind-glass-pill inline-block rounded-full px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8C97A]">
              FINAL DELIVERABLES
            </span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-white sm:text-4xl">
              Final deliverables{" "}
              <span className="italic font-normal text-[#E8C97A]">checklist</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {deliverables.map((item) => (
              <div key={item.num} className="ind-glass-card rounded-2xl p-5 transition duration-300">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-serif text-lg font-medium text-[#E8C97A]">{item.num}</span>
                  <CheckCircleIcon className="h-4 w-4 text-[#22c55e]" />
                </div>
                <h3 className="text-sm font-bold text-white">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TAX TREATMENT: TWO PRESUMPTIVE SCHEMES */}
      <section className="ind-soft-section py-16">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="ind-section-pill">TAX TREATMENT</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              Two presumptive <span className="italic font-normal text-[#B88B2B]">schemes</span>
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="bg-[#081B36] text-xs uppercase tracking-wider text-white">
                  <th className="px-6 py-4 font-semibold">Section</th>
                  <th className="px-6 py-4 font-semibold">Applicability</th>
                  <th className="px-6 py-4 font-semibold">Presumed Income</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {presumptiveSchemes.map((row, idx) => (
                  <tr
                    key={row.section}
                    className={`ind-table-row ${idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}`}
                  >
                    <td className="px-6 py-4 font-bold text-[#081B36]">{row.section}</td>
                    <td className="px-6 py-4 text-slate-700">{row.applicability}</td>
                    <td className="px-6 py-4">
                      <span className="inline-block rounded-full bg-[#E8EEF7] px-3 py-1 text-xs font-semibold text-[#1B4E96]">
                        {row.presumedIncome}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. OLD VS NEW REGIME */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="ind-section-pill">REGIME CHOICE</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              Understanding the{" "}
              <span className="italic font-normal text-[#B88B2B]">Old vs New Regime</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {regimes.map((item) => (
              <div
                key={item.title}
                className={`ind-card-3d rounded-2xl border border-slate-200/80 border-t-4 bg-white p-7 shadow-sm ${item.border}`}
              >
                <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${item.badge}`}>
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

      {/* 8. ENGAGEMENT LIFECYCLE TABLE */}
      <section id="lifecycle" className="ind-soft-section py-16">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="ind-section-pill">PROCESS</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              The engagement <span className="italic font-normal text-[#B88B2B]">lifecycle</span>
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#081B36] text-xs uppercase tracking-wider text-white">
                  <th className="w-28 px-5 py-4 font-semibold">Step</th>
                  <th className="px-5 py-4 font-semibold">Activity</th>
                  <th className="w-40 px-5 py-4 font-semibold">Typical Timeline</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {lifecycle.map((row, idx) => (
                  <tr
                    key={row.step}
                    className={`ind-table-row ${idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}`}
                  >
                    <td className="px-5 py-4 font-bold text-[#081B36]">{row.step}</td>
                    <td className="px-5 py-4 text-slate-700">{row.activity}</td>
                    <td className="px-5 py-4">
                      <span className="inline-block rounded-full bg-[#E8EEF7] px-3 py-1 text-xs font-semibold text-[#1B4E96]">
                        {row.timeline}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. COSTS AND FEES */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <span className="ind-section-pill">PRICING</span>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
            Costs and <span className="italic font-normal text-[#B88B2B]">fees</span>
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Transparent fixed-fee quotes based on your income complexity — no hidden charges.
          </p>

          <div className="mx-auto mt-8 max-w-2xl space-y-3 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6 text-left shadow-sm sm:p-8">
            {feesList.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#15803d]" />
                <span className="text-sm font-medium text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. BOTTOM DARK CTA BANNER */}
      <section className="mx-auto max-w-5xl px-6 pb-10 lg:px-8">
        <div className="ind-dark-banner relative overflow-hidden rounded-3xl px-6 py-12 text-center text-white shadow-2xl sm:px-12 sm:py-14">
          <div className="ind-hero-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative z-10">
            <h2 className="font-serif text-2xl font-medium sm:text-3xl">
              Engagement &amp; <span className="italic font-normal text-[#E8C97A]">Fees</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD5E1]">
              Share your Form 16 or income summary. We&apos;ll reply with a clear fixed fee quote
              and timeline before any filing work begins.
            </p>
            <p className="mt-5 font-serif text-2xl font-medium text-[#E8C97A]">
              Quoted per Engagement
            </p>
            <button
              onClick={() => navigate("/appointment")}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-8 py-3.5 text-sm font-semibold text-[#081B36] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ECC262]"
            >
              Schedule a Call
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 11. SPLIT FAQ SECTION */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="ind-section-pill">FAQ</span>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
                Frequently asked{" "}
                <span className="italic font-normal text-[#B88B2B]">questions</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Quick answers to common questions on ITR forms, regimes, and AIS reconciliation.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-8">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={`overflow-hidden rounded-2xl border bg-white transition ${
                      isOpen
                        ? "border-[#DFB14B]/50 shadow-md"
                        : "border-slate-200/80 hover:border-[#1B4E96]/30"
                    }`}
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full cursor-pointer items-center justify-between px-6 py-4 text-left"
                    >
                      <span className="pr-4 text-sm font-bold text-[#081B36] sm:text-[15px]">
                        {faq.q}
                      </span>
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold transition ${
                          isOpen ? "bg-[#081B36] text-[#E8C97A]" : "bg-[#F1F5F9] text-slate-600"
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
        </div>
      </section>

      {/* 12. DISCLAIMER */}
      <section className="mx-auto max-w-5xl px-6 pb-16 lg:px-8">
        <div className="rounded-2xl border border-slate-200/80 border-l-4 border-l-[#DFB14B] bg-white px-5 py-4 text-xs leading-relaxed text-slate-600">
          <strong className="text-[#081B36]">Disclaimer:</strong> This page is for informational
          purposes only and does not constitute formal legal or tax advice. Tax slabs, deductions,
          and filing deadlines are subject to prevailing provisions of the Income-tax Act, 1961.
        </div>
      </section>
    </div>
  );
};

export default IndividualIncomeTaxFiling;