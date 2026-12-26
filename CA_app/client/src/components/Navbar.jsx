import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import caLogo from "../assets/images/ca_logo.webp";
import "../style/navbar.css";

const COMPANY = {
  name: "Vijay R Singh & Co.",
  logoUrl: caLogo,
};

const SERVICE_COLUMNS = [
  [
    { label: "Startup Tax & Compliance", slug: "startup-tax", page: "/services/startup-tax" },
    { label: "Company Incorporation", slug: "company-incorporation", page: "/services" },
    { label: "Virtual CFO", slug: "virtual-cfo", page: "/services" },
    { label: "Business restructuring and M&A", slug: "restructuring-ma", page: "/services" },
    { label: "India Entry - Foreign Subsidiary", slug: "india-entry", page: "/services" },
    { label: "FEMA Compliance", slug: "fema-compliance", page: "/services" },
    { label: "International Tax & Transfer Pricing", slug: "international-tax-transfer-pricing", page: "/services" },
  ],
  [
    { label: "NRI income-tax", slug: "nri-income-tax", page: "/services/nri-income-tax" },
    { label: "NRI PROPERTY SALE & REPATRIATION", slug: "nri-property-sale-repatriation", page: "/services" },
    { label: "Audit & Assurance", slug: "audit-assurance", page: "/services" },
    { label: "GST Registration & Returns", slug: "gst-registration-returns", page: "/service/gst-registration-and-returns" },
    { label: "INCOME-TAX NOTICES & APPEALS", slug: "income-tax-notices-appeals", page: "/service/income-tax-notices-and-appeals" },
    { label: "Trust & NGO · 12AB & 80G", slug: "trust-ngo-12ab-80g", page: "/services" },
    { label: "Housing Society", slug: "housing-society", page: "/services" },
  ],
];

function ServiceIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 20h16M6 20V8l6-4 6 4v12M9 12h.01M15 12h.01M9 16h.01M15 16h.01" />
    </svg>
  );
}

const RESOURCES = [
  {
    label: "Research",
    desc: "Reports, whitepapers & regulatory briefs",
    to: "/resources/research",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    label: "Insights",
    desc: "Articles & tax updates from our partners",
    to: "/resources/insights",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
        <path d="M9 18h6" />
        <path d="M10 22h4" />
      </svg>
    ),
  },
  {
    label: "Question & Answer",
    desc: "Frequently asked compliance FAQs",
    to: "/resources/qa",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
  {
    label: "Income Tax Estimator",
    desc: "Compare old vs new regime",
    to: "/tools/tool-one",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="8" y1="6" x2="16" y2="6" />
        <line x1="16" y1="14" x2="16" y2="18" />
        <path d="M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01" />
      </svg>
    ),
  },
  {
    label: "GST Return Checklist",
    desc: "Monthly & quarterly filing guide",
    to: "/tools/tool-two",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M8 13h8M8 17h8M10 9H8" />
      </svg>
    ),
  },
  {
    label: "FEMA Readiness Check",
    desc: "Quick compliance self-audit",
    to: "/tools/tool-three",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const TOOLS = [
  { label: "GST Calculator", to: "/tools/gst-calculator" },
  { label: "HSN Finder", to: "/tools/hsn-finder" },
  { label: "Checklist", to: "/tools/checklist" },
];

function ChevronDown({ className = "" }) {
  return (
    <svg
      className={`h-3.5 w-3.5 transition-transform duration-200 ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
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
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function ServiceLink({ service, className, onNavigate }) {
  const target = service.page ? service.page : `/services#${service.slug}`;
  return (
    <Link to={target} className={className} onClick={onNavigate}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF2FF] text-[#1B4E96] ring-1 ring-[#1B4E96]/10 transition duration-200 group-hover:scale-105 group-hover:bg-[#0E2C59] group-hover:text-[#E5C168] group-hover:shadow-md">
        {service.icon}
      </span>
      <span className="min-w-0 text-sm font-medium text-[#0E2C59] transition-colors group-hover:text-[#1B4E96]">
        {service.label}
      </span>
    </Link>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const [openMenu, setOpenMenu] = useState(null); // "services" | "resources" | null
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const closeTimer = useRef(null);

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onMouseDown = (event) => {
      if (navRef.current && event.target instanceof Node && !navRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeAll();
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const hoverOpen = (menu) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(menu);
  };

  const hoverClose = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150);
  };

  const baseLink = "nav-link-base relative rounded-full px-4 py-2 text-sm font-medium";
  const activeLink = "nav-link-active relative rounded-full px-4 py-2 text-sm font-semibold";

  const servicesActive = pathname.startsWith("/services") || pathname.startsWith("/service/");
  const resourcesActive = pathname.startsWith("/resources") || pathname.startsWith("/tools");

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "nav-header-scrolled" : "nav-header-top"
      }`}
    >
      {/* Subtle Top Gold Accent Line (fades in on scroll) */}
      <div
        className={`nav-top-accent pointer-events-none absolute inset-x-0 top-0 h-[2px] ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        {/* LEFT: Logo */}
        <Link to="/" className="group flex min-w-0 items-center gap-3" onClick={closeAll}>
          <img
            src={COMPANY.logoUrl}
            alt={COMPANY.name}
            className="h-11 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="hidden min-w-0 sm:block">
            <span className="block truncate font-serif text-lg font-bold leading-tight text-[#0E2C59]">
              {COMPANY.name}
            </span>
            <span className="block truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B88B2B]">
              Chartered Accountants
            </span>
          </span>
        </Link>

        {/* CENTER: Glass Pill Navigation */}
        <nav
          className="nav-pill-bar hidden items-center gap-1 rounded-full p-1.5 lg:flex"
          aria-label="Main"
        >
          <Link to="/" className={pathname === "/" ? activeLink : baseLink}>
            Home
          </Link>
          <Link to="/about" className={pathname === "/about" ? activeLink : baseLink}>
            About
          </Link>

          {/* Services Mega Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => hoverOpen("services")}
            onMouseLeave={hoverClose}
          >
            <button
              type="button"
              aria-expanded={openMenu === "services"}
              onClick={() => setOpenMenu((prev) => (prev === "services" ? null : "services"))}
              className={`flex cursor-pointer items-center gap-1.5 ${
                servicesActive || openMenu === "services" ? activeLink : baseLink
              }`}
            >
              Services
              <ChevronDown className={openMenu === "services" ? "rotate-180" : ""} />
            </button>

            {openMenu === "services" && (
              <div className="nav-dropdown-panel absolute left-1/2 top-full mt-4 w-[700px] -translate-x-1/2 rounded-3xl p-3">
                <div className="grid grid-cols-2 gap-1.5">
                  {SERVICE_COLUMNS.map((column, columnIndex) => (
                    <div key={columnIndex} className="space-y-1.5">
                      {column.map((service) => (
                        <ServiceLink
                          key={service.slug}
                          service={{ ...service, icon: <ServiceIcon /> }}
                          onNavigate={closeAll}
                          className="group flex items-center gap-3.5 rounded-2xl px-3.5 py-2 transition-all duration-200 hover:bg-[#F3F7FF] hover:shadow-xs"
                        />
                      ))}
                    </div>
                  ))}
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#0B2244] via-[#0E2C59] to-[#163F7A] px-5 py-2.5 text-white shadow-inner">
                  <span className="text-xs font-medium text-white/85">
                    Need a tailored retainer or advisory?
                  </span>
                  <Link
                    to="/services"
                    onClick={closeAll}
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8C97A] transition hover:text-[#F5DC9A]"
                  >
                    All Services
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => hoverOpen("tools")}
            onMouseLeave={hoverClose}
          >
            <button
              type="button"
              aria-expanded={openMenu === "tools"}
              onClick={() => setOpenMenu((prev) => (prev === "tools" ? null : "tools"))}
              className={`flex cursor-pointer items-center gap-1.5 ${
                pathname.startsWith("/tools") || openMenu === "tools" ? activeLink : baseLink
              }`}
            >
              Tools
              <ChevronDown className={openMenu === "tools" ? "rotate-180" : ""} />
            </button>
            {openMenu === "tools" && (
              <div className="nav-dropdown-panel absolute left-0 top-full mt-4 w-60 rounded-3xl p-2.5">
                {TOOLS.map((tool) => (
                  <Link
                    key={tool.to}
                    to={tool.to}
                    onClick={closeAll}
                    className="block rounded-2xl px-3.5 py-2.5 text-sm font-medium text-[#0E2C59] transition hover:bg-[#F3F7FF] hover:text-[#1B4E96]"
                  >
                    {tool.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => hoverOpen("resources")}
            onMouseLeave={hoverClose}
          >
            <button
              type="button"
              aria-expanded={openMenu === "resources"}
              onClick={() => setOpenMenu((prev) => (prev === "resources" ? null : "resources"))}
              className={`flex cursor-pointer items-center gap-1.5 ${
                resourcesActive || openMenu === "resources" ? activeLink : baseLink
              }`}
            >
              Resources
              <ChevronDown className={openMenu === "resources" ? "rotate-180" : ""} />
            </button>

            {openMenu === "resources" && (
              <div className="nav-dropdown-panel absolute right-0 top-full mt-4 w-80 rounded-3xl p-2.5">
                {RESOURCES.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={closeAll}
                    className="group flex items-start gap-3 rounded-2xl px-3.5 py-2.5 transition-all duration-200 hover:bg-[#F3F7FF]"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EBF2FF] text-[#1B4E96] transition group-hover:bg-[#0E2C59] group-hover:text-[#E5C168]">
                      {item.icon}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-[#0E2C59] group-hover:text-[#1B4E96]">
                        {item.label}
                      </span>
                      <span className="block text-xs text-slate-500">{item.desc}</span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/contact" className={pathname === "/contact" ? activeLink : baseLink}>
            Contact
          </Link>
        </nav>

        {/* RIGHT: CTA Button */}
        <Link
          to="/appointment"
          className="nav-cta-gold group hidden items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-[#0B2244] lg:inline-flex"
        >
          Book Appointment
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="shrink-0 cursor-pointer rounded-xl border border-slate-200/80 bg-white/80 p-2.5 text-[#0E2C59] shadow-sm backdrop-blur-md transition hover:bg-[#EBF2FF] lg:hidden"
        >
          {mobileOpen ? (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="max-h-[80vh] space-y-1.5 overflow-y-auto border-t border-slate-200/80 bg-white/95 px-4 py-4 shadow-xl backdrop-blur-xl lg:hidden">
          <Link
            to="/"
            onClick={closeAll}
            className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
              pathname === "/" ? "bg-[#E8F0FE] font-semibold text-[#1B4E96]" : "text-[#0E2C59] hover:bg-slate-50"
            }`}
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={closeAll}
            className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
              pathname === "/about" ? "bg-[#E8F0FE] font-semibold text-[#1B4E96]" : "text-[#0E2C59] hover:bg-slate-50"
            }`}
          >
            About
          </Link>

          <button
            type="button"
            aria-expanded={mobileSection === "services"}
            onClick={() => setMobileSection((prev) => (prev === "services" ? null : "services"))}
            className="flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-[#0E2C59] transition hover:bg-slate-50"
          >
            Services
            <ChevronDown className={mobileSection === "services" ? "rotate-180" : ""} />
          </button>
          {mobileSection === "services" && (
            <div className="space-y-1 rounded-2xl border border-slate-100 bg-[#F4F8FF] p-2.5">
              {SERVICE_COLUMNS.flat().map((service) => (
                <ServiceLink
                  key={service.slug}
                  service={{ ...service, icon: <ServiceIcon /> }}
                  onNavigate={closeAll}
                  className="group flex items-center gap-3 rounded-xl px-2.5 py-2 transition hover:bg-white"
                />
              ))}
              <Link
                to="/services"
                onClick={closeAll}
                className="block px-2.5 py-2 text-sm font-semibold text-[#1B4E96]"
              >
                All Services →
              </Link>
            </div>
          )}

          <button
            type="button"
            aria-expanded={mobileSection === "tools"}
            onClick={() => setMobileSection((prev) => (prev === "tools" ? null : "tools"))}
            className="flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-[#0E2C59] transition hover:bg-slate-50"
          >
            Tools
            <ChevronDown className={mobileSection === "tools" ? "rotate-180" : ""} />
          </button>
          {mobileSection === "tools" && (
            <div className="space-y-1 rounded-2xl border border-slate-100 bg-[#F4F8FF] p-2.5">
              {TOOLS.map((tool) => (
                <Link
                  key={tool.to}
                  to={tool.to}
                  onClick={closeAll}
                  className="block rounded-xl px-3 py-2 text-sm font-medium text-[#0E2C59] transition hover:bg-white"
                >
                  {tool.label}
                </Link>
              ))}
            </div>
          )}

          <button
            type="button"
            aria-expanded={mobileSection === "resources"}
            onClick={() => setMobileSection((prev) => (prev === "resources" ? null : "resources"))}
            className="flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-[#0E2C59] transition hover:bg-slate-50"
          >
            Resources
            <ChevronDown className={mobileSection === "resources" ? "rotate-180" : ""} />
          </button>
          {mobileSection === "resources" && (
            <div className="space-y-1 rounded-2xl border border-slate-100 bg-[#F4F8FF] p-2.5">
              {RESOURCES.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={closeAll}
                  className="block rounded-xl px-3 py-2 text-sm font-medium text-[#0E2C59] transition hover:bg-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}

          <Link
            to="/contact"
            onClick={closeAll}
            className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
              pathname === "/contact" ? "bg-[#E8F0FE] font-semibold text-[#1B4E96]" : "text-[#0E2C59] hover:bg-slate-50"
            }`}
          >
            Contact
          </Link>

          <Link
            to="/appointment"
            onClick={closeAll}
            className="nav-cta-gold mt-3 flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-[#0B2244]"
          >
            Book Appointment
            <ArrowRight />
          </Link>
        </div>
      )}
    </header>
  );
}
