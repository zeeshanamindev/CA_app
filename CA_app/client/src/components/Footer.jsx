import { Link } from "react-router-dom";
import caLogo from "../assets/images/ca_logo.webp";

const COMPANY = {
  name: "Vijay R Singh & Co.",
  logoUrl: caLogo,
};

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Research", to: "/resources/research" },
  { label: "Contact", to: "/contact" },
  { label: "Book Appointment", to: "/appointment" },
];

const SERVICE_LINKS = [
  { label: "Individual Income Tax Filing", to: "/all_service/individual-income-tax-filing" },
  { label: "Advance Tax & Capital Gains", to: "/service/advance-tax-capital-gains-planning" },
  { label: "NRI Income Tax Compliance", to: "/service/nri-income-tax-compliance" },
  { label: "GST Registration & Returns", to: "/service/gst-registration-and-returns" },
  { label: "GST Annual Return (GSTR-9 / 9C)", to: "/gst-annual-return-and-reconciliation" },
  { label: "Income Tax Notices & Appeals", to: "/service/income-tax-notices-and-appeals" },
  { label: "GST Notices & Appeals", to: "/service/gst-notices-and-appeals" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#050E20] text-[#E2E8F0]">
      {/* Top Gold-Navy Accent Line */}
      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#DFB14B]/70 to-transparent" />

      {/* Subtle Architectural Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      {/* Ambient Navy & Warm Gold Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 -left-32 h-[420px] w-[420px] rounded-full bg-[#1B4E96]/25 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-10 h-[380px] w-[380px] rounded-full bg-[#DFB14B]/12 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-14 pb-12 lg:px-8">
        {/* TOP FLOATING CTA STRIP */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl sm:flex-row sm:items-center sm:p-8 lg:px-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E8C97A]">
              Direct Partner Advisory
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-medium text-white sm:text-3xl">
              Need clarity on tax, GST, or a notice?
            </h2>
            <p className="mt-1 text-sm text-[#CBD5E1]/80">
              Speak directly with our Mumbai CA desk — clear advice and written quotes.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              to="/appointment"
              className="inline-flex items-center gap-2 rounded-full bg-[#DFB14B] px-6 py-3 text-sm font-semibold text-[#081B36] shadow-lg shadow-[#DFB14B]/15 transition duration-200 hover:-translate-y-0.5 hover:bg-[#ECC262]"
            >
              Book Consultation
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
            <a
              href="https://wa.me/919820723829"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition duration-200 hover:border-[#25D366]/60 hover:bg-[#25D366]/15 hover:text-[#6EE7B7]"
            >
              WhatsApp
            </a>
          </div>
        </div>

        {/* MAIN FOOTER GRID */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* COLUMN 1: Brand & Credentials */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center rounded-2xl border border-white/15 bg-white/95 px-4 py-2.5 shadow-lg transition duration-300 hover:scale-[1.02]"
            >
              <img
                src={COMPANY.logoUrl}
                alt={COMPANY.name}
                className="h-10 w-auto object-contain"
              />
            </Link>

            <h3 className="mt-6 font-serif text-2xl font-medium tracking-tight text-white">
              {COMPANY.name}
            </h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#E8C97A]">
              Chartered Accountants · Mumbai · Since 2013
            </p>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#CBD5E1]/80">
              A founder-led chartered accountancy practice in Andheri East, Mumbai, advising
              startups, growing businesses, freelancers, and NRIs worldwide.
            </p>

            {/* Credentials Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[#CBD5E1]">
                FRN 136818W
              </span>
              <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[#CBD5E1]">
                M.No. 158086
              </span>
            </div>

            {/* Social / Quick Contact Icons */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://wa.me/919820723829"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#E2E8F0] transition duration-200 hover:-translate-y-0.5 hover:border-[#25D366]/60 hover:bg-[#25D366]/15 hover:text-[#6EE7B7]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>

              <a
                href="mailto:info@cavijaysingh.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#E2E8F0] transition duration-200 hover:-translate-y-0.5 hover:border-[#DFB14B]/60 hover:bg-[#DFB14B]/15 hover:text-[#E8C97A]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </a>

              <a
                href="tel:+919820723829"
                aria-label="Call"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#E2E8F0] transition duration-200 hover:-translate-y-0.5 hover:border-[#DFB14B]/60 hover:bg-[#DFB14B]/15 hover:text-[#E8C97A]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </a>
            </div>
          </div>

          {/* COLUMN 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#E8C97A]">
              <span className="h-1 w-1 rounded-full bg-[#DFB14B]" />
              Quick Links
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center text-[#CBD5E1]/85 transition duration-200 hover:translate-x-1 hover:text-white"
                  >
                    <span className="mr-0 h-1 w-0 rounded-full bg-[#DFB14B] transition-all duration-200 group-hover:mr-2 group-hover:w-1.5" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: Our Services */}
          <div className="lg:col-span-3">
            <h4 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#E8C97A]">
              <span className="h-1 w-1 rounded-full bg-[#DFB14B]" />
              Our Services
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center text-[#CBD5E1]/85 transition duration-200 hover:translate-x-1 hover:text-white"
                  >
                    <span className="mr-0 h-1 w-0 rounded-full bg-[#DFB14B] transition-all duration-200 group-hover:mr-2 group-hover:w-1.5" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: Contact Card */}
          <div className="lg:col-span-3">
            <h4 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#E8C97A]">
              <span className="h-1 w-1 rounded-full bg-[#DFB14B]" />
              Mumbai Office
            </h4>
            <div className="mt-5 space-y-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-sm backdrop-blur-md">
              <div className="flex items-start gap-3">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E8C97A]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p className="leading-relaxed text-[#CBD5E1]/85">
                  Office 404, 4th Floor, Vertex Vikas, Sir Mathuradas Vasanji Road, Azad
                  Nagar, Opp. Andheri Metro Station, Andheri East, Mumbai 400069
                </p>
              </div>

              <div className="border-t border-white/10 pt-3.5">
                <a
                  href="tel:+919820723829"
                  className="flex items-center gap-3 text-[#CBD5E1]/90 transition hover:text-white"
                >
                  <svg
                    className="h-4 w-4 shrink-0 text-[#E8C97A]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span className="font-medium">+91 98207 23829</span>
                </a>
              </div>

              <a
                href="mailto:info@cavijaysingh.com"
                className="flex items-center gap-3 text-[#CBD5E1]/90 transition hover:text-white"
              >
                <svg
                  className="h-4 w-4 shrink-0 text-[#E8C97A]"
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
      <div className="relative z-10 border-t border-white/10 bg-[#030916]/60 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-5 text-xs text-[#94A3B8] sm:flex-row lg:px-8">
          <p className="text-center sm:text-left">
            © 2026 Vijay R Singh &amp; Co., Chartered Accountants. FRN 136818W · M.No.
            158086. All rights reserved.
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