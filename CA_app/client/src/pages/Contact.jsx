import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import "../style/contact.css";

const API_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");

async function readInquiryResponse(response) {
  const body = await response.text();
  let result = {};
  if (body) {
    try {
      result = JSON.parse(body);
    } catch {
      throw new Error(
        `Inquiry API ne JSON response nahi diya (HTTP ${response.status}). VITE_API_URL aur /api/inquiries route check karein.`
      );
    }
  }
  if (!response.ok) {
    throw new Error(result.message || result.error || `Inquiry submit nahi hui (HTTP ${response.status}).`);
  }
  return result;
}

const OFFICE_INFO = {
  firmName: "Vijay R Singh & Co., Chartered Accountants",
  addressLine1: "Office 404, 4th Floor, Vertex Vikas,",
  addressLine2: "Sir Mathuradas Vasanji Road, Azad Nagar,",
  addressLine3: "Opp. Andheri Metro Station, Andheri East,",
  cityPin: "Mumbai 400069, Maharashtra",
  fullAddress:
    "Vijay R Singh & Co., Chartered Accountants, Office 404, 4th Floor, Vertex Vikas, Sir Mathuradas Vasanji Road, Azad Nagar, Opp. Andheri Metro Station, Andheri East, Mumbai 400069",
  phoneDisplay: "+91 98207 23829",
  phoneHref: "tel:+919820723829",
  email: "info@cavijaysingh.com",
  whatsappHref:
    "https://wa.me/919820723829?text=Hello%20CA%20Vijay%20R%20Singh%20%26%20Co.%2C%20I%20would%20like%20to%20share%20documents%20for%20review.",
  mapsDirectionsHref:
    "https://www.google.com/maps/search/?api=1&query=Andheri+East+Mumbai+400069",
  osmEmbedSrc:
    "https://www.openstreetmap.org/export/embed.html?bbox=72.8420%2C19.1120%2C72.8660%2C19.1280&layer=mapnik&marker=19.1197%2C72.8464",
};

const WAYS_TO_REACH = [
  {
    id: "whatsapp",
    label: "WHATSAPP",
    title: "Fastest for documents and notices",
    ctaText: "Chat now",
    accentBorder: "border-t-4 border-t-[#15803d]",
    badgeColor: "text-[#15803d]",
    iconBg: "bg-emerald-50 text-[#15803d]",
    href: OFFICE_INFO.whatsappHref,
    external: true,
    copyValue: OFFICE_INFO.phoneDisplay,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
  {
    id: "timezone",
    label: "TIME-ZONE CALL",
    title: "Pick a slot that suits your time zone",
    ctaText: "Book on Calendly",
    accentBorder: "border-t-4 border-t-[#DFB14B]",
    badgeColor: "text-[#B88B2B]",
    iconBg: "bg-amber-50 text-[#B88B2B]",
    href: "#details-form",
    external: false,
    copyValue: null,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    id: "phone",
    label: "PHONE",
    title: OFFICE_INFO.phoneDisplay,
    subtext: "On desk working hours",
    ctaText: "Call office",
    accentBorder: "border-t-4 border-t-[#0E2C59]",
    badgeColor: "text-[#0E2C59]",
    iconBg: "bg-[#E8EEF7] text-[#1B4E96]",
    href: OFFICE_INFO.phoneHref,
    external: false,
    copyValue: OFFICE_INFO.phoneDisplay,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    id: "email",
    label: "EMAIL",
    title: OFFICE_INFO.email,
    ctaText: "Write to us",
    accentBorder: "border-t-4 border-t-slate-500",
    badgeColor: "text-slate-600",
    iconBg: "bg-slate-100 text-slate-700",
    href: `mailto:${OFFICE_INFO.email}`,
    external: false,
    copyValue: OFFICE_INFO.email,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
];

const AFTER_YOU_WRITE = [
  {
    number: "01",
    title: "Same working day",
    description:
      "Your message is read by a Chartered Accountant—not a call-centre script—to check jurisdiction, facts, and urgency.",
  },
  {
    number: "02",
    title: "The same day",
    description:
      "You receive a clear written reply outlining scope, documents needed, realistic timelines, and transparent fee terms.",
  },
  {
    number: "03",
    title: "Only then work begins",
    description:
      "Nothing is billed or filed until you confirm in writing. Every deliverable is documented with a clean audit trail.",
  },
];

const SERVICE_TOPICS = [
  "NRI Income-Tax Filing & DTAA",
  "Property Sale TDS / Form 13 Lower TDS",
  "Form 15CA / 15CB Remittance",
  "Company Incorporation (Pvt Ltd / LLP / OPC)",
  "Startup Tax, GST, TDS & ROC Compliance",
  "Income Tax Notice / CPC Rectification",
  "Other Advisory Matter",
];

function ArrowRight({ className = "h-3.5 w-3.5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function CopyIcon({ className = "h-3.5 w-3.5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

function CheckIcon({ className = "h-3.5 w-3.5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function ContactUs() {
  const [copiedKey, setCopiedKey] = useState(null);
  const [mapFailed, setMapFailed] = useState(false);
  const [mapZoomLabel, setMapZoomLabel] = useState("Andheri East, Mumbai");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    topic: SERVICE_TOPICS[0],
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const formSectionRef = useRef(null);
  const messageInputRef = useRef(null);

  const handleCopy = async (key, text) => {
    if (!text) return;
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const tempInput = document.createElement("textarea");
        tempInput.value = text;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2200);
    } catch {
      setCopiedKey(null);
    }
  };

  const scrollToForm = (presetTopic) => {
    if (presetTopic) {
      setFormData((prev) => ({ ...prev, topic: presetTopic }));
    }
    setSubmitted(false);
    setFormError("");
    formSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      messageInputRef.current?.focus();
    }, 350);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!formData.firstName.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormError(
        "Please enter your first name, email address, and a brief summary of your matter."
      );
      return;
    }
    setFormError("");
    setSubmitting(true);
    try {
      if (!API_URL) {
        throw new Error("API URL configure nahi hai. Vercel mein VITE_API_URL set karke site redeploy karein.");
      }
      const response = await fetch(`${API_URL}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          service: formData.topic,
          message: formData.message.trim(),
        }),
      });
      await readInquiryResponse(response);
      setSubmitted(true);
    } catch (error) {
      setFormError(error instanceof TypeError
        ? `Inquiry server se connect nahi ho raha (${API_URL || "VITE_API_URL missing"}). Backend URL aur CORS settings check karein.`
        : error.message || "Could not submit your inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      topic: SERVICE_TOPICS[0],
      message: "",
    });
    setSubmitted(false);
    setFormError("");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#0E2442] antialiased">
      {/* 1. CLEAN BREADCRUMB HEADER */}
      <section className="contact-breadcrumb-bg relative overflow-hidden text-white">
        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-16 sm:pt-14 sm:pb-20 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-xs font-medium text-[#CBD5E1] sm:text-sm"
          >
            <Link to="/" className="transition hover:text-[#E8C97A]">
              Home
            </Link>
            <svg className="h-3.5 w-3.5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m9 18 6-6-6-6" />
            </svg>
            <span className="text-[#E8C97A]">Contact Us</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h1 className="font-serif text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl">
                Contact <span className="italic font-normal text-[#E8C97A]">Us</span>
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm text-[#CBD5E1] sm:text-base">
                Tell us what you are facing—get a clear written reply with scope and fee the same working day.
              </p>
            </div>

            <div className="contact-glass-pill inline-flex shrink-0 items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium text-white">
              <span className="h-2 w-2 rounded-full bg-[#15803d]" />
              IST (UTC+5:30) • Global NRI Desk
            </div>
          </div>
        </div>
      </section>

      {/* 2. FOUR WAYS TO REACH US (Overlapping Cards) */}
      <section className="relative z-20 mx-auto -mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WAYS_TO_REACH.map((card) => {
            const isCopied = copiedKey === card.id;
            const isInternalAnchor = card.href === "#details-form";

            return (
              <div
                key={card.id}
                className={`contact-card-3d flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_14px_35px_rgba(14,44,89,0.08)] ${card.accentBorder}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-bold tracking-[0.16em] uppercase ${card.badgeColor}`}>
                      {card.label}
                    </span>
                    <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.iconBg}`}>
                      {card.icon}
                    </span>
                  </div>

                  <h3 className="mt-4 text-sm font-bold leading-snug text-[#0E2C59] sm:text-base">
                    {card.title}
                  </h3>
                  {card.subtext && (
                    <p className="mt-1 text-xs font-medium text-slate-500">{card.subtext}</p>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                  {isInternalAnchor ? (
                    <button
                      type="button"
                      onClick={() => scrollToForm("NRI Income-Tax Filing & DTAA")}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#0E2C59] transition hover:text-[#1B4E96]"
                    >
                      {card.ctaText}
                      <ArrowRight />
                    </button>
                  ) : (
                    <a
                      href={card.href}
                      target={card.external ? "_blank" : undefined}
                      rel={card.external ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0E2C59] transition hover:text-[#15803d]"
                    >
                      {card.ctaText}
                      <ArrowRight />
                    </a>
                  )}

                  {card.copyValue && (
                    <button
                      type="button"
                      onClick={() => handleCopy(card.id, card.copyValue)}
                      aria-label={`Copy ${card.label}`}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-[#1B4E96]/40 hover:bg-[#E8EEF7] hover:text-[#1B4E96]"
                    >
                      {isCopied ? (
                        <>
                          <CheckIcon className="h-3 w-3 text-[#15803d]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <CopyIcon className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. THE OFFICE (2-COLUMN SECTION + INTERACTIVE MAP) */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
              MUMBAI OFFICE
            </span>
            <h2 className="mt-3 font-serif text-3xl text-[#0E2C59] sm:text-4xl">The office</h2>
            <p className="mt-1.5 text-sm text-slate-600">
              In-person meetings by appointment; remote consultations across India and overseas.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="contact-card-3d flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm lg:col-span-5">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0E2C59] text-[#E5C168]">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>

              <h3 className="mt-5 font-serif text-xl font-medium text-[#0E2C59]">
                {OFFICE_INFO.firmName}
              </h3>
              <address className="mt-3 not-italic text-sm leading-relaxed text-slate-600">
                {OFFICE_INFO.addressLine1}
                <br />
                {OFFICE_INFO.addressLine2}
                <br />
                {OFFICE_INFO.addressLine3}
                <br />
                <span className="font-semibold text-[#0E2C59]">{OFFICE_INFO.cityPin}</span>
              </address>

              <div className="mt-5 rounded-2xl border border-[#DFB14B]/35 bg-[#FDFBF5] p-4 text-xs leading-relaxed text-slate-700">
                <strong className="text-[#0E2C59]">Visits by appointment:</strong> Book a slot so
                the concerned partner and file papers are ready. For NRIs and outstation clients,
                everything from KYC to signing works remotely.
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={() => handleCopy("address", OFFICE_INFO.fullAddress)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#0E2C59] transition hover:border-[#0E2C59] hover:bg-slate-50"
              >
                {copiedKey === "address" ? (
                  <>
                    <CheckIcon className="h-3.5 w-3.5 text-[#15803d]" />
                    Address copied
                  </>
                ) : (
                  <>
                    <CopyIcon className="h-3.5 w-3.5" />
                    Copy address
                  </>
                )}
              </button>

              <a
                href={OFFICE_INFO.mapsDirectionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0E2C59] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#163F7A]"
              >
                Open in Maps
                <svg className="h-3 w-3 text-[#E5C168]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50 px-5 py-3 text-xs">
              <div className="flex items-center gap-2 font-semibold text-[#0E2C59]">
                <span className="h-2 w-2 rounded-full bg-[#15803d]" />
                <span>{mapZoomLabel}</span>
                <span className="hidden text-slate-400 sm:inline">• 19.1197° N, 72.8464° E</span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMapZoomLabel("Azad Nagar Metro, Andheri East")}
                  className="cursor-pointer rounded-full border border-slate-200 bg-white px-3 py-1 font-medium text-slate-600 transition hover:border-[#1B4E96]/40 hover:text-[#1B4E96]"
                >
                  Metro Focus
                </button>
                <button
                  type="button"
                  onClick={() => setMapZoomLabel("Andheri East, Mumbai")}
                  className="cursor-pointer rounded-full border border-slate-200 bg-white px-3 py-1 font-medium text-slate-600 transition hover:border-[#1B4E96]/40 hover:text-[#1B4E96]"
                >
                  Reset View
                </button>
              </div>
            </div>

            <div className="relative h-72 w-full bg-slate-100 sm:h-[360px]">
              {!mapFailed ? (
                <iframe
                  title="Vijay R Singh & Co. Mumbai Office Map"
                  src={OFFICE_INFO.osmEmbedSrc}
                  onError={() => setMapFailed(true)}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                  <p className="text-sm font-bold text-[#0E2C59]">Andheri East, Mumbai 400069</p>
                  <p className="mt-1 max-w-sm text-xs text-slate-600">
                    Interactive map preview is unavailable offline. Use Google Maps for turn-by-turn
                    navigation.
                  </p>
                  <a
                    href={OFFICE_INFO.mapsDirectionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#DFB14B] px-5 py-2 text-xs font-bold text-[#0B2244]"
                  >
                    Get Directions
                  </a>
                </div>
              )}

              <div className="pointer-events-none absolute bottom-3 left-3 rounded-xl border border-white/80 bg-white/95 px-3.5 py-2 text-xs shadow-lg backdrop-blur-md">
                <p className="font-bold text-[#0E2C59]">Vijay R Singh &amp; Co.</p>
                <p className="text-[11px] text-slate-500">Opp. Andheri Metro • Mumbai</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SEND DETAILS FORM SECTION */}
      <section id="details-form" ref={formSectionRef} className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
              DIRECT INQUIRY
            </span>
            <h2 className="mt-3 font-serif text-3xl text-[#0E2C59] sm:text-4xl">
              Or send the details now
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              The more specific the message, the sharper the written reply.
            </p>
          </div>

          <div className="mt-7 rounded-2xl border border-[#DFB14B]/40 border-l-4 border-l-[#DFB14B] bg-[#FDFBF5] p-4 text-sm leading-relaxed text-slate-700">
            <strong className="text-[#0E2C59]">Worth noting:</strong> Do not upload sensitive
            passwords or PINs in your initial note—share what you need (a notice reply, a property
            sale TDS check, an incorporation quote, or NRI filing) and your approximate time zone.
          </div>

          <div className="mt-6 rounded-3xl border border-slate-200/80 bg-[#F8FAFC] p-6 shadow-sm sm:p-10">
            {submitted ? (
              <div
                className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
                role="presentation"
              >
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="contact-success-title"
                  className="relative w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl sm:p-10"
                >
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    aria-label="Close confirmation"
                    className="absolute top-4 right-4 rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                  >
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </button>
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-[#15803d] ring-1 ring-emerald-200">
                    <CheckIcon className="h-7 w-7" />
                  </div>
                  <h3 id="contact-success-title" className="mt-5 font-serif text-2xl font-medium text-[#0E2C59]">
                    Thanks for contacting us!
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    We will be in touch with you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0E2C59] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#163F7A]"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {formError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800"
                  >
                    {formError}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-semibold text-[#0E2C59]">
                    Name <span className="text-rose-600">*</span>
                  </label>
                  <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      aria-label="First name"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      placeholder="First name"
                      className="contact-input w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 placeholder-slate-400"
                    />
                    <input
                      type="text"
                      aria-label="Last name"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      placeholder="Last name"
                      className="contact-input w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 placeholder-slate-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-semibold text-[#0E2C59]">
                      Email <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@domain.com"
                      className="contact-input mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 placeholder-slate-400"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-sm font-semibold text-[#0E2C59]">
                      Service / Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="contact-input mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800"
                    >
                      {SERVICE_TOPICS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-[#0E2C59]">
                    Comment or Message <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    ref={messageInputRef}
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share the assessment year, country of residence, transaction value, or notice section..."
                    className="contact-input mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 placeholder-slate-400"
                  />
                </div>

                <div className="flex flex-col justify-between gap-4 border-t border-slate-200/70 pt-5 sm:flex-row sm:items-center">
                  <p className="inline-flex items-center gap-2 text-xs text-slate-500">
                    <svg className="h-4 w-4 shrink-0 text-[#15803d]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span>Your details are used only to respond to your inquiry—never sold or shared.</span>
                  </p>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#DFB14B] px-8 py-3.5 text-sm font-semibold text-[#0B2244] shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#ECC262] disabled:cursor-wait disabled:opacity-60"
                  >
                    {submitting ? "Submitting..." : "Submit Inquiry"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 5. WHAT HAPPENS AFTER YOU WRITE */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="mb-8 text-center">
          <span className="inline-block rounded-full bg-[#E8EEF7] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B4E96]">
            NEXT STEPS
          </span>
          <h2 className="mt-3 font-serif text-3xl text-[#0E2C59] sm:text-4xl">
            What happens after you write
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {AFTER_YOU_WRITE.map((step) => (
            <div
              key={step.number}
              className="contact-step-card rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm"
            >
              <span className="font-serif text-3xl font-semibold text-[#DFB14B]">
                {step.number}
              </span>
              <h3 className="mt-3 text-base font-semibold text-[#0E2C59]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 text-xs leading-relaxed text-slate-500">
          <strong className="text-[#0E2C59]">Engagement note:</strong> Initial written replies and
          scope scoping do not establish a statutory audit or representation mandate. Formal
          engagement letters, KYC verification, and applicable ICAI / FEMA terms govern all
          filings and notices.
        </p>
      </section>
    </div>
  );
}
