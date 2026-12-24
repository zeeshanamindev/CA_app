import React, { useState } from "react";
import { Link } from "react-router-dom";
import startupImg from "../../assets/images/cs_startup_image.jpg";
import Founder from "../../assets/images/ca_Vijay.jpg";
import "../../style/StartupTaxCompliance.css";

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

const IncorporationIndiaPage = () => {
  const [openFaq, setOpenFaq] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const heroStats = [
    { value: "8–12 Days", label: "Typical Incorporation" },
    { value: "100%", label: "Digital SPICe+ Filing" },
    { value: "PAN · TAN · GST", label: "Bundled Allotment" },
    { value: "Since 2013", label: "CA Partner Advisory" },
  ];

  const strategicFits = [
    {
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      ),
      title: "High-Growth Startups",
      desc: "Founders planning institutional funding, ESOPs, and DPIIT recognition under Section 80-IAC.",
    },
    {
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
          <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
        </svg>
      ),
      title: "Family-Owned Businesses",
      desc: "Transitioning traditional operations into structured Private Limited or LLP entities with clear governance.",
    },
    {
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
      title: "Foreign Subsidiaries",
      desc: "Global brands setting up wholly owned subsidiaries or liaison offices in India with FEMA compliance.",
    },
    {
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
      title: "Regulated Sectors",
      desc: "Fintech, Healthcare, and Edtech startups requiring strict statutory registrations and audit readiness.",
    },
  ];

  const deliverables = [
    { num: "01", title: "Certificate of Incorporation", desc: "Official COI issued by CRC with unique CIN." },
    { num: "02", title: "PAN & TAN Allotment", desc: "Company tax identifiers generated with incorporation." },
    { num: "03", title: "DSC for Directors", desc: "Class 3 Digital Signature Certificates procured." },
    { num: "04", title: "Director Identification (DIN)", desc: "DIN allocation for all proposed directors." },
    { num: "05", title: "Drafted MOA & AOA", desc: "Customized main objects tailored to your business." },
    { num: "06", title: "GST & LUT Filing", desc: "GST registration and export LUT setup if applicable." },
    { num: "07", title: "PF, ESIC & Shops Act", desc: "Essential labour & establishment registrations." },
    { num: "08", title: "EPFO & Professional Tax", desc: "State-compliant employer tax onboarding." },
  ];

  const retainerTiers = [
    {
      num: "01",
      name: "Starter Tier",
      tag: "Pre-Revenue",
      badgeStyle: "bg-[#E8EEF7] text-[#0E2C59]",
      accent: "border-t-[#0E2C59]",
      desc: "Designed for early-stage, pre-revenue startups. Covers core bookkeeping, quarterly TDS filings, nil/basic GST returns, and mandatory annual ROC compliance to keep your entity in good standing.",
    },
    {
      num: "02",
      name: "Growth Tier",
      tag: "Scaling Teams",
      badgeStyle: "bg-emerald-50 text-[#15803d]",
      accent: "border-t-[#15803d]",
      desc: "Built for revenue-generating startups scaling teams and transactions. Includes monthly GST reconciliation, payroll TDS, MIS reporting, board meeting minutes, and statutory audit coordination.",
    },
    {
      num: "03",
      name: "Scale Tier",
      tag: "Funded / Virtual CFO",
      badgeStyle: "bg-amber-50 text-[#B88B2B]",
      accent: "border-t-[#DFB14B]",
      desc: "Comprehensive virtual CFO and compliance suite for funded companies. Encompasses investor reporting, FEMA/FDI filings, transfer pricing reviews, Section 80-IAC tax planning, and dedicated partner advisory.",
    },
  ];

  const lifecycle = [
    { step: "Step 01", activity: "Entity Selection & Name Reservation (RUN / SPICe+ Part A)", timeline: "Day 1 – Day 2" },
    { step: "Step 02", activity: "DSC Procurement & DIN Allocation for Proposed Directors", timeline: "Day 2 – Day 4" },
    { step: "Step 03", activity: "Drafting of MOA, AOA & Statutory Declarations (INC-9, DIR-2)", timeline: "Day 4 – Day 6" },
    { step: "Step 04", activity: "Filing SPICe+ Part B, AGILE-PRO-S & Stamp Duty Payment", timeline: "Day 6 – Day 8" },
    { step: "Step 05", activity: "CRC Review, Certificate of Incorporation, PAN & TAN Issuance", timeline: "Day 8 – Day 12" },
    { step: "Step 06", activity: "Current Bank Account Opening & Commencement of Business (INC-20A)", timeline: "Within 180 Days" },
    { step: "Step 07", activity: "DPIIT Startup India Recognition & First Auditor Appointment (ADT-1)", timeline: "Within 30 Days" },
    { step: "Step 08", activity: "Ongoing Monthly GST, TDS, Payroll & Annual ROC Retainer Setup", timeline: "Continuous" },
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
      {/* 1. HERO SECTION (Matches Landing Page Dark Navy + Gold Italic Aesthetic) */}
      <section className="inc-hero-bg relative overflow-hidden text-white">
        <div className="inc-hero-grid pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-10 pb-24 lg:px-8 lg:pt-12 lg:pb-28">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-[#CBD5E1]"
          >
            <Link to="/" className="transition hover:text-[#E8C97A]">
              Home
            </Link>
            <span className="text-[#DFB14B]">/</span>
            <Link to="/services" className="transition hover:text-[#E8C97A]">
              Services
            </Link>
            <span className="text-[#DFB14B]">/</span>
            <span className="text-[#E8C97A]">Incorporation &amp; Setup</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="inc-glass-pill mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8C97A]">
                <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                Chartered Accountants • Mumbai &amp; Pan-India
              </div>

              <h1 className="font-serif text-4xl font-medium leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                Startup incorporation,{" "}
                <span className="block italic font-normal text-[#E8C97A]">
                  not just a filing vendor.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                End-to-end Private Limited, LLP, and OPC registration with GST, TDS, ROC,
                DPIIT &amp; Section 80-IAC advisory — handled by experienced Chartered
                Accountants so your startup starts investor-ready.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-7 py-3.5 text-sm font-semibold text-[#081B36] shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#ECC262]"
                >
                  Book Consultation
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#lifecycle"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition duration-300 hover:border-[#E8C97A] hover:bg-white/10"
                >
                  View Roadmap
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#CBD5E1]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#DFB14B]" />
                  MCA SPICe+ Portal
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#DFB14B]" />
                  Transparent Gov. Challans
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#DFB14B]" />
                  Zero Physical Visits
                </span>
              </div>
            </div>

            {/* Right Image Card */}
            <div className="flex justify-center lg:col-span-5">
              <div className="relative w-full max-w-md">
                <div className="pointer-events-none absolute -top-3 -right-3 h-24 w-24 rounded-tr-3xl border-t-2 border-r-2 border-[#DFB14B]/50" />
                <div className="pointer-events-none absolute -bottom-3 -left-3 h-24 w-24 rounded-bl-3xl border-b-2 border-l-2 border-[#DFB14B]/50" />

                <div className="inc-image-frame relative overflow-hidden rounded-2xl border border-white/15 bg-[#0E2C59] p-2 shadow-2xl">
                  <img
                    src={startupImg}
                    alt="CA Vijay R Singh & Co. - TDS, GST, ROC, ITR Compliance Services"
                    className="h-auto w-full rounded-xl object-cover"
                  />
                </div>

                {/* Floating Top-Left Badge */}
                <div className="inc-floating-badge absolute -top-4 -left-3 flex items-center gap-2 rounded-xl border border-white/20 bg-[#081B36]/90 px-3.5 py-2 text-white shadow-xl backdrop-blur-md sm:-left-6">
                  <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                  <span className="text-[11px] font-semibold tracking-wide">
                    100% Online Process
                  </span>
                </div>

                {/* Floating Bottom-Right Badge */}
                <div className="inc-floating-badge absolute -right-2 -bottom-4 flex items-center gap-2.5 rounded-xl border border-[#DFB14B]/30 bg-[#081B36]/95 px-4 py-2.5 text-white shadow-xl backdrop-blur-md sm:-right-5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#DFB14B]/20 text-[#E8C97A]">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="8" r="6" />
                      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                    </svg>
                  </div>
                  <div className="leading-tight">
                    <p className="text-[11px] font-bold text-white">Verified CA Advisory</p>
                    <p className="text-[10px] text-[#CBD5E1]">MCA &amp; DPIIT Ready</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERLAPPING STATS BAR (Just like landing page) */}
      <section className="relative z-20 mx-auto -mt-12 max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-x divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_20px_50px_rgba(8,27,54,0.1)] md:grid-cols-4 md:divide-y-0">
          {heroStats.map((stat, idx) => (
            <div key={idx} className="px-5 py-5 text-center sm:py-6">
              <p className="font-serif text-xl font-medium text-[#081B36] sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-slate-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. PARTNER APPROACH / QUICK ANSWER SECTION */}
      <section className="inc-soft-section py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Framed Founder Image */}
            <div className="flex justify-center lg:col-span-5">
              <div className="relative w-full max-w-sm">
                <div className="pointer-events-none absolute -top-3 -left-3 h-full w-full rounded-2xl border-2 border-[#0E2C59]/15" />
                <div className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full rounded-2xl border-2 border-[#DFB14B]/45" />
                <div className="relative overflow-hidden rounded-2xl bg-[#081B36] shadow-xl">
                  <img
                    src={Founder}
                    alt="CA Vijay R Singh"
                    className="h-auto w-full object-cover object-top"
                  />
                  <div className="absolute right-3 bottom-3 left-3 rounded-xl border border-white/15 bg-[#081B36]/90 px-4 py-3 text-white backdrop-blur-md">
                    <p className="font-serif text-sm font-medium text-white">CA Vijay R Singh</p>
                    <p className="text-[11px] text-[#E8C97A]">Founder &amp; Managing Partner • Since 2013</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="space-y-5 lg:col-span-7">
              <span className="inc-section-pill">WHO LEADS YOUR FILING</span>

              <h2 className="font-serif text-3xl font-medium leading-tight text-[#081B36] sm:text-4xl">
                Built for serious founders{" "}
                <span className="italic font-normal text-[#B88B2B]">and growing businesses</span>
              </h2>

              <p className="text-sm leading-relaxed text-slate-600 sm:text-[15.5px]">
                Incorporation is not just about getting a certificate—it shapes your equity
                structure, tax holiday eligibility, and investor due diligence. Our team
                handles your setup with partner-level oversight from Day 1.
              </p>

              {/* Quick Answer Callout */}
              <div className="rounded-2xl border border-[#DFB14B]/40 border-l-4 border-l-[#DFB14B] bg-[#FDFBF5] p-5 shadow-sm">
                <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#B88B2B]">
                  Quick Answer
                </p>
                <p className="text-sm leading-relaxed text-slate-700">
                  Private Limited, LLP, and OPC registrations in India are completed 100% online
                  via the MCA SPICe+ portal in 8–12 working days, including PAN, TAN, GST, and
                  post-incorporation ROC compliance setup.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                {["Direct CA Partner Oversight", "DPIIT & 80-IAC Planning", "Clean Investor-Ready Cap Table", "On-Time ROC & GST Setup"].map((point, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-xs font-semibold text-[#081B36] shadow-sm">
                    <CheckCircleIcon className="h-4 w-4 shrink-0 text-[#DFB14B]" />
                    {point}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STRATEGIC FIT GRID (Clean White Cards with Navy Icon Boxes) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="inc-section-pill">WHO WE SERVE</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              Strategic fit:{" "}
              <span className="italic font-normal text-[#B88B2B]">is this right for you?</span>
            </h2>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm text-slate-600">
              Tailored incorporation and compliance frameworks for every stage of business growth.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {strategicFits.map((item, idx) => (
              <div
                key={idx}
                className="inc-card-3d rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#081B36] shadow-md">
                  {item.icon}
                </div>
                <h3 className="mb-2 text-base font-bold text-[#081B36]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FINAL DELIVERABLES (Dark Navy Glassmorphic Section — matches "Six commitments" on Landing Page) */}
      <section className="inc-dark-section relative overflow-hidden py-16 text-white lg:py-20">
        <div className="inc-hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="inc-glass-pill inline-block rounded-full px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8C97A]">
              FINAL DELIVERABLES
            </span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-white sm:text-4xl">
              Everything included in{" "}
              <span className="italic font-normal text-[#E8C97A]">your setup</span>
            </h2>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#CBD5E1]">
              Complete statutory documentation delivered cleanly upon incorporation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {deliverables.map((item, idx) => (
              <div
                key={idx}
                className="inc-glass-card rounded-2xl p-5 transition duration-300"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-serif text-lg font-medium text-[#E8C97A]">
                    {item.num}
                  </span>
                  <CheckCircleIcon className="h-4 w-4 text-[#22c55e]" />
                </div>
                <h3 className="text-sm font-bold text-white">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* DPIIT Highlight Strip inside Dark Section */}
          <div className="mt-10 rounded-2xl border border-[#DFB14B]/35 bg-[#DFB14B]/10 p-6 backdrop-blur-sm sm:p-7">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E8C97A]">
                  Bonus Tax Advantage
                </p>
                <h3 className="mt-1 font-serif text-xl font-medium text-white sm:text-2xl">
                  DPIIT Recognition &amp; Section 80-IAC Tax Holiday
                </h3>
                <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                  Eligible Private Limited Companies and LLPs can unlock a 100% income tax
                  exemption for 3 consecutive years, faster patent filings, and investor-ready
                  compliance reviews.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="shrink-0 cursor-pointer rounded-full bg-[#DFB14B] px-6 py-2.5 text-xs font-semibold text-[#081B36] shadow-md transition hover:bg-[#ECC262]"
              >
                Check Eligibility
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. THREE-TIER RETAINER */}
      <section className="inc-soft-section py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="inc-section-pill">RETAINER PLANS</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              Three-tier compliance{" "}
              <span className="italic font-normal text-[#B88B2B]">retainers</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {retainerTiers.map((tier, idx) => (
              <div
                key={idx}
                className={`inc-card-3d rounded-2xl border border-slate-200/80 border-t-4 bg-white p-7 shadow-sm ${tier.accent}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${tier.badgeStyle}`}>
                    {tier.tag}
                  </span>
                  <span className="font-serif text-lg text-slate-300">{tier.num}</span>
                </div>
                <h3 className="mt-5 font-serif text-2xl font-medium text-[#081B36]">{tier.name}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{tier.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ENGAGEMENT LIFECYCLE */}
      <section id="lifecycle" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="inc-section-pill">ROADMAP</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              How we <span className="italic font-normal text-[#B88B2B]">engage</span>
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#081B36] text-xs uppercase tracking-wider text-white sm:text-sm">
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

      {/* 8. COSTS & TRANSPARENT FEES */}
      <section className="inc-soft-section py-16">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <span className="inc-section-pill">PRICING</span>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
            Transparent costs,{" "}
            <span className="italic font-normal text-[#B88B2B]">zero surprises</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600">
            Before initiating any filing, we provide a clear breakup of government challans, stamp
            duty, and professional advisory fees.
          </p>

          <div className="mx-auto mt-8 max-w-2xl space-y-3 rounded-2xl border border-slate-200/80 bg-white p-6 text-left shadow-sm sm:p-8">
            {feesList.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#15803d]" />
                <span className="text-sm font-medium text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. SPLIT FAQ SECTION (Matches Landing Page Left Heading + Right Accordion) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Info Column */}
            <div className="lg:col-span-4">
              <span className="inc-section-pill">FAQ</span>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
                Frequently asked{" "}
                <span className="italic font-normal text-[#B88B2B]">questions</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Clear answers to common founder questions about company registration, timelines,
                and post-incorporation rules.
              </p>

              <div className="mt-6 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5">
                <p className="text-sm font-bold text-[#081B36]">Still have questions?</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Speak directly with our CA desk for guidance on your entity structure.
                </p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#1B4E96] transition hover:text-[#DFB14B]"
                >
                  Schedule a Call
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Right Accordion Column */}
            <div className="space-y-3 lg:col-span-8">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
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
                          isOpen
                            ? "bg-[#081B36] text-[#E8C97A]"
                            : "bg-[#F1F5F9] text-slate-600"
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

      {/* 10. BOTTOM DARK CTA BANNER (Matches Landing Page Bottom Card) */}
      <section className="mx-auto max-w-5xl px-6 pb-12 lg:px-8">
        <div className="inc-dark-banner relative overflow-hidden rounded-3xl px-6 py-12 text-center text-white shadow-2xl sm:px-12 sm:py-14">
          <div className="inc-hero-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative z-10">
            <h2 className="mx-auto max-w-2xl font-serif text-2xl font-medium leading-snug sm:text-3xl lg:text-[2.1rem]">
              Send us your structure. We&apos;ll reply with a{" "}
              <span className="italic font-normal text-[#E8C97A]">
                clear timeline and fee quote
              </span>{" "}
              within one working day.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#CBD5E1]">
              Quoted per engagement based on entity type, authorized capital, and optional
              registrations.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-8 py-3.5 text-sm font-semibold text-[#081B36] shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#ECC262]"
              >
                Get a Custom Quote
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

      {/* 11. DISCLAIMER */}
      <section className="mx-auto max-w-5xl px-6 pb-16 lg:px-8">
        <div className="rounded-2xl border border-slate-200/80 border-l-4 border-l-[#DFB14B] bg-white px-5 py-4 text-xs leading-relaxed text-slate-600">
          <strong className="text-[#081B36]">Disclaimer:</strong> This page is for informational
          purposes only and does not constitute formal legal or tax advice. Statutory timelines,
          government fees, and tax exemptions (including Section 80-IAC) are subject to prevailing
          MCA, CBDT, and DPIIT regulations.
        </div>
      </section>

      {/* CONSULTATION MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm">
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

            <h3 className="font-serif text-2xl font-medium text-[#081B36]">
              Book a CA Consultation
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Share your details and our team will reach out within 1 business day.
            </p>

            {formSubmitted ? (
              <div className="py-8 text-center">
                <CheckCircleIcon className="mx-auto mb-3 h-12 w-12 text-[#15803d]" />
                <p className="text-base font-bold text-[#081B36]">Request Received!</p>
                <p className="mt-1 text-xs text-slate-500">We will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#081B36]">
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
                  <label className="mb-1 block text-xs font-semibold text-[#081B36]">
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
                  <label className="mb-1 block text-xs font-semibold text-[#081B36]">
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
                  className="w-full cursor-pointer rounded-full bg-[#DFB14B] py-3 text-sm font-semibold text-[#081B36] shadow-md transition hover:bg-[#ECC262]"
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