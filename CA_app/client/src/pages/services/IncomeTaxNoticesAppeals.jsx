import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../style/incomeTaxNotices.css";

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
  { value: "24 Hours", label: "Written Action Plan" },
  { value: "100%", label: "Faceless & ITAT Ready" },
  { value: "Since 2013", label: "Direct Partner Sign-Off" },
];

const JOURNEY_STEPS = [
  {
    step: 1,
    num: "01",
    shortTitle: "Identify the Notice",
    title: "The notice arrives — identify it before you react",
    badge: "Act within printed date",
    description:
      "Most notices are routine. Yours may be an intimation (143(1)), a defective return notice (139(9)), scrutiny (143(2)), inquiry (142(1)), reassessment (148), or demand (156). Each carries a different clock and strategy.",
    bullets: [
      "Verify genuineness via the Document Identification Number (DIN) on the e-Filing portal.",
      "Double-check PAN, assessment year, and quoted section before reading the demand.",
      "Preserve email metadata or envelope — limitation clocks run from service date.",
    ],
    tags: ["143(1) Intimation", "139(9) Defective", "143(2) Scrutiny", "148A / 148", "156 Demand"],
    note: "Never ignore a notice because it looks wrong. An unanswered wrong notice still becomes a valid order.",
  },
  {
    step: 2,
    num: "02",
    shortTitle: "Scrutiny & Reply",
    title: "Replying — scrutiny and inquiry notices",
    badge: "15 – 30 days from receipt",
    description:
      "In faceless assessments, your written submission is your only voice before the Assessing Officer. Every claim must be backed by indexed documentary evidence — bank statements, ledgers, invoices, and reconciliations.",
    bullets: [
      "Map every question in the notice to a specific documentary annexure.",
      "Reconcile figures with Form 26AS, AIS, TIS, and GST returns before uploading.",
      "File responses exclusively through the e-Proceedings tab on incometax.gov.in.",
    ],
    tags: ["Faceless Assessment", "Indexed Annexures", "AIS Reconciliation"],
    note: "Short, evidence-backed replies close matters faster than lengthy emotional explanations.",
  },
  {
    step: 3,
    num: "03",
    shortTitle: "Order & Demand",
    title: "The assessment order — and the demand that follows",
    badge: "30 days from order service",
    description:
      "Once proceedings conclude, the AO passes an order (143(3) / 147) with a Notice of Demand under Section 156. We audit every line for arithmetic errors, ignored replies, or misapplied sections.",
    bullets: [
      "File a Section 154 rectification if the mistake is apparent from the record.",
      "Apply for a stay of demand alongside your appeal to protect bank accounts.",
      "Log procedural lapses (ignored replies or missing DIN) as strong appeal grounds.",
    ],
    tags: ["Sec 143(3) Order", "Sec 156 Demand", "Sec 154 Rectification"],
    note: "Always check the arithmetic first — many demands are simply missed TDS credits or duplicate entries.",
  },
  {
    step: 4,
    num: "04",
    shortTitle: "First Appeal (Form 35)",
    title: "First appeal — Commissioner (Appeals), Form 35",
    badge: "30 days from order",
    description:
      "If the order is legally or factually flawed, file the first statutory appeal in Form 35 before the National Faceless Appeal Centre (CIT(A)) with crisp Grounds of Appeal and Statement of Facts.",
    bullets: [
      "Draft numbered Grounds of Appeal covering both factual and legal flaws.",
      "Prepare a structured Statement of Facts tied to prior e-Proceedings.",
      "Seek admission of additional evidence under Rule 46A where justified.",
    ],
    tags: ["Form 35", "CIT(A) / NFAC", "Rule 46A"],
    note: "Appeal and stay of demand must travel together to prevent coercive recovery.",
  },
  {
    step: 5,
    num: "05",
    shortTitle: "Second Appeal (ITAT)",
    title: "Second appeal — the Tribunal (ITAT)",
    badge: "60 days from CIT(A) order",
    description:
      "Aggrieved by the CIT(A) order? The second appeal lies before the Income Tax Appellate Tribunal (ITAT) using Form 36 — the final fact-finding authority under the Income-tax Act.",
    bullets: [
      "File Form 36 with indexed paper books containing lower-authority records.",
      "Compile binding High Court and Supreme Court precedents supporting your stand.",
      "Coordinate with senior tax counsel for physical or virtual hearings.",
    ],
    tags: ["Form 36", "ITAT", "Indexed Paper Book"],
    note: "Strong paper books make or break tribunal hearings.",
  },
  {
    step: 6,
    num: "06",
    shortTitle: "Penalty Track",
    title: "Penalties — the parallel track",
    badge: "Track notice window",
    description:
      "Penalty proceedings (such as Section 270A for under-reporting/misreporting) run parallel to quantum appeals and require separate replies, stay requests, or immunity applications.",
    bullets: [
      "Request penalty proceedings be kept in abeyance pending quantum appeal.",
      "Evaluate immunity from penalty/prosecution under Section 270AA where eligible.",
      "Maintain one unified calendar across quantum and penalty timelines.",
    ],
    tags: ["Sec 270A", "Sec 270AA Immunity", "Stay Request"],
    note: "Missing a parallel penalty notice can trigger demands even while your main appeal is pending.",
  },
];

const LESSONS = [
  {
    num: "01",
    title: "The calendar wins cases",
    desc: "Most problems come from missed deadlines, not bad facts. Once an appeal time bar expires, condonation is never guaranteed.",
  },
  {
    num: "02",
    title: "Reply to the question, not the fear",
    desc: "Short, factual answers backed by indexed documents beat long emotional letters. Don't volunteer extra data nobody asked for.",
  },
  {
    num: "03",
    title: "Paper beats memory",
    desc: "The officer wasn't in the room when the transaction happened. Clean contracts, ledgers, and bank trails win every time.",
  },
  {
    num: "04",
    title: "Check the arithmetic first",
    desc: "A surprising share of demands are simple mismatches — a TDS credit missed or a figure entered twice. Look before you appeal.",
  },
  {
    num: "05",
    title: "Appeal and stay travel together",
    desc: "A good appeal without a stay application still leaves your bank account open to recovery in the same week.",
  },
  {
    num: "06",
    title: "Never file what you cannot defend",
    desc: "Every return you sign is a statement of fact. What the assessing authority asks two years later is always the line that matters.",
  },
];

const FORMS_TABLE = [
  { form: "143(1)", what: "Intimation after processing your return", time: "30 days to respond to proposed adjustment" },
  { form: "139(9)", what: "Defective return notice", time: "Correct within 15 days" },
  { form: "143(2) / 142(1)", what: "Scrutiny notice & inquiry questionnaire", time: "Per portal deadline (15–30 days)" },
  { form: "148A / 148", what: "Show-cause on escaped income & reassessment", time: "7–30 days to reply to 148A" },
  { form: "154", what: "Notice of rectification", time: "Within 4 years from end of FY of order" },
  { form: "156", what: "Notice of demand to pay tax / interest", time: "Pay or apply for stay within 30 days" },
  { form: "Form 35", what: "First appeal to Commissioner (Appeals)", time: "30 days from service of order" },
  { form: "Form 36", what: "Second appeal to the Tribunal (ITAT)", time: "60 days from CIT(A) order" },
  { form: "270A / 270AA", what: "Penalty proceeding / immunity application", time: "Immunity within 1 month of order" },
];

export default function IncomeTaxNoticesAppeals() {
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
      <header className="itn-modern-hero relative overflow-hidden text-white">
        <div className="itn-hero-grid pointer-events-none absolute inset-0" />
        <div className="itn-glow-orb pointer-events-none absolute -top-24 right-10 h-80 w-80 rounded-full" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-10 pb-24 lg:px-8 lg:pt-12 lg:pb-28">
          {/* Top Breadcrumb + Switcher Row */}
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
              <span className="text-[#E8C97A]">Notices &amp; Appeals</span>
            </nav>

            <div className="inline-flex rounded-full border border-white/15 bg-white/5 p-1 backdrop-blur-md">
              <span className="rounded-full bg-[#DFB14B] px-4 py-1 text-xs font-bold text-[#081B36]">
                Income Tax Notice
              </span>
              <Link
                to="/services?tab=gst"
                className="rounded-full px-4 py-1 text-xs font-semibold text-[#CBD5E1] transition hover:text-white"
              >
                GST Notice
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8C97A]/30 bg-white/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C97A] backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Income-Tax Notices &amp; Appeals
              </div>

              <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                A notice is a process,{" "}
                <span className="block italic font-normal text-[#E8C97A]">
                  not a verdict.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                Every stage has a form, a clock, and a right way to respond. We manage
                replies, stays, orders, and appeals under direct founder sign-off — nothing
                is filed without your written approval.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate("/appointment")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#15803d] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-950/30 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-600"
                >
                  WhatsApp your notice
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#forms-table"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#E8C97A] hover:bg-white/10"
                >
                  Explore Forms &amp; Clocks
                </a>
              </div>
            </div>

            {/* Right Interactive Quick-Check Glass Card */}
            <div className="lg:col-span-5">
              <div className="itn-glass-panel rounded-3xl p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C97A]">
                      Quick Notice Triage
                    </p>
                    <h2 className="mt-1 font-serif text-xl text-white">
                      Got a notice today?
                    </h2>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DFB14B]/20 text-sm font-bold text-[#E8C97A]">
                    DIN
                  </span>
                </div>

                <ul className="mt-5 space-y-3.5 text-sm text-[#E2E8F0]">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[11px] font-bold text-emerald-300">
                      1
                    </span>
                    <span>Send PDF / photo of the notice with portal deadline</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[11px] font-bold text-emerald-300">
                      2
                    </span>
                    <span>We verify DIN, section, PAN &amp; arithmetic same day</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[11px] font-bold text-emerald-300">
                      3
                    </span>
                    <span>Receive written strategy + fixed fee quote within 24 hrs</span>
                  </li>
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["143(1)", "143(2)", "148 / 148A", "Form 35", "Form 36"].map((tag) => (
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

      {/* 2. OVERLAPPING MODERN STATS BAR */}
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

      {/* 3. MODERN SPLIT JOURNEY (Left Stage Selector + Right Active Detail Card) */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="mb-10 text-center">
          <span className="itn-pill">WORKFLOW</span>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
            The journey,{" "}
            <span className="italic font-normal text-[#B88B2B]">stage by stage</span>
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
            Select any stage to see what happens, which forms apply, and what the clock says.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Selector List */}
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
                      isActive
                        ? "bg-[#DFB14B] text-[#081B36]"
                        : "bg-[#EEF3FA] text-[#1B4E96]"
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
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isActive ? "translate-x-0.5 text-[#E8C97A]" : "text-slate-300"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Active Stage Card */}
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

      {/* 4. DARK BENTO GRID: WHAT THIRTEEN YEARS TEACH */}
      <section className="itn-dark-section relative overflow-hidden py-16 text-white lg:py-20">
        <div className="itn-hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full border border-[#E8C97A]/30 bg-white/5 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C97A]">
              Experience Matters
            </span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-white sm:text-4xl">
              What thirteen years of{" "}
              <span className="italic font-normal text-[#E8C97A]">notices teach</span>
            </h2>
            <p className="mt-2 text-sm text-[#CBD5E1]">
              None of this is secret. All of it is regularly ignored.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {LESSONS.map((lesson) => (
              <div
                key={lesson.num}
                className="itn-bento-card rounded-2xl p-6 transition duration-300"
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
            <span className="itn-pill">QUICK REFERENCE</span>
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
              placeholder="Filter form, e.g. 148, Form 35..."
              className="itn-search-input w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-[#081B36] placeholder-slate-400 shadow-xs"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200/90 bg-white shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="bg-[#081B36] text-xs uppercase tracking-wider text-white">
                <th className="w-44 px-6 py-4 font-semibold">Form / Section</th>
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
                    <td className="px-6 py-4 font-bold text-[#081B36]">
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
          Section references are under the Income-tax Act, 1961. Exact due dates can vary
          based on what is printed on your portal notice — always verify the deadline
          displayed in your e-Filing account.
        </p>
      </section>

      {/* 6. MODERN FLOATING DARK CTA BANNER */}
      <section className="mx-auto max-w-5xl px-6 pb-16 lg:px-8">
        <div className="itn-cta-banner relative overflow-hidden rounded-3xl px-7 py-12 text-center text-white shadow-2xl sm:px-12 sm:py-14">
          <div className="itn-hero-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative z-10">
            <h2 className="mx-auto max-w-2xl font-serif text-2xl font-medium leading-snug sm:text-3xl lg:text-[2.1rem]">
              Holding a notice right now?{" "}
              <span className="italic font-normal text-[#E8C97A]">
                First read today, written plan within one working day.
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#CBD5E1]">
              Share the PDF or screenshot with our CA desk — fees are confirmed in writing
              before any response is drafted.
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