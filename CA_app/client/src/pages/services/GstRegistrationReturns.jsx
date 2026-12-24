import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Founder from "../../assets/images/ca_Vijay.jpg";
import "../../style/gstRegistrationReturns.css";

function ArrowRight({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function CheckCircleIcon({ className = "h-4 w-4 text-[#15803d]" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

const HERO_STATS = [
  { value: "3–7 Days", label: "Typical GSTIN Approval" },
  { value: "GSTR-1 / 3B", label: "2B Reconciled Filing" },
  { value: "Zero Late Fees", label: "Calendar Tracking" },
  { value: "Since 2013", label: "ICAI Reg. CA Firm" },
];

const FOR_YOU_ITEMS = [
  {
    title: "Crossed the threshold",
    desc: "Aggregate turnover crossed ₹40L (goods) or ₹20L (services), or ₹10L/₹20L in special category states.",
    icon: (
      <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
  {
    title: "Selling inter-state",
    desc: "Supplying goods across state lines requires mandatory registration from Day 1, regardless of turnover.",
    icon: (
      <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    title: "On a marketplace",
    desc: "Selling on Amazon, Flipkart, Meesho, or Swiggy? E-commerce operators require active GSTIN before listing.",
    icon: (
      <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
  {
    title: "Claiming input credit",
    desc: "Voluntary registration unlocks ITC on purchases and lets you bill corporate clients who require GST invoices.",
    icon: (
      <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
  },
  {
    title: "Filing is slipping",
    desc: "Late GSTR-1/3B filings, mismatched 2B credits, or notice anxiety? We take over and clean up your compliance.",
    icon: (
      <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    title: "A new company / branch",
    desc: "Adding a new legal entity, warehouse, or state-level branch requiring a separate GSTIN and HSN setup.",
    icon: (
      <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" />
      </svg>
    ),
  },
];

const LIFECYCLE_STEPS = [
  {
    num: "01",
    title: "Scoping & category",
    timeline: "Day 1",
    detail:
      "Confirm whether you need Regular, Composition, or Voluntary registration, along with exact HSN/SAC codes and state jurisdictions.",
  },
  {
    num: "02",
    title: "Documents",
    timeline: "1–2 Days",
    detail:
      "Collect PAN, identity proof, address proof, rent agreement/NOC, bank proof, photograph, and business incorporation documents.",
  },
  {
    num: "03",
    title: "Application (REG-01)",
    timeline: "Day 2",
    detail:
      "Prepare and file Form GST REG-01 on the portal, followed by Aadhaar authentication/EVC or biometric verification if triggered.",
  },
  {
    num: "04",
    title: "Department query, if any",
    timeline: "As needed",
    detail:
      "If the GST officer raises a clarification notice (REG-03), we draft and upload the documentary reply (REG-04) promptly.",
  },
  {
    num: "05",
    title: "GSTIN issued",
    timeline: "3–7 Working Days",
    detail:
      "Receive your GST Registration Certificate (Form REG-06) along with your active 15-digit GSTIN and portal credentials.",
  },
  {
    num: "06",
    title: "First-month setup",
    timeline: "1–2 Days",
    detail:
      "Configure invoice numbering format, place-of-supply rules, HSN summary, and recurring monthly return reminders.",
  },
];

const RETURN_CALENDAR = [
  { returnName: "GSTR-1", covers: "Outward supplies (sales)", frequency: "Monthly / Quarterly (QRMP)", dueDate: "11th of next month (13th if quarterly)", type: "regular" },
  { returnName: "GSTR-3B", covers: "Summary return & tax payment", frequency: "Monthly / Quarterly (QRMP)", dueDate: "20th (or 22nd/24th per state)", type: "regular" },
  { returnName: "CMP-08", covers: "Composition tax statement", frequency: "Quarterly", dueDate: "18th after quarter", type: "composition" },
  { returnName: "GSTR-9", covers: "Annual return", frequency: "Yearly (Regular taxpayers)", dueDate: "31 December next FY", type: "annual" },
  { returnName: "GSTR-9C", covers: "Reconciliation statement", frequency: "Yearly (Turnover > ₹5 Cr)", dueDate: "31 December next FY", type: "annual" },
];

const DELIVERABLES = [
  "GST registration (REG-01 to REG-06)",
  "GSTR-1, GSTR-3B & CMP-08 filing",
  "Invoice format & HSN/SAC setup",
  "Monthly GSTR-2B ITC reconciliation",
  "E-invoicing / QRMP eligibility check",
  "Annual GSTR-9 & 9C reconciliation",
  "Portal setup & bank detail update",
  "Proactive monthly compliance reminders",
];

const PRICING_POINTS = [
  {
    title: "GST registration:",
    desc: "no government fee on the GST portal — we charge a transparent professional fee.",
  },
  {
    title: "Digital Signature (DSC):",
    desc: "if required (for companies/LLPs), approx. ₹1,500–₹2,500 per signatory (valid 2 years).",
  },
  {
    title: "Late fees & interest:",
    desc: "₹50/day (₹20/day for nil returns) + 18% p.a. interest on late tax — avoided with timely filing.",
  },
];

const WHY_CA_LED = [
  {
    num: "01",
    title: "Right category the first time",
    desc: "Choosing regular vs composition vs voluntary cleanly avoids painful amendments later.",
  },
  {
    num: "02",
    title: "2B-reconciled returns",
    desc: "Every month we match purchase invoices against GSTR-2B so you never over-claim ITC or lose credit.",
  },
  {
    num: "03",
    title: "One firm through the year",
    desc: "Registration, monthly returns, annual GSTR-9, and notices — all handled by the same CA team.",
  },
  {
    num: "04",
    title: "Registered CA firm since 2013",
    desc: "FRN 136869W — Andheri East, Mumbai office supporting businesses across India.",
  },
];

const FAQS = [
  {
    q: "When is GST registration compulsory?",
    a: "It is mandatory if your aggregate turnover exceeds ₹40 lakh for goods (₹20 lakh for services, or ₹10L/₹20L in special category states), or if you make inter-state taxable supplies or sell through e-commerce platforms.",
  },
  {
    q: "Should I choose the regular scheme or the composition scheme?",
    a: "Regular scheme lets you charge GST, collect ITC, and sell inter-state. Composition scheme (up to ₹1.5 Cr goods / ₹50L services) offers lower flat tax rates and quarterly returns, but no ITC or inter-state sales.",
  },
  {
    q: "How long does GST registration take?",
    a: "With clean documents and Aadhaar authentication, GSTIN is typically approved within 3 to 7 working days. If a clarification query (REG-03) is raised, allow a few additional days.",
  },
  {
    q: "Which returns will I have to file, and how often?",
    a: "Regular taxpayers typically file GSTR-1 and GSTR-3B monthly (or quarterly under QRMP if turnover is up to ₹5 Cr), plus annual GSTR-9. Composition taxpayers file quarterly CMP-08 and annual GSTR-4.",
  },
  {
    q: "What happens if I miss a return or file late?",
    a: "Late fees of ₹50/day (₹20/day for nil returns) apply automatically, along with 18% p.a. interest on any unpaid tax. Filing nil returns on time avoids unnecessary penalties.",
  },
  {
    q: "Can I claim Input Tax Credit (ITC) on my purchases?",
    a: "Yes, provided the supplier has filed their GSTR-1 and the invoice reflects in your GSTR-2B statement, and the purchase is used for business purposes (not blocked under Sec 17(5)).",
  },
  {
    q: "Do I need a separate registration for each state?",
    a: "Yes. GST is state-based. You need a separate GSTIN for every state or union territory from where you make taxable supplies.",
  },
  {
    q: "Is e-invoicing applicable to me?",
    a: "E-invoicing is currently mandatory for B2B invoices if your aggregate annual turnover exceeded ₹5 crore in any financial year since 2017–18.",
  },
];

export default function GstRegistrationReturns() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState("01");
  const [returnFilter, setReturnFilter] = useState("all");
  const [openFaq, setOpenFaq] = useState(0);

  const currentStep = LIFECYCLE_STEPS.find((s) => s.num === activeStep) || LIFECYCLE_STEPS[0];

  const filteredReturns =
    returnFilter === "all"
      ? RETURN_CALENDAR
      : RETURN_CALENDAR.filter((r) => r.type === returnFilter);

  return (
    <div className="min-h-screen bg-[#F5F7FB] font-sans text-[#0E2442] antialiased">
      {/* 1. DEDICATED TOP BREADCRUMB SECTION */}
      <div className="border-b border-white/10 bg-[#06162d]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-6 py-3 text-xs lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[#CBD5E1]">
            <Link to="/" className="transition hover:text-[#E8C97A]">
              Home
            </Link>
            <span className="text-[#DFB14B]">/</span>
            <Link to="/services" className="transition hover:text-[#E8C97A]">
              Services
            </Link>
            <span className="text-[#DFB14B]">/</span>
            <span className="font-semibold text-[#E8C97A]">
              GST Registration &amp; Returns
            </span>
          </nav>
          <span className="hidden rounded-full border border-[#E8C97A]/30 bg-white/5 px-3 py-0.5 text-[11px] font-medium text-[#E8C97A] sm:inline-block">
            100% Online • Pan-India
          </span>
        </div>
      </div>

      {/* 2. CREATIVE SPLIT HERO */}
      <header className="gst-hero-bg relative overflow-hidden text-white">
        <div className="gst-hero-grid pointer-events-none absolute inset-0" />
        <div className="gst-glow-orb pointer-events-none absolute -top-24 right-10 h-80 w-80 rounded-full" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-24 lg:px-8 lg:pt-14 lg:pb-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8C97A]/30 bg-white/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C97A] backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                GST Compliance &amp; Advisory
              </div>

              <h1 className="font-serif text-4xl font-medium leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.3rem]">
                GST Registration &amp; Returns —{" "}
                <span className="block italic font-normal text-[#E8C97A]">
                  set up right, filed on time.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                Most GST trouble isn&apos;t the tax — it&apos;s a missed return, wrong
                category, or 2B ITC mismatch. We set up your registration cleanly and run the
                monthly cycle so notices never start.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate("/appointment")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-7 py-3.5 text-sm font-semibold text-[#081B36] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ECC262]"
                >
                  Book a 15-min Call
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#return-calendar"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#E8C97A] hover:bg-white/10"
                >
                  View Return Calendar
                </a>
              </div>
            </div>

            {/* Right Glassmorphic Founder + Quick Summary Card */}
            <div className="lg:col-span-5">
              <div className="gst-glass-panel rounded-3xl p-6">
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
                      FRN 136869W • Practising since 2013
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-[#E8C97A]/25 bg-white/5 p-4 text-xs leading-relaxed text-[#E2E8F0]">
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#E8C97A]">
                    Quick Summary
                  </p>
                  GST registration is compulsory once turnover crosses ₹40L (goods) or ₹20L
                  (services), or for inter-state / marketplace sellers. Post-registration, we
                  manage monthly GSTR-1, GSTR-3B, 2B ITC matching, and annual GSTR-9/9C.
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {["REG-01 / 06", "GSTR-1", "GSTR-3B", "GSTR-2B Match", "GSTR-9"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-[#CBD5E1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 3. OVERLAPPING STATS BAR */}
      <section className="relative z-20 mx-auto -mt-12 max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-x divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_20px_50px_rgba(8,27,54,0.08)] md:grid-cols-4 md:divide-y-0">
          {HERO_STATS.map((stat) => (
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

      {/* 4. IS THIS FOR YOU? */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="mb-12 text-center">
          <span className="gst-pill">WHO NEEDS GST</span>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
            Is this <span className="italic font-normal text-[#B88B2B]">for you?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FOR_YOU_ITEMS.map((item) => (
            <div
              key={item.title}
              className="gst-card rounded-2xl border border-slate-200/90 bg-white p-6"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#081B36]">
                {item.icon}
              </div>
              <h3 className="text-base font-bold text-[#081B36]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. REGISTRATION LIFECYCLE (Interactive Split Selector) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="gst-pill">REGISTRATION PROCESS</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              Registration, the{" "}
              <span className="italic font-normal text-[#B88B2B]">engagement lifecycle</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-5">
              {LIFECYCLE_STEPS.map((s) => {
                const isActive = activeStep === s.num;
                return (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => setActiveStep(s.num)}
                    className={`flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition-all ${
                      isActive
                        ? "border-[#081B36] bg-[#081B36] text-white shadow-md"
                        : "border-slate-200 bg-[#F8FAFC] text-[#081B36] hover:border-[#DFB14B]"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-serif text-sm font-semibold ${
                        isActive ? "bg-[#DFB14B] text-[#081B36]" : "bg-[#EEF3FA] text-[#1B4E96]"
                      }`}
                    >
                      {s.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold">{s.title}</p>
                      <p className={`truncate text-[11px] ${isActive ? "text-[#E8C97A]" : "text-slate-500"}`}>
                        Typical time: {s.timeline}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-[#F8FAFC] p-7 sm:p-9">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#EEF3FA] px-3.5 py-1 text-xs font-bold text-[#1B4E96]">
                      Stage {currentStep.num} of 06
                    </span>
                    <span className="rounded-full bg-[#FDFBF5] px-3.5 py-1 text-xs font-semibold text-[#B88B2B] ring-1 ring-[#DFB14B]/40">
                      {currentStep.timeline}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-medium text-[#081B36] sm:text-3xl">
                    {currentStep.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {currentStep.detail}
                  </p>
                </div>

                <div className="mt-8 rounded-2xl border border-[#DFB14B]/40 border-l-4 border-l-[#DFB14B] bg-[#FDFBF5] p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  Clean documentation on Day 1 avoids REG-03 clarification delays and gets
                  your 15-digit GSTIN approved smoothly.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. RECURRING RETURN CALENDAR WITH FILTER PILLS */}
      <section id="return-calendar" className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="gst-pill">COMPLIANCE CALENDAR</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              The recurring return{" "}
              <span className="italic font-normal text-[#B88B2B]">calendar</span>
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-slate-200 bg-white p-1">
            {[
              { id: "all", label: "All Returns" },
              { id: "regular", label: "Regular" },
              { id: "composition", label: "Composition" },
              { id: "annual", label: "Annual" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setReturnFilter(tab.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  returnFilter === tab.id
                    ? "bg-[#081B36] text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200/90 bg-white shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="bg-[#081B36] text-xs uppercase tracking-wider text-white">
                <th className="w-32 px-6 py-4 font-semibold">Return</th>
                <th className="px-6 py-4 font-semibold">What it covers</th>
                <th className="px-6 py-4 font-semibold">Who / Frequency</th>
                <th className="px-6 py-4 font-semibold">Due Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredReturns.map((row, idx) => (
                <tr key={row.returnName} className={idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}>
                  <td className="px-6 py-4">
                    <span className="rounded-lg bg-[#EEF3FA] px-2.5 py-1 text-xs font-bold text-[#1B4E96]">
                      {row.returnName}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-[#081B36]">{row.covers}</td>
                  <td className="px-6 py-4 text-slate-600">{row.frequency}</td>
                  <td className="px-6 py-4 font-medium text-slate-700">{row.dueDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-5 rounded-2xl border border-[#DFB14B]/40 border-l-4 border-l-[#DFB14B] bg-[#FDFBF5] p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
          Every cycle we reconcile your purchases against <strong>GSTR-2B</strong> before
          filing so you claim only eligible input tax credit and never face surprise notices.
          If a notice has already arrived, visit our{" "}
          <Link
            to="/service/income-tax-notices-and-appeals"
            className="font-bold text-[#1B4E96] underline decoration-[#DFB14B] underline-offset-2"
          >
            Notices &amp; Appeals
          </Link>{" "}
          desk.
        </div>
      </section>

      {/* 7. DARK NAVY SECTION: WHY CA-LED & DELIVERABLES */}
      <section className="gst-dark-section relative overflow-hidden py-16 text-white lg:py-20">
        <div className="gst-hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full border border-[#E8C97A]/30 bg-white/5 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C97A]">
              Deliverables &amp; Edge
            </span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-white sm:text-4xl">
              Why <span className="italic font-normal text-[#E8C97A]">CA-led GST</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {WHY_CA_LED.map((item) => (
              <div key={item.num} className="gst-bento-card rounded-2xl p-6 transition duration-300">
                <span className="font-serif text-2xl font-medium text-[#E8C97A]">{item.num}</span>
                <h3 className="mt-3 text-sm font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:p-8">
            <h3 className="mb-5 font-serif text-xl font-medium text-[#E8C97A]">
              What you get in this engagement
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {DELIVERABLES.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-xs text-[#E2E8F0] sm:text-sm">
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. TRANSPARENT PRICING & CTA BANNER */}
      <section className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
        <div className="mb-8 text-center">
          <span className="gst-pill">PRICING</span>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
            Transparent <span className="italic font-normal text-[#B88B2B]">pricing</span>
          </h2>
          <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Government / statutory costs
          </p>
        </div>

        <div className="mx-auto mb-10 max-w-3xl space-y-3 rounded-2xl border border-slate-200 bg-white p-6">
          {PRICING_POINTS.map((pt) => (
            <div key={pt.title} className="flex items-start gap-3">
              <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#15803d]" />
              <p className="text-sm text-slate-700">
                <strong className="text-[#081B36]">{pt.title}</strong> {pt.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="gst-cta-banner rounded-3xl px-7 py-12 text-center text-white shadow-2xl sm:px-12">
          <h3 className="font-serif text-2xl font-medium sm:text-3xl">
            Quoted per <span className="italic font-normal text-[#E8C97A]">engagement</span>
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD5E1]">
            Professional fees depend on number of states/registrations, monthly invoice
            volume, and whether you need annual GSTR-9/9C. You receive a clear written quote
            after a short scoping call — zero hidden charges.
          </p>
          <button
            type="button"
            onClick={() => navigate("/appointment")}
            className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-8 py-3.5 text-sm font-semibold text-[#081B36] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ECC262]"
          >
            Schedule a 15-minute call
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* 9. SPLIT FAQ SECTION */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="gst-pill">FAQ</span>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
                Frequently asked{" "}
                <span className="italic font-normal text-[#B88B2B]">questions</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Clear answers on GST thresholds, GSTR-2B credit, late fees, and e-invoicing.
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
        </div>
      </section>

      {/* 10. DISCLAIMER */}
      <section className="mx-auto max-w-5xl px-6 py-10 lg:px-8">
        <div className="rounded-2xl border border-slate-200 border-l-4 border-l-[#DFB14B] bg-white px-5 py-4 text-xs leading-relaxed text-slate-600">
          <strong className="text-[#081B36]">Disclaimer:</strong> Content on this page is for
          informational purposes only and does not constitute formal legal or tax advice. GST
          thresholds, due dates, and rates are subject to prevailing CGST/SGST/IGST Act
          provisions and CBIC notifications.
        </div>
      </section>
    </div>
  );
}