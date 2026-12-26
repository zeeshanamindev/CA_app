// src/pages/GstCalculator.jsx
import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "../style/gstTheme.css";

const GST_RATES = [5, 12, 18, 28];

const CATEGORIES = [
  { label: "Select Industry / Category", rate: null },
  { label: "IT, Software & Professional Services (18%)", rate: 18 },
  { label: "Restaurants & Food Delivery (5%)", rate: 5 },
  { label: "Electronics, Appliances & Laptops (18%)", rate: 18 },
  { label: "Apparel & Footwear (Above ₹1,000) (12%)", rate: 12 },
  { label: "Automobiles & Luxury Goods (28%)", rate: 28 },
  { label: "FMCG & Packaged Essentials (12%)", rate: 12 },
  { label: "Transport & Logistics (5%)", rate: 5 },
];

const formatINR = (num) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num || 0);
};

export default function GstCalculator() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("exclusive"); // 'exclusive' | 'inclusive'
  const [amountInput, setAmountInput] = useState("");
  const [gstRate, setGstRate] = useState(18);
  const [category, setCategory] = useState("Select Industry / Category");
  const [taxType, setTaxType] = useState("intra"); // 'intra' (CGST/SGST) | 'inter' (IGST)
  const [copied, setCopied] = useState(false);

  const numericAmount = parseFloat(amountInput) || 0;

  const calculation = useMemo(() => {
    if (numericAmount <= 0) {
      return { net: 0, gst: 0, halfGst: 0, gross: 0 };
    }
    if (mode === "exclusive") {
      const gst = (numericAmount * gstRate) / 100;
      const gross = numericAmount + gst;
      return { net: numericAmount, gst, halfGst: gst / 2, gross };
    } else {
      const net = (numericAmount * 100) / (100 + gstRate);
      const gst = numericAmount - net;
      return { net, gst, halfGst: gst / 2, gross: numericAmount };
    }
  }, [numericAmount, gstRate, mode]);

  const handleCategoryChange = (e) => {
    const selectedLabel = e.target.value;
    setCategory(selectedLabel);
    const match = CATEGORIES.find((c) => c.label === selectedLabel);
    if (match && match.rate !== null) {
      setGstRate(match.rate);
    }
  };

  const handleCopy = () => {
    const text = `GST Calculation Summary (${mode === "exclusive" ? "Exclusive" : "Inclusive"})
Net Amount: ${formatINR(calculation.net)}
GST (${gstRate}%): ${formatINR(calculation.gst)}
${
  taxType === "intra"
    ? `CGST (${gstRate / 2}%): ${formatINR(calculation.halfGst)} | SGST (${gstRate / 2}%): ${formatINR(calculation.halfGst)}`
    : `IGST (${gstRate}%): ${formatINR(calculation.gst)}`
}
Total Gross Amount: ${formatINR(calculation.gross)}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setAmountInput("");
    setGstRate(18);
    setCategory("Select Industry / Category");
    setMode("exclusive");
    setTaxType("intra");
  };

  const handleNeedHelp = () => {
    navigate("/contactgst", {
      state: {
        fromCalculator: true,
        amount: numericAmount,
        gstRate,
        mode,
        gross: calculation.gross,
      },
    });
  };

  return (
    <section className="ca-navy-bg min-h-screen w-full text-white py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Badge */}
        <div className="flex justify-center mb-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/5 text-xs font-semibold tracking-widest uppercase text-[#F2C96B]">
            <span className="w-2 h-2 rounded-full bg-[#F2C96B]" />
            Vijay R Singh &amp; Co. • Free GST Utility
          </div>
        </div>

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Online <span className="text-[#F2C96B] ca-serif-italic font-normal">GST Calculator</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Calculate exclusive and inclusive GST instantly. View exact Net Amount,
            Total GST, CGST, SGST, or IGST breakdown with precision.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Panel: Inputs */}
          <div className="lg:col-span-7 ca-glass-card rounded-2xl p-5 sm:p-7 space-y-6">
            {/* Mode Toggle */}
            <div className="grid grid-cols-2 gap-2 p-1.5 rounded-xl ca-inner-box">
              <button
                type="button"
                onClick={() => setMode("exclusive")}
                className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  mode === "exclusive"
                    ? "bg-[#F2C96B] text-[#0B1C40] shadow-md"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Add GST (Exclusive)
              </button>
              <button
                type="button"
                onClick={() => setMode("inclusive")}
                className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  mode === "inclusive"
                    ? "bg-[#F2C96B] text-[#0B1C40] shadow-md"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Remove GST (Inclusive)
              </button>
            </div>

            {/* Amount Input */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-slate-200">
                  {mode === "exclusive"
                    ? "Net Amount (Before Tax)"
                    : "Total Amount (Including GST)"}
                </label>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs text-[#F2C96B] hover:underline cursor-pointer"
                >
                  Reset
                </button>
              </div>
              <div className="relative flex items-center">
                <span className="absolute left-4 text-[#F2C96B] font-semibold text-lg">
                  ₹
                </span>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  placeholder="Enter amount e.g. 10000"
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl ca-inner-box text-white placeholder-slate-400 text-base focus:outline-none focus:border-[#F2C96B] transition"
                />
              </div>
            </div>

            {/* Industry / Category Dropdown */}
            <div>
              <label className="block text-sm font-medium text-slate-200 mb-2">
                Select Industry / Category
              </label>
              <select
                value={category}
                onChange={handleCategoryChange}
                className="w-full px-4 py-3.5 rounded-xl ca-inner-box text-slate-100 text-sm focus:outline-none focus:border-[#F2C96B] transition cursor-pointer"
              >
                {CATEGORIES.map((cat) => (
                  <option
                    key={cat.label}
                    value={cat.label}
                    className="bg-[#0B1C40] text-white"
                  >
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Manual GST Rate Pills */}
            <div>
              <label className="block text-sm font-medium text-slate-200 mb-2.5">
                Or Select GST Rate Manually
              </label>
              <div className="grid grid-cols-4 gap-2.5">
                {GST_RATES.map((rate) => {
                  const active = gstRate === rate;
                  return (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setGstRate(rate)}
                      className={`py-2.5 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                        active
                          ? "bg-[#F2C96B]/15 border-[#F2C96B] text-[#F2C96B] shadow-[0_0_15px_rgba(242,201,107,0.18)]"
                          : "ca-inner-box text-slate-300 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {rate}%
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tax Type Switch (Intra vs Inter) */}
            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <span className="text-xs sm:text-sm text-slate-300">Supply Type:</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setTaxType("intra")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
                    taxType === "intra"
                      ? "border-[#F2C96B] bg-[#F2C96B]/15 text-[#F2C96B]"
                      : "border-white/10 text-slate-300 hover:text-white"
                  }`}
                >
                  Intra-State (CGST + SGST)
                </button>
                <button
                  type="button"
                  onClick={() => setTaxType("inter")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
                    taxType === "inter"
                      ? "border-[#F2C96B] bg-[#F2C96B]/15 text-[#F2C96B]"
                      : "border-white/10 text-slate-300 hover:text-white"
                  }`}
                >
                  Inter-State (IGST)
                </button>
              </div>
            </div>

            {/* CTA Button */}
            <button
              type="button"
              onClick={handleNeedHelp}
              className="w-full py-3.5 px-5 rounded-xl border border-[#F2C96B]/40 bg-white/5 hover:bg-[#F2C96B]/10 text-white font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <span>Need help with GST filing?</span>
              <span className="text-[#F2C96B] text-base">→</span>
            </button>
          </div>

          {/* Right Panel: Calculation Breakdown */}
          <div className="lg:col-span-5 ca-glass-card rounded-2xl p-5 sm:p-7 space-y-5 lg:sticky lg:top-24">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#F2C96B]/15 border border-[#F2C96B]/30 flex items-center justify-center text-[#F2C96B] text-sm font-bold">
                  %
                </span>
                <h2 className="text-lg font-semibold text-white">
                  Calculation Breakdown
                </h2>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="text-xs px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 transition cursor-pointer"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>

            {/* Net Amount */}
            <div className="ca-inner-box rounded-xl p-4 flex items-center justify-between">
              <span className="text-sm text-slate-300">Net Amount</span>
              <span className="text-base font-semibold text-white">
                {formatINR(calculation.net)}
              </span>
            </div>

            {/* GST Box */}
            <div className="rounded-xl p-4 border border-[#F2C96B]/25 bg-[#193372]/50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-white">
                  GST ({gstRate}%)
                </span>
                <span className="text-base font-semibold text-[#F2C96B]">
                  {mode === "exclusive" ? "+ " : ""}
                  {formatINR(calculation.gst)}
                </span>
              </div>

              <div className="pt-3 border-t border-white/10">
                {taxType === "intra" ? (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-300">
                        CGST ({gstRate / 2}%)
                      </p>
                      <p className="text-sm font-semibold text-white mt-0.5">
                        {formatINR(calculation.halfGst)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-300">
                        SGST ({gstRate / 2}%)
                      </p>
                      <p className="text-sm font-semibold text-white mt-0.5">
                        {formatINR(calculation.halfGst)}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-300">
                      IGST ({gstRate}%)
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {formatINR(calculation.gst)}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Total Gross Amount */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-200">
                Total Gross Amount
              </span>
              <span className="text-2xl sm:text-3xl font-bold text-[#F2C96B] tracking-tight">
                {formatINR(calculation.gross)}
              </span>
            </div>

            {/* Primary Gold CTA */}
            <button
              type="button"
              onClick={handleNeedHelp}
              className="ca-gold-btn w-full py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              Book GST Consultation <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}