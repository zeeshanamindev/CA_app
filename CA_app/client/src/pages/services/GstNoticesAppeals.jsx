import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../style/gstNoticesAppeals.css";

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
  { value: "Same Day", label: "First Notice Read" },
  { value: "24 Hours", label: "Written Strategy" },
  { value: "100%", label: "Portal & GSTAT Ready" },
  { value: "Since 2013", label: "Direct Partner Sign-Off" },
];

const JOURNEY_STEPS = [
  {
    step: 1,
    num: "01",
    shortTitle: "Read the Form Number",
    title: "The notice arrives — read the form number first",
    badge: "Act within the date printed on the notice",
    description:
      "GST notices announce themselves by form number, and the form defines the clock: ASMT-10 is a scrutiny notice asking for explanation of mismatches, DRC-01A is a pre-notice intimation, DRC-01 is the show-cause notice (now under section 74A for FY 2024–25 onwards), and REG-17 / RFD-08 cover registration or refund objections.",
    bullets: [
      "Look up the notice on the GST portal under Services > User Services > View Notices and Orders — never rely on a forwarded screenshot alone.",
      "Check the GSTIN, the tax period, and the exact section quoted (73 vs 74 vs 74A) — these govern limitation periods and penalty exposure.",
      "Save the date of service: portal notices trigger the clock from uploading on the common portal.",
    ],
    tags: ["ASMT-10", "GSTR-3A", "DRC-01A", "DRC-01 (Sec 73/74/74A)", "REG-17", "RFD-08"],
    note: "The section number changes everything. A Section 73 case is about error or oversight; a Section 74 notice is an allegation of fraud. The same facts fight very differently under each.",
  },
  {
    step: 2,
    num: "02",
    shortTitle: "Replying & Submissions",
    title: "Replying — scrutiny, intimations and show-cause",
    badge: "ASMT-11 / DRC-06 — 15 to 30 days",
    description:
      "Your reply is built around three-way reconciliation: GSTR-1 vs GSTR-3B vs GSTR-2B vs audited books of accounts. Every claim is backed by invoices, e-way bills, bank proofs, and legal precedents.",
    bullets: [
      "File ASMT-11 for scrutiny notices and DRC-06 for show-cause replies directly on the portal.",
      "Always request an opportunity of personal hearing before any adverse order can be passed.",
      "Use DRC-03 to settle any undisputed tax voluntarily and save penalty exposure.",
    ],
    tags: ["ASMT-11", "DRC-06", "DRC-03", "Personal Hearing"],
    note: "Reply cleanly on facts and arithmetic first — officers drop a large share of automated mismatches once reconciled.",
  },
  {
    step: 3,
    num: "03",
    shortTitle: "The Order & Demand",
    title: "The order — and the demand behind it",
    badge: "DRC-07 issued — watch 3-month window",
    description:
      "After the hearing, the adjudicating officer issues a speaking order accompanied by a summary of demand in Form DRC-07. We audit every line for unconsidered replies, interest calculation errors, and penalty misapplication.",
    bullets: [
      "Verify whether the final order travels beyond the scope of the show-cause notice.",
      "Recompute interest strictly on net cash liability where applicable.",
      "Calendar the 3-month limitation clock for filing the first appeal immediately.",
    ],
    tags: ["DRC-07", "Sec 73 / 74 / 74A", "Interest Audit"],
    note: "A demand stays enforceable after 3 months unless appealed with the statutory pre-deposit.",
  },
  {
    step: 4,
    num: "04",
    shortTitle: "First Appeal (APL-01)",
    title: "First appeal — APL-01 with pre-deposit",
    badge: "3 months + 1 month condonable",
    description:
      "Aggrieved by an adjudication order? File the first appeal online in Form APL-01 before the Appellate Authority with the mandatory statutory pre-deposit on the disputed tax.",
    bullets: [
      "Draft crisp Grounds of Appeal and Statement of Facts tied to prior submissions.",
      "Pay the undisputed tax in full plus the statutory pre-deposit on disputed tax (which stays recovery).",
      "Represent at the appellate hearing with structured written submissions.",
    ],
    tags: ["APL-01", "Pre-Deposit Stay", "Appellate Authority"],
    note: "Once APL-01 is filed with valid pre-deposit, recovery of the balance disputed demand is automatically stayed.",
  },
  {
    step: 5,
    num: "05",
    shortTitle: "Second Appeal (GSTAT)",
    title: "Second appeal — the GST Appellate Tribunal",
    badge: "Within the notified Tribunal window",
    description:
      "Appeals against Appellate Authority orders lie before the GST Appellate Tribunal (GSTAT) in Form APL-05, backed by an additional pre-deposit and indexed paper books.",
    bullets: [
      "Compile complete indexed paper books of all notices, replies, and lower orders.",
      "Coordinate representation before the State/Principal Bench of GSTAT.",
      "Ensure limitation timelines are strictly preserved per CBIC notifications.",
    ],
    tags: ["APL-05", "GSTAT", "Paper Book"],
    note: "GSTAT is the final fact-finding forum — clean paper books and reconciled ledgers are decisive.",
  },
  {
    step: 6,
    num: "06",
    shortTitle: "Registration & Refunds",
    title: "Registration, refunds and the side-tracks",
    badge: "REG-18 / RFD-09 — 7 to 15 days",
    description:
      "Suspended or cancelled GSTIN (REG-17 / REG-19) or rejected refund claims (RFD-08) can freeze business billing and working capital. We handle restoration and refund appeals on priority.",
    bullets: [
      "File REG-18 reply or REG-21 revocation application to restore active GSTIN quickly.",
      "Reply to RFD-08 show-cause notices with export/LUT/BRC proofs to unlock blocked refunds.",
      "Address e-way bill detention notices (MOV-07 / MOV-09) urgently.",
    ],
    tags: ["REG-17 / 18", "REG-21 Revocation", "RFD-08 / 09"],
    note: "Protect the registration first — a suspended GSTIN blocks your own billing and your customers' ITC.",
  },
];

const LESSONS = [
  {
    num: "01",
    title: "Reconcile monthly, dispute never",
    desc: "Between GSTR-1, GSTR-3B, and GSTR-2B, most GST notices start as a simple mismatch caught too late.",
  },
  {
    num: "02",
    title: "The section number is the strategy",
    desc: "Section 73 can be settled with low/zero penalty; Section 74 alleges fraud. Knowing which one applies changes everything.",
  },
  {
    num: "03",
    title: "Take the hearing",
    desc: "A personal hearing is not a formality. An officer who reads a concise brief in front of you decides differently than one who skims a portal PDF.",
  },
  {
    num: "04",
    title: "Pay the undisputed, fight the rest",
    desc: "DRC-03 lets you clear genuinely owed tax early, stops interest, and shows good faith while you contest the rest.",
  },
  {
    num: "05",
    title: "Recompute the interest",
    desc: "Notices frequently misstate interest dates and base amounts. Verify every calculation before accepting any demand.",
  },
  {
    num: "06",
    title: "Protect the registration first",
    desc: "Demands take years to recover; a suspended GSTIN halts your billing and your customers' input tax credit immediately.",
  },
];

const FORMS_TABLE = [
  { form: "ASMT-10 / ASMT-11", what: "Scrutiny notice and your reply", time: "Usually 30 days to reply to mismatch" },
  { form: "GSTR-3A", what: "Notice to a non-filer", time: "File pending returns within 15 days" },
  { form: "DRC-01A", what: "Pre-show-cause intimation", time: "Respond before formal SCN is issued" },
  { form: "DRC-01 / DRC-06", what: "Show-cause notice (u/s 73, 74, or 74A) & reply", time: "As stated in notice (usually 30 days)" },
  { form: "DRC-03", what: "Voluntary tax payment challan", time: "Any time before or during adjudication" },
  { form: "DRC-07", what: "Summary of the demand order", time: "Demand enforceable if unpaid after 3 months" },
  { form: "APL-01", what: "First appeal to Appellate Authority", time: "3 months from order (+1 month condonable)" },
  { form: "APL-05", what: "Second appeal to GSTAT", time: "Per notified Tribunal limitation window" },
  { form: "REG-17 / REG-18", what: "Registration cancellation notice & reply", time: "Reply within 7 working days" },
  { form: "RFD-08 / RFD-09", what: "Refund rejection notice & reply", time: "Reply within 15 days" },
];

export default function GstNoticesAppeals() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(1);
  const [formSearch, setFormSearch] = useState("");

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
      <header className="gn-modern-hero relative overflow-hidden text-white">
        <div className="gn-hero-grid pointer-events-none absolute inset-0" />
        <div className="gn-glow-orb pointer-events-none absolute -top-24 right-10 h-80 w-80 rounded-full" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-10 pb-24 lg:px-8 lg:pt-12 lg:pb-28">
          {/* Top Breadcrumb + Notice Switcher */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-medium text-[#CBD5E1]"
            >
              <Link to="/" className="transition hover:text-[#E8C97A]">
                Home
              </Link>
              <span className="text-[#DFB14B]">/</span>
              <Link to="/services" className="transition hover:text-[#E8C97A]">
                Services
              </Link>
              <span className="text-[#DFB14B]">/</span>
              <span className="text-[#E8C97A]">GST Notices &amp; Appeals</span>
            </nav>

            <div className="inline-flex rounded-full border border-white/15 bg-white/5 p-1 backdrop-blur-md">
              <Link
                to="/service/income-tax-notices-and-appeals"
                className="rounded-full px-4 py-1 text-xs font-semibold text-[#CBD5E1] transition hover:text-white"
              >
                Income Tax Notice
              </Link>
              <span className="rounded-full bg-[#DFB14B] px-4 py-1 text-xs font-bold text-[#081B36]">
                GST Notice
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8C97A]/30 bg-white/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C97A] backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                GST Notices &amp; Appeals
              </div>

              <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                GST notices run on forms and clocks.{" "}
                <span className="block italic font-normal text-[#E8C97A]">
                  We know both.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                From a scrutiny intimation (ASMT-10) to the Appellate Tribunal (GSTAT),
                every stage has a form number, a deadline, and a right way to respond. All
                of it runs under the founder&apos;s personal sign-off.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate("/appointment")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#15803d] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-950/30 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-600"
                >
                  WhatsApp your notice now
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#forms-table"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#E8C97A] hover:bg-white/10"
                >
                  View Forms &amp; Clocks
                </a>
              </div>
            </div>

            {/* Right Glassmorphic Triage Panel */}
            <div className="lg:col-span-5">
              <div className="gn-glass-panel rounded-3xl p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C97A]">
                      Quick GST Triage
                    </p>
                    <h2 className="mt-1 font-serif text-xl text-white">
                      Holding a notice today?
                    </h2>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DFB14B]/20 text-xs font-bold text-[#E8C97A]">
                    DRC
                  </span>
                </div>

                <ul className="mt-5 space-y-3.5 text-sm text-[#E2E8F0]">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[11px] font-bold text-emerald-300">
                      1
                    </span>
                    <span>Send the portal notice PDF with GSTIN &amp; due date</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[11px] font-bold text-emerald-300">
                      2
                    </span>
                    <span>We check section (73 / 74 / 74A) &amp; 2B reconciliation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[11px] font-bold text-emerald-300">
                      3
                    </span>
                    <span>Receive written plan + fixed fee quote within 24 hours</span>
                  </li>
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["ASMT-10", "DRC-01", "DRC-07", "APL-01", "REG-17"].map((tag) => (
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

      {/* 2. OVERLAPPING STATS STRIP */}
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

      {/* 3. MODERN SPLIT JOURNEY */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="mb-10 text-center">
          <span className="gn-pill">WORKFLOW</span>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
            The journey,{" "}
            <span className="italic font-normal text-[#B88B2B]">stage by stage</span>
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
            Select any stage to see what happens, which forms apply, and what the clock says.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Selector */}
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
                    <p className={`truncate text-[11px] ${isActive ? "text-[#E8C97A]" : "text-slate-500"}`}>
                      {item.badge}
                    </p>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isActive ? "translate-x-0.5 text-[#E8C97A]" : "text-slate-300"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Active Detail Card */}
          <div className="lg:col-span-8">
            <div className="h-full rounded-3xl border border-slate-200/90 bg-white p-7 shadow-[0_18px_45px_rgba(8,27,54,0.06)] sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF3FA] px-3.5 py-1 text-xs font-bold text-[#1B4E96]">
                  Stage {currentStage.num}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDFBF5] px-3.5 py-1 text-xs font-semibold text-[#B88B2B] ring-1 ring-[#DFB14B]/40">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#DFB14B]" />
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

      {/* 4. DARK NAVY BENTO GRID: WHAT GST DISPUTES TEACH */}
      <section className="gn-dark-section relative overflow-hidden py-16 text-white lg:py-20">
        <div className="gn-hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full border border-[#E8C97A]/30 bg-white/5 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C97A]">
              Experience Matters
            </span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-white sm:text-4xl">
              What GST{" "}
              <span className="italic font-normal text-[#E8C97A]">disputes teach</span>
            </h2>
            <p className="mt-2 text-sm text-[#CBD5E1]">
              The patterns repeat. The preparation is the advantage.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {LESSONS.map((lesson) => (
              <div
                key={lesson.num}
                className="gn-bento-card rounded-2xl p-6 transition duration-300"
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
            <span className="gn-pill">QUICK REFERENCE</span>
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
              placeholder="Filter form, e.g. DRC-01, APL-01..."
              className="gn-search-input w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-[#081B36] placeholder-slate-400 shadow-xs"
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

        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          Form references and timelines are under the CGST/SGST/IGST Acts. Exact due dates
          may vary based on the portal notice or CBIC notifications — always verify the
          deadline shown on your GST portal.
        </p>
      </section>

      {/* 6. BOTTOM CTA BANNER */}
      <section className="mx-auto max-w-5xl px-6 pb-16 lg:px-8">
        <div className="gn-cta-banner relative overflow-hidden rounded-3xl px-7 py-12 text-center text-white shadow-2xl sm:px-12 sm:py-14">
          <div className="gn-hero-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative z-10">
            <h2 className="mx-auto max-w-2xl font-serif text-2xl font-medium leading-snug sm:text-3xl lg:text-[2.1rem]">
              Holding a GST notice right now?{" "}
              <span className="italic font-normal text-[#E8C97A]">
                First read today, written way forward within one working day.
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#CBD5E1]">
              Share the portal PDF or screenshot — fees are confirmed in writing before any
              response is drafted.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => navigate("/appointment")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#15803d] px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-600"
              >
                WhatsApp the notice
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