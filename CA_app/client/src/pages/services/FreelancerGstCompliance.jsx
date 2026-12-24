import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Founder from "../../assets/images/ca_Vijay.jpg";
import "../../style/freelancerGst.css";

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

const FreelancerGstCompliance = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);

  const heroStats = [
    { value: "₹20L+", label: "Threshold Limit" },
    { value: "0% Export", label: "LUT Support" },
    { value: "GSTR-1 & 3B", label: "2B Reconciled" },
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
      title: "B2B Freelancers",
      desc: "Where corporate clients require GST-compliant invoices to claim Input Tax Credit (ITC).",
    },
    {
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
      title: "E-Commerce Sellers",
      desc: "Selling through platforms or marketplaces that mandate active GST registration from Day 1.",
    },
    {
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      ),
      title: "Inter-State Supply",
      desc: "Supplying goods or taxable services across state boundaries where GST applies.",
    },
    {
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
      title: "Voluntary Registration",
      desc: "Below threshold but opting in for B2B credibility, client onboarding, and claiming ITC.",
    },
    {
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
          <path d="M16 16h5v5" />
        </svg>
      ),
      title: "Above Threshold",
      desc: "Crossed ₹20L annual service receipts (₹10L in special states) and need clean filing.",
    },
    {
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      ),
      title: "Composition Scheme",
      desc: "Up to ₹50L domestic service turnover looking for simplified 6% flat-rate quarterly filing.",
    },
  ];

  const deliverables = [
    { num: "01", title: "GST Registration & GSTIN", desc: "Complete REG-01 filing to approval." },
    { num: "02", title: "Monthly GSTR-1 Filing", desc: "Outward supplies & invoice summary." },
    { num: "03", title: "Monthly GSTR-3B & Tax", desc: "Net tax working & challan support." },
    { num: "04", title: "Quarterly CMP-08", desc: "For Composition Scheme taxpayers." },
    { num: "05", title: "Annual GSTR-9 Return", desc: "Full-year consolidated return filing." },
    { num: "06", title: "Invoice & SAC Code Setup", desc: "Compliant domestic & export templates." },
    { num: "07", title: "GSTR-2B ITC Reconciliation", desc: "Matched credit before every filing." },
    { num: "08", title: "LUT Filing for Exports", desc: "Zero-rated billing for foreign clients." },
  ];

  const gstRoutes = [
    {
      title: "Below Threshold (≤ ₹20L)",
      tag: "Optional / Voluntary",
      border: "border-t-[#0E2C59]",
      badge: "bg-[#E8EEF7] text-[#0E2C59]",
      desc: "GST registration is optional unless exporting via certain routes or required by B2B clients. Avoids monthly compliance overhead until you scale.",
    },
    {
      title: "Above Threshold (> ₹20L)",
      tag: "Regular Scheme",
      border: "border-t-[#15803d]",
      badge: "bg-emerald-50 text-[#15803d]",
      desc: "Mandatory registration. File monthly GSTR-1 & GSTR-3B (or QRMP quarterly), claim full Input Tax Credit, and bill both domestic and export clients seamlessly.",
    },
    {
      title: "Composition (Sec 10(2A))",
      tag: "Flat 6% Rate",
      border: "border-t-[#DFB14B]",
      badge: "bg-amber-50 text-[#B88B2B]",
      desc: "Available for domestic service providers up to ₹50L turnover. Pay flat 6% tax with simple quarterly statements — no ITC claim and no inter-state supplies.",
    },
  ];

  const lifecycle = [
    { step: "Step 01", activity: "Scoping Call (Turnover, Domestic vs Export, Client Profile)", timeline: "Day 1" },
    { step: "Step 02", activity: "GST Registration Application (REG-01) & Verification", timeline: "1 – 2 Days" },
    { step: "Step 03", activity: "Invoice, SAC Code & LUT Setup (for export billing)", timeline: "2 – 3 Days" },
    { step: "Step 04", activity: "Monthly Filings (GSTR-1 by 11th, GSTR-3B by 20th)", timeline: "Monthly" },
    { step: "Step 05", activity: "GSTR-2B ITC Reconciliation & Credit Tracking", timeline: "Monthly" },
    { step: "Step 06", activity: "Annual Return (GSTR-9) & Year-End Tie-Up", timeline: "Annual" },
    { step: "Step 07", activity: "Ongoing Notice Replies & Compliance Advisory", timeline: "As Triggered" },
  ];

  const feesList = [
    "No government fee for GST registration or LUT filing on the portal",
    "Monthly GSTR-1 & GSTR-3B filing with zero portal charges",
    "Annual GSTR-9 / 9C filing (where applicable) — no hidden government fees",
    "Late fees (₹20–₹50/day) and 18% interest avoided with timely calendar tracking",
    "Clear written quote agreed upfront before any filing work begins",
  ];

  const faqs = [
    {
      q: "I am a freelancer below ₹20 lakh. Should I register for GST?",
      a: "It is not mandatory below ₹20 lakh (₹10 lakh in special category states) unless you sell via e-commerce platforms requiring GST or want to bill corporate clients who ask for GST invoices to claim ITC.",
    },
    {
      q: "What is the Composition Scheme for freelancers?",
      a: "Under Section 10(2A), domestic service providers with turnover up to ₹50 lakh can opt to pay a flat 6% GST (3% CGST + 3% SGST) and file simplified quarterly statements instead of monthly returns. However, you cannot claim ITC or make inter-state supplies.",
    },
    {
      q: "How do I charge GST to international clients?",
      a: "Export of services is treated as a zero-rated supply under GST. By filing a Letter of Undertaking (LUT) annually, you can raise invoices at 0% GST without paying IGST upfront.",
    },
    {
      q: "What happens if I miss a monthly GSTR-1 or GSTR-3B filing?",
      a: "Late fees of ₹50 per day (₹20 per day for nil returns) apply automatically, along with 18% p.a. interest on any unpaid tax liability. We track every due date proactively to keep your filings on time.",
    },
    {
      q: "Can I claim Input Tax Credit (ITC) on my laptop, software, and internet?",
      a: "Yes. Under the regular scheme, you can claim ITC on eligible business expenses (laptops, SaaS tools, coworking rent, internet, professional fees) provided the vendor has uploaded the invoice to your GSTR-2B.",
    },
    {
      q: "Do I need to file GSTR-9 (Annual Return)?",
      a: "GSTR-9 is mandatory if your aggregate annual turnover exceeds ₹2 crore. For turnover below ₹2 crore, GSTR-9 is currently optional as notified by CBIC.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#0E2442] antialiased">
      {/* 1. HERO HEADER WITH COMPACT BREADCRUMB */}
      <section className="fgst-hero-bg relative overflow-hidden text-white">
        <div className="fgst-hero-grid pointer-events-none absolute inset-0" />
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
            <span className="text-[#E8C97A]">Freelancer GST Compliance</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="fgst-glass-pill mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8C97A]">
                <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                Chartered Accountants • Mumbai &amp; Pan-India
              </div>

              <h1 className="font-serif text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[3.1rem]">
                GST Compliance for{" "}
                <span className="italic font-normal text-[#E8C97A]">
                  Freelancers &amp; Solopreneurs
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                GST registration, monthly returns, export LUT filing, and annual compliance
                for freelancers, consultants, and solopreneurs — structured for real-world
                service work, not factory templates.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate("/appointment")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-7 py-3.5 text-sm font-semibold text-[#081B36] shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#ECC262]"
                >
                  Schedule a Call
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

            {/* Right Founder Card */}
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
                        Direct Partner Oversight • Sec 22–24 CGST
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
      <section className="fgst-soft-section pt-12 pb-6">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="rounded-2xl border border-[#DFB14B]/40 border-l-4 border-l-[#DFB14B] bg-[#FDFBF5] p-6 shadow-sm">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B88B2B]">
              Quick Summary
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-[15.5px]">
              Most freelancers approach GST with the exact wrong defaults — either registering
              too early or missing export LUT benefits. We handle registration, monthly
              GSTR-1 &amp; GSTR-3B returns, GSTR-2B ITC matching, annual reconciliation, and
              audit support so your compliance stays clean and penalty-free.
            </p>
          </div>
        </div>
      </section>

      {/* 4. STRATEGIC FIT GRID */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="fgst-section-pill">WHO WE SERVE</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              Strategic fit:{" "}
              <span className="italic font-normal text-[#B88B2B]">is this right for you?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {strategicFits.map((item, idx) => (
              <div
                key={idx}
                className="fgst-card-3d rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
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
      <section className="fgst-dark-section relative overflow-hidden py-16 text-white lg:py-20">
        <div className="fgst-hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="fgst-glass-pill inline-block rounded-full px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8C97A]">
              FINAL DELIVERABLES
            </span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-white sm:text-4xl">
              Final deliverables{" "}
              <span className="italic font-normal text-[#E8C97A]">checklist</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {deliverables.map((item) => (
              <div key={item.num} className="fgst-glass-card rounded-2xl p-5 transition duration-300">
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

      {/* 6. THREE GST ROUTES FOR FREELANCERS */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="fgst-section-pill">GST OPTIONS</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              Understanding the{" "}
              <span className="italic font-normal text-[#B88B2B]">three GST routes</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {gstRoutes.map((item) => (
              <div
                key={item.title}
                className={`fgst-card-3d rounded-2xl border border-slate-200/80 border-t-4 bg-white p-7 shadow-sm ${item.border}`}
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

      {/* 7. ENGAGEMENT LIFECYCLE TABLE */}
      <section id="lifecycle" className="fgst-soft-section py-16">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="fgst-section-pill">PROCESS</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              The engagement <span className="italic font-normal text-[#B88B2B]">lifecycle</span>
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            <table className="w-full min-w-[600px] border-collapse text-left">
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
                    className={`fgst-table-row ${idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}`}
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

      {/* 8. COSTS AND FEES */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <span className="fgst-section-pill">PRICING</span>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
            Costs and <span className="italic font-normal text-[#B88B2B]">fees</span>
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Clear statutory position — zero hidden government or portal charges.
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

      {/* 9. BOTTOM DARK CTA BANNER */}
      <section className="mx-auto max-w-5xl px-6 pb-10 lg:px-8">
        <div className="fgst-dark-banner relative overflow-hidden rounded-3xl px-6 py-12 text-center text-white shadow-2xl sm:px-12 sm:py-14">
          <div className="fgst-hero-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative z-10">
            <h2 className="font-serif text-2xl font-medium sm:text-3xl">
              Engagement &amp; <span className="italic font-normal text-[#E8C97A]">Fees</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD5E1]">
              We manage your GST cycle end-to-end — registration, GSTR-1 &amp; GSTR-3B
              filing, ITC reconciliation, and notice support — scoped to your turnover and
              billing profile during an initial call.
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

      {/* 10. SPLIT FAQ SECTION */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="fgst-section-pill">FAQ</span>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
                Frequently asked{" "}
                <span className="italic font-normal text-[#B88B2B]">questions</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Practical answers on thresholds, export LUT billing, ITC claims, and
                composition scheme rules.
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
                      type="button"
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

      {/* 11. DISCLAIMER */}
      <section className="mx-auto max-w-5xl px-6 pb-16 lg:px-8">
        <div className="rounded-2xl border border-slate-200/80 border-l-4 border-l-[#DFB14B] bg-white px-5 py-4 text-xs leading-relaxed text-slate-600">
          <strong className="text-[#081B36]">Disclaimer:</strong> This page is for
          informational purposes only and does not constitute formal legal or tax advice.
          GST thresholds, rates, and filing deadlines are subject to prevailing provisions
          of the CGST/SGST/IGST Acts and CBIC notifications.
        </div>
      </section>
    </div>
  );
};

export default FreelancerGstCompliance;