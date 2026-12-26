import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../style/nriPropertySale.css";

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

function SearchIcon({ className = "h-4 w-4" }) {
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
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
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
  { value: "Sec 197", label: "Lower / Nil TDS Certificate" },
  { value: "15CA / 15CB", label: "Repatriation Clearance" },
  { value: "USD 1M / FY", label: "NRO Remittance Limit" },
  { value: "Since 2013", label: "Direct Partner Oversight" },
];

const JOURNEY_STEPS = [
  {
    step: 1,
    num: "01",
    shortTitle: "Plan the TDS First",
    title: "Before you list — plan the TDS, not just the price",
    badge: "Start as soon as you have a buyer",
    description:
      "When a buyer purchases property from an NRI, they must deduct TDS under Section 195 on the entire sale consideration — not just the capital gain. Without a Lower TDS Certificate (Form 13), roughly 12.5% to 20%+ (plus surcharge & cess) gets locked up with the tax department until you file a return.",
    bullets: [
      "Compute your exact capital gain and tax liability before signing the Agreement to Sell.",
      "Apply to the Assessing Officer for a Lower / Nil TDS Certificate under Section 197 (Form 13).",
      "Share the certificate copy with the buyer well before registration so they deduct only the approved amount.",
    ],
    tags: ["Sec 195 TDS", "Form 13 / Sec 197", "TRACES"],
    note: "Getting a Lower TDS certificate before closing can save lakhs in blocked cash flow that would otherwise sit with the department for a year.",
  },
  {
    step: 2,
    num: "02",
    shortTitle: "Capital Gains & 2024 Rule",
    title: "Capital gains — the 23 July 2024 rule changes your tax",
    badge: "Holding > 24 months = Long-Term",
    description:
      "For property held more than 24 months, gains are long-term. Under the post-23 July 2024 Budget amendment, the base LTCG rate is 12.5% without indexation (and remember: the 20% with indexation option was restricted to resident individuals/HUFs, not NRIs).",
    bullets: [
      "Audit the original purchase deed, stamp duty, registration charges, and documented improvement costs.",
      "For properties bought before 1 April 2001, obtain a registered valuer's Fair Market Value (FMV) report.",
      "Match the sale consideration against the circle rate / Stamp Duty value to avoid Section 50C adjustments.",
    ],
    tags: ["LTCG 12.5%", "Sec 50C Check", "FMV Report"],
    note: "NRIs cannot claim the 20% with-indexation option on post-23 July 2024 sales — compute both acquisition cost and exemptions cleanly.",
  },
  {
    step: 3,
    num: "03",
    shortTitle: "Closing Day Compliance",
    title: "Closing day — the buyer's compliance is your problem too",
    badge: "Registration Day",
    description:
      "Even after the buyer transfers the net proceeds, your credit depends on the buyer holding an active TAN, depositing the deducted TDS on time, and filing Form 27Q accurately so Form 16A reflects your PAN.",
    bullets: [
      "Confirm the buyer has obtained a valid TAN (not just a PAN-based Form 26QB, which is only for residents).",
      "Verify that the TDS challan matches your PAN, assessment year, and Section 195 code.",
      "Collect the filed Form 27Q acknowledgement and Form 16A TDS certificate promptly after the quarter closes.",
    ],
    tags: ["Buyer TAN", "Form 27Q", "Form 16A"],
    note: "Hold a small confirmation check before handing over final possession — fixing a buyer's wrong 26QB filing later takes months.",
  },
  {
    step: 4,
    num: "04",
    shortTitle: "Exemptions & Clocks",
    title: "Reinvest or pay — the exemption clocks",
    badge: "6 months (54EC) / 2–3 years (54)",
    description:
      "If you want to save capital gains tax legitimately, Section 54 (buying/constructing a residential house in India) and Section 54EC (5-year capital gain bonds up to ₹50 lakh) come with strict statutory clocks.",
    bullets: [
      "Section 54EC: Invest up to ₹50 lakh in REC/PFC/NHAI/IRFC bonds within 6 months of the sale date.",
      "Section 54: Purchase a new residential property in India within 2 years (or construct within 3 years).",
      "Park unutilised gains in a Capital Gains Account Scheme (CGAS) before the ITR due date if not yet invested.",
    ],
    tags: ["Sec 54", "Sec 54EC Bonds", "CGAS"],
    note: "54EC bonds have a strict 6-month window from the date of transfer — missing it by even one day forfeits the exemption.",
  },
  {
    step: 5,
    num: "05",
    shortTitle: "Repatriation (15CA/15CB)",
    title: "Repatriation — moving the proceeds abroad",
    badge: "Up to USD 1 Million per FY (NRO)",
    description:
      "Once net sale proceeds land in your NRO account, you can repatriate up to USD 1 million per financial year abroad after submitting CA-certified Form 15CB, Form 15CA, and your Authorised Dealer bank's FEMA pack.",
    bullets: [
      "Verify the source of original purchase (NRE funds vs NRO / inherited property) to confirm the exact remittance route.",
      "Issue CA-certified Form 15CB confirming nature of remittance and that applicable Indian taxes are paid.",
      "File Form 15CA online and coordinate directly with your bank's forex desk until funds hit your overseas account.",
    ],
    tags: ["Form 15CB", "Form 15CA", "FEMA / USD 1M"],
    note: "Repatriation is paperwork, not anxiety. Once 15CA/15CB and bank declarations match your deed and tax challans, remittances clear smoothly.",
  },
  {
    step: 6,
    num: "06",
    shortTitle: "ITR Filing & Refunds",
    title: "The return — and your refund, if TDS ran heavy",
    badge: "Due 31 July following the FY",
    description:
      "Even if full TDS was deducted or tax was exempted under Section 54/54EC, you must file your Indian Income Tax Return (ITR-2) to report the sale, claim any excess TDS refund, and keep your audit trail airtight for future remittances.",
    bullets: [
      "Report the property sale, cost of acquisition, and exemptions cleanly in Schedule CG of ITR-2.",
      "Reconcile buyer's TDS credit against Form 26AS and AIS before submitting.",
      "Track CPC processing (Sec 143(1)) and refund credit directly to your pre-validated NRO account.",
    ],
    tags: ["ITR-2", "Schedule CG", "TDS Refund"],
    note: "A clean ITR-2 filed on time is the single best defence if a reassessment or high-value AIS query arrives years later.",
  },
];

const LESSONS = [
  {
    num: "01",
    title: "The certificate beats the refund",
    desc: "A Section 197 Lower TDS certificate takes 3–5 weeks to get. Waiting for an ITR refund instead can lock up crores for a year.",
  },
  {
    num: "02",
    title: "Gross, not gain",
    desc: "By default, buyers deduct TDS on the full sale value — not your profit. That single rule makes pre-sale planning essential.",
  },
  {
    num: "03",
    title: "The buyer's error is yours",
    desc: "If the buyer uses Form 26QB instead of TAN-based Form 27Q, your TDS credit won't reflect properly until rectified.",
  },
  {
    num: "04",
    title: "Deeds decide dates",
    desc: "For the 23 July 2024 rule and 24-month holding period, the registered deed date — not the token or payment date — governs.",
  },
  {
    num: "05",
    title: "Exemptions run on clocks",
    desc: "54EC gives 6 months; CGAS has the ITR due date. One missed deadline costs the entire exemption permanently.",
  },
  {
    num: "06",
    title: "Repatriation is paperwork, not anxiety",
    desc: "Clean 15CA/15CB, sale deed, purchase proof, and paid tax challans move NRO funds home without bank back-and-forth.",
  },
];

const FORMS_TABLE = [
  { form: "Sec 195", what: "TDS deduction rule for payments to NRIs (property sale)", time: "Deducted on closing / payment date" },
  { form: "Form 13 (Sec 197)", what: "Application for Lower / Nil TDS Certificate on TRACES", time: "Apply 4–6 weeks before registration" },
  { form: "TAN + Form 27Q", what: "Buyer's quarterly TDS return for NRI property purchase", time: "Filed quarterly after deduction" },
  { form: "Form 16A", what: "TDS certificate issued by buyer to NRI seller", time: "15 days from Form 27Q due date" },
  { form: "Sec 54 / 54EC", what: "Capital gains exemption (new house / REC-PFC bonds)", time: "6 months (54EC) / 2–3 yrs (54)" },
  { form: "Form 15CA / 15CB", what: "CA certificate & online declaration for NRO remittance", time: "Before initiating bank transfer" },
  { form: "ITR-2 (Schedule CG)", what: "Annual return reporting sale & claiming TDS refund", time: "31 July following the financial year" },
];

const FAQS = [
  {
    q: "How long is a property held to count as long-term for an NRI?",
    a: "Immovable property held for more than 24 months from the date of acquisition is classified as a long-term capital asset. Held for 24 months or less, it is short-term and taxed at applicable slab rates.",
  },
  {
    q: "Can the TDS really be reduced before the sale?",
    a: "Yes. By applying online in Form 13 under Section 197 before registration, the Assessing Officer reviews your actual capital gain and issues a Lower or Nil TDS Certificate so the buyer deducts tax only on the gain — not the entire sale value.",
  },
  {
    q: "My buyer wants to deduct 20%+ on the full sale price — is that right?",
    a: "Without a Section 197 Lower TDS Certificate, the buyer is legally required to deduct TDS under Section 195 on the entire sale consideration. Applying for Form 13 is the lawful way to bring that down to your actual tax liability.",
  },
  {
    q: "How much can I repatriate after selling property in India?",
    a: "Under FEMA / RBI rules, NRIs and OCIs can repatriate up to USD 1 million per financial year from their NRO account (including proceeds from inherited or NRO-funded property) using Form 15CA/15CB and bank declarations.",
  },
  {
    q: "The property is held jointly with a resident spouse/relative. What changes?",
    a: "TDS rules apply separately to each co-owner's share: the NRI co-owner's share requires Section 195 / TAN / Form 27Q (or a Form 13 certificate), while the resident co-owner's share follows standard 1% TDS under Section 194-IA (if value exceeds ₹50 lakh).",
  },
];

export default function NriPropertySale() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(1);
  const [formSearch, setFormSearch] = useState("");
  const [openFaq, setOpenFaq] = useState(0);

  const currentStage = JOURNEY_STEPS.find((s) => s.step === activeStep) || JOURNEY_STEPS[0];

  const filteredForms = useMemo(() => {
    const q = formSearch.trim().toLowerCase();
    if (!q) return FORMS_TABLE;
    return FORMS_TABLE.filter(
      (row) =>
        row.form.toLowerCase().includes(q) ||
        row.what.toLowerCase().includes(q) ||
        row.time.toLowerCase().includes(q)
    );
  }, [formSearch]);

  return (
    <div className="min-h-screen bg-[#F5F7FB] font-sans text-[#0E2442] antialiased">
      {/* 1. MODERN SPLIT HERO */}
      <header className="np-modern-hero relative overflow-hidden text-white">
        <div className="np-hero-grid pointer-events-none absolute inset-0" />
        <div className="np-glow-orb pointer-events-none absolute -top-24 right-10 h-80 w-80 rounded-full" />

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
            <span className="text-[#E8C97A]">NRI Property Sale &amp; Repatriation</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8C97A]/30 bg-white/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C97A] backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                NRI Property Sale &amp; Repatriation
              </div>

              <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                Sell the property.{" "}
                <span className="block italic font-normal text-[#E8C97A]">
                  Bring the money home, lawfully.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                Capital gains, lower-TDS certificates (Sec 197), buyer compliance (27Q),
                exemptions, and Form 15CA/15CB repatriation — one end-to-end engagement
                coordinated remotely from Mumbai.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate("/appointment")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#15803d] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-950/30 transition hover:-translate-y-0.5 hover:bg-emerald-600"
                >
                  WhatsApp the details
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#forms-table"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#E8C97A] hover:bg-white/10"
                >
                  See Forms &amp; Clocks
                </a>
              </div>
            </div>

            {/* Right Glassmorphic Quick Triage Panel */}
            <div className="lg:col-span-5">
              <div className="np-glass-panel rounded-3xl p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C97A]">
                      Pre-Sale Checklist
                    </p>
                    <h2 className="mt-1 font-serif text-xl text-white">
                      Before you sign the deed
                    </h2>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DFB14B]/20 text-xs font-bold text-[#E8C97A]">
                    197
                  </span>
                </div>

                <ul className="mt-5 space-y-3.5 text-sm text-[#E2E8F0]">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[11px] font-bold text-emerald-300">
                      1
                    </span>
                    <span>Share purchase deed, sale value &amp; buyer details</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[11px] font-bold text-emerald-300">
                      2
                    </span>
                    <span>We compute exact gain &amp; apply for Form 13 Lower TDS</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[11px] font-bold text-emerald-300">
                      3
                    </span>
                    <span>Clear Form 15CA/15CB repatriation up to USD 1M/FY</span>
                  </li>
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["Sec 195", "Form 13", "Form 27Q", "Sec 54EC", "15CA / 15CB"].map((tag) => (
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

      {/* 3. MODERN SPLIT JOURNEY (Left Stage Selector + Right Detail Card) */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="mb-10 text-center">
          <span className="np-pill">WORKFLOW</span>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
            The journey,{" "}
            <span className="italic font-normal text-[#B88B2B]">stage by stage</span>
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
            Select any stage to see what happens, which forms apply, and what the clock says.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-4">
            {JOURNEY_STEPS.map((item) => {
              const isActive = activeStep === item.step;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(item.step)}
                  className={`flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition-all ${
                    isActive
                      ? "border-[#081B36] bg-[#081B36] text-white shadow-lg shadow-[#081B36]/15"
                      : "border-slate-200/90 bg-white text-[#0E2442] hover:border-[#DFB14B] hover:bg-[#FDFBF5]"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-serif text-sm font-semibold ${
                      isActive ? "bg-[#DFB14B] text-[#081B36]" : "bg-[#EEF3FA] text-[#1B4E96]"
                    }`}
                  >
                    {item.num}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{item.shortTitle}</p>
                    <p
                      className={`truncate text-[11px] ${
                        isActive ? "text-[#E8C97A]" : "text-slate-500"
                      }`}
                    >
                      {item.badge}
                    </p>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? "text-[#E8C97A]" : "text-slate-300"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            <div className="h-full rounded-3xl border border-slate-200/90 bg-white p-7 shadow-[0_18px_45px_rgba(8,27,54,0.06)] sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
                <span className="rounded-full bg-[#EEF3FA] px-3.5 py-1 text-xs font-bold text-[#1B4E96]">
                  Stage {currentStage.num}
                </span>
                <span className="rounded-full bg-[#FDFBF5] px-3.5 py-1 text-xs font-semibold text-[#B88B2B] ring-1 ring-[#DFB14B]/40">
                  {currentStage.badge}
                </span>
              </div>

              <h3 className="mt-5 font-serif text-2xl font-medium text-[#081B36] sm:text-3xl">
                {currentStage.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15.5px]">
                {currentStage.description}
              </p>

              <ul className="mt-6 space-y-3">
                {currentStage.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 rounded-xl border border-slate-100 bg-[#F8FAFC] p-3.5 text-sm text-slate-700"
                  >
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#15803d]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {currentStage.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-[#081B36]/5 px-3 py-1.5 text-xs font-semibold text-[#081B36]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#DFB14B]/35 border-l-4 border-l-[#DFB14B] bg-[#FDFBF5] p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
                <strong className="uppercase tracking-wider text-[#B88B2B]">
                  From practice:
                </strong>{" "}
                {currentStage.note}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DARK NAVY BENTO GRID: WHAT NRI PROPERTY FILES TEACH */}
      <section className="np-dark-section relative overflow-hidden py-16 text-white lg:py-20">
        <div className="np-hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full border border-[#E8C97A]/30 bg-white/5 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C97A]">
              Cross-Border Experience
            </span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-white sm:text-4xl">
              What NRI property{" "}
              <span className="italic font-normal text-[#E8C97A]">files teach</span>
            </h2>
            <p className="mt-2 text-sm text-[#CBD5E1]">
              The patterns repeat. The preparation is the advantage.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {LESSONS.map((lesson) => (
              <div
                key={lesson.num}
                className="np-bento-card rounded-2xl p-6 transition duration-300"
              >
                <span className="font-serif text-3xl font-medium text-[#E8C97A]">
                  {lesson.num}
                </span>
                <h3 className="mt-3 text-base font-bold text-white">{lesson.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">{lesson.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SEARCHABLE FORMS & CLOCKS TABLE */}
      <section id="forms-table" className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="np-pill">QUICK REFERENCE</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              The forms,{" "}
              <span className="italic font-normal text-[#B88B2B]">in one table</span>
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={formSearch}
              onChange={(e) => setFormSearch(e.target.value)}
              placeholder="Filter form, e.g. 197, 15CB, 27Q..."
              className="np-search-input w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-[#081B36] placeholder-slate-400 shadow-xs"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200/90 bg-white shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="bg-[#081B36] text-xs uppercase tracking-wider text-white">
                <th className="w-48 px-6 py-4 font-semibold">Form / Section</th>
                <th className="px-6 py-4 font-semibold">What it is</th>
                <th className="w-72 px-6 py-4 font-semibold">The clock</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredForms.length === 0 ? (
                <tr>
                  <td colSpan="3" className="px-6 py-8 text-center text-slate-500">
                    No matching forms found for &ldquo;{formSearch}&rdquo;.
                  </td>
                </tr>
              ) : (
                filteredForms.map((row, idx) => (
                  <tr
                    key={row.form}
                    className={`transition-colors hover:bg-[#F0F5FC] ${
                      idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"
                    }`}
                  >
                    <td className="px-6 py-4">
                      <span className="rounded-lg bg-[#EEF3FA] px-2.5 py-1 text-xs font-bold text-[#1B4E96]">
                        {row.form}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-700">{row.what}</td>
                    <td className="px-6 py-4 font-medium text-slate-600">{row.time}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. WORK IT OUT YOURSELF FIRST */}
      <section className="mx-auto max-w-6xl px-6 pb-8 lg:px-8">
        <h2 className="mb-5 font-serif text-2xl font-medium text-[#081B36] sm:text-3xl">
          Work it out <span className="italic font-normal text-[#B88B2B]">yourself first</span>
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Link
            to="/resources/research"
            className="np-card flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6"
          >
            <div>
              <h3 className="text-base font-bold text-[#081B36]">
                NRI Property Sale — TDS &amp; Gain Guide
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Understand Section 195 vs Lower TDS Certificate (Form 13) math.
              </p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-[#B88B2B]" />
          </Link>

          <Link
            to="/service/nri-income-tax-compliance"
            className="np-card flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6"
          >
            <div>
              <h3 className="text-base font-bold text-[#081B36]">
                NRI Income Tax &amp; DTAA Filing
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Annual ITR-2 filing, Form 67, and Schedule FA compliance.
              </p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-[#B88B2B]" />
          </Link>
        </div>
      </section>

      {/* 7. STRAIGHT ANSWERS (FAQ) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="np-pill">FAQ</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              Straight <span className="italic font-normal text-[#B88B2B]">answers</span>
            </h2>
          </div>

          <div className="space-y-3">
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

      {/* 8. BOTTOM CTA BANNER */}
      <section className="mx-auto max-w-5xl px-6 py-14 lg:px-8">
        <div className="np-cta-banner relative overflow-hidden rounded-3xl px-7 py-12 text-center text-white shadow-2xl sm:px-12">
          <div className="np-hero-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative z-10">
            <h2 className="mx-auto max-w-2xl font-serif text-2xl font-medium leading-snug sm:text-3xl">
              Thinking of selling?{" "}
              <span className="italic font-normal text-[#E8C97A]">
                The best time to call is before you list.
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#CBD5E1]">
              Share your property details and timeline — we&apos;ll map out the exact tax,
              Form 13 Lower TDS strategy, and repatriation steps in writing.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => navigate("/appointment")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#15803d] px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-600"
              >
                WhatsApp for details
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-[#E8C97A] hover:bg-white/10"
              >
                Contact Office
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}