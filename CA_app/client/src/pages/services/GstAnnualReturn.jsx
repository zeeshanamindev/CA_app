import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Founder from "../../assets/images/ca_Vijay.jpg";
import "../../style/gstAnnualReturn.css";

function ArrowRight({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function CheckIcon({ className = "h-4 w-4 text-[#C99B3B]" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

const FOR_YOU = [
  {
    title: "Turnover over ₹2 crore",
    desc: "Annual GSTR-9 filing is mandatory once aggregate annual turnover crosses ₹2 crore for a financial year.",
    icon: "📈",
  },
  {
    title: "Turnover over ₹5 crore",
    desc: "You must also file the self-certified GSTR-9C reconciliation statement matching returns with audited financials.",
    icon: "📑",
  },
  {
    title: "Books don't tie to returns",
    desc: "Your GSTR-1, GSTR-3B, and audited P&L show mismatches — you want every rupee explained before filing.",
    icon: "🔍",
  },
  {
    title: "ITC mismatch worry",
    desc: "Differences between books ITC and GSTR-2B need clean classification so credit isn't reversed or litigated.",
    icon: "⚠️",
  },
  {
    title: "Audit notice received",
    desc: "Received a departmental GST audit notice (Sec 65) or special audit (Sec 66) requiring indexed submissions.",
    icon: "📋",
  },
  {
    title: "First year of GSTR-9",
    desc: "Crossed the threshold for the first time and want a clean reconciliation framework set up from Day 1.",
    icon: "🎯",
  },
];

const WHAT_WE_DO = [
  {
    step: "Collect the full year",
    detail: "Pull all 12 months of GSTR-1, GSTR-3B, GSTR-2B, electronic cash/credit ledgers, and audited financial statements.",
  },
  {
    step: "Three-way reconciliation",
    detail: "Reconcile GSTR-1 vs GSTR-3B vs books of accounts (sales, advances, credit notes, HSN summary, and tax paid).",
  },
  {
    step: "ITC & 2B verification",
    detail: "Match input tax credit claimed in GSTR-3B against GSTR-2B and books, flagging reversals (Rule 42/43) or blocked credits.",
  },
  {
    step: "Shortfall / DRC-03 check",
    detail: "Identify any genuine tax shortfall early so it can be voluntarily settled via DRC-03 before a department notice.",
  },
  {
    step: "Prepare GSTR-9 & 9C",
    detail: "Draft Table-wise GSTR-9 and self-certified GSTR-9C with clear, defensible remarks for every reconciliation variance.",
  },
  {
    step: "Audit & notice support",
    detail: "Stand with you during departmental GST audits (Sec 65 / 66), preparing replies, annexures, and reconciliations.",
  },
];

const WHO_FILES_WHAT = [
  {
    form: "GSTR-9",
    what: "Annual return consolidating the whole financial year's outward/inward supplies and tax paid.",
    appliesTo: "Turnover above ₹2 crore (regular taxpayers)",
    dueDate: "31 December (next FY)",
  },
  {
    form: "GSTR-9C",
    what: "Self-certified reconciliation statement tying GSTR-9 figures to audited financial statements.",
    appliesTo: "Turnover above ₹5 crore",
    dueDate: "31 December (next FY)",
  },
  {
    form: "GSTR-4",
    what: "Annual return for taxpayers registered under the Composition scheme.",
    appliesTo: "Composition taxpayers (regardless of turnover)",
    dueDate: "30 April (next FY)",
  },
];

const DELIVERABLES = [
  "12-month GSTR-1, 3B & 2B reconciliation",
  "GSTR-9C reconciliation statement",
  "Books vs returns variance sheet",
  "HSN summary & ITC reversal working",
  "Voluntary DRC-03 tax payment support",
  "GSTR-9 & 9C filed acknowledgements",
  "Departmental audit (Sec 65) assistance",
  "Clean working paper pack for future audits",
];

const PRICING = [
  {
    label: "Filing GSTR-9 / GSTR-9C:",
    text: "no government fee on the GST portal — you pay only our transparent professional fee.",
  },
  {
    label: "Late fees:",
    text: "capped based on aggregate turnover (up to ₹50–₹200/day, subject to maximum turnover-linked caps).",
  },
  {
    label: "Interest on shortfall:",
    text: "18% p.a. on unpaid tax paid late via DRC-03; voluntary payment early helps avoid Sec 73/74 penalties.",
  },
];

const WHY_CA_LED = [
  {
    title: "The reconciliation is the whole job:",
    text: "annual returns aren't just uploading totals — they are auditing your own year before the department does.",
  },
  {
    title: "Differences explained, not just filed:",
    text: "we document every variance clearly in GSTR-9C remarks so future notices close quickly.",
  },
  {
    title: "Fix it before the department asks:",
    text: "voluntary DRC-03 settlement of genuine shortfalls is far cheaper than fighting a demand notice with penalty.",
  },
  {
    title: "One firm from return to audit:",
    text: "the CA team that reconciled your year is the same team representing you if a Section 65 audit opens.",
  },
];

const FAQS = [
  {
    q: "Is GST audit by a Chartered Accountant still required?",
    a: "Mandatory CA certification of GSTR-9C was removed from FY 2020–21 onwards; GSTR-9C is now self-certified by the taxpayer. However, CA preparation is strongly recommended to prevent mismatches and audit triggers.",
  },
  {
    q: "Who has to file GSTR-9 and GSTR-9C?",
    a: "Regular taxpayers with aggregate annual turnover above ₹2 crore must file GSTR-9. Those with turnover above ₹5 crore must also file the self-certified reconciliation statement in GSTR-9C.",
  },
  {
    q: "What is the due date for the GST annual return?",
    a: "The statutory due date for both GSTR-9 and GSTR-9C is 31 December following the end of the financial year (unless extended by CBIC notification).",
  },
  {
    q: "What does GSTR-9C actually reconcile?",
    a: "It reconciles gross turnover, taxable turnover, tax payable/paid, and input tax credit between your audited financial statements (books) and the figures declared in GSTR-9.",
  },
  {
    q: "We found tax was short-paid for the year. What now?",
    a: "Any genuine shortfall identified during reconciliation can be paid voluntarily using Form GST DRC-03 (along with applicable interest) before a departmental notice is issued.",
  },
  {
    q: "What is the penalty for filing the annual return late?",
    a: "Late fees apply per day of delay for both CGST and SGST, subject to turnover-based maximum caps notified by CBIC.",
  },
  {
    q: "What is a departmental GST audit under Section 65?",
    a: "Under Section 65, GST authorities examine your books, returns, and records for a specified financial year to verify correctness of turnover, ITC claimed, and tax paid.",
  },
  {
    q: "Can you fix a previous year that was filed loosely?",
    a: "GSTR-9/9C cannot be revised once filed, but we can prepare a complete reconciliation defence pack and, where needed, handle DRC-03 adjustments or replies to resulting notices.",
  },
];

export default function GstAnnualReturn() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(-1);

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#0E2442] antialiased">
      {/* 1. MODERN BREADCRUMB HERO BANNER (520px Height — 500px to 600px) */}
      <section className="g9-hero-banner relative flex min-h-[520px] items-center overflow-hidden text-white">
        <div className="g9-hero-grid pointer-events-none absolute inset-0" />
        <div className="g9-glow-orb pointer-events-none absolute -top-20 right-10 h-96 w-96 rounded-full" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-7 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-[#CBD5E1] backdrop-blur-sm"
          >
            <Link to="/" className="transition hover:text-[#E8C97A]">
              Home
            </Link>
            <span className="text-[#DFB14B]">/</span>
            <Link to="/services" className="transition hover:text-[#E8C97A]">
              Services
            </Link>
            <span className="text-[#DFB14B]">/</span>
            <span className="font-semibold text-[#E8C97A]">
              GST Annual Return &amp; Reconciliation
            </span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Heading & CTA */}
            <div className="lg:col-span-7">
              <h1 className="font-serif text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[3.1rem]">
                GST Annual Return &amp; Reconciliation —{" "}
                <span className="block italic font-normal text-[#E8C97A]">
                  GSTR-9, GSTR-9C &amp; audit support
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                Your year of monthly returns has to add up to your books. We prepare the
                annual GSTR-9 and self-certified GSTR-9C reconciliation, close the gaps
                before the department finds them, and stand with you through any audit.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate("/appointment")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-7 py-3.5 text-sm font-semibold text-[#081B36] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#ECC262]"
                >
                  Schedule a 15-min Call
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#who-files-what"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#E8C97A] hover:bg-white/10"
                >
                  Who Files What
                </a>
              </div>
            </div>

            {/* Right Glassmorphic Author & Quick Summary Card */}
            <div className="lg:col-span-5">
              <div className="g9-glass-card rounded-3xl p-6">
                <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                  <img
                    src={Founder}
                    alt="CA Vijay R Singh"
                    className="h-14 w-14 rounded-full border-2 border-[#DFB14B]/70 object-cover object-top"
                  />
                  <div>
                    <p className="font-serif text-lg font-medium text-white">
                      By CA Vijay R Singh, FCA
                    </p>
                    <p className="text-xs text-[#E8C97A]">
                      ICAI M.No. 153926 &bull; Practising since 2013
                    </p>
                  </div>
                </div>

                <div className="mt-4 text-xs leading-relaxed text-[#E2E8F0] sm:text-sm">
                  <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#E8C97A]">
                    Quick Summary
                  </p>
                  GSTR-9 is mandatory once turnover crosses ₹2 crore, and self-certified
                  GSTR-9C applies above ₹5 crore. Both are due by{" "}
                  <strong className="text-white">31 December</strong> of the following
                  financial year. We reconcile your entire year before filing so notices
                  never surprise you.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IS THIS FOR YOU? (Modern 3x2 Grid) */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="mb-10 text-center">
          <span className="g9-pill">WHO NEEDS THIS</span>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
            Is this <span className="italic font-normal text-[#B88B2B]">for you?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FOR_YOU.map((item) => (
            <div
              key={item.title}
              className="g9-card rounded-2xl border border-slate-200/90 bg-white p-6"
            >
              <div className="mb-3.5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF3FA] text-lg">
                {item.icon}
              </div>
              <h3 className="text-base font-bold text-[#081B36]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. WHAT WE ACTUALLY DO TABLE */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="g9-pill">OUR PROCESS</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              What we <span className="italic font-normal text-[#B88B2B]">actually do</span>
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="bg-[#0B2449] text-xs font-semibold uppercase tracking-wider text-white">
                  <th className="w-56 px-6 py-4">Step</th>
                  <th className="px-6 py-4">What happens</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {WHAT_WE_DO.map((row, idx) => (
                  <tr key={row.step} className={idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}>
                    <td className="px-6 py-4 font-bold text-[#081B36]">{row.step}</td>
                    <td className="px-6 py-4 text-slate-600">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 rounded-2xl border border-[#EFE2C1] border-l-4 border-l-[#C99B3B] bg-[#FDF9F0] px-5 py-4 text-xs leading-relaxed text-[#2C3A4F] sm:text-sm">
            Any genuine tax shortfall uncovered during reconciliation can be paid
            voluntarily through <strong>Form DRC-03</strong> before a departmental notice.
            If a notice has already arrived, see our{" "}
            <Link
              to="/service/income-tax-notices-and-appeals"
              className="font-semibold text-[#9A6F1C] underline underline-offset-2"
            >
              Notices &amp; Appeals
            </Link>{" "}
            desk.
          </div>
        </div>
      </section>

      {/* 4. GSTR-9 VS GSTR-9C, WHO FILES WHAT */}
      <section id="who-files-what" className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
        <div className="mb-8 text-center">
          <span className="g9-pill">APPLICABILITY</span>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
            GSTR-9 vs GSTR-9C,{" "}
            <span className="italic font-normal text-[#B88B2B]">who files what</span>
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full min-w-[620px] border-collapse text-left">
            <thead>
              <tr className="bg-[#0B2449] text-xs font-semibold uppercase tracking-wider text-white">
                <th className="w-32 px-6 py-4">Form</th>
                <th className="px-6 py-4">What it is</th>
                <th className="px-6 py-4">Applies when</th>
                <th className="w-44 px-6 py-4">Due date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {WHO_FILES_WHAT.map((row, idx) => (
                <tr key={row.form} className={idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}>
                  <td className="px-6 py-4">
                    <span className="rounded-lg bg-[#EEF3FA] px-2.5 py-1 text-xs font-bold text-[#1B4E96]">
                      {row.form}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-700">{row.what}</td>
                  <td className="px-6 py-4 text-slate-600">{row.appliesTo}</td>
                  <td className="px-6 py-4 font-semibold text-[#081B36]">{row.dueDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. WHAT YOU GET & TRANSPARENT PRICING */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="g9-pill">DELIVERABLES</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              What <span className="italic font-normal text-[#B88B2B]">you get</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {DELIVERABLES.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-5 py-3.5 text-sm font-medium text-[#081B36]"
              >
                <CheckIcon className="h-4 w-4 shrink-0 text-[#15803d]" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Transparent Pricing */}
          <div className="mt-16 text-center">
            <h2 className="font-serif text-3xl font-medium text-[#081B36]">
              Transparent <span className="italic font-normal text-[#B88B2B]">pricing</span>
            </h2>
            <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-[#9A6F1C]">
              Government cost / statutory position
            </p>
          </div>

          <div className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
            {PRICING.map((p) => (
              <div key={p.label} className="flex items-start gap-3 text-sm text-slate-700">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#C99B3B]" />
                <p>
                  <strong className="text-[#081B36]">{p.label}</strong> {p.text}
                </p>
              </div>
            ))}
          </div>

          {/* Dark Navy Quoted Box */}
          <div className="g9-quote-box mt-8 rounded-3xl px-7 py-12 text-center text-white shadow-xl sm:px-12">
            <h3 className="font-serif text-2xl font-medium sm:text-3xl">
              Quoted per <span className="italic font-normal text-[#E8C97A]">engagement.</span>
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD5E1]">
              Professional fees depend on your annual turnover, transaction volume, number
              of GSTINs, and cleanliness of the year&apos;s data. You receive a clear
              written quote after a short scoping call — no hidden charges.
            </p>
            <button
              type="button"
              onClick={() => navigate("/appointment")}
              className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-8 py-3.5 text-sm font-semibold text-[#081B36] transition hover:-translate-y-0.5 hover:bg-[#ECC262]"
            >
              Schedule a 15-minute call
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. WHY CA-LED */}
      <section className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
        <h2 className="mb-8 text-center font-serif text-3xl font-medium text-[#081B36]">
          Why <span className="italic font-normal text-[#B88B2B]">CA-led</span>
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {WHY_CA_LED.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div className="mb-2 h-1.5 w-8 rounded-full bg-[#DFB14B]" />
              <p className="text-sm leading-relaxed text-slate-700">
                <strong className="text-[#081B36]">{item.title}</strong> {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="mb-8 text-center font-serif text-3xl font-medium text-[#081B36]">
            Frequently asked{" "}
            <span className="italic font-normal text-[#B88B2B]">questions</span>
          </h2>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`overflow-hidden rounded-2xl border bg-white transition ${
                    isOpen ? "border-[#DFB14B]" : "border-slate-200"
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

      {/* 8. DISCLAIMER */}
      <section className="mx-auto max-w-5xl px-6 py-10 lg:px-8">
        <div className="rounded-2xl border border-slate-200 border-l-4 border-l-[#DFB14B] bg-white px-5 py-4 text-xs leading-relaxed text-slate-600">
          <strong className="text-[#081B36]">Disclaimer:</strong> Content on this page is
          for informational purposes only and does not constitute formal legal or tax
          advice. Thresholds, due dates, and late fee caps are subject to prevailing
          CGST/SGST/IGST Act provisions and CBIC notifications.
        </div>
      </section>
    </div>
  );
}