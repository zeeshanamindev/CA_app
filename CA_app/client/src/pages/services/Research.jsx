import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../style/research.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5002";

function ArrowRight({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export default function Research() {
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefSent, setBriefSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    organization: "",
    notes: "",
  });

  const handleBriefSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.name,
          lastName: "",
          email: form.email,
          service: "Research Brief Request — SSRN 6809989",
          message: `${form.organization ? `Org: ${form.organization}\n` : ""}${form.notes || "Requesting the editors' brief."}`,
        }),
      });
      if (!res.ok) throw new Error("Could not submit request.");
      setBriefSent(true);
      setForm({ name: "", email: "", organization: "", notes: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#0E2442] antialiased">
      {/* 1. BREADCRUMB + HERO HEADER */}
      <section className="research-breadcrumb-bg relative overflow-hidden text-white">
        <div className="relative z-10 mx-auto max-w-5xl px-6 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 text-xs font-medium text-[#CBD5E1] sm:text-sm"
          >
            <Link to="/" className="transition hover:text-[#E8C97A]">
              Home
            </Link>
            <svg className="h-3.5 w-3.5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m9 18 6-6-6-6" />
            </svg>
            <span>Resources</span>
            <svg className="h-3.5 w-3.5 text-[#E8C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m9 18 6-6-6-6" />
            </svg>
            <span className="text-[#E8C97A]">Research</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <h1 className="font-serif text-4xl font-medium tracking-tight leading-[1.1] text-white sm:text-5xl">
                Practice, examined.{" "}
                <span className="mt-1 block italic font-normal text-[#E8C97A]">
                  Published for scrutiny.
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-[17px]">
                Working papers on Indian tax law — written from daily practice, argued at academic
                depth, and published where anyone can test the reasoning.
              </p>
            </div>

            <div className="research-glass-pill inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-white">
              <span className="h-2 w-2 rounded-full bg-[#DFB14B]" />
              SSRN Working Papers
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN WORKING PAPER CARD (Overlapping Header) */}
      <section className="relative z-20 mx-auto -mt-12 max-w-5xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <article className="research-paper-card overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_18px_45px_rgba(14,44,89,0.09)]">
            {/* Top gradient accent bar */}
            <div className="research-accent-bar h-1.5 w-full" />

            <div className="p-6 sm:p-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E8EEF7] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1B4E96]">
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
                Working Paper · SSRN
              </div>

              <h2 className="mt-4 font-serif text-2xl font-medium leading-snug text-[#0E2C59] sm:text-3xl lg:text-[2.15rem]">
                Parliament&apos;s Closed List: The Unfinished Reform of Presumptive Taxation
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15.5px]">
                Section 62(4) of the Income-tax Act, 2025 carried forward — almost{" "}
                <strong className="font-semibold text-[#0E2C59]">unchanged</strong> — the closed
                list of &ldquo;specified professions&rdquo; that quietly decides who may use
                presumptive taxation and who must maintain full books and face a tax audit. The
                recodification was the moment to fix it. It didn&apos;t.
              </p>

              {/* Two-column findings / proposal */}
              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-slate-100 pt-7 md:grid-cols-2">
                <div className="rounded-2xl border border-[#DFB14B]/30 bg-[#FDFBF5] p-5">
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#0E2C59]">
                    <span className="h-2 w-2 rounded-full bg-[#DFB14B]" />
                    What the paper finds
                  </h3>
                  <ul className="space-y-3 text-sm leading-relaxed text-slate-600">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DFB14B]" />
                      <span>
                        Five structural drafting defects: undefined enumerated heads, a split
                        definition across Act and rules, inclusion without stated principle, heads
                        of unequal determinacy, and no mechanism of evolution.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DFB14B]" />
                      <span>
                        For many taxpayers, whether they carry on a &ldquo;specified
                        profession&rdquo; is settled only during assessment — part of the tax base
                        is effectively delegated to the assessing officer.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#1B4E96]/15 bg-[#F4F8FF] p-5">
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#0E2C59]">
                    <span className="h-2 w-2 rounded-full bg-[#1B4E96]" />
                    What it proposes
                  </h3>
                  <ul className="space-y-3 text-sm leading-relaxed text-slate-600">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B4E96]" />
                      <span>
                        Replace the frozen list with a principled, self-updating test: income
                        earned from personal professional skill qualifies.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B4E96]" />
                      <span>
                        Define the principle, not the list — so the creator economy, new regulated
                        professions and formerly notified professions stop falling through the gaps.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Metadata Pills */}
              <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-5 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#DFB14B]" />
                  SSRN Abstract 6809989
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1">Posted 2 June 2026</span>
                <span className="rounded-full bg-slate-100 px-3 py-1">23 Pages</span>
                <span className="rounded-full bg-slate-100 px-3 py-1">
                  ORCID 0009-0004-1824-4318
                </span>
              </div>

              {/* Action buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="https://papers.ssrn.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#DFB14B] px-6 py-2.5 text-sm font-semibold text-[#0B2244] shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#ECC262]"
                >
                  Read the paper on SSRN
                  <ArrowRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setBriefSent(false);
                    setBriefOpen(true);
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-[#0E2C59] transition hover:border-[#0E2C59] hover:bg-slate-50"
                >
                  <svg className="h-4 w-4 text-[#1B4E96]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6M8 13h8M8 17h8M10 9H8" />
                  </svg>
                  Request the editors&apos; brief
                </button>
              </div>
            </div>
          </article>

          {/* 3. In Progress Box */}
          <div className="research-sub-card flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white px-6 py-5 shadow-sm">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8EEF7] text-[#1B4E96]">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </span>
            <div>
              <h3 className="text-sm font-bold text-[#0E2C59]">In progress</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Further work on the{" "}
                <strong className="font-semibold text-[#0E2C59]">
                  presumptive-taxation regime under the 2025 Act
                </strong>{" "}
                is under preparation. New papers appear{" "}
                <strong className="font-semibold text-[#0E2C59]">here</strong> first, alongside
                their SSRN postings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Journalist / Researcher CTA Strip */}
      <section className="pb-16 lg:pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="research-cta-banner flex flex-col gap-5 rounded-3xl px-7 py-8 text-white shadow-xl md:flex-row md:items-center md:justify-between">
            <p className="max-w-2xl text-sm leading-relaxed text-[#E2E8F0] sm:text-[15.5px]">
              <strong className="font-semibold text-white">
                Writing for journalists or researching the 2025 Act?
              </strong>{" "}
              An 800–1,200-word op-ed, a comment or a plain-language explainer is available on
              request.
            </p>

            <a
              href="mailto:info@cavijaysingh.com?subject=Research%20Inquiry%20%E2%80%94%20Income-tax%20Act%2C%202025"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#DFB14B] px-6 py-3 text-sm font-semibold text-[#0B2244] shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#ECC262]"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              Write to info@cavijaysingh.com
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Editors' Brief Modal */}
      {briefOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setBriefOpen(false)}
              className="absolute top-4 right-4 cursor-pointer rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              aria-label="Close modal"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            <h3 className="font-serif text-xl font-medium text-[#0E2C59]">
              Request the Editors&apos; Brief
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              SSRN Abstract 6809989 — Parliament&apos;s Closed List
            </p>

            {briefSent ? (
              <div className="py-8 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-[#15803d] ring-1 ring-emerald-200">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <p className="font-bold text-[#0E2C59]">Request logged</p>
                <p className="mt-1 text-xs text-slate-500">
                  Our research desk will share the brief shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBriefSubmit} className="mt-5 space-y-3.5">
                {error && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-700">
                    {error}
                  </div>
                )}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0E2C59]">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="research-input w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0E2C59]">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="research-input w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0E2C59]">
                    Publication / Firm
                  </label>
                  <input
                    type="text"
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    className="research-input w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0E2C59]">
                    Notes
                  </label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="research-input w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full cursor-pointer rounded-full bg-[#DFB14B] py-3 text-sm font-semibold text-[#0B2244] shadow-md transition hover:bg-[#ECC262] disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Send Request"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}