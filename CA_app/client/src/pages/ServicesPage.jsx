import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "../style/servicesPage.css";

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

function BriefcaseIcon({ className = "h-5 w-5" }) {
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
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

// Saare categories aur unke cards (aap title/desc/path easily edit kar sakte hain)
const SERVICES_DATA = [
  {
    id: "income-tax",
    label: "Income Tax",
    groups: [
      {
        heading: "Compliance & Filing",
        items: [
          {
            title: "Individual Income-tax Filing",
            desc: "Salaried, capital gains, business income. Filed right the first time.",
            path: "/service/individual-income-tax-filing",
          },
          {
            title: "Advance Tax & Capital Gains Planning",
            desc: "Quarterly planning so March never surprises you.",
            path: "/service/advance-tax-capital-gains-planning",
          },
          {
            title: "Income-tax Notices & Appeals",
            desc: "From 143(2) to Commissioner (Appeals). Replies under the founder's sign-off.",
            path: "/service/income-tax-notices-and-appeals",
          },
        ],
      },
      {
        heading: "Disputes & Notices",
        items: [
          {
            title: "Scrutiny & Faceless Assessment",
            desc: "Representation through the full assessment, stage by stage.",
            path: "/service/income-tax-scrutiny-assessment",
          },

        ],
      },
    ],
  },
  {
    id: "gst",
    label: "GST",
    groups: [
      {
        heading: "Compliance",
        items: [
          {
            title: "GST Registration & Returns",
            desc: "Registration done right, returns on calendar.",
            path: "/service/gst-registration-and-returns",
          },
          {
            title: "GST Annual Return & Reconciliation",
            desc: "GSTR-9 and 9C, reconciled before they are filed.",
            path: "/service/gst-annual-return-and-reconciliation",
          },
          {
            title: "Freelancer GST",
            desc: "Exports, LUT and invoicing for independent professionals.",
            path: "/service/freelancer-gst-compliance",
          },
        ],
      },
      {
        heading: "Disputes",
        items: [
          {
            title: "GST Notices & Appeals",
            desc: "ASMT-10 to appellate stage. Replies that survive scrutiny.",
            path: "/service/gst-notices-and-appeals",
          },
        ],
      },
    ],
  },
  {
    id: "nri-international",
    label: "NRI & International",
    groups: [
      {
        heading: "FOR NRIS",
        items: [
          {
            title: "NRI Taxation & Filing",
            desc: "Returns, treaty relief and notices, handled over video.",
            path: "services/nri-income-tax",
          },
          {
            title: "NRI Property Sale & Repatriation",
            desc: "TDS, lower-deduction certificates, money lawfully home.",
            path: "/service/nri-property-sale-repatriation",
          },
          {
            title: "Returning NRI & RNOR Planning",
            desc: "Time the move; the window is worth real money.",
            path: "/service/returning-nri-rnor-planning",
          },
        ],
      },
      {
        heading: "CROSS-BORDER & FEMA",
        items: [
          {
            title: "International Tax & Transfer Pricing",
            desc: "Cross-border structures, treaty positions, Form 3CEB.",
            path: "/service/international-tax-and-transfer-pricing",
          },
          {
            title: "India Entry & Foreign Subsidiary Setup",
            desc: "100% subsidiaries, structured before day one.",
            path: "/services/india-entry-foreign-subsidiary-setup",
          },
          {
            title: "FEMA & Repatriation",
            desc: "FC-GPR, FLA and lawful movement of money.",
            path: "/services/rnor-planning",
          },
          {
            title: "Outbound Investment (ODI)",
            desc: "Indian money going abroad, by the book.",
            path: "/services/rnor-planning",
          },
           {
            title: "GIFT City / IFSC Advisory",
            desc: "Early-mover structures in India's offshore centre.",
            path: "/services/rnor-planning",
          },
        ],
      },
    ],
  },
  {
    id: "startups-companies",
    label: "Startups & Companies",
  groups: [
  {
    heading: "Start & Register",
    items: [
      {
        title: "Company & LLP Incorporation",
        desc: "Private limited, LLP, OPC, proprietorship. Start clean.",
        path: "/services/company-llp-incorporation",
      },
      {
        title: "Startup Tax & Compliance",
        desc: "DPIIT, 80-IAC, ESOPs and investor-ready books.",
        path: "/services/startup-tax-compliance",
      },
      {
        title: "MSME / Udyam Registration",
        desc: "The registration that unlocks protections and tenders.",
        path: "/services/msme-udyam-registration",
      },
      {
        title: "12AB & 80G Registration",
        desc: "Tax status for trusts and NGOs, done properly.",
        path: "/services/12ab-80g-registration",
      },
      {
        title: "FCRA Registration",
        desc: "Foreign contribution compliance for nonprofits.",
        path: "/services/fcra-registration",
      },
    ],
  },
  {
    heading: "Funding, Deals & Succession",
    items: [
      {
        title: "Fundraising & Share Issues",
        desc: "Rounds, valuations and filings that close on time.",
        path: "/services/fundraising-share-issues",
      },
      {
        title: "ESOP Advisory",
        desc: "Scheme design, valuation and taxation for teams.",
        path: "/services/esop-advisory",
      },
      {
        title: "Strategic Restructuring & M&A",
        desc: "Mergers, demergers and slump sales for growing groups.",
        path: "/services/strategic-restructuring-ma",
      },
      {
        title: "Family Office & Succession",
        desc: "Trusts, estates and the generational handover.",
        path: "/services/family-office-succession",
      },
    ],
  },
],
  },
  {
    id: "accounting-cfo",
    label: "Accounting & CFO",
    groups: [
  {
    heading: "Accounting, Payroll & CFO",
    items: [
      {
        title: "Monthly Accounting & Bookkeeping",
        desc: "Books closed monthly, AI-enabled, reviewed by chartered accountants.",
        path: "/services/monthly-accounting-bookkeeping",
      },
      {
        title: "Payroll & Labour Compliance",
        desc: "Salaries, PF, ESIC and registers, every month.",
        path: "/services/payroll-labour-compliance",
      },
      {
        title: "Virtual CFO",
        desc: "Forecasts, margins and board packs, founder-ready.",
        path: "/services/virtual-cfo",
      },
      {
        title: "Outsourced Accounting (Overseas)",
        desc: "Tax-efficient, AI-enabled back office for foreign firms.",
        path: "/services/outsourced-accounting-overseas",
      },
      {
        title: "Project Reports & CMA Data",
        desc: "Bank-ready reports for loans and limits.",
        path: "/services/project-reports-cma-data",
      },
    ],
  },
],
  },
  {
    id: "audit-company-law",
    label: "Audit & Company Law",
    groups: [
      {
        heading: "Assurance & Secretarial",
        items: [
          {
            title: "Audit Services",
            desc: "Statutory, tax and special-purpose audits.",
            path: "/services/statutory-audit",
          },
          {
            title: "Internal Audit & Governance",
            desc: "Controls that hold up when someone checks.",
            path: "/services/roc-filings",
          },
          {
            title: "Annual ROC / MCA Compliance",
            desc: "AOC-4, MGT-7 and the registers behind them.",
            path: "/services/internal-audit",
          },
        ],
      },
    ],
  },
];

export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get("tab") || "gst";
  const [activeTab, setActiveTab] = useState(
    SERVICES_DATA.some((c) => c.id === initialTab) ? initialTab : "gst"
  );
  const [query, setQuery] = useState("");

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setQuery("");
    setSearchParams({ tab: tabId });
  };

  const visibleGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      const current = SERVICES_DATA.find((c) => c.id === activeTab) || SERVICES_DATA[0];
      return current.groups;
    }

    const matched = [];
    SERVICES_DATA.forEach((cat) => {
      cat.groups.forEach((group) => {
        const items = group.items.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.desc.toLowerCase().includes(q) ||
            cat.label.toLowerCase().includes(q)
        );
        if (items.length > 0) {
          matched.push({
            heading: `${cat.label} · ${group.heading}`,
            items,
          });
        }
      });
    });
    return matched;
  }, [activeTab, query]);

  const totalMatches = useMemo(
    () => visibleGroups.reduce((acc, g) => acc + g.items.length, 0),
    [visibleGroups]
  );

  return (
    <div className="min-h-screen bg-[#F3F6FA] font-sans text-[#0E2442] antialiased">
      {/* 1. COMPACT BREADCRUMB HEADER (No Big Banner) */}
      <header className="border-b border-[#163870] bg-[#163870] text-white">
        <div className="mx-auto max-w-6xl px-6 py-7 lg:px-8 breadcrum_sec">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-white"
          >
            <Link to="/" className="transition hover:text-[#DFB14B]">
              Home
            </Link>
            <span className="text-[#DFB14B]">/</span>
            <span className="font-semibold text-white">Services</span>
          </nav>

          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h1 className="font-serif text-3xl font-medium tracking-tight text-white sm:text-4xl">
                Everything we do,{" "}
                <span className="italic font-normal text-[#B88B2B]">in one place.</span>
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm text-white/90">
                Pick a category below or search for any service. Every engagement is handled under
                founder oversight with written fee confirmation upfront.
              </p>
            </div>

            <Link
              to="/appointment"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#081B36] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1B4E96] md:self-auto"
            >
              Book a Call
              <ArrowRight className="h-3.5 w-3.5 text-[#E8C97A]" />
            </Link>
          </div>
        </div>
      </header>

      {/* 2. DEDICATED TABS + SEARCH SECTION */}
      <section className="svc-tabs-band border-b border-slate-200/80 py-6">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Category Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {SERVICES_DATA.map((cat) => {
                const count = cat.groups.reduce((sum, g) => sum + g.items.length, 0);
                const isActive = activeTab === cat.id && !query.trim();
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleTabChange(cat.id)}
                    className={`svc-tab-btn inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:text-[13px] ${
                      isActive
                        ? "bg-[#081B36] text-white shadow-md shadow-[#081B36]/15"
                        : "border border-slate-200/90 bg-white text-[#0E2442] hover:border-[#DFB14B] hover:bg-[#FDFBF5]"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                        isActive
                          ? "bg-[#DFB14B]/20 text-[#E8C97A]"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-72">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search service, e.g. GST, NRI..."
                className="svc-search-light w-full rounded-xl border border-slate-200/90 bg-white py-2.5 pr-9 pl-10 text-xs text-[#081B36] placeholder-slate-400 shadow-xs transition sm:text-sm"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-xs font-bold text-slate-400 hover:text-[#081B36]"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES CARDS GRID SECTION */}
      <section className="svc-cards-bg min-h-[430px] py-12 lg:py-14">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          {query.trim() && (
            <div className="mb-6 flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600 shadow-xs sm:text-sm">
              <span>
                Found <strong className="text-[#081B36]">{totalMatches}</strong>{" "}
                service{totalMatches !== 1 ? "s" : ""} for{" "}
                <strong className="text-[#081B36]">&ldquo;{query}&rdquo;</strong>
              </span>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="cursor-pointer font-semibold text-[#1B4E96] hover:text-[#B88B2B]"
              >
                Clear search
              </button>
            </div>
          )}

          {visibleGroups.length === 0 ? (
            <div className="rounded-3xl border border-slate-200/90 bg-white p-12 text-center shadow-sm">
              <p className="font-serif text-2xl text-[#081B36]">No matching services found</p>
              <p className="mt-2 text-sm text-slate-600">
                Try searching with &ldquo;GST&rdquo;, &ldquo;NRI&rdquo;, &ldquo;Notice&rdquo;, or
                &ldquo;LLP&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-5 cursor-pointer rounded-full bg-[#081B36] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1B4E96]"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="space-y-10">
              {visibleGroups.map((group) => (
                <div key={group.heading}>
                  {/* Group Heading */}
                  <div className="mb-5 flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-[#DFB14B]" />
                    <h2 className="shrink-0 text-xs font-bold uppercase tracking-[0.15em] text-[#1B4E96]">
                      {group.heading}
                    </h2>
                    <div className="h-px w-full bg-slate-200/90" />
                  </div>

                  {/* Cards Grid */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {group.items.map((item) => (
                      <Link
                        key={item.title}
                        to={item.path}
                        className="svc-card-modern group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6"
                      >
                        {/* Top Accent Strip */}
                        <div className="svc-card-accent absolute top-0 right-0 left-0 h-1 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />

                        <div>
                          <div className="mb-4 flex items-center justify-between">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF3FA] text-[#1B4E96] transition-colors duration-200 group-hover:bg-[#081B36] group-hover:text-[#E8C97A]">
                              <BriefcaseIcon className="h-5 w-5" />
                            </div>
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F8FAFC] text-slate-400 ring-1 ring-slate-200/80 transition-all duration-200 group-hover:translate-x-1 group-hover:bg-[#DFB14B] group-hover:text-[#081B36] group-hover:ring-[#DFB14B]">
                              <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                          </div>

                          <h3 className="text-[16px] font-bold leading-snug text-[#081B36] transition-colors group-hover:text-[#1B4E96]">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-slate-600">
                            {item.desc}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#B88B2B]">
                            View details
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#B88B2B] transition-transform group-hover:translate-x-1" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. BOTTOM CTA STRIP */}
      <section className="mx-auto max-w-6xl px-6 pb-14 lg:px-8">
        <div className="svc-cta-box flex flex-col items-start justify-between gap-5 rounded-3xl px-7 py-8 text-white shadow-xl sm:flex-row sm:items-center sm:px-10">
          <div>
            <h2 className="font-serif text-2xl font-medium sm:text-3xl">
              Not sure which service fits?{" "}
              <span className="italic font-normal text-[#E8C97A]">That is completely normal.</span>
            </h2>
            <p className="mt-1 text-xs text-[#CBD5E1] sm:text-sm">
              Speak with our CA desk for 15 minutes and get a clear recommendation.
            </p>
          </div>
          <Link
            to="/appointment"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#DFB14B] px-7 py-3 text-sm font-semibold text-[#081B36] shadow-md transition hover:-translate-y-0.5 hover:bg-[#ECC262]"
          >
            Book a 15-min call
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
