import { Link } from "react-router-dom";

import caLogo from "../assets/images/ca_logo.webp";

const COMPANY = {
  name: "Vijay R Singh & Co.",
  logoUrl: caLogo, // Update with your actual logo path or imported asset
};

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Industries", to: "/industries" },
  { label: "Research", to: "/resources/research" },
  { label: "Contact", to: "/contact" },
  { label: "Book Appointment", to: "/appointment" },
];

const SERVICE_LINKS = [
  { label: "Startup Tax & Compliance", to: "/services/startup-tax-compliance" },
  { label: "NRI Income Tax", to: "/services#nri-tax" },
  { label: "Company Incorporation", to: "/service/incorporation-india" },
  { label: "NRI Property Sale & Repatriation", to: "/services#nri-property" },
  { label: "Virtual CFO", to: "/services#virtual-cfo" },
  { label: "Audit & Assurance", to: "/services#audit" },
  { label: "Business Restructuring & M&A", to: "/services#restructuring" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#050D1E] text-[#E2E8F0]">
      {/* Subtle Top Gradient Border Line */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#3B82F6]/50 to-transparent" />

      {/* Large Blurred Radial Gradient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-32 h-[460px] w-[460px] rounded-full bg-[#1E40AF]/25 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#6D28D9]/18 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -bottom-32 h-[460px] w-[460px] rounded-full bg-[#1D4ED8]/22 blur-[140px]"
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-16 pb-12 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          
          {/* COLUMN 1: Brand, Bio & Socials */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center rounded-2xl border border-white/15 bg-white/95 px-4 py-2.5 shadow-[0_8px_30px_rgba(37,99,235,0.2)] backdrop-blur-md transition duration-300 hover:scale-[1.02] hover:shadow-[0_12px_36px_rgba(99,102,241,0.3)]"
            >
              <img
                src={COMPANY.logoUrl}
                alt={COMPANY.name}
                className="h-10 w-auto object-contain"
              />
            </Link>

            <h3 className="mt-6 font-serif text-2xl font-semibold tracking-tight text-white">
              {COMPANY.name}
            </h3>
            <p className="mt-1 text-xs font-medium tracking-wide text-[#DFB14B]">
              Chartered Accountants · Mumbai · Since 2013
            </p>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#CBD5E1]/85">
              A founder-led chartered accountancy practice in Andheri East, Mumbai, advising startups, growing businesses and NRIs since 2013.
            </p>

            {/* Glassmorphic Action Icons */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://wa.me/919820723829"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#E2E8F0] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#DFB14B]/60 hover:bg-[#DFB14B]/15 hover:text-[#F1D58A] hover:shadow-[0_0_20px_rgba(223,177,75,0.25)]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>

              <a
                href="mailto:info@cavijaysingh.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#E2E8F0] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#DFB14B]/60 hover:bg-[#DFB14B]/15 hover:text-[#F1D58A] hover:shadow-[0_0_20px_rgba(223,177,75,0.25)]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </a>

              <a
                href="tel:+919820723829"
                aria-label="Call"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#E2E8F0] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#DFB14B]/60 hover:bg-[#DFB14B]/15 hover:text-[#F1D58A] hover:shadow-[0_0_20px_rgba(223,177,75,0.25)]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </a>
            </div>
          </div>

          {/* COLUMN 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5C168]">
              Quick Links
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center text-[#CBD5E1]/90 transition duration-200 hover:translate-x-1 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: Our Services */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5C168]">
              Our Services
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center text-[#CBD5E1]/90 transition duration-200 hover:translate-x-1 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: Contact Information */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5C168]">
              Contact Information
            </h4>
            <div className="mt-5 space-y-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-sm shadow-xl backdrop-blur-md">
              <div className="flex items-start gap-3">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C168]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p className="leading-relaxed text-[#CBD5E1]/90">
                  Office 404, 4th Floor, Vertex Vikas, Sir Mathuradas Vasanji Road, Azad Nagar, Opp. Andheri Metro Station, Andheri East, Mumbai 400069, Maharashtra
                </p>
              </div>

              <a
                href="tel:+919820723829"
                className="flex items-center gap-3 text-[#CBD5E1]/90 transition hover:text-white"
              >
                <svg
                  className="h-4 w-4 shrink-0 text-[#E5C168]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>+91 98207 23829</span>
              </a>

              <a
                href="mailto:info@cavijaysingh.com"
                className="flex items-center gap-3 text-[#CBD5E1]/90 transition hover:text-white"
              >
                <svg
                  className="h-4 w-4 shrink-0 text-[#E5C168]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>info@cavijaysingh.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#030814]/40 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-5 text-xs text-[#94A3B8] sm:flex-row lg:px-8">
          <p className="text-center sm:text-left">
            © 2026 Vijay R Singh &amp; Co., Chartered Accountants. FRN 136818W · M.No. 158086. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}