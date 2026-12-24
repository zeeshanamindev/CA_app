import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../style/nriTaxation.css";

// Quick Answer pill tags
const PILL_TAGS = [
  "Residency Check",
  "DTAA Relief",
  "Capital Gains",
  "Property TDS",
  "Form 15CA/15CB",
  "ITR-2 / ITR-3",
  "NRO Repatriation",
  "Lower TDS Cert",
];

// Compact stats bar (matches landing page)
const HERO_STATS = [
  { value: "FY 2026–27", label: "Updated Tax Rules" },
  { value: "90+ Treaties", label: "DTAA Relief Covered" },
  { value: "USD 1M / FY", label: "15CA/15CB Remittance" },
  { value: "100% Online", label: "Global CA Support" },
];

// Inline SVG helpers
function CheckCircleIcon({ className = "h-5 w-5 text-[#15803d]" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function ChevronDown({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6" />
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

function MessageIcon({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

// Section 3: "Is this for you?" cards
const FOR_YOU_ITEMS = [
  {
    title: "NRIs Selling Property in India",
    description:
      "Navigate 20%+ TDS deductions on sale proceeds, apply for Form 13 Lower TDS Certificates, and claim Section 54 exemptions.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: "Salaried & Returning NRIs",
    description:
      "Structure your move back to India with RNOR tax benefits, ESOP reporting, and split-year residency calculations.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
  {
    title: "Overseas Investors (Stocks/MFs)",
    description:
      "Accurate short-term and long-term capital gains reconciliation for Indian equities, mutual funds, and bonds.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
  {
    title: "Rental Income Owners",
    description:
      "Claim standard 30% deductions, municipal taxes, and ensure seamless tenant TDS credit in Form 26AS & AIS.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
        <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
      </svg>
    ),
  },
  {
    title: "Inheritance & Gift Tax Cases",
    description:
      "Compliant tax reporting for inherited real estate, family settlements, and cross-border monetary gifts.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 12 20 22 4 22 4 12" />
        <rect x="2" y="7" width="20" height="5" />
        <line x1="12" y1="22" x2="12" y2="7" />
        <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
        <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
      </svg>
    ),
  },
  {
    title: "High-Net-Worth Global Indians",
    description:
      "Multi-jurisdiction DTAA planning, Schedule FA disclosures, and compliant NRO to NRE fund repatriation.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
];

// Section 4: Three statuses comparison table
const RESIDENCY_ROWS = [
  {
    status: "NRI (Non-Resident)",
    indianIncome: "Taxable in India",
    globalIncome: "Not Taxable in India",
    keyImpact:
      "Only India-sourced income (rent, capital gains, interest) is taxed. Eligible for DTAA relief and Lower TDS certificates.",
  },
  {
    status: "RNOR (Resident but Not Ordinarily Resident)",
    indianIncome: "Taxable in India",
    globalIncome: "Generally Exempt*",
    keyImpact:
      "Ideal transition window for returning NRIs (2–3 years). Foreign passive income remains exempt unless derived from a business controlled in India.",
  },
  {
    status: "ROR (Resident and Ordinarily Resident)",
    indianIncome: "Taxable in India",
    globalIncome: "Taxable in India",
    keyImpact:
      "Worldwide income is taxed in India. Mandatory reporting of all foreign bank accounts & assets in Schedule FA (Black Money Act compliance).",
  },
];

// Section 5: Interactive Vertical Timeline
const WORK_STEPS = [
  {
    step: 1,
    title: "Residency & Scope Review",
    timeline: "Day 1–2",
    description:
      "We analyze your passport entry/exit stamps, calculate exact stay days under Section 6 (182-day / 120-day rules), and confirm your residential status (NRI, RNOR, or ROR) along with filing scope.",
    bullets: [
      "Physical presence audit using visa & immigration stamps",
      "Determination of applicable ITR form (ITR-2 / ITR-3) & DTAA treaty",
    ],
    tags: ["Section 6 Audit", "Status Check", "Scope Finalized"],
    note: "Proper residency classification prevents double taxation and avoids wrongful Schedule FA penalties.",
  },
  {
    step: 2,
    title: "Document Collection",
    timeline: "Day 3–5",
    description:
      "Secure digital collection of Form 26AS, AIS/TIS, NRO/NRE bank statements, broker capital gains reports, property sale deeds, and overseas Tax Residency Certificates (TRC).",
    bullets: [
      "Shared encrypted checklist tailored to your income sources",
      "Verification of TDS certificates (Form 16 / 16A / 16B)",
    ],
    tags: ["Encrypted Upload", "AIS / 26AS", "TRC Review"],
  },
  {
    step: 3,
    title: "Computation & DTAA Check",
    timeline: "Day 6–8",
    description:
      "Detailed income computation factoring in capital gains indexation/grandfathering, Section 54/54EC exemptions, and Foreign Tax Credit (FTC) under the applicable DTAA.",
    bullets: [
      "Draft tax computation shared for your review and approval",
      "Preparation of Form 67 / Form 10F where treaty relief applies",
    ],
    tags: ["Tax Computation", "DTAA Credit", "Form 10F / 67"],
  },
  {
    step: 4,
    title: "Return Filing & E-Verification",
    timeline: "Day 9–10",
    description:
      "Filing of your Income Tax Return on the e-Filing portal followed by guided instant e-verification via net banking, Aadhaar OTP, or EVC.",
    bullets: [
      "Zero-error JSON validation before final submission",
      "Acknowledgment (ITR-V) and refund status tracking enabled",
    ],
    tags: ["ITR-2 / ITR-3", "E-Verification", "ITR-V Issued"],
  },
  {
    step: 5,
    title: "Repatriation / 15CA-15CB (if needed)",
    timeline: "As Required",
    description:
      "For transferring property sale proceeds or accumulated funds from your NRO to NRE/overseas bank account (up to USD 1 million per FY), we issue CA Certificate Form 15CB and file Form 15CA.",
    bullets: [
      "Source-of-funds verification & FEMA compliance check",
      "Coordination with your Indian bank for swift remittance",
    ],
    tags: ["Form 15CB", "Form 15CA", "FEMA / USD 1M"],
  },
  {
    step: 6,
    title: "Ongoing Support & Notices",
    timeline: "Year-Round",
    description:
      "Post-filing CPC processing alerts, refund follow-ups, rectification filings (Section 154), and representation in case of routine Income Tax Department notices.",
    bullets: [
      "Dedicated partner support across time zones",
      "Proactive reminders for advance tax & FY 2027–28 planning",
    ],
    tags: ["CPC Tracking", "Notice Support", "Year-Round CA"],
  },
];

// Section 6: Dark Navy 6 things
const SIX_THINGS = [
  {
    num: "01",
    title: "Accurate Residency Classification",
    desc: "Exact stay-day computation under the 182-day and 120-day rules so you never overpay tax or miss RNOR benefits.",
  },
  {
    num: "02",
    title: "Maximum DTAA Credit",
    desc: "Structured treaty relief under India’s DTAAs with the USA, UK, UAE, Singapore, Canada, Australia, and more.",
  },
  {
    num: "03",
    title: "Lower TDS (Form 13) Support",
    desc: "End-to-end representation before the Assessing Officer to reduce heavy TDS on property sales to your actual tax liability.",
  },
  {
    num: "04",
    title: "Complete Audit Trail",
    desc: "Clean, working-paper-backed computations that hold up seamlessly during bank remittances and tax scrutiny.",
  },
  {
    num: "05",
    title: "Notice Representation",
    desc: "Timely, fact-based responses to automated CPC intimations (143(1)) or scrutiny notices without you needing to fly to India.",
  },
  {
    num: "06",
    title: "Dedicated Partner Access",
    desc: "Direct coordination with senior Chartered Accountants in Mumbai familiar with cross-border NRI matters.",
  },
];

// Section 7: "What you get" checklist
const DELIVERABLES = [
  "Filed ITR Acknowledgement (ITR-V)",
  "Detailed Tax Computation Sheet",
  "DTAA Working & Form 10F Preparation",
  "TDS Reconciliation vs AIS / Form 26AS",
  "Capital Gains Statement & Working",
  "Refund Tracking & Bank Validation",
  "15CA / 15CB Remittance Coordination",
  "Annual NRI Compliance Calendar",
];

// Section 8: "Papers to keep ready" table
const DOCUMENTS_TABLE = [
  {
    category: "Identity & Residency",
    docs: "PAN card, Passport copy (all stamped pages for stay-day calculation), OCI/PIO card (if applicable), Indian & overseas address details.",
  },
  {
    category: "Income & TDS Proofs",
    docs: "Form 26AS, AIS/TIS, Form 16/16A, NRO/NRE bank statements for FY 2025–26 / 2026–27, interest certificates from Indian banks.",
  },
  {
    category: "Property / Capital Gains",
    docs: "Original purchase deed, sale deed, stamp duty receipts, improvement invoices, broker capital gains statement (stocks/mutual funds).",
  },
  {
    category: "Bank & Remittance",
    docs: "NRO/NRE account details for tax refunds, SWIFT/FIRC records (for foreign remittances), existing Form 15CA/15CB copies if any.",
  },
  {
    category: "Foreign Tax Credits",
    docs: "Overseas Tax Residency Certificate (TRC), foreign tax returns or W-2/P60/assessment orders for claiming DTAA credit via Form 67.",
  },
];

// Section 9: "Who it's for" 2x2 grid
const WHO_ITS_FOR = [
  {
    title: "Individual NRIs & OCIs",
    desc: "Salaried professionals, business owners, and Overseas Citizens of India managing Indian bank accounts, investments, or rental properties.",
  },
  {
    title: "Returning Indians (RNOR)",
    desc: "Expats relocating permanently to India who want to legally safeguard foreign income during their 2 to 3-year RNOR window.",
  },
  {
    title: "Global Families & Estates",
    desc: "Families holding legacy assets, joint accounts, or inherited properties requiring smooth succession and tax-efficient repatriation.",
  },
  {
    title: "Co-owners & Inheritors",
    desc: "Non-resident co-owners selling ancestral or jointly held real estate in Mumbai and across India needing coordinated TDS & tax filings.",
  },
];

// Section 10: FAQ Accordion (8 questions)
const FAQ_ITEMS = [
  {
    q: "When is an NRI required to file ITR in India?",
    a: "An NRI must file an Income Tax Return in India if their total taxable income sourced in India exceeds the basic exemption limit (₹2.5 lakh under old regime / ₹3–4 lakh under new regime depending on the applicable FY), or if they want to claim a TDS refund, carry forward capital losses, or have entered into high-value financial transactions.",
  },
  {
    q: "Can I avoid double taxation under DTAA?",
    a: "Yes. India has Double Taxation Avoidance Agreements (DTAAs) with over 90 countries including the USA, UK, UAE, Singapore, Canada, and Australia. Depending on the treaty, income is either exempt in one country or you receive a Foreign Tax Credit (FTC) for taxes paid in the source country.",
  },
  {
    q: "How do I reduce 20%+ TDS on property sale?",
    a: "By default, buyers must deduct TDS at 20% (or applicable LTCG/STCG rates plus surcharge & cess) on the entire sale value—not just the capital gain. By applying to the Income Tax Officer in Form 13 before the sale deed is executed, you can obtain a Lower or Nil TDS Certificate restricting deduction to your actual tax liability.",
  },
  {
    q: "What is Form 10F and TRC?",
    a: "A Tax Residency Certificate (TRC) issued by your country of residence proves your tax residency status to claim DTAA benefits in India. Electronic Form 10F is filed on the Indian Income Tax portal to furnish supplementary details required alongside the TRC.",
  },
  {
    q: "Which ITR form should an NRI file—ITR-2 or ITR-3?",
    a: "NRIs with income from salary, house property, capital gains, and other sources (like interest/dividends) should file ITR-2. If you earn income from a business or profession in India, ITR-3 is applicable. Note that NRIs cannot file ITR-1 (Sahaj).",
  },
  {
    q: "How can I repatriate money from my NRO account to my overseas account?",
    a: "NRIs can repatriate up to USD 1 million per financial year from their NRO account after paying applicable Indian taxes. Your bank will require Form 15CA (self-declaration) and Form 15CB (a Chartered Accountant certificate verifying tax compliance).",
  },
  {
    q: "Is my overseas salary taxable in India if I qualify as an NRI?",
    a: "No. If your residential status is Non-Resident (NRI) for the financial year, salary earned for services rendered outside India is not taxable in India—even if it is later transferred to an NRE account in India.",
  },
  {
    q: "What happens if I miss the July 31 ITR filing deadline?",
    a: "You can still file a belated return up to December 31 of the relevant assessment year, subject to a late filing fee of up to ₹5,000 under Section 234F. However, certain capital losses cannot be carried forward if the return is filed late.",
  },
];

// Section 11: Related reads 3x2 grid
const RELATED_READS = [
  { title: "Property Sale TDS for NRIs", desc: "Step-by-step guide to Form 13 & avoiding excess deduction" },
  { title: "Form 15CA & 15CB Guide", desc: "Documentation required for smooth NRO repatriation" },
  { title: "RNOR Status Explained", desc: "How returning NRIs can save tax for 2–3 years" },
  { title: "DTAA Tax Credit Rules", desc: "Claiming Form 67 relief across USA, UK, UAE & more" },
  { title: "NRO to NRE Repatriation", desc: "USD 1 million annual limit and FEMA rules" },
  { title: "Capital Gains Exemptions Sec 54", desc: "Reinvestment timelines for Sec 54 & 54EC bonds" },
];

export default function App() {
  const navigate = useNavigate();
  const [expandedStep, setExpandedStep] = useState(1);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#0E2442] antialiased">
      {/* 1. COMPACT BREADCRUMB HEADER (Replaces Tall Banner) */}
      <section className="nri-breadcrumb-bg relative overflow-hidden text-white">
        <div className="nri-hero-grid pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-10 pb-16 sm:pt-12 sm:pb-20 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#CBD5E1]"
          >
            <Link to="/" className="transition hover:text-[#E8C97A]">
              Home
            </Link>
            <span className="text-[#DFB14B]">/</span>
            <Link to="/services" className="transition hover:text-[#E8C97A]">
              Services
            </Link>
            <span className="text-[#DFB14B]">/</span>
            <span className="text-[#E8C97A]">NRI Taxation &amp; Filing</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <h1 className="font-serif text-3xl font-medium leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
                NRI taxation and filing in Mumbai.{" "}
                <span className="italic font-normal text-[#E8C97A]">
                  Handled wherever you live.
                </span>
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                DTAA tax relief, property sale TDS, capital gains, ITR-2/ITR-3 filing, and
                compliant NRO to NRE repatriation via Form 15CA/15CB.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate("/appointment")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-6 py-3 text-sm font-semibold text-[#081B36] shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#ECC262]"
              >
                Book Consultation
                <ArrowRight />
              </button>
              <button
                type="button"
                onClick={() => navigate("/appointment")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#E8C97A] hover:bg-white/15"
              >
                <MessageIcon />
                Quick Query
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERLAPPING STATS BAR (Matches Landing Page) */}
      <section className="relative z-20 mx-auto -mt-10 max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-x divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_20px_50px_rgba(8,27,54,0.1)] md:grid-cols-4 md:divide-y-0">
          {HERO_STATS.map((stat, idx) => (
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

      {/* 3. QUICK ANSWER CARD */}
      <section className="nri-soft-section pt-12 pb-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
            <div className="nri-accent-bar h-1.5 w-full" />
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#081B36] text-sm font-bold tracking-wider text-[#E8C97A]">
                    VS
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#081B36]">CA Vijay R Singh &amp; Co.</p>
                    <p className="text-xs text-slate-500">
                      Chartered Accountants • Mumbai &amp; Pan-India
                    </p>
                  </div>
                </div>
                <span className="nri-section-pill">Updated for FY 2026–27</span>
              </div>

              <div className="mt-5 rounded-2xl border border-[#DFB14B]/40 border-l-4 border-l-[#DFB14B] bg-[#FDFBF5] p-5">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B88B2B]">
                  Quick Answer
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                  Non-Resident Indians (NRIs) are taxed in India solely on income earned or accrued in
                  India. Returns are filed online using{" "}
                  <strong className="font-semibold text-[#081B36]">Form ITR-2 or ITR-3</strong>, with
                  provisions to claim{" "}
                  <strong className="font-semibold text-[#081B36]">DTAA relief</strong> (supported by
                  TRC &amp; Form 10F), recover excess{" "}
                  <strong className="font-semibold text-[#081B36]">TDS refunds</strong> on rent or
                  property sales, and repatriate funds abroad smoothly using{" "}
                  <strong className="font-semibold text-[#081B36]">Form 15CA / 15CB</strong>.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                {PILL_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => navigate("/appointment")}
                    className="cursor-pointer rounded-full border border-slate-200 bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-semibold text-[#081B36] transition hover:border-[#DFB14B] hover:bg-[#FDFBF5]"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. "IS THIS FOR YOU?" — 6-CARD GRID */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="nri-section-pill">WHO WE ADVISE</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              Is this <span className="italic font-normal text-[#B88B2B]">for you?</span>
            </h2>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm text-slate-600">
              Dedicated cross-border tax solutions tailored for common NRI situations in India.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FOR_YOU_ITEMS.map((item) => (
              <div
                key={item.title}
                className="nri-card-3d rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#081B36] text-[#DFB14B] shadow-md">
                  {item.icon}
                </div>
                <h3 className="text-base font-bold text-[#081B36]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. "THREE STATUSES, THREE TAX POSITIONS" TABLE */}
      <section className="nri-soft-section py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="nri-section-pill">RESIDENCY MATRIX</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              Three statuses,{" "}
              <span className="italic font-normal text-[#B88B2B]">three tax positions</span>
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
              Your physical stay in India during a financial year determines what income gets taxed.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#081B36] text-white">
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                      Indian Income
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                      Global Income
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                      Key Impact
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {RESIDENCY_ROWS.map((row, idx) => (
                    <tr
                      key={row.status}
                      className={`nri-table-row ${idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}`}
                    >
                      <td className="px-6 py-4 text-sm font-bold text-[#081B36]">{row.status}</td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-700">
                        {row.indianIncome}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                            row.globalIncome.includes("Not")
                              ? "bg-emerald-50 text-emerald-700"
                              : row.globalIncome.includes("Generally")
                              ? "bg-amber-50 text-amber-800"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {row.globalIncome}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm leading-relaxed text-slate-600">
                        {row.keyImpact}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 text-xs leading-relaxed text-slate-600 sm:grid-cols-2 sm:text-sm">
            <p className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
              <strong className="text-[#081B36]">182-Day Rule:</strong> You are generally a
              Resident in India if you stay for 182 days or more in a financial year, or 60 days in
              the current year plus 365 days in the preceding 4 financial years.
            </p>
            <p className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
              <strong className="text-[#081B36]">120-Day Rule (High-Income NRIs):</strong> For
              Indian citizens/PIOs visiting India with Indian-sourced income exceeding ₹15 lakh, the
              60-day threshold is modified to 120 days (qualifying as RNOR if met).
            </p>
          </div>
        </div>
      </section>

      {/* 6. "HOW WE WORK, STEP BY STEP" — INTERACTIVE VERTICAL TIMELINE */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="nri-section-pill">PROCESS</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
              How we work,{" "}
              <span className="italic font-normal text-[#B88B2B]">step by step</span>
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Click any step below to view the detailed workflow and deliverables.
            </p>
          </div>

          <div className="relative space-y-4">
            <div
              className="absolute top-6 bottom-6 left-5 w-0.5 bg-gradient-to-b from-[#DFB14B] via-slate-300 to-slate-200"
              aria-hidden="true"
            />

            {WORK_STEPS.map((item) => {
              const isExpanded = expandedStep === item.step;
              return (
                <div key={item.step} className="relative flex items-start gap-4 sm:gap-5">
                  <button
                    type="button"
                    onClick={() => setExpandedStep(isExpanded ? 0 : item.step)}
                    className={`relative z-10 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 text-sm font-bold transition-all ${
                      isExpanded
                        ? "border-[#DFB14B] bg-[#081B36] text-[#E8C97A] shadow-md"
                        : "border-slate-300 bg-white text-slate-600 hover:border-[#DFB14B]"
                    }`}
                  >
                    {item.step}
                  </button>

                  <div
                    className={`nri-timeline-card flex-1 overflow-hidden rounded-2xl border bg-white ${
                      isExpanded
                        ? "border-[#DFB14B]/70 shadow-md"
                        : "border-slate-200/80 shadow-xs"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedStep(isExpanded ? 0 : item.step)}
                      aria-expanded={isExpanded}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left"
                    >
                      <span className="text-sm font-bold text-[#081B36] sm:text-base">
                        {item.title}
                      </span>
                      <div className="flex shrink-0 items-center gap-2.5">
                        <span className="rounded-full bg-[#FDFBF5] px-3 py-0.5 text-[11px] font-semibold text-[#B88B2B] ring-1 ring-[#DFB14B]/40">
                          {item.timeline}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                            isExpanded ? "rotate-180 text-[#DFB14B]" : ""
                          }`}
                        />
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="border-t border-slate-100 px-5 pb-5 pt-3.5">
                        <p className="text-sm leading-relaxed text-slate-600">{item.description}</p>
                        <ul className="mt-3 space-y-1.5">
                          {item.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2 text-xs text-slate-700 sm:text-sm">
                              <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.tags.map((t) => (
                            <span
                              key={t}
                              className="rounded-full bg-[#E8EEF7] px-3 py-1 text-[11px] font-semibold text-[#1B4E96]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        {item.note && (
                          <div className="mt-4 rounded-xl border border-[#DFB14B]/30 bg-[#FDFBF5] p-3.5 text-xs leading-relaxed text-slate-700">
                            <strong className="text-[#081B36]">Why this matters:</strong> {item.note}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. DARK NAVY GLASSMORPHIC SECTION (Matches "Six commitments" on Landing Page) */}
      <section className="nri-dark-section relative overflow-hidden py-16 text-white lg:py-20">
        <div className="nri-hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="nri-glass-pill inline-block rounded-full px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8C97A]">
              WHY A CA FIRM
            </span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-white sm:text-4xl">
              Six things you get with{" "}
              <span className="italic font-normal text-[#E8C97A]">our desk</span>
            </h2>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#CBD5E1]">
              Beyond basic portal filing—structured cross-border judgment and accountability.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SIX_THINGS.map((item) => (
              <div key={item.num} className="nri-glass-card rounded-2xl p-6 transition duration-300">
                <span className="font-serif text-2xl font-medium text-[#E8C97A]">{item.num}</span>
                <h3 className="mt-3 text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. "WHAT YOU GET" CHECKLIST */}
      <section className="nri-soft-section py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <h2 className="mb-6 font-serif text-3xl font-medium text-[#081B36]">
            What <span className="italic font-normal text-[#B88B2B]">you get</span>
          </h2>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-x-10">
              {DELIVERABLES.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-[#F8FAFC] p-3.5"
                >
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#15803d]" />
                  <span className="text-sm font-medium text-slate-700 sm:text-[15px]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. "PAPERS TO KEEP READY" TABLE */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <h2 className="font-serif text-3xl font-medium text-[#081B36]">Papers to keep ready</h2>
            <p className="mt-2 text-sm text-slate-600">
              Digital scans or PDFs are sufficient to get started.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#081B36] text-white">
                    <th className="w-1/3 px-6 py-4 text-xs font-bold uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                      Documents Required
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {DOCUMENTS_TABLE.map((row, idx) => (
                    <tr
                      key={row.category}
                      className={`nri-table-row ${idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}`}
                    >
                      <td className="px-6 py-4 text-sm font-bold text-[#081B36]">{row.category}</td>
                      <td className="px-6 py-4 text-sm leading-relaxed text-slate-600">
                        {row.docs}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 10. "WHO IT'S FOR" — 2x2 GRID */}
      <section className="nri-soft-section py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <h2 className="mb-8 font-serif text-3xl font-medium text-[#081B36]">Who it&apos;s for</h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {WHO_ITS_FOR.map((item) => (
              <div
                key={item.title}
                className="nri-card-3d rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
              >
                <h3 className="text-base font-bold text-[#081B36]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. SPLIT FAQ SECTION (Matches Landing Page) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="nri-section-pill">FAQ</span>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#081B36] sm:text-4xl">
                Straight <span className="italic font-normal text-[#B88B2B]">answers</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Clear guidance on ITR filing, DTAA tax credits, property TDS, and repatriation rules
                for NRIs.
              </p>

              <div className="mt-6 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5">
                <p className="text-sm font-bold text-[#081B36]">Have a specific case?</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Book a consultation across your time zone with our Mumbai CA desk.
                </p>
                <button
                  type="button"
                  onClick={() => navigate("/appointment")}
                  className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#1B4E96] transition hover:text-[#DFB14B]"
                >
                  Schedule a Call
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-8">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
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
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left"
                    >
                      <span className="text-sm font-bold text-[#081B36] sm:text-[15px]">{faq.q}</span>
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

      {/* 12. "RELATED READS" — 3x2 GRID */}
      <section className="nri-soft-section py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <h2 className="mb-8 font-serif text-3xl font-medium text-[#081B36]">Related reads</h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RELATED_READS.map((read) => (
              <button
                key={read.title}
                type="button"
                onClick={() => navigate("/appointment")}
                className="nri-card-3d group flex cursor-pointer items-start justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-xs"
              >
                <div>
                  <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[#B88B2B]">
                    Guide
                  </div>
                  <h3 className="text-sm font-bold text-[#081B36] group-hover:text-[#1B4E96]">
                    {read.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">{read.desc}</p>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#DFB14B]" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 13. BOTTOM DARK CTA BANNER (Matches Landing Page) */}
      <section className="mx-auto max-w-5xl px-6 py-12 lg:px-8">
        <div className="nri-dark-banner relative overflow-hidden rounded-3xl px-6 py-12 text-center text-white shadow-2xl sm:px-12 sm:py-14">
          <div className="nri-hero-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative z-10">
            <h2 className="mx-auto max-w-2xl font-serif text-2xl font-medium leading-snug sm:text-3xl lg:text-[2.1rem]">
              Quoted per engagement.{" "}
              <span className="italic font-normal text-[#E8C97A]">
                Clear fee proposal after a quick scope review.
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#CBD5E1]">
              Every NRI tax filing has a unique mix of income sources, treaty claims, and asset
              sales—no surprise billing.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => navigate("/appointment")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-8 py-3.5 text-sm font-semibold text-[#081B36] shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#ECC262]"
              >
                Request Custom Quote
                <ArrowRight />
              </button>
              <button
                type="button"
                onClick={() => navigate("/appointment")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-[#E8C97A] hover:bg-white/10"
              >
                <MessageIcon />
                Talk to a CA
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 14. REFERENCES & DISCLAIMER */}
      <section className="mx-auto max-w-6xl px-6 pb-16 lg:px-8">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
          <h2 className="mb-4 font-serif text-xl font-medium text-[#081B36]">References</h2>

          <div className="grid grid-cols-1 gap-3 text-xs font-medium text-slate-700 sm:grid-cols-2 sm:text-sm">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#DFB14B]" />
              Income-tax Act, 1961 (Sections 6, 9, 90, 115C–115I, 195, 197)
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#DFB14B]" />
              CBDT Circulars &amp; DTAA Notifications (Form 10F / Form 67)
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#DFB14B]" />
              RBI FEMA Master Directions (Remittance of Assets &amp; NRO/NRE)
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#DFB14B]" />
              Income Tax e-Filing Portal (incometax.gov.in)
            </div>
          </div>

          <p className="mt-5 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500">
            <strong className="text-[#081B36]">Disclaimer:</strong> Content on this page is for
            general informational purposes only and does not constitute formal legal or tax advice.
            NRI taxation outcomes depend on individual residency facts, treaty provisions, and
            prevailing amendments under the Income-tax Act, 1961. Please consult a qualified
            Chartered Accountant before acting.
          </p>
        </div>
      </section>
    </div>
  );
}