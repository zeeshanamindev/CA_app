import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Founder from "../../assets/images/ca_Vijay.jpg";
import "../../style/internationalTaxTp.css";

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
  { value: "Sec 92 – 92F", label: "Transfer Pricing Rules" },
  { value: "Form 3CEB", label: "CA Audit & Filing" },
  { value: "DTAA & PE", label: "Cross-Border Tax" },
  { value: "Since 2013", label: "Direct Partner Oversight" },
];

const STRATEGIC_FITS = [
  {
    icon: "🌐",
    title: "Foreign-Owned Indian Subsidiaries",
    desc: "With parent-subsidiary intercompany transactions.",
  },
  {
    icon: "🏢",
    title: "Indian Business Groups",
    desc: "With foreign subsidiaries needing section 92 TP, CBC, or FTC.",
  },
  {
    icon: "🚀",
    title: "Cross-Border Startups",
    desc: "Indian companies receiving payments from foreign customers.",
  },
  {
    icon: "💻",
    title: "GCCs / Tech Subsidiaries",
    desc: "Of foreign parents in India needing TP framework.",
  },
  {
    icon: "💳",
    title: "Cross-Border Payments",
    desc: "Indian companies making payments to foreign vendors (Sec 195, DTAA).",
  },
  {
    icon: "🛡️",
    title: "Family Offices / HNI",
    desc: "With international investments and structures.",
  },
];

const DELIVERABLES = [
  { num: "01", title: "TP study report (FAR + benchmarking)", desc: "Functional analysis and comparability." },
  { num: "02", title: "Form 3CEB signed and UDIN-tagged", desc: "Statutory accountant's report filing." },
  { num: "03", title: "Intercompany agreement templates", desc: "Clear arm's-length documentation." },
  { num: "04", title: "Withholding tax opinion", desc: "For outbound payments (Sec 195 + DTAA)." },
  { num: "05", title: "Withholding documentation", desc: "TRC, Form 10F, and no-PE letters for vendors." },
  { num: "06", title: "PE risk assessment", desc: "Permanent establishment exposure memo." },
  { num: "07", title: "POEM analysis", desc: "For foreign companies managed from India." },
  { num: "08", title: "Foreign tax credit working", desc: "Form 67 preparation & filing support." },
  { num: "09", title: "Scrutiny representation", desc: "Support before TPO / DRP / ITAT." },
];

const PILLARS = [
  {
    title: "Tax Residency & Source",
    tag: "Sec 6 & Sec 9",
    border: "border-t-[#0E2C59]",
    badge: "bg-[#E8EEF7] text-[#0E2C59]",
    desc: "Sec 6 + Sec 9. Individual (182d), POEM (foreign companies treated as India-resident if effective management is here), source rules.",
  },
  {
    title: "Permanent Establishment",
    tag: "Fixed / Agency / Service PE",
    border: "border-t-[#15803d]",
    badge: "bg-emerald-50 text-[#15803d]",
    desc: "Fixed place, dependent agent, service PE, construction PE under DTAA. PE analysis under relevant DTAA is the core work.",
  },
  {
    title: "Transfer Pricing",
    tag: "Sec 92 – 92F & Form 3CEB",
    border: "border-t-[#DFB14B]",
    badge: "bg-amber-50 text-[#B88B2B]",
    desc: "Sec 92–92F. Five OECD methods: CUP, RPM, CPM, TNMM, PSM. Threshold Rule 10D, Form 3CEB penalty ₹1L (or 2% of intl txn). CbCR for large groups.",
  },
];

const LIFECYCLE = [
  { step: "Step 01", activity: "Scoping Call (Group structure, transactions, jurisdictions, TP applicability)", timeline: "Day 1" },
  { step: "Step 02", activity: "Engagement (Formal TP engagement letter, NDA, FAR questionnaire)", timeline: "2 – 3 Days" },
  { step: "Step 03", activity: "TP Study + Benchmarking (Functional analysis, comparable search, ALP range)", timeline: "4 – 6 Weeks" },
  { step: "Step 04", activity: "Form 3CEB (Prepared and filed by 31 Oct / 30 Nov)", timeline: "Annual" },
  { step: "Step 05", activity: "Transfer Pricing Audit (On-call support during TPO assessment / litigation)", timeline: "Per txn / as triggered" },
  { step: "Step 06", activity: "Ongoing Advisory (Withholding tax, DTAA, PE memos, advance ruling/APA as needed)", timeline: "As needed" },
  { step: "Step 07", activity: "Scrutiny Support (TPO, DRP representation, ITAT, APA)", timeline: "As triggered" },
];

const FEES_LIST = [
  "Form 3CEB filing: no government fee",
  "CbCR / Master File (if applicable): no government fee",
  "Form 15CA / 15CB: no government fee",
  "Penalties for missed Form 3CEB: ₹1 lakh (Sec 271BA) + 2% of transaction value (Sec 271AA)",
  "TRC / Form 10F obtained from foreign jurisdiction; no Indian govt fee",
];

const FAQS = [
  {
    q: "Do I need a TP study if my intercompany transactions are small?",
    a: "Yes. If the aggregate value of international transactions exceeds ₹1 crore (or ₹20 crore for specified domestic transactions), maintaining contemporaneous documentation under Rule 10D is mandatory. Even below ₹1 crore, filing Form 3CEB is mandatory for any international transaction with an AE.",
  },
  {
    q: "What is Form 3CEB's due date?",
    a: "Form 3CEB must be digitally signed by a Chartered Accountant and filed by 31 October following the end of the financial year (which also extends your ITR filing due date to 30 November).",
  },
  {
    q: "Can I use a foreign parent's TP study, or do I need an Indian one?",
    a: "A global/parent TP study is a useful starting point, but Indian tax authorities require India-specific benchmarking using local databases (like Prowess/Capitaline) and compliance with Indian Rule 10D documentation standards.",
  },
  {
    q: "Do we need a Master File / CbCR if the India entity is a subsidiary of an MNC?",
    a: "Master File (Form 3CEAA) applies if consolidated group revenue exceeds ₹500 crore and Indian international transactions cross ₹50 crore (or ₹10 crore for intangibles). CbCR applies to groups with consolidated revenue exceeding ₹6,400 crore.",
  },
  {
    q: "Is the Equalisation Levy still in force?",
    a: "The 2% Equalisation Levy on non-resident e-commerce operators was abolished from August 2024, and the 6% online advertising levy has been withdrawn under subsequent Finance Act amendments — though historic years remain subject to review.",
  },
  {
    q: "We have a TP adjustment for a past year — can you help?",
    a: "Yes. We represent clients before the Transfer Pricing Officer (TPO), Dispute Resolution Panel (DRP), CIT(A), and ITAT, helping prepare comparability rebuttals and economic defences.",
  },
];

export default function InternationalTaxTransferPricing() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="min-h-screen bg-[#F5F7FB] font-sans text-[#0E2442] antialiased">
      {/* 1. MODERN SPLIT HERO */}
      <header className="itp-modern-hero relative overflow-hidden text-white">
        <div className="itp-hero-grid pointer-events-none absolute inset-0" />
        <div className="itp-glow-orb pointer-events-none absolute -top-24 right-10 h-80 w-80 rounded-full" />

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
            <span className="text-[#E8C97A]">International Tax &amp; Transfer Pricing</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8C97A]/30 bg-white/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C97A] backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Sec 92 – DTAA &amp; Cross-Border Desk
              </div>

              <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.3rem]">
                International Tax &amp;{" "}
                <span className="block italic font-normal text-[#E8C97A]">
                  Transfer Pricing
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                DTAA application, permanent establishment analysis, transfer pricing
                documentation (Sec 92F), withholding tax, and foreign tax credit —
                structured to defend in TPO assessment years before that assessment
                happens.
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
                  href="#pillars"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#E8C97A] hover:bg-white/10"
                >
                  View The Pillars
                </a>
              </div>
            </div>

            {/* Right Glassmorphic Founder Card */}
            <div className="lg:col-span-5">
              <div className="itp-glass-panel rounded-3xl p-6">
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
                  Cross-border taxation when a transaction, entity, or person crosses a
                  border. A foreign PE triggers tax on profits; TP regulates pricing between
                  associated enterprises; withholding tax (Sec 195) applies to outbound
                  payments; and DTAA relieves double taxation. We manage all four for
                  foreign-owned Indian subsidiaries and cross-border groups.
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {["Sec 92–92F", "Form 3CEB", "DTAA", "PE Analysis", "Form 67"].map(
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
          <span className="itp-pill">WHO WE SERVE</span>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
            Strategic fit:{" "}
            <span className="italic font-normal text-[#B88B2B]">is this right for you?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STRATEGIC_FITS.map((item) => (
            <div
              key={item.title}
              className="itp-card rounded-2xl border border-slate-200/90 bg-white p-6"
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
      <section className="itp-dark-section relative overflow-hidden py-16 text-white lg:py-20">
        <div className="itp-hero-grid pointer-events-none absolute inset-0 opacity-60" />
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DELIVERABLES.map((item) => (
              <div key={item.num} className="itp-bento-card rounded-2xl p-5 transition duration-300">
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

      {/* 5. UNDERSTANDING THE FOUR PILLARS */}
      <section id="pillars" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="itp-pill">CORE FRAMEWORK</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              Understanding the{" "}
              <span className="italic font-normal text-[#B88B2B]">core pillars</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PILLARS.map((item) => (
              <div
                key={item.title}
                className={`itp-card rounded-2xl border border-slate-200/90 border-t-4 bg-white p-7 ${item.border}`}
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
          <span className="itp-pill">OUR PROCESS</span>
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
                <th className="w-44 px-6 py-4 font-semibold">Typical Timeline</th>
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
          <span className="itp-pill">PRICING</span>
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

          <div className="itp-cta-banner mt-10 rounded-3xl px-7 py-12 text-center text-white shadow-2xl sm:px-12">
            <h3 className="font-serif text-2xl font-medium sm:text-3xl">
              Engagement &amp;{" "}
              <span className="italic font-normal text-[#E8C97A]">Fees</span>
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD5E1]">
              We handle cross-border tax end-to-end — DTAA positions, foreign tax credit
              (Form 67), transfer pricing study, and Form 3CEB — scoped to your structure
              during an initial scoping call. Fees are confirmed per engagement with a
              clear written quote before any work begins.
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
            <span className="itp-pill">FAQ</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              Frequently asked{" "}
              <span className="italic font-normal text-[#B88B2B]">questions</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Clear answers on TP studies, Form 3CEB due dates, Master File, CbCR, and
              cross-border tax adjustments.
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
          advice. Transfer pricing thresholds, Form 3CEB due dates, and DTAA positions are
          subject to prevailing provisions of the Income-tax Act, 1961 and CBDT
          notifications.
        </div>
      </section>
    </div>
  );
}