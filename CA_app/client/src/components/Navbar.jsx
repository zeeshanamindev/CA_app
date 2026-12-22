import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import caLogo from "../assets/images/ca_logo.webp";

const COMPANY = {
  name: "Vijay R Singh & Co.",
  logoUrl: caLogo,
};

const SERVICES = [
  {
    label: "Startup Tax & Compliance",
    slug: "startup-tax",
    page: "/services/startup-tax",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      </svg>
    ),
  },
  {
    label: "Incorporation & Setup",
    slug: "incorporation",
    page: "/services/nri-income-tax",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
        <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
      </svg>
    ),
  },
  {
    label: "Direct Tax & NRI Tax",
    slug: "direct-tax",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
      </svg>
    ),
  },
  {
    label: "GST & Indirect Tax",
    slug: "gst",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="8" y1="6" x2="16" y2="6" />
        <path d="M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M16 14v4M12 18h.01M8 18h.01" />
      </svg>
    ),
  },
  {
    label: "Audit & Assurance",
    slug: "audit",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    label: "Virtual CFO",
    slug: "virtual-cfo",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    ),
  },
  {
    label: "FEMA & Cross-Border",
    slug: "fema",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    label: "Payroll & Labour Laws",
    slug: "payroll",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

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
    const onScroll = () => setScrolled(window.scrollY > 12);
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

  const baseLink =
    "relative rounded-full px-4 py-2 text-sm font-medium text-[#0E2C59]/80 transition-all duration-200 hover:bg-[#E8F0FE]/90 hover:text-[#0E2C59] hover:shadow-[0_2px_10px_rgba(27,78,150,0.08)]";
  const activeLink =
    "relative rounded-full px-4 py-2 text-sm font-semibold bg-gradient-to-r from-[#E4EEFF] to-[#EEF4FF] text-[#1B4E96] ring-1 ring-[#1B4E96]/15 shadow-[0_2px_12px_rgba(27,78,150,0.12)]";

  const servicesActive = pathname.startsWith("/services") || pathname.startsWith("/service/");
  const resourcesActive = pathname.startsWith("/resources") || pathname.startsWith("/tools");

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 backdrop-blur-xl ${
        scrolled
          ? "border-transparent bg-transparent shadow-none"
          : "border-transparent bg-transparent shadow-none"
      }`}
    >
      {/* Subtle Top Gradient Accent Line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#DFB14B]/70 to-transparent" />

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

        {/* CENTER: Pill-style Glass Navigation */}
        <nav
          className="hidden items-center gap-1 rounded-full border border-slate-200/70 bg-white/65 p-1.5 shadow-inner shadow-slate-900/[0.03] backdrop-blur-md lg:flex"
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
              className={`flex items-center gap-1.5 ${
                servicesActive || openMenu === "services" ? activeLink : baseLink
              }`}
            >
              Services
              <ChevronDown className={openMenu === "services" ? "rotate-180" : ""} />
            </button>

            {openMenu === "services" && (
              <div className="absolute left-1/2 top-full mt-4 w-[700px] -translate-x-1/2 rounded-3xl border border-slate-200/80 bg-white/95 p-4 shadow-[0_25px_60px_rgba(14,44,89,0.16)] backdrop-blur-xl">
                <div className="grid grid-cols-2 gap-1.5">
                  {SERVICES.map((service) => (
                    <ServiceLink
                      key={service.slug}
                      service={service}
                      onNavigate={closeAll}
                      className="group flex items-center gap-3.5 rounded-2xl px-3.5 py-2.5 transition-all duration-200 hover:bg-[#F3F7FF] hover:shadow-sm"
                    />
                  ))}
                </div>
                <div className="mt-3.5 flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#0B2244] via-[#0E2C59] to-[#163F7A] px-5 py-3.5 text-white shadow-inner">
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

          <Link to="/industries" className={pathname === "/industries" ? activeLink : baseLink}>
            Industries
          </Link>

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
              className={`flex items-center gap-1.5 ${
                resourcesActive || openMenu === "resources" ? activeLink : baseLink
              }`}
            >
              Resources
              <ChevronDown className={openMenu === "resources" ? "rotate-180" : ""} />
            </button>

            {openMenu === "resources" && (
              <div className="absolute right-0 top-full mt-4 w-80 rounded-3xl border border-slate-200/80 bg-white/95 p-2.5 shadow-[0_25px_60px_rgba(14,44,89,0.16)] backdrop-blur-xl">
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
          className="group hidden items-center gap-2 rounded-full bg-gradient-to-r from-[#DFB14B] via-[#E5BE61] to-[#D4A23A] px-6 py-2.5 text-sm font-semibold text-[#0B2244] shadow-[0_6px_20px_rgba(223,177,75,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(223,177,75,0.5)] lg:inline-flex"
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
          className="shrink-0 rounded-xl border border-slate-200/80 bg-white/80 p-2.5 text-[#0E2C59] shadow-sm backdrop-blur-md transition hover:bg-[#EBF2FF] lg:hidden"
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
            className="flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-[#0E2C59] transition hover:bg-slate-50"
          >
            Services
            <ChevronDown className={mobileSection === "services" ? "rotate-180" : ""} />
          </button>
          {mobileSection === "services" && (
            <div className="space-y-1 rounded-2xl border border-slate-100 bg-[#F4F8FF] p-2.5">
              {SERVICES.map((service) => (
                <ServiceLink
                  key={service.slug}
                  service={service}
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

          <Link
            to="/industries"
            onClick={closeAll}
            className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
              pathname === "/industries" ? "bg-[#E8F0FE] font-semibold text-[#1B4E96]" : "text-[#0E2C59] hover:bg-slate-50"
            }`}
          >
            Industries
          </Link>

          <button
            type="button"
            aria-expanded={mobileSection === "resources"}
            onClick={() => setMobileSection((prev) => (prev === "resources" ? null : "resources"))}
            className="flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-[#0E2C59] transition hover:bg-slate-50"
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
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#DFB14B] to-[#D4A23A] px-5 py-3 text-sm font-semibold text-[#0B2244] shadow-md"
          >
            Book Appointment
            <ArrowRight />
          </Link>
        </div>
      )}
    </header>
  );
}
