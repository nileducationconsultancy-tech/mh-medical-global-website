import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  universitiesData as allUniversitiesData,
  USD_TO_INR_RATE,
  EXCHANGE_RATE_DATE,
  CANONICAL_PRICING_SUMMARY
} from "../../data/universitiesData";

const universitiesData = allUniversitiesData.filter(
  (u) => u.id === "international-university-of-turkic-states"
);
import {
  Calculator,
  Building2,
  DollarSign,
  Coins,
  ShieldCheck,
  CheckCircle2,
  Download,
  Info,
  Calendar,
  Sparkles,
  Share2,
  FileText,
  Utensils,
  Plane,
  TrendingDown
} from "lucide-react";
import { SourceBadge } from "../common/SourceBadge";
import { track } from "../../utils/analytics";

export function FeeCalculator({ onOpenLeadModal }) {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read URL query parameters if present
  const initialUni = searchParams.get("uni") || universitiesData[0].id;
  const initialCurr = searchParams.get("curr") === "USD" ? "USD" : "INR";

  const [selectedUniId, setSelectedUniId] = useState(
    universitiesData.some((u) => u.id === initialUni) ? initialUni : universitiesData[0].id
  );
  const [currency, setCurrency] = useState(initialCurr); // "INR" or "USD"
  const [includeMess, setIncludeMess] = useState(true);
  const [includeHostel, setIncludeHostel] = useState(true);
  const [includeInsuranceVisa, setIncludeInsuranceVisa] = useState(true);
  const [travelTripsPerYear, setTravelTripsPerYear] = useState(1); // Return flights per year
  const [copiedLink, setCopiedLink] = useState(false);

  // Sync to URL search params when university or currency changes
  const handleUniChange = (id) => {
    setSelectedUniId(id);
    const newParams = new URLSearchParams(searchParams);
    newParams.set("uni", id);
    newParams.set("curr", currency);
    setSearchParams(newParams, { replace: true });
  };

  const handleCurrencyChange = (curr) => {
    setCurrency(curr);
    const newParams = new URLSearchParams(searchParams);
    newParams.set("uni", selectedUniId);
    newParams.set("curr", curr);
    setSearchParams(newParams, { replace: true });
  };

  const selectedUni = universitiesData.find((u) => u.id === selectedUniId) || universitiesData[0];

  // Fee calculation engine
  const tuitionPerYearUSD = selectedUni.fees?.annualTuitionUSD || 0;
  const hostelPerYearUSD = includeHostel ? (selectedUni.fees?.annualHostelUSD || 0) : 0;
  const messPerYearUSD = includeMess ? (selectedUni.fees?.annualIndianMessUSD || 0) : 0;
  const insuranceVisaPerYearUSD = includeInsuranceVisa
    ? ((selectedUni.fees?.annualMedicalInsuranceUSD || 0) + (selectedUni.fees?.annualVisaRenewalUSD || 0))
    : 0;
  const airfarePerYearUSD = travelTripsPerYear * 450; // ~$450 per return flight Delhi-Tashkent
  const firstYearOneTimeUSD = selectedUni.fees?.firstYearOneTimeChargesUSD || 0;

  // Annual recurring sum
  const annualRecurringUSD = tuitionPerYearUSD + hostelPerYearUSD + messPerYearUSD + insuranceVisaPerYearUSD + airfarePerYearUSD;
  
  // Total 6-year package calculation (5 years regular + 1 year internship)
  const total6YearUSD = (annualRecurringUSD * 6) + firstYearOneTimeUSD;

  const formatAmount = (usdVal) => {
    if (currency === "USD") {
      return `$${usdVal.toLocaleString()} USD`;
    }
    const inrVal = Math.round(usdVal * USD_TO_INR_RATE);
    return `₹${inrVal.toLocaleString("en-IN")}`;
  };

  const formatLakhs = (usdVal) => {
    const inrVal = Math.round(usdVal * USD_TO_INR_RATE);
    const lakhs = (inrVal / 100000).toFixed(2);
    return `₹${lakhs} Lakhs`;
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      const shareUrl = `${window.location.origin}${window.location.pathname}?uni=${selectedUniId}&curr=${currency}`;
      navigator.clipboard?.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-[#CFE5DF] overflow-hidden font-sans" id="fee-calculator-tool">
      {/* Top Emerald Accent Strip */}
      <div className="h-1.5 w-full bg-linear-to-r from-[#046C4E] via-[#057A55] to-[#10B981]" />

      <div className="p-6 sm:p-8 lg:p-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ECFDF5] text-[#046C4E] text-xs font-extrabold uppercase tracking-wider mb-2.5 border border-[#CFE5DF]">
            <Calculator className="w-3.5 h-3.5 text-[#057A55]" />
            <span>Interactive 6-Year Budget Simulator</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#046C4E] tracking-tight">
            MBBS in Uzbekistan Fee &amp; Cost Calculator (2026-27 Intake)
          </h2>
          <p className="text-[#475569] text-xs sm:text-sm mt-1">
            Calculate accurate itemized tuition, hostel, and Indian mess expenses with transparent RBI benchmark rates.
          </p>
        </div>

        {/* Currency Toggle & Share Button */}
        <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto shrink-0">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E5E7EB] bg-[#F7FAFC] text-xs font-bold text-[#046C4E] hover:bg-[#ECFDF5] hover:border-[#CFE5DF] transition-all cursor-pointer shadow-2xs"
            title="Share this calculation"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copiedLink ? "Link Copied!" : "Share Calculation"}</span>
          </button>

          <div className="flex items-center bg-[#F1F5F9] p-1 rounded-xl border border-[#E2E8F0]">
            <button
              onClick={() => handleCurrencyChange("INR")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                currency === "INR"
                  ? "bg-[#046C4E] text-white shadow-xs"
                  : "text-[#475569] hover:text-[#046C4E]"
              }`}
            >
              <span>🇮🇳 INR (₹)</span>
            </button>
            <button
              onClick={() => handleCurrencyChange("USD")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                currency === "USD"
                  ? "bg-[#046C4E] text-white shadow-xs"
                  : "text-[#475569] hover:text-[#046C4E]"
              }`}
            >
              <span>🇺🇸 USD ($)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Calculator Body Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
        {/* Left Inputs (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* University Selector */}
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
            <label className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#046C4E]">
              <Building2 className="w-3.5 h-3.5 text-[#057A55]" />
              Select Medical University
            </label>
            <select
              value={selectedUniId}
              onChange={(e) => handleUniChange(e.target.value)}
              className="w-full text-sm font-bold p-3.5 rounded-xl border border-[#CBD5E1] bg-white text-[#0F172A] focus:ring-2 focus:ring-[#046C4E] focus:outline-hidden cursor-pointer shadow-2xs"
            >
              {universitiesData.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.type} — {u.city})
                </option>
              ))}
            </select>
          </div>

          {/* Inclusions & Custom Switches */}
          <div className="space-y-3">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-[#046C4E]">
              Customize Living &amp; Hostel Inclusions
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setIncludeHostel(!includeHostel)}
                className={`p-4 rounded-2xl border text-left text-xs transition-all flex flex-col justify-between gap-2.5 cursor-pointer ${
                  includeHostel
                    ? "bg-[#ECFDF5] border-[#057A55] text-[#046C4E] shadow-2xs"
                    : "bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B] hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${includeHostel ? "bg-[#046C4E] text-white" : "bg-slate-200 text-slate-500"}`}>
                    <Building2 className="w-4 h-4" />
                  </span>
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${includeHostel ? "bg-[#046C4E] text-white" : "bg-slate-200 text-slate-600"}`}>
                    {includeHostel ? "INCLUDED" : "EXCLUDED"}
                  </span>
                </div>
                <div>
                  <p className="font-extrabold text-sm">University Hostel</p>
                  <p className="text-[11px] opacity-85 font-semibold mt-0.5">
                    {formatAmount(selectedUni.fees?.annualHostelUSD || 0)} / yr
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setIncludeMess(!includeMess)}
                className={`p-4 rounded-2xl border text-left text-xs transition-all flex flex-col justify-between gap-2.5 cursor-pointer ${
                  includeMess
                    ? "bg-[#ECFDF5] border-[#057A55] text-[#046C4E] shadow-2xs"
                    : "bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B] hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${includeMess ? "bg-[#046C4E] text-white" : "bg-slate-200 text-slate-500"}`}>
                    <Utensils className="w-4 h-4" />
                  </span>
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${includeMess ? "bg-[#046C4E] text-white" : "bg-slate-200 text-slate-600"}`}>
                    {includeMess ? "INCLUDED" : "EXCLUDED"}
                  </span>
                </div>
                <div>
                  <p className="font-extrabold text-sm">Indian Mess (3 Meals)</p>
                  <p className="text-[11px] opacity-85 font-semibold mt-0.5">
                    {formatAmount(selectedUni.fees?.annualIndianMessUSD || 0)} / yr
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setIncludeInsuranceVisa(!includeInsuranceVisa)}
                className={`p-4 rounded-2xl border text-left text-xs transition-all flex flex-col justify-between gap-2.5 cursor-pointer ${
                  includeInsuranceVisa
                    ? "bg-[#ECFDF5] border-[#057A55] text-[#046C4E] shadow-2xs"
                    : "bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B] hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${includeInsuranceVisa ? "bg-[#046C4E] text-white" : "bg-slate-200 text-slate-500"}`}>
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${includeInsuranceVisa ? "bg-[#046C4E] text-white" : "bg-slate-200 text-slate-600"}`}>
                    {includeInsuranceVisa ? "INCLUDED" : "EXCLUDED"}
                  </span>
                </div>
                <div>
                  <p className="font-extrabold text-sm">Visa &amp; Medical Ins.</p>
                  <p className="text-[11px] opacity-85 font-semibold mt-0.5">
                    {formatAmount((selectedUni.fees?.annualMedicalInsuranceUSD || 0) + (selectedUni.fees?.annualVisaRenewalUSD || 0))} / yr
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Travel Trips Slider */}
          <div className="bg-[#F8FAFC] p-5 rounded-2xl border border-[#E2E8F0] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#0F172A]">
              <span className="flex items-center gap-1.5">
                <Plane className="w-4 h-4 text-[#057A55]" />
                Delhi ⇄ Tashkent Annual Flights:
              </span>
              <span className="text-[#046C4E] bg-[#ECFDF5] px-3 py-1 rounded-full font-extrabold border border-[#CFE5DF]">
                {travelTripsPerYear} Trip(s) / Year (~{formatAmount(airfarePerYearUSD)})
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="2"
              step="1"
              value={travelTripsPerYear}
              onChange={(e) => setTravelTripsPerYear(parseInt(e.target.value))}
              className="w-full accent-[#046C4E] h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#475569] font-medium">
              <span>0 Trips (Stay in hostel)</span>
              <span>1 Trip (Summer break)</span>
              <span>2 Trips (Summer &amp; Winter)</span>
            </div>
          </div>

          {/* Itemized Table */}
          <div className="border border-[#E2E8F0] rounded-2xl overflow-hidden text-xs shadow-2xs">
            <div className="bg-[#F1F5F9] font-extrabold text-[#046C4E] px-4 py-3 flex justify-between border-b border-[#E2E8F0]">
              <span>Annual Fee Component</span>
              <span>Estimated Cost ({currency})</span>
            </div>
            <div className="divide-y divide-[#E2E8F0] bg-white">
              <div className="px-4 py-3 flex justify-between text-[#0F172A] hover:bg-slate-50/70 transition-colors">
                <span className="font-medium">University Tuition Fee (Official Decree)</span>
                <span className="font-bold text-[#046C4E]">{formatAmount(tuitionPerYearUSD)}</span>
              </div>
              <div className="px-4 py-3 flex justify-between text-[#0F172A] hover:bg-slate-50/70 transition-colors">
                <span className="font-medium">University Hostel Accommodation</span>
                <span className="font-bold text-[#046C4E]">{formatAmount(hostelPerYearUSD)}</span>
              </div>
              <div className="px-4 py-3 flex justify-between text-[#0F172A] hover:bg-slate-50/70 transition-colors">
                <span className="font-medium">Indian Mess Food (3 Meals Daily)</span>
                <span className="font-bold text-[#046C4E]">{formatAmount(messPerYearUSD)}</span>
              </div>
              <div className="px-4 py-3 flex justify-between text-[#0F172A] hover:bg-slate-50/70 transition-colors">
                <span className="font-medium">Medical Insurance &amp; Annual Visa Extension</span>
                <span className="font-bold text-[#046C4E]">{formatAmount(insuranceVisaPerYearUSD)}</span>
              </div>
              <div className="px-4 py-3 flex justify-between text-[#0F172A] hover:bg-slate-50/70 transition-colors">
                <span className="font-medium">Annual Non-Stop Delhi ⇄ Tashkent Flights</span>
                <span className="font-bold text-[#046C4E]">{formatAmount(airfarePerYearUSD)}</span>
              </div>
              <div className="px-4 py-3.5 flex justify-between text-[#0F172A] bg-[#ECFDF5]">
                <span className="font-extrabold text-[#046C4E]">Total Annual Recurring Expense</span>
                <span className="font-black text-[#046C4E] text-sm">{formatAmount(annualRecurringUSD)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Output Summary Card (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-linear-to-br from-[#03543F] via-[#046C4E] to-[#057A55] rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-[#10B981]/30">
          <div className="space-y-5 relative z-10">
            <div className="flex items-start justify-between gap-3 border-b border-white/15 pb-4">
              <div>
                <p className="text-[11px] text-[#A7F3D0] uppercase tracking-widest font-bold">University Selected</p>
                <h3 className="text-lg font-extrabold text-white leading-snug mt-0.5">{selectedUni.name}</h3>
                <p className="text-xs text-emerald-100/90 mt-0.5">{selectedUni.city}, Uzbekistan • {selectedUni.type}</p>
              </div>
              <span className="text-[11px] font-extrabold px-2.5 py-1 bg-white/15 text-[#A7F3D0] rounded-lg border border-white/20 shrink-0">
                6-Year MD
              </span>
            </div>

            {/* Total 6-Year Grand Total Highlight */}
            <div className="bg-white/12 backdrop-blur-xs rounded-2xl p-5 border border-white/20 space-y-1.5 shadow-inner">
              <p className="text-xs text-emerald-100 font-semibold">Complete Estimated 6-Year Budget</p>
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                  {formatAmount(total6YearUSD)}
                </span>
                {currency === "INR" && (
                  <span className="text-sm font-extrabold text-[#A7F3D0]">
                    ({formatLakhs(total6YearUSD)})
                  </span>
                )}
              </div>
              <p className="text-[11px] text-emerald-100/80 pt-1 leading-relaxed">
                *Covers 6 years tuition + selected living options + 1st-year official documentation.
              </p>
            </div>

            {/* Visual Savings Comparison */}
            <div className="bg-black/15 rounded-2xl p-4 border border-white/10 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-bold text-[#A7F3D0]">
                  <TrendingDown className="w-4 h-4" />
                  vs. Indian Private Medical College
                </span>
                <span className="font-extrabold text-white bg-[#10B981]/30 px-2 py-0.5 rounded-full text-[11px]">
                  Save ~70%
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] text-emerald-100">
                  <span>Uzbekistan (6 Yrs)</span>
                  <span className="font-bold text-white">{formatLakhs(total6YearUSD)}</span>
                </div>
                <div className="h-2 w-full bg-white/15 rounded-full overflow-hidden">
                  <div className="h-full w-[26%] bg-[#A7F3D0] rounded-full" />
                </div>
                <div className="flex justify-between text-[11px] text-emerald-200/80">
                  <span>India Private MBBS</span>
                  <span className="line-through">₹75L – ₹1.2 Cr</span>
                </div>
              </div>
            </div>

            {/* Annual Breakdown Quick Preview */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-emerald-100 pb-2 border-b border-white/15">
                <span>Per-Year Average Cost:</span>
                <span className="font-extrabold text-white">{formatAmount(annualRecurringUSD)}/yr</span>
              </div>
              <div className="flex justify-between text-emerald-100">
                <span>1st-Year One-Time Charges:</span>
                <span className="font-extrabold text-white">{formatAmount(firstYearOneTimeUSD)}</span>
              </div>
            </div>
          </div>

          {/* Action CTAs: Lead-Gated PDF Download & Advisor Call */}
          <div className="pt-6 space-y-2.5 relative z-10">
            <button
              onClick={() => {
                track("download_fee_pdf_click", {
                  university: selectedUni.name,
                  currency,
                  total6YearUSD
                });
                onOpenLeadModal(`Download Itemized Fee PDF: ${selectedUni.name}`);
              }}
              className="w-full py-3.5 px-4 bg-white hover:bg-[#ECFDF5] text-[#046C4E] font-extrabold rounded-2xl text-xs sm:text-sm transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#046C4E]" />
              <span>Download Itemized 6-Year Fee PDF</span>
            </button>

            <button
              onClick={() => {
                track("fee_calculator_counselling_click", { university: selectedUni.name });
                onOpenLeadModal(`Fee Consultation for ${selectedUni.name}`);
              }}
              className="w-full py-3 px-4 bg-white/12 hover:bg-white/20 text-white font-bold rounded-2xl text-xs transition-colors border border-white/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#A7F3D0]" />
              <span>Request Official Rectorate Fee Notice</span>
            </button>

            <p className="text-[10px] text-center text-emerald-100/80 pt-1">
              *Exchange rate reference: 1 USD = ₹{USD_TO_INR_RATE} ({EXCHANGE_RATE_DATE}). All tuition payable directly to university bank account.
            </p>
          </div>
        </div>
      </div>

      {/* Source Footnote */}
      <div className="mt-8 pt-4 border-t border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#475569]">
        <span className="font-medium">
          Source: Official Uzbekistan Ministry of Higher Education &amp; Rectorate Decree 2026.
        </span>
        <span className="font-bold text-[#046C4E]">
          Last Verified: {CANONICAL_PRICING_SUMMARY.exchangeRateDate}
        </span>
      </div>
      </div>
    </div>
  );
}

export default FeeCalculator;
