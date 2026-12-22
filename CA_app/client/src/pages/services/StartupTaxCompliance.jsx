import React, { useState } from "react";
import { Link } from "react-router-dom";
import startupImg from "../../assets/images/cs_startup_image.jpg";
import Founder from "../../assets/images/ca_Vijay.jpg";
import "../../style/StartupTaxCompliance.css";

function CheckCircleIcon({ className = "h-5 w-5 text-[#15803d]" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function ArrowRight({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

const IncorporationIndiaPage = () => {
  const [openFaq, setOpenFaq] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const strategicFits = [
    {
      icon: (
        <svg className="h-6 w-6 text-[#1B4E96]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      ),
      title: "High-Growth Startups",
      desc: "Founders planning institutional funding, ESOPs, and DPIIT recognition under Section 80-IAC.",
    },
    {
      icon: (
        <svg className="h-6 w-6 text-[#1B4E96]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
          <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
        </svg>
      ),
      title: "Family-Owned Businesses",
      desc: "Transitioning traditional operations into structured Private Limited or LLP entities with clear governance.",
    },
    {
      icon: (
        <svg className="h-6 w-6 text-[#1B4E96]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
      title: "Foreign Subsidiaries",
      desc: "Global brands setting up wholly owned subsidiaries or liaison offices in India with FEMA compliance.",
    },
    {
      icon: (
        <svg className="h-6 w-6 text-[#1B4E96]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <path d="m9 15 2 2 4-4" />
        </svg>
      ),
      title: "Solo Entrepreneurs",
      desc: "One Person Company (OPC) registration for independent consultants seeking limited liability protection.",
    },
    {
      icon: (
        <svg className="h-6 w-6 text-[#1B4E96]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
          <path d="M16 16h5v5" />
        </svg>
      ),
      title: "Bootstrapped Ventures",
      desc: "Lean compliance roadmaps covering GST, TDS, ROC filings, and annual ITR without hidden overheads.",
    },
    {
      icon: (
        <svg className="h-6 w-6 text-[#1B4E96]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
      title: "Regulated Sectors",
      desc: "Fintech, Healthcare, and Edtech startups requiring strict statutory registrations and audit readiness.",
    },
  ];

  const deliverables = [
    "Certificate of Incorporation (COI) with CIN",
    "PAN & TAN Allotment for the Company",
    "Digital Signature Certificates (DSC) for Directors",
    "Director Identification Numbers (DIN)",
    "Drafted MOA & AOA (Customized Objects)",
    "GST Registration & LUT Filing (if applicable)",
    "PF, ESIC & Shops and Establishment Setup",
    "EPFO & Professional Tax Registration",
  ];

  const retainerTiers = [
    {
      name: "Starter Tier",
      borderColor: "border-t-4 border-t-[#0E2C59]",
      accent: "text-[#0E2C59]",
      badgeBg: "bg-[#E8EEF7] text-[#0E2C59]",
      tag: "Pre-Revenue",
      desc: "Designed for early-stage, pre-revenue startups. Covers core bookkeeping, quarterly TDS filings, nil/basic GST returns, and mandatory annual ROC compliance to keep your entity in good standing.",
    },
    {
      name: "Growth Tier",
      borderColor: "border-t-4 border-t-[#15803d]",
      accent: "text-[#15803d]",
      badgeBg: "bg-emerald-50 text-[#15803d]",
      tag: "Scaling Teams",
      desc: "Built for revenue-generating startups scaling teams and transactions. Includes monthly GST reconciliation, payroll TDS, MIS reporting, board meeting minutes, and statutory audit coordination.",
    },
    {
      name: "Scale Tier",
      borderColor: "border-t-4 border-t-[#DFB14B]",
      accent: "text-[#B88B2B]",
      badgeBg: "bg-amber-50 text-[#B88B2B]",
      tag: "Funded / Virtual CFO",
      desc: "Comprehensive virtual CFO and compliance suite for funded companies. Encompasses investor reporting, FEMA/FDI filings, transfer pricing reviews, Section 80-IAC tax planning, and dedicated partner advisory.",
    },
  ];

  const lifecycle = [
    {
      step: "Step 1",
      activity: "Entity Selection & Name Reservation (RUN / SPICe+ Part A)",
      timeline: "Day 1 – Day 2",
    },
    {
      step: "Step 2",
      activity: "DSC Procurement & DIN Allocation for Proposed Directors",
      timeline: "Day 2 – Day 4",
    },
    {
      step: "Step 3",
      activity: "Drafting of MOA, AOA & Statutory Declarations (INC-9, DIR-2)",
      timeline: "Day 4 – Day 6",
    },
    {
      step: "Step 4",
      activity: "Filing SPICe+ Part B, AGILE-PRO-S & Stamp Duty Payment",
      timeline: "Day 6 – Day 8",
    },
    {
      step: "Step 5",
      activity: "CRC Review, Certificate of Incorporation, PAN & TAN Issuance",
      timeline: "Day 8 – Day 12",
    },
    {
      step: "Step 6",
      activity: "Current Bank Account Opening & Commencement of Business (INC-20A)",
      timeline: "Within 180 Days",
    },
    {
      step: "Step 7",
      activity: "DPIIT Startup India Recognition & First Auditor Appointment (ADT-1)",
      timeline: "Within 30 Days",
    },
    {
      step: "Step 8",
      activity: "Ongoing Monthly GST, TDS, Payroll & Annual ROC Retainer Setup",
      timeline: "Continuous",
    },
  ];

  const feesList = [
    "All-inclusive government challan estimates shared upfront prior to filing",
    "DSC & DIN procurement costs itemized transparently (no markup)",
    "Stamp duty varies by state and authorized share capital structure",
    "DPIIT Startup India application support included in eligible packages",
    "Dedicated Chartered Accountant point of contact throughout incorporation",
  ];

  const faqs = [
    {
      q: "How long does it take to incorporate a Private Limited Company in India?",
      a: "Typically, it takes 8 to 12 working days from the date of submitting all valid KYC documents and receiving name approval from the Central Registration Centre (CRC), subject to MCA portal processing timelines.",
    },
    {
      q: "Can I use a residential address as my company's registered office?",
      a: "Yes, you can register a company at a residential address. You only need a recent utility bill (not older than 2 months) and a No Objection Certificate (NOC) from the property owner.",
    },
    {
      q: "What is DPIIT recognition and Section 80-IAC tax holiday?",
      a: "DPIIT recognition unlocks startup benefits including faster patent filing and self-certification under labour laws. Eligible startups can further apply under Section 80-IAC for a 100% income tax exemption on profits for 3 consecutive assessment years out of the first 10 years.",
    },
    {
      q: "Is GST registration mandatory immediately after incorporation?",
      a: "GST registration becomes mandatory if your aggregate annual turnover exceeds ₹40 lakhs (goods) or ₹20 lakhs (services), or if you engage in inter-state supplies, e-commerce selling, or exports.",
    },
    {
      q: "What are the mandatory compliances right after receiving the COI?",
      a: "You must open a corporate bank account, deposit subscription money, file Form INC-20A (Commencement of Business) within 180 days, appoint the first statutory auditor (Form ADT-1) within 30 days, and issue share certificates.",
    },
    {
      q: "Do I need to visit your office physically for registration?",
      a: "No. The entire incorporation and compliance workflow is 100% digital and paperless. We handle DSC verification, document drafting, and MCA filings remotely across India.",
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setFormSubmitted(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#0E2442] antialiased">
      {/* 1. BREADCRUMB HEADER SECTION */}
      <section className="inc-breadcrumb-bg relative overflow-hidden text-white">
        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-16 sm:pt-14 sm:pb-20 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-[#CBD5E1] sm:text-sm"
          >
            <Link to="/" className="transition hover:text-[#E8C97A]">
              Home
            </Link>
            <svg className="h-3.5 w-3.5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m9 18 6-6-6-6" />
            </svg>
            <Link to="/services" className="transition hover:text-[#E8C97A]">
              Services
            </Link>
            <svg className="h-3.5 w-3.5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m9 18 6-6-6-6" />
            </svg>
            <span className="text-[#E8C97A]">Incorporation &amp; Setup</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h1 className="font-serif text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl">
                Startup Incorporation &amp;{" "}
                <span className="italic font-normal text-[#E8C97A]">Compliance</span>
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm text-[#CBD5E1] sm:text-base">
                GST, TDS, ROC, DPIIT &amp; Section 80-IAC advisory for founders across India.
              </p>
            </div>

            <div className="inc-glass-pill inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-white">
              <span className="h-2 w-2 rounded-full bg-[#15803d]" />
              100% Digital SPICe+ Filing
            </div>
          </div>
        </div>
      </section>

      {/* 2. HERO OVERVIEW SECTION (Overlapping Card) */}
      <section className="relative z-20 mx-auto -mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_18px_45px_rgba(14,44,89,0.08)]">
          <div className="inc-accent-bar h-1.5 w-full" />
          <div className="grid grid-cols-1 items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Content Column */}
            <div className="space-y-5 lg:col-span-7">
              <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
                Chartered Accountants • Mumbai &amp; Pan-India
              </span>

              <h2 className="font-serif text-2xl font-medium leading-tight text-[#0E2C59] sm:text-3xl lg:text-[2.15rem]">
                Startup Tax &amp; Compliance Services in Mumbai — GST, TDS, ROC, DPIIT &amp;
                Section 80-IAC
              </h2>

              <p className="text-sm leading-relaxed text-slate-600 sm:text-[15.5px]">
                End-to-end company incorporation and ongoing statutory compliance handled by
                experienced Chartered Accountants. Build your startup on a clean, investor-ready
                foundation with timely filings across TDS, GST, ROC, and Income Tax.
              </p>

              {/* Partner Card */}
              <div className="flex max-w-md items-center gap-4 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-3.5">
                <img
                  src={Founder}
                  alt="CA Vijay R Singh"
                  className="h-12 w-12 rounded-xl border border-[#DFB14B]/50 bg-white object-cover object-top"
                />
                <div>
                  <p className="text-sm font-bold text-[#0E2C59]">CA Vijay R Singh &amp; Co.</p>
                  <p className="text-xs text-slate-500">
                    Chartered Accountants • Mumbai &amp; Pan-India Advisory
                  </p>
                </div>
              </div>

              {/* Quick Answer Callout */}
              <div className="rounded-2xl border border-[#DFB14B]/35 border-l-4 border-l-[#DFB14B] bg-[#FDFBF5] p-4 sm:p-5">
                <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#B88B2B]">
                  Quick Answer
                </p>
                <p className="text-sm leading-relaxed text-slate-700">
                  Private Limited, LLP, and OPC registrations in India are completed 100% online
                  via the MCA SPICe+ portal in 8–12 working days, including PAN, TAN, GST, and
                  post-incorporation ROC compliance setup.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-7 py-3 text-sm font-semibold text-[#0B2244] shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#ECC262]"
                >
                  Book Consultation
                  <ArrowRight className="h-4 w-4" />
                </button>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <span className="h-2 w-2 rounded-full bg-[#15803d]" />
                  Fast-track SPICe+ Filing
                </span>
              </div>
            </div>

            {/* Right Image Column */}
            <div className="flex justify-center lg:col-span-5">
              <div className="relative w-full max-w-md">
                <div className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full rounded-3xl border-2 border-[#DFB14B]/40" />
                <div className="inc-image-frame relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
                  <img
                    src={startupImg}
                    alt="CA Vijay R Singh & Co. - TDS, GST, ROC, ITR Compliance Services"
                    className="h-auto w-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 hidden items-center gap-2 rounded-xl border border-white/15 bg-[#0E2C59]/90 px-3.5 py-2 text-white shadow-lg backdrop-blur-sm sm:flex">
                    <svg className="h-4 w-4 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="8" r="6" />
                      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                    </svg>
                    <span className="text-[11px] font-semibold tracking-wide">
                      Verified CA Advisory
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STRATEGIC FIT GRID */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="mb-10 text-center">
          <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
            WHO WE SERVE
          </span>
          <h2 className="mt-3 font-serif text-3xl text-[#0E2C59] sm:text-4xl">
            Strategic Fit: Is this right for you?
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
            Tailored incorporation and compliance frameworks for every stage of business growth.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {strategicFits.map((item, idx) => (
            <div
              key={idx}
              className="inc-card-3d rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8EEF7]">
                {item.icon}
              </div>
              <h3 className="mb-2 text-base font-bold text-[#0E2C59]">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FINAL DELIVERABLES CHECKLIST */}
      <section className="mx-auto max-w-5xl px-6 pb-8 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
          <div className="border-b border-slate-200/80 bg-[#F4F8FF] px-6 py-5 sm:px-8">
            <h2 className="font-serif text-2xl font-medium text-[#0E2C59]">
              Final Deliverables Checklist
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Everything you receive upon successful incorporation and setup.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 sm:p-8">
            {deliverables.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-slate-100 bg-[#F8FAFC] p-3.5 transition hover:border-[#1B4E96]/25 hover:bg-white"
              >
                <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#15803d]" />
                <span className="text-sm font-medium text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DPIIT & SECTION 80-IAC BANNER */}
      <section className="mx-auto max-w-5xl px-6 py-6 lg:px-8">
        <div className="rounded-3xl border border-[#DFB14B]/35 border-l-4 border-l-[#DFB14B] bg-[#FDFBF5] px-6 py-7 sm:px-8">
          <h3 className="font-serif text-xl font-medium text-[#0E2C59] sm:text-2xl">
            DPIIT Recognition &amp; the Section 80-IAC Tax Holiday
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
            Eligible Private Limited Companies and LLPs can secure DPIIT Startup India recognition
            to unlock tax exemptions, easier public procurement, and IPR rebates. Our team prepares
            the complete pitch deck, innovation write-up, and inter-ministerial board (IMB)
            documentation for{" "}
            <span className="font-semibold text-[#0E2C59] underline decoration-[#DFB14B] decoration-2 underline-offset-2">
              Section 80-IAC Tax Exemption
            </span>{" "}
            and{" "}
            <span className="font-semibold text-[#0E2C59] underline decoration-[#DFB14B] decoration-2 underline-offset-2">
              Angel Tax Compliance Reviews
            </span>
            .
          </p>
        </div>
      </section>

      {/* 6. THREE-TIER RETAINER */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="mb-10 text-center">
          <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
            RETAINER PLANS
          </span>
          <h2 className="mt-3 font-serif text-3xl text-[#0E2C59] sm:text-4xl">
            Understanding the Three-Tier Retainer
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {retainerTiers.map((tier, idx) => (
            <div
              key={idx}
              className={`inc-tier-card rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm ${tier.borderColor}`}
            >
              <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${tier.badgeBg}`}>
                {tier.tag}
              </span>
              <h3 className={`mt-4 font-serif text-xl font-medium ${tier.accent}`}>{tier.name}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{tier.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. ENGAGEMENT LIFECYCLE TABLE */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="mb-7">
            <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
              ROADMAP
            </span>
            <h2 className="mt-3 font-serif text-3xl text-[#0E2C59]">The Engagement Lifecycle</h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#0E2C59] text-xs uppercase tracking-wider text-white sm:text-sm">
                  <th className="w-28 px-5 py-4 font-semibold">Step</th>
                  <th className="px-5 py-4 font-semibold">Activity</th>
                  <th className="w-44 px-5 py-4 font-semibold">Typical Timeline</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {lifecycle.map((row, idx) => (
                  <tr
                    key={idx}
                    className={`inc-table-row ${idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}`}
                  >
                    <td className="px-5 py-4 font-bold text-[#0E2C59]">{row.step}</td>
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

      {/* 8. COSTS AND FEES */}
      <section className="mx-auto max-w-4xl px-6 py-16 text-center lg:px-8">
        <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
          PRICING
        </span>
        <h2 className="mt-3 font-serif text-3xl text-[#0E2C59] sm:text-4xl">Costs and Fees</h2>
        <p className="mt-1.5 text-sm font-semibold text-[#B88B2B]">
          Transparent pricing with zero hidden charges
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600">
          Before initiating any filing, we provide a clear breakup of government challans, stamp
          duty, and professional advisory fees.
        </p>

        <div className="mx-auto mt-8 max-w-2xl space-y-3 rounded-3xl border border-slate-200/80 bg-white p-6 text-left shadow-sm sm:p-8">
          {feesList.map((item, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#15803d]" />
              <span className="text-sm font-medium text-slate-700">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 9. ENGAGEMENT & FEES DARK CARD */}
      <section className="mx-auto max-w-5xl px-6 pb-8 lg:px-8">
        <div className="inc-dark-banner rounded-3xl px-6 py-12 text-center text-white shadow-xl sm:px-12">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#DFB14B] bg-[#DFB14B]/15">
            <svg className="h-6 w-6 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="6" />
              <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
            </svg>
          </div>
          <h2 className="font-serif text-2xl font-medium sm:text-3xl">Engagement &amp; Fees</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD5E1]">
            Every startup has distinct capital structures, state stamp duty rules, and compliance
            scopes. We tailor our retainer and incorporation fee proposal after an initial discovery
            call.
          </p>
          <div className="mt-6">
            <p className="font-serif text-2xl font-medium text-[#E8C97A] sm:text-3xl">
              Quoted per Engagement
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Final fee depends on entity type, authorized capital, and optional registrations.
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-8 py-3.5 text-sm font-semibold text-[#0B2244] shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#ECC262]"
          >
            Get a Custom Quote
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* 10. FREQUENTLY ASKED QUESTIONS */}
      <section className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
        <div className="mb-8 text-center">
          <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
            FAQ
          </span>
          <h2 className="mt-3 font-serif text-3xl text-[#0E2C59] sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:border-[#1B4E96]/30"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full cursor-pointer items-center justify-between px-6 py-4 text-left transition hover:bg-[#F8FAFC]"
                >
                  <span className="pr-4 text-sm font-bold text-[#0E2C59] sm:text-base">{faq.q}</span>
                  <svg
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#DFB14B]" : ""
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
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
      </section>

      {/* 11. DISCLAIMER */}
      <section className="mx-auto max-w-5xl px-6 pb-16 lg:px-8">
        <div className="rounded-2xl border border-slate-200/80 border-l-4 border-l-[#DFB14B] bg-white px-5 py-4 text-xs leading-relaxed text-slate-600">
          <strong className="text-[#0E2C59]">Disclaimer:</strong> This page is for informational
          purposes only and does not constitute formal legal or tax advice. Statutory timelines,
          government fees, and tax exemptions (including Section 80-IAC) are subject to prevailing
          MCA, CBDT, and DPIIT regulations.
        </div>
      </section>

      {/* CONSULTATION MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl sm:p-8">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 cursor-pointer rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              aria-label="Close modal"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            <h3 className="font-serif text-2xl font-medium text-[#0E2C59]">
              Book a CA Consultation
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Share your details and our team will reach out within 1 business day.
            </p>

            {formSubmitted ? (
              <div className="py-8 text-center">
                <CheckCircleIcon className="mx-auto mb-3 h-12 w-12 text-[#15803d]" />
                <p className="text-base font-bold text-[#0E2C59]">Request Received!</p>
                <p className="mt-1 text-xs text-slate-500">We will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0E2C59]">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Enter your name"
                    className="inc-input w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0E2C59]">
                    Email / Phone
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="you@company.com or +91..."
                    className="inc-input w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0E2C59]">
                    Service Needed
                  </label>
                  <select className="inc-input w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm">
                    <option>Private Limited Incorporation</option>
                    <option>LLP / OPC Registration</option>
                    <option>GST, TDS &amp; ROC Compliance Retainer</option>
                    <option>DPIIT &amp; Section 80-IAC Advisory</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-[#DFB14B] py-3 text-sm font-semibold text-[#0B2244] shadow-md transition hover:bg-[#ECC262]"
                >
                  Submit Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default IncorporationIndiaPage;