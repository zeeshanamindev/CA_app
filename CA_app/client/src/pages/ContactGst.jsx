// src/pages/ContactGst.jsx
import React, { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import "../style/gstTheme.css";

export default function ContactGst() {
  const location = useLocation();
  const calcData = location.state?.fromCalculator ? location.state : null;

  const [formData, setFormData] = useState({
    fullName: "",
    whatsapp: "",
    businessType: "Small Business (SME)",
    service: "GST Return Filing",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    const cleanPhone = formData.whatsapp.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setError("Please enter a valid 10-digit WhatsApp number.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

      const response = await fetch(`${API_URL}/api/contact-gst`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          whatsapp: cleanPhone,
          calculation: calcData
            ? {
                fromCalculator: true,
                amount: Number(calcData.amount) || 0,
                gstRate: Number(calcData.gstRate) || 0,
                mode: calcData.mode || "",
                gross: Number(calcData.gross) || 0,
              }
            : { fromCalculator: false },
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to submit request.");
      }

      setSubmittedRef(result.referenceId);
    } catch (err) {
      setError(err.message || "Server connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetForm = () => {
    setSubmittedRef(null);
    setFormData({
      fullName: "",
      whatsapp: "",
      businessType: "Small Business (SME)",
      service: "GST Return Filing",
    });
    setError("");
  };

  return (
    <section className="ca-navy-bg min-h-screen w-full text-white py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Back link */}
        <Link
          to="/gst-calculator"
          className="inline-flex items-center gap-2 text-sm text-[#F2C96B] hover:underline mb-8"
        >
          ← Back to GST Calculator
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Info Cards */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
                Contact <span className="text-[#F2C96B] ca-serif-italic font-normal">Us</span>
              </h1>
              <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                Ready to streamline your GST compliance? Reach out to our experts at
                Vijay R Singh &amp; Co. for a personalized consultation. Our team
                will get in touch with you promptly.
              </p>
            </div>

            {/* Calculator Context Banner (if user came from calculator) */}
            {calcData && calcData.amount > 0 && (
              <div className="rounded-xl p-4 border border-[#F2C96B]/35 bg-[#F2C96B]/10 text-xs sm:text-sm text-slate-100">
                <span className="font-semibold text-[#F2C96B]">Attached Calculation: </span>
                ₹{Number(calcData.amount).toLocaleString("en-IN")} at {calcData.gstRate}% GST
                ({calcData.mode === "exclusive" ? "Exclusive" : "Inclusive"}) → Total ₹
                {Number(calcData.gross).toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </div>
            )}

            <div className="space-y-3.5 pt-2">
              <div className="ca-glass-card rounded-2xl p-4 flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-[#F2C96B]/15 border border-[#F2C96B]/30 text-[#F2C96B] flex items-center justify-center font-bold text-lg">
                  @
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Email Support</p>
                  <p className="text-xs sm:text-sm text-slate-300">
                    hello@vijayrsinghco.com
                  </p>
                </div>
              </div>

              <div className="ca-glass-card rounded-2xl p-4 flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-400 flex items-center justify-center font-bold text-sm">
                  WA
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Call &amp; WhatsApp</p>
                  <p className="text-xs sm:text-sm text-slate-300">
                    +91 98XXX XXXXX
                  </p>
                </div>
              </div>

              <div className="ca-glass-card rounded-2xl p-4 flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#F2C96B]/15 border border-[#F2C96B]/30 text-[#F2C96B] flex items-center justify-center font-bold text-sm shrink-0">
                  IN
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Office Address</p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Mumbai, Maharashtra • ICAI Registered (FRN 136818W)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Consultation Form */}
          <div className="lg:col-span-6 ca-glass-card rounded-2xl p-6 sm:p-8">
            {submittedRef ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-400 flex items-center justify-center mx-auto text-2xl font-bold">
                  ✓
                </div>
                <h2 className="text-2xl font-bold text-white">
                  Request Received!
                </h2>
                <p className="text-sm text-slate-300 max-w-sm mx-auto">
                  Thank you, <span className="text-white font-semibold">{formData.fullName}</span>.
                  Our GST team will contact you on{" "}
                  <span className="text-[#F2C96B]">{formData.whatsapp}</span> shortly.
                </p>
                <div className="inline-block px-4 py-2 rounded-lg ca-inner-box text-xs text-slate-300">
                  Reference ID: <span className="text-[#F2C96B] font-semibold">{submittedRef}</span>
                </div>
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="ca-gold-btn px-6 py-2.5 rounded-xl text-sm font-bold cursor-pointer"
                  >
                    Submit Another Query
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-2xl font-bold text-white mb-2">
                  Get a Free GST Consultation
                </h2>

                {error && (
                  <div className="p-3 rounded-xl bg-red-500/15 border border-red-400/40 text-red-200 text-xs">
                    {error}
                  </div>
                )}

                <div>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className="w-full px-4 py-3.5 rounded-xl ca-inner-box text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#F2C96B] transition"
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    placeholder="WhatsApp Number"
                    className="w-full px-4 py-3.5 rounded-xl ca-inner-box text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#F2C96B] transition"
                  />
                </div>

                <div>
                  <select
                    name="businessType"
                    value={formData.businessType}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl ca-inner-box text-slate-100 text-sm focus:outline-none focus:border-[#F2C96B] transition cursor-pointer"
                  >
                    <option className="bg-[#0B1C40]" value="Small Business (SME)">
                      Small Business (SME)
                    </option>
                    <option className="bg-[#0B1C40]" value="Startup / Pvt Ltd">
                      Startup / Pvt Ltd
                    </option>
                    <option className="bg-[#0B1C40]" value="Freelancer / Consultant">
                      Freelancer / Consultant
                    </option>
                    <option className="bg-[#0B1C40]" value="E-commerce Seller">
                      E-commerce Seller
                    </option>
                  </select>
                </div>

                <div>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl ca-inner-box text-slate-100 text-sm focus:outline-none focus:border-[#F2C96B] transition cursor-pointer"
                  >
                    <option className="bg-[#0B1C40]" value="GST Return Filing">
                      GST Return Filing
                    </option>
                    <option className="bg-[#0B1C40]" value="New GST Registration">
                      New GST Registration
                    </option>
                    <option className="bg-[#0B1C40]" value="GST Notice / Appeal">
                      GST Notice / Appeal
                    </option>
                    <option className="bg-[#0B1C40]" value="GST Annual Return & Reconciliation">
                      GST Annual Return &amp; Reconciliation
                    </option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="ca-gold-btn w-full py-3.5 rounded-xl text-sm font-bold cursor-pointer mt-2 disabled:opacity-60"
                >
                  {loading ? "Submitting..." : "Get Started Now →"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}