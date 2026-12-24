import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Founder from "../../assets/images/ca_Vijay.jpg";
import "../../style/advanceTaxCapitalGains.css";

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

const AdvanceTaxCapitalGains = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);

  const forYouItems = [
    {
      title: "Sold / selling an asset",
      desc: "Property, shares, mutual funds or gold — you want to plan the capital-gains tax, not just report it.",
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
    },
    {
      title: "Big equity / MF gains",
      desc: "Realised substantial gains and want to time exits and loss harvesting within the year.",
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      ),
    },
    {
      title: "Freelancer / professional",
      desc: "Income without TDS where you must estimate and pay advance tax yourself.",
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      ),
    },
    {
      title: "Business income",
      desc: "Proprietor or partner whose advance tax instalments need a mid-year recalibration.",
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" />
        </svg>
      ),
    },
    {
      title: "Reinvesting proceeds",
      desc: "Planning to use a new home or 54EC bonds under Sec 54 / 54EC / 54F before deadlines.",
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
          <path d="M16 16h5v5" />
        </svg>
      ),
    },
    {
      title: "Hit with 234B / 234C",
      desc: "Paid interest last year on underpaying advance tax and don't want to repeat it this year.",
      icon: (
        <svg className="h-5 w-5 text-[#DFB14B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
          <path d="M12 9v4M12 17h.01" />
        </svg>
      ),
    },
  ];

  const whatWeDo = [
    {
      step: "Estimate income",
      detail: "Build a full-year income projection: salary, business, capital gains, interest, rent and dividends.",
    },
    {
      step: "Compute tax liability",
      detail: "Compare Old vs New regime, factor in TDS/TCS already deducted, and arrive at net tax payable.",
    },
    {
      step: "Schedule advance tax",
      detail: "Set the four instalment dates (15%, 45%, 75%, 100%) and generate challans on time.",
    },
    {
      step: "Plan capital gains",
      detail: "Time sales across financial years, evaluate loss harvesting, and map Sec 54 / 54EC / 54F exemptions.",
    },
    {
      step: "Mid-year review",
      detail: "Revisit in December before the 75% instalment so surprises are adjusted early.",
    },
    {
      step: "Year-end & filing",
      detail: "Reconcile final gains, Form 26AS & AIS, then transition smoothly into ITR filing.",
    },
  ];

  const capitalGainsTable = [
    {
      asset: "Listed equity / Equity MF",
      shortTerm: "20% (Sec 111A)",
      longTerm: "12.5% above ₹1.25 lakh (Sec 112A)",
    },
    {
      asset: "Property / unlisted / other",
      shortTerm: "At slab rate",
      longTerm: "12.5% without indexation*",
    },
    {
      asset: "Holding period",
      shortTerm: "—",
      longTerm: ">12 months (listed) / >24 months (property & unlisted)",
    },
  ];

  const deliverables = [
    "Full-year income & tax forecast",
    "Old vs New regime comparison",
    "Advance tax instalment schedule",
    "54 / 54EC / 54F exemption advice",
    "Capital-gains computation & timing",
    "Loss set-off & carry-forward plan",
    "Section 234B / 234C avoidance",
    "Year-end tie-up to ITR filing",
  ];

  const pricingPoints = [
    {
      title: "Paying advance tax:",
      desc: "no fee, it is your own tax paid directly on the Income Tax e-Filing portal.",
    },
    {
      title: "234B / 234C interest:",
      desc: "we prevent or minimise this by scheduling timely instalments.",
    },
    {
      title: "54EC bonds:",
      desc: "subject to prevailing issuer limits (₹50L per financial year) and lock-in rules.",
    },
  ];

  const whyCaLed = [
    "Planned, not just filed: tax saving happens before March 31 — not in July after the year closes.",
    "Both regimes weighed: side-by-side computation on your actual numbers, not guesswork.",
    "Exemption deadlines owned: 6-month 54EC window and Capital Gains Account Scheme tracked proactively.",
    "A registered CA firm: FRN 136869W, ICAI-member firm with direct partner review in Mumbai.",
  ];

  const faqs = [
    {
      q: "Who has to pay advance tax?",
      a: "Any taxpayer whose estimated net tax liability for the financial year (after TDS/TCS) is ₹10,000 or more must pay advance tax in instalments. Senior citizens (60+) with no business/professional income are exempt.",
    },
    {
      q: "What are the advance tax instalment dates?",
      a: "15% by 15 June, 45% by 15 September, 75% by 15 December, and 100% by 15 March of the financial year. Presumptive taxpayers (44AD/44ADA) pay 100% in one instalment by 15 March.",
    },
    {
      q: "How is capital gains tax calculated now?",
      a: "From 23 July 2024, STCG on listed equity/equity MFs is 20% and LTCG above ₹1.25 lakh is 12.5%. Long-term gains on property and unlisted assets are taxed at 12.5% without indexation (with grandfathering option for resident individuals/HUFs on property acquired before 23 July 2024).",
    },
    {
      q: "How can I save tax on a property sale?",
      a: "Eligible long-term capital gains can be saved by reinvesting in a residential house under Section 54 (or 54F for non-house assets) or in specified 54EC bonds (up to ₹50 lakh) within 6 months of transfer.",
    },
    {
      q: "Can I set off capital losses against gains?",
      a: "Yes. Short-term capital losses can be set off against both STCG and LTCG, while long-term capital losses can only be set off against LTCG. Unabsorbed losses carry forward for up to 8 assessment years if ITR is filed on time.",
    },
    {
      q: "I am a freelancer with no TDS, how much tax should I set aside?",
      a: "It depends on whether you opt for Section 44ADA (50% presumed profit) and your chosen tax regime. We compute a clear quarterly payout figure so you never face a year-end cash crunch.",
    },
    {
      q: "Should I be on the old or the new tax regime?",
      a: "We run your actual income, deductions (80C, 80D, HRA, home loan), and capital gains through both regimes side-by-side before selecting the lower-tax option.",
    },
    {
      q: "What happens if I don't pay advance tax?",
      a: "Shortfalls or missed instalments attract mandatory interest under Section 234B (1% per month for default in payment) and Section 234C (1% per month for deferment of instalments).",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#0E2442] antialiased">
      {/* 1. COMPACT BREADCRUMB HEADER */}
      <header className="atg-header-bg border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-8 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500"
          >
            <Link to="/" className="transition hover:text-[#1B4E96]">
              Home
            </Link>
            <span className="text-[#DFB14B]">/</span>
            <Link to="/services" className="transition hover:text-[#1B4E96]">
              Services
            </Link>
            <span className="text-[#DFB14B]">/</span>
            <span className="font-semibold text-[#081B36]">
              Advance Tax &amp; Capital Gains
            </span>
          </nav>

          <h1 className="mt-4 max-w-3xl font-serif text-3xl font-medium leading-[1.15] tracking-tight text-[#081B36] sm:text-4xl lg:text-[2.6rem]">
            Plan the tax before the year ends —{" "}
            <span className="italic font-normal text-[#B88B2B]">
              advance tax and capital gains
            </span>
          </h1>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-[15.5px]">
            Tax planning that happens in July, after the year is over, is just tax filing.
            The savings are made earlier, paying advance tax on time to avoid interest, and
            timing and structuring capital gains to use the exemptions before the window
            shuts. We run the numbers through the year so March holds no surprises.
          </p>

          {/* Author Strip (Flat Card - No Shadow) */}
          <div className="mt-6 flex max-w-xl items-center gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
            <img
              src={Founder}
              alt="CA Vijay R Singh"
              className="h-11 w-11 rounded-full border border-[#DFB14B]/60 object-cover object-top"
            />
            <div>
              <p className="text-sm font-bold text-[#081B36]">by CA Vijay R Singh, FCA</p>
              <p className="text-xs text-slate-500">
                Chartered Accountants, Mumbai • ICAI M.No. 153926 • Practising since 2013
              </p>
            </div>
          </div>

          {/* Quick Summary Callout (Flat - No Shadow) */}
          <div className="mt-6 rounded-xl border border-[#DFB14B]/40 border-l-4 border-l-[#DFB14B] bg-[#FDFBF5] p-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B88B2B]">
              Quick summary
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              If your tax for the year is likely to exceed{" "}
              <strong className="text-[#081B36]">₹10,000</strong>, you must pay{" "}
              <strong className="text-[#081B36]">advance tax</strong> in four instalments:
              15% by 15 June, 45% by 15 September, 75% by 15 December, and 100% by 15 March,
              or pay interest under Sections <strong className="text-[#081B36]">234B and 234C</strong>.
              On capital gains, the rates changed from 23 July 2024: listed equity STCG is
              20% and LTCG above ₹1.25 lakh is 12.5%; property LTCG is 12.5% without
              indexation, and exemptions under <strong className="text-[#081B36]">Sections 54, 54F and 54EC</strong>{" "}
              are still available if planned in time.
            </p>
          </div>
        </div>
      </header>

      {/* 2. IS THIS FOR YOU? (Flat Cards - Without Shadow) */}
      <section className="mx-auto max-w-5xl px-6 py-14 lg:px-8">
        <h2 className="mb-8 text-center font-serif text-3xl font-medium text-[#081B36]">
          Is this <span className="italic font-normal text-[#B88B2B]">for you?</span>
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {forYouItems.map((item) => (
            <div
              key={item.title}
              className="atg-flat-card rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#DFB14B]"
            >
              <div className="mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#081B36]">
                {item.icon}
              </div>
              <h3 className="text-sm font-bold text-[#081B36] sm:text-[15px]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. WHAT WE ACTUALLY DO TABLE */}
      <section className="border-y border-slate-200/80 bg-white py-14">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <h2 className="mb-7 text-center font-serif text-3xl font-medium text-[#081B36]">
            What we <span className="italic font-normal text-[#B88B2B]">actually do</span>
          </h2>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="bg-[#081B36] text-xs uppercase tracking-wider text-white">
                  <th className="w-52 px-6 py-3.5 font-semibold">Step</th>
                  <th className="px-6 py-3.5 font-semibold">What happens</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {whatWeDo.map((row, idx) => (
                  <tr key={row.step} className={idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}>
                    <td className="px-6 py-3.5 font-bold text-[#081B36]">{row.step}</td>
                    <td className="px-6 py-3.5 text-slate-700">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 rounded-xl border border-[#DFB14B]/40 border-l-4 border-l-[#DFB14B] bg-[#FDFBF5] p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
            The capital-gains exemptions are deadline-driven: a Section 54EC bond
            investment must be made within <strong>6 months</strong>, and Section 54
            reinvestment proceeds must go into a Capital Gains Account Scheme before the
            return due date if not yet used.
          </div>
        </div>
      </section>

      {/* 4. CAPITAL-GAINS TAX AT A GLANCE */}
      <section className="mx-auto max-w-5xl px-6 py-14 lg:px-8">
        <h2 className="mb-7 text-center font-serif text-3xl font-medium text-[#081B36]">
          Capital-gains tax at a glance{" "}
          <span className="italic font-normal text-[#B88B2B]">(from 23 July 2024)</span>
        </h2>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="bg-[#081B36] text-xs uppercase tracking-wider text-white">
                <th className="px-6 py-3.5 font-semibold">Asset</th>
                <th className="px-6 py-3.5 font-semibold">Short-term</th>
                <th className="px-6 py-3.5 font-semibold">Long-term</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {capitalGainsTable.map((row, idx) => (
                <tr key={row.asset} className={idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}>
                  <td className="px-6 py-3.5 font-bold text-[#081B36]">{row.asset}</td>
                  <td className="px-6 py-3.5 text-slate-700">{row.shortTerm}</td>
                  <td className="px-6 py-3.5 text-slate-700">{row.longTerm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-slate-500">
          *Property acquired before 23 July 2024 retains the grandfathering option for
          resident individuals/HUFs to pay either 12.5% without indexation or 20% with
          indexation, whichever is lower.
        </p>
      </section>

      {/* 5. WHAT YOU GET (Flat Check Grid) */}
      <section className="border-y border-slate-200/80 bg-white py-14">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="mb-8 text-center font-serif text-3xl font-medium text-[#081B36]">
            What <span className="italic font-normal text-[#B88B2B]">you get</span>
          </h2>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {deliverables.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3.5"
              >
                <CheckCircleIcon className="h-5 w-5 shrink-0 text-[#15803d]" />
                <span className="text-sm font-medium text-[#081B36]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TRANSPARENT PRICING */}
      <section className="mx-auto max-w-4xl px-6 py-14 text-center lg:px-8">
        <h2 className="font-serif text-3xl font-medium text-[#081B36]">
          Transparent <span className="italic font-normal text-[#B88B2B]">pricing</span>
        </h2>
        <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-[#B88B2B]">
          Government / statutory cost
        </p>

        <div className="mx-auto mt-6 max-w-2xl space-y-3 rounded-xl border border-slate-200 bg-white p-6 text-left">
          {pricingPoints.map((pt) => (
            <div key={pt.title} className="flex items-start gap-3">
              <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#15803d]" />
              <p className="text-sm text-slate-700">
                <strong className="text-[#081B36]">{pt.title}</strong> {pt.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. QUOTED PER ENGAGEMENT (Dark Navy Flat Box) */}
      <section className="mx-auto max-w-5xl px-6 pb-14 lg:px-8">
        <div className="atg-dark-box rounded-2xl border border-[#1b4e96]/30 px-6 py-12 text-center text-white sm:px-12">
          <h2 className="font-serif text-2xl font-medium sm:text-3xl">
            Quoted per <span className="italic font-normal text-[#E8C97A]">engagement.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD5E1]">
            Professional fees depend on the number of income sources, the complexity of
            capital gains, and whether you want one-time or year-round support. You receive
            a clear written quote after a short call — no hidden charges.
          </p>
          <button
            onClick={() => navigate("/appointment")}
            className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#DFB14B] px-8 py-3 text-sm font-semibold text-[#081B36] transition hover:bg-[#ECC262]"
          >
            Schedule a 15-minute call
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* 8. WHY CA-LED */}
      <section className="border-y border-slate-200/80 bg-white py-14">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="mb-7 text-center font-serif text-3xl font-medium text-[#081B36]">
            Why <span className="italic font-normal text-[#B88B2B]">CA-led</span>
          </h2>
          <ul className="space-y-3">
            {whyCaLed.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-5 py-3.5 text-sm text-slate-700"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#DFB14B]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS (Flat Accordions) */}
      <section className="mx-auto max-w-4xl px-6 py-14 lg:px-8">
        <h2 className="mb-8 text-center font-serif text-3xl font-medium text-[#081B36]">
          Frequently asked{" "}
          <span className="italic font-normal text-[#B88B2B]">questions</span>
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className={`overflow-hidden rounded-xl border bg-white transition-colors ${
                  isOpen ? "border-[#DFB14B]" : "border-slate-200"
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
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                      isOpen ? "bg-[#081B36] text-[#E8C97A]" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-6 pb-4 pt-3 text-sm leading-relaxed text-slate-600">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 10. DISCLAIMER */}
      <section className="mx-auto max-w-5xl px-6 pb-16 lg:px-8">
        <div className="rounded-xl border border-slate-200 border-l-4 border-l-[#DFB14B] bg-white px-5 py-4 text-xs leading-relaxed text-slate-600">
          <strong className="text-[#081B36]">Disclaimer:</strong> Content on this page is
          for informational purposes only and does not constitute formal legal or tax
          advice. Tax rates, exemption limits, and interest provisions are subject to
          prevailing amendments under the Income-tax Act, 1961.
        </div>
      </section>
    </div>
  );
};

export default AdvanceTaxCapitalGains;