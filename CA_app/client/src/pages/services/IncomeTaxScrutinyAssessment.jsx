import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Founder from "../../assets/images/ca_Vijay.jpg";
import "../../style/scrutinyAssessment.css";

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

const TRUST_STATS = [
  { value: "Sec 143(2)", label: "Scrutiny Selection" },
  { value: "100%", label: "Faceless Assessment" },
  { value: "Same Day", label: "First Notice Read" },
  { value: "Since 2013", label: "ICAI Reg. CA Firm" },
];

const FOR_YOU_ITEMS = [
  {
    title: "Notice u/s 143(2)",
    desc: "Your return has been selected for detailed scrutiny. You need a calm, structured response before the deadline.",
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
    title: "Notice u/s 142(1)",
    desc: "The officer has asked for specific books, bank statements, or reconciliations. Every document must align.",
    icon: (
      <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
  },
  {
    title: "143(1) Adjustment",
    desc: "Intimation showing a mismatch or demand on TDS, deductions, or income that needs a quick rectification.",
    icon: (
      <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: "High-Value Transactions",
    desc: "Cash deposits, property purchases, or share trades flagged in AIS / SFT requiring clean source trails.",
    icon: (
      <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    title: "Foreign Income & Assets",
    desc: "Overseas bank accounts, RSUs/ESOPs, or Schedule FA disclosures flagged during risk verification.",
    icon: (
      <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    title: "Reassessment Risk (148)",
    desc: "Show-cause notice under 148A or reassessment under 148 for past years needing strong legal objections.",
    icon: (
      <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
        <path d="M12 9v4M12 17h.01" />
      </svg>
    ),
  },
];

const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "Read the notice",
    subtitle: "Verify DIN, section & scope",
    detail:
      "We verify the Document Identification Number (DIN), quoted section, assessment year, and exact questions asked — and confirm the hard portal deadline before anything else.",
  },
  {
    num: "02",
    title: "Build the evidence",
    subtitle: "Indexed documentary trail",
    detail:
      "We assemble ledgers, bank statements, contracts, TDS certificates, and AIS/26AS reconciliations mapped cleanly to each numbered query in the notice.",
  },
  {
    num: "03",
    title: "Draft & file response",
    subtitle: "Zero fluff, only facts",
    detail:
      "We draft a sharp, factual reply citing applicable provisions and precedents, share it for your sign-off, and upload it on the e-Proceedings portal with indexed annexures.",
  },
  {
    num: "04",
    title: "Track follow-up notices",
    subtitle: "Stay ahead of 142(1) / SCN",
    detail:
      "Every subsequent questionnaire or show-cause notice is tracked closely, replied to within the portal clock, and reconciled against prior submissions.",
  },
  {
    num: "05",
    title: "Video hearing",
    subtitle: "Faceless VC representation",
    detail:
      "If a personal hearing is granted over video conferencing, we attend alongside you with a crisp written brief and summary of key documentary proofs.",
  },
  {
    num: "06",
    title: "Order & next steps",
    subtitle: "143(3), 154 or Appeal",
    detail:
      "We review the final assessment order line-by-line. If additions are unjustified, we immediately advise on rectification (154) or first appeal (Form 35).",
  },
];

const NOTICE_MATRIX = [
  {
    section: "143(1)",
    what: "Intimation after processing",
    meaning: "Automated check of your return; may flag TDS mismatches or arithmetic adjustments.",
  },
  {
    section: "143(2)",
    what: "Selection for scrutiny",
    meaning: "Your return is selected for detailed faceless assessment; questionnaire follows.",
  },
  {
    section: "142(1)",
    what: "Inquiry notice for information",
    meaning: "The officer wants specific books of account, reconciliations, or bank statements.",
  },
  {
    section: "148A / 148",
    what: "Reassessment notice",
    meaning: "Show-cause alleging escaped income for a past year; requires strong factual & legal reply.",
  },
];

const DELIVERABLES = [
  "Full review of notice & DIN verification",
  "Reconciliation with AIS, TIS & Form 26AS",
  "Written reply & indexed annexures filed",
  "Show-cause & draft order response",
  "Faceless video hearing representation",
  "Final Section 143(3) order audit",
  "Rectification (Sec 154) filing if needed",
  "Form 35 appeal roadmap if adverse",
];

const WHY_CA_LED = [
  {
    num: "01",
    title: "Evidence-first, not templates",
    desc: "Every reply is built from your actual bank statements, contracts, and ledgers — mapped to each query.",
  },
  {
    num: "02",
    title: "We argue the assessment, not just file it",
    desc: "Including faceless video hearings and concise written briefs before the final order is passed.",
  },
  {
    num: "03",
    title: "One firm from notice to appeal",
    desc: "The team that handles your assessment is the same team ready to prepare your appeal if needed.",
  },
  {
    num: "04",
    title: "A registered CA firm since 2013",
    desc: "FRN 136869W — direct partner oversight from our Andheri East, Mumbai office for clients globally.",
  },
];

const FAQS = [
  {
    q: "I received a notice under Section 143(2). What does it mean?",
    a: "It means your return has been selected for detailed scrutiny assessment to verify the accuracy of income, deductions, or transactions reported. It is a verification process, not an automatic penalty or demand.",
  },
  {
    q: "What is the difference between 143(1), 143(2), and 142(1)?",
    a: "143(1) is an automated processing intimation. 143(2) is the formal notice initiating detailed scrutiny. 142(1) is a specific inquiry notice asking for documents, explanations, or books of account.",
  },
  {
    q: "Do I have to attend the Income Tax office physically?",
    a: "No. Most scrutiny assessments are conducted 100% online under the Faceless Assessment Scheme via the e-Proceedings tab on incometax.gov.in.",
  },
  {
    q: "What happens if I miss the response deadline?",
    a: "Missing a portal deadline can lead to an ex-parte best-judgment assessment order under Section 144, along with interest, heavy demands, and penalty proceedings under Section 270A.",
  },
  {
    q: "My bank deposits or SFT don't match my return. Is that a problem?",
    a: "Not necessarily, provided the transactions are genuine and backed by proper documentation (e.g., loans, transfers between own accounts, or previously taxed funds). Proper reconciliation usually resolves it.",
  },
  {
    q: "How long does a scrutiny assessment take?",
    a: "Timelines vary by assessment year and statutory limitation under Section 153, typically concluding within 9 to 12 months from the end of the relevant assessment year.",
  },
  {
    q: "The assessment order added things I don't agree with. What now?",
    a: "You can file a rectification application under Section 154 for apparent mistakes, or file a first appeal in Form 35 before the CIT(A) within 30 days of order service.",
  },
  {
    q: "Can you handle past years and reassessment notices too?",
    a: "Yes. We manage show-cause notices under Section 148A, reassessment notices under Section 148, and legacy proceedings across multiple assessment years.",
  },
];

export default function IncomeTaxScrutinyAssessment() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState("01");
  const [openFaq, setOpenFaq] = useState(0);

  const currentStep = WORKFLOW_STEPS.find((s) => s.num === activeStep) || WORKFLOW_STEPS[0];

  return (
    <div className="min-h-screen bg-[#F5F7FB] font-sans text-[#0E2442] antialiased">
      {/* 1. MODERN SPLIT HERO */}
      <header className="scr-hero-bg relative overflow-hidden text-white">
        <div className="scr-hero-grid pointer-events-none absolute inset-0" />
        <div className="scr-glow-orb pointer-events-none absolute -top-24 right-10 h-80 w-80 rounded-full" />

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
            <span className="text-[#E8C97A]">Scrutiny Assessment</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8C97A]/30 bg-white/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C97A] backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Tax Litigation &amp; Representation
              </div>

              <h1 className="font-serif text-4xl font-medium leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.3rem]">
                Income-tax scrutiny notice (143(2))?{" "}
                <span className="block italic font-normal text-[#E8C97A]">
                  Reply on the merits, on time.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                A scrutiny notice is a question, not a verdict. Answered properly with indexed
                evidence, most additions fall away. We run the entire faceless assessment — from
                first notice to final order.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate("/appointment")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-7 py-3.5 text-sm font-semibold text-[#081B36] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ECC262]"
                >
                  Send Notice &amp; Book Call
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#notice-matrix"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#E8C97A] hover:bg-white/10"
                >
                  Which Notice Did You Get?
                </a>
              </div>
            </div>

            {/* Right Founder Card */}
            <div className="lg:col-span-5">
              <div className="scr-glass-panel rounded-3xl p-5 sm:p-6">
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
                      FRN 136869W • ICAI M.No. 153926
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-[#E8C97A]/25 bg-white/5 p-4 text-xs leading-relaxed text-[#E2E8F0]">
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#E8C97A]">
                    Quick Summary
                  </p>
                  A scrutiny notice u/s 143(2) selects your return for detailed verification.
                  Follow-up 142(1) notices ask for books and proofs, ending in an order u/s
                  143(3). We handle drafting, portal filing, video hearings, and appeals.
                </div>

                <div className="mt-4 flex items-center justify-between text-[11px] text-[#CBD5E1]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Faceless e-Proceedings
                  </span>
                  <span>Mumbai &amp; Pan-India</span>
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

      {/* 3. IS THIS FOR YOU? (Modern Cards) */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="mb-12 text-center">
          <span className="scr-pill">WHO WE REPRESENT</span>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
            Is this <span className="italic font-normal text-[#B88B2B]">for you?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FOR_YOU_ITEMS.map((item) => (
            <div
              key={item.title}
              className="scr-card rounded-2xl border border-slate-200/90 bg-white p-6"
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

      {/* 4. WHAT WE ACTUALLY DO (Interactive Split Selector) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="scr-pill">OUR WORKFLOW</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              What we <span className="italic font-normal text-[#B88B2B]">actually do</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-5">
              {WORKFLOW_STEPS.map((s) => {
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
                        {s.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-[#F8FAFC] p-7 sm:p-9">
                <div>
                  <span className="inline-block rounded-full bg-[#EEF3FA] px-3.5 py-1 text-xs font-bold text-[#1B4E96]">
                    Step {currentStep.num} of 06
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-medium text-[#081B36] sm:text-3xl">
                    {currentStep.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {currentStep.detail}
                  </p>
                </div>

                <div className="mt-8 rounded-2xl border border-[#DFB14B]/40 border-l-4 border-l-[#DFB14B] bg-[#FDFBF5] p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  Scrutiny assessments run on strict portal clocks. If the matter has already
                  gone against you with a demand order, visit our{" "}
                  <Link
                    to="/service/income-tax-notices-and-appeals"
                    className="font-bold text-[#1B4E96] underline decoration-[#DFB14B] underline-offset-2"
                  >
                    Income Tax Notices &amp; Appeals
                  </Link>{" "}
                  desk.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHICH NOTICE DID YOU GET? TABLE */}
      <section id="notice-matrix" className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
        <div className="mb-8 text-center">
          <span className="scr-pill">QUICK REFERENCE</span>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
            Which notice <span className="italic font-normal text-[#B88B2B]">did you get?</span>
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200/90 bg-white shadow-sm">
          <table className="w-full min-w-[620px] border-collapse text-left">
            <thead>
              <tr className="bg-[#081B36] text-xs uppercase tracking-wider text-white">
                <th className="w-36 px-6 py-4 font-semibold">Section</th>
                <th className="w-56 px-6 py-4 font-semibold">What it is</th>
                <th className="px-6 py-4 font-semibold">What it means for you</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {NOTICE_MATRIX.map((row, idx) => (
                <tr key={row.section} className={idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}>
                  <td className="px-6 py-4">
                    <span className="rounded-lg bg-[#EEF3FA] px-2.5 py-1 text-xs font-bold text-[#1B4E96]">
                      {row.section}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-[#081B36]">{row.what}</td>
                  <td className="px-6 py-4 text-slate-600">{row.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. DARK NAVY SECTION: WHAT YOU GET & WHY CA-LED */}
      <section className="scr-dark-section relative overflow-hidden py-16 text-white lg:py-20">
        <div className="scr-hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full border border-[#E8C97A]/30 bg-white/5 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C97A]">
              Deliverables &amp; Edge
            </span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-white sm:text-4xl">
              Why <span className="italic font-normal text-[#E8C97A]">CA-led representation</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {WHY_CA_LED.map((item) => (
              <div key={item.num} className="scr-bento-card rounded-2xl p-6 transition duration-300">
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

      {/* 7. QUOTED PER ENGAGEMENT BANNER */}
      <section className="mx-auto max-w-5xl px-6 py-14 lg:px-8">
        <div className="scr-cta-banner rounded-3xl px-7 py-12 text-center text-white shadow-2xl sm:px-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C97A]">
            Transparent Pricing
          </p>
          <h2 className="mt-2 font-serif text-2xl font-medium sm:text-3xl">
            Quoted per <span className="italic font-normal text-[#E8C97A]">engagement</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD5E1]">
            Professional fees depend on the issues raised, assessment years covered, and
            volume of records. You receive a clear written quote after our initial notice
            review — zero hidden charges.
          </p>
          <button
            type="button"
            onClick={() => navigate("/appointment")}
            className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-8 py-3.5 text-sm font-semibold text-[#081B36] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ECC262]"
          >
            Send Notice • Book a 15-min Call
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* 8. SPLIT FAQ SECTION */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="scr-pill">FAQ</span>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
                Frequently asked{" "}
                <span className="italic font-normal text-[#B88B2B]">questions</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Direct answers on Section 143(2), 142(1), faceless hearings, and next steps.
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

      {/* 9. DISCLAIMER */}
      <section className="mx-auto max-w-5xl px-6 py-10 lg:px-8">
        <div className="rounded-2xl border border-slate-200 border-l-4 border-l-[#DFB14B] bg-white px-5 py-4 text-xs leading-relaxed text-slate-600">
          <strong className="text-[#081B36]">Disclaimer:</strong> Content on this page is for
          informational purposes only and does not constitute formal legal or tax advice.
          Proceedings and timelines depend on prevailing provisions of the Income-tax Act,
          1961 and specific notice instructions on your e-Filing portal.
        </div>
      </section>
    </div>
  );
}