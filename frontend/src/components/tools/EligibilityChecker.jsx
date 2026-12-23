import React, { useState, useRef } from "react";
import confetti from "canvas-confetti";
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Sparkles,
  HelpCircle,
  FileCheck,
  Award,
  ArrowRight,
  ShieldCheck,
  Plane
} from "lucide-react";
import { submitLeadAPI } from "../../services/api";
import { submitToGoogleSheet } from "../../services/googleSheetService";
import { track } from "../../utils/analytics";

export function EligibilityChecker({ onOpenLeadModal }) {
  const resultRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    category: "General", // "General", "OBC", "SC", "ST", "EWS"
    dob: "2007-05-15",
    physicsMarks: 75,
    chemistryMarks: 72,
    biologyMarks: 80,
    englishPass: true,
    neetStatus: "Qualified", // "Qualified", "Appearing", "Not Qualified"
    neetScore: 380,
    passportStatus: "Not created yet", // "Ready / Valid (2+ Years)", "Applied / In Process", "Not valid", "Not created yet"
    preferredCity: "Tashkent"
  });

  const [evaluationResult, setEvaluationResult] = useState(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  // Calculate PCB aggregate
  const pcbTotal = Number(formData.physicsMarks) + Number(formData.chemistryMarks) + Number(formData.biologyMarks);
  const pcbPercentage = (pcbTotal / 3).toFixed(1);

  // Calculate Age (must be 17 by Dec 31st of admission year 2026)
  const birthYear = new Date(formData.dob).getFullYear();
  const calculatedAgeIn2026 = 2026 - birthYear;

  const handleEvaluate = async (e) => {
    e.preventDefault();
    setIsEvaluating(true);

    const isReserved = ["OBC", "SC", "ST"].includes(formData.category);
    const minPcbRequired = isReserved ? 40 : 50;

    const pcbPassed = Number(pcbPercentage) >= minPcbRequired;
    const agePassed = calculatedAgeIn2026 >= 17;
    const neetPassed = formData.neetStatus === "Qualified" || formData.neetStatus === "Appearing";
    const englishPassed = formData.englishPass;

    let status = "Eligible";
    let reasonList = [];

    if (!agePassed) {
      status = "Not Eligible";
      reasonList.push(`Age is below 17 years by Dec 31, 2026 (NMC requirement).`);
    }

    if (!pcbPassed) {
      status = "Not Eligible";
      reasonList.push(`PCB aggregate is ${pcbPercentage}%, below the required ${minPcbRequired}% for ${formData.category} category.`);
    }

    if (!englishPassed) {
      status = "Not Eligible";
      reasonList.push(`Must have passed English as a core subject in 10+2.`);
    }

    if (formData.neetStatus === "Not Qualified") {
      status = "Conditional / Verification Required";
      reasonList.push(`NEET-UG qualification is mandatory for Indian citizens as per NMC Foreign Medical Licentiate Regulations. You must appear/qualify NEET.`);
    }

    if (status === "Eligible") {
      try {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch {
        // ignore if canvas-confetti is not loaded
      }
    }

    const result = {
      status,
      pcbPercentage,
      minPcbRequired,
      age: calculatedAgeIn2026,
      passportStatus: formData.passportStatus,
      reasons: reasonList,
      timestamp: new Date().toISOString()
    };

    setEvaluationResult(result);
    setIsEvaluating(false);

    // Track eligibility assessment
    track("eligibility_checked", {
      status,
      pcbScore: Number(pcbPercentage),
      category: formData.category,
      neetStatus: formData.neetStatus,
      passportStatus: formData.passportStatus
    });

    // 1. Submit directly to backend database (MongoDB API)
    const leadPayload = {
      name: formData.name || "Aspirant (Eligibility Checker)",
      phone: formData.phone || "Not Provided",
      email: formData.email || undefined,
      city: formData.preferredCity,
      state: formData.preferredCity,
      category: formData.category,
      neetStatus: formData.neetStatus,
      neetScore: formData.neetScore,
      pcbPercentage: Number(pcbPercentage),
      source: "Interactive Eligibility & Fee Checker Tool",
      sourcePage: typeof window !== "undefined" ? window.location.pathname : "/mbbs-eligibility",
      message: `Evaluation: ${status} | Category: ${formData.category} | PCB: ${pcbPercentage}% | NEET: ${formData.neetStatus} | Passport: ${formData.passportStatus || 'Not Specified'} | Age: ${calculatedAgeIn2026}`
    };

    try {
      submitLeadAPI(leadPayload).catch((err) => console.warn('[Backend Lead Sync Warning]', err));
    } catch (err) {
      console.warn('Backend submission skipped:', err);
    }

    // 2. Submit to Google Sheet Webhook & LocalStorage Mirror (Name, Phone, Category only)
    try {
      await submitToGoogleSheet({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        whatsapp: formData.phone.trim(),
        email: "",
        city: "",
        state: "",
        neetStatus: `Category: ${formData.category}`,
        neetScore: "",
        pcbPercentage: "",
        preferredUniversity: "",
        budget: "",
        source: "Eligibility Evaluator",
        sourcePage: typeof window !== "undefined" ? window.location.pathname : "/mbbs-eligibility",
        message: ""
      });
    } catch (err) {
      console.warn('Google Sheet submission skipped:', err);
    }

    // Smooth scroll down to the result directly below the checker
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-[#CFE5DF] overflow-hidden font-sans">
      {/* Top Navy-to-Emerald Accent Strip */}
      <div className="h-1.5 w-full bg-linear-to-r from-[#0B2C5A] via-[#046C4E] to-[#10B981]" />

      <div className="p-6 sm:p-8 lg:p-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ECFDF5] text-[#046C4E] text-xs font-extrabold uppercase tracking-wider border border-[#CFE5DF]">
            <Award className="w-3.5 h-3.5 text-[#057A55]" />
            <span>NMC &amp; University Rule Compliance Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#0B2C5A] tracking-tight">
            Uzbekistan MBBS Eligibility Evaluator
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm max-w-2xl">
            Instant rule-based assessment under NMC FMGL 2021 guidelines and Uzbekistan Ministry of Higher Education norms.
          </p>
        </div>

        {/* Live Calculation Pills */}
        <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto shrink-0">
          <div className="px-3.5 py-2 rounded-2xl bg-[#ECFDF5] border border-[#CFE5DF] text-center">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-[#0A7866]">Live PCB</span>
            <span className="text-sm font-black text-[#046C4E]">{pcbPercentage}%</span>
          </div>
          <div className="px-3.5 py-2 rounded-2xl bg-[#E5F0F9] border border-[#CFE0EE] text-center">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-[#0B63A8]">Age (2026)</span>
            <span className="text-sm font-black text-[#0B2C5A]">{calculatedAgeIn2026} Yrs</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleEvaluate} className="space-y-5 pt-6">
        {/* Card 1: Student Profile */}
        <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0B2C5A]">
              1. Student &amp; Category Profile
            </span>
            <span className="text-[11px] font-semibold text-slate-500">NMC Quota Rules</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0B2C5A] mb-1.5">
                Full Name <span className="text-[#057A55]">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Aman Sharma"
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#057A55] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B2C5A] mb-1.5">
                Mobile Number (WhatsApp) <span className="text-[#057A55]">*</span>
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 93106 48055"
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#057A55] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B2C5A] mb-1.5">
                Category (Quota Rules)
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#057A55] focus:outline-hidden font-semibold text-slate-900 cursor-pointer"
              >
                <option value="General">General / Open (50% PCB required)</option>
                <option value="OBC">OBC (40% PCB required)</option>
                <option value="SC">SC (40% PCB required)</option>
                <option value="ST">ST (40% PCB required)</option>
                <option value="EWS">EWS (50% PCB required)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Card 2: 12th Marks Grid */}
        <div className="bg-linear-to-b from-[#E3F2EE]/70 to-white p-5 rounded-2xl border border-[#CFE5DF] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#046C4E]">
              2. 10+2 / 12th Standard Subject Marks (Out of 100)
            </span>
            <span className="text-xs font-extrabold text-[#046C4E] bg-white px-3 py-1 rounded-full border border-[#CFE5DF] shadow-2xs">
              Current PCB Aggregate: {pcbPercentage}%
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Physics Marks</label>
              <input
                type="number"
                min="0"
                max="100"
                required
                value={formData.physicsMarks}
                onChange={(e) => setFormData({ ...formData, physicsMarks: e.target.value })}
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-[#CFE5DF] bg-white font-bold text-[#0B2C5A] focus:ring-2 focus:ring-[#057A55] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Chemistry Marks</label>
              <input
                type="number"
                min="0"
                max="100"
                required
                value={formData.chemistryMarks}
                onChange={(e) => setFormData({ ...formData, chemistryMarks: e.target.value })}
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-[#CFE5DF] bg-white font-bold text-[#0B2C5A] focus:ring-2 focus:ring-[#057A55] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Biology / Biotech Marks</label>
              <input
                type="number"
                min="0"
                max="100"
                required
                value={formData.biologyMarks}
                onChange={(e) => setFormData({ ...formData, biologyMarks: e.target.value })}
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-[#CFE5DF] bg-white font-bold text-[#0B2C5A] focus:ring-2 focus:ring-[#057A55] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Passed English?</label>
              <select
                value={formData.englishPass ? "yes" : "no"}
                onChange={(e) => setFormData({ ...formData, englishPass: e.target.value === "yes" })}
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-[#CFE5DF] bg-white font-semibold text-[#0B2C5A] focus:ring-2 focus:ring-[#057A55] focus:outline-hidden cursor-pointer"
              >
                <option value="yes">Yes, Passed in 12th</option>
                <option value="no">No</option>
              </select>
            </div>
          </div>
        </div>

        {/* Card 3: NEET, Age & Passport Details */}
        <div className="bg-linear-to-b from-[#E5F0F9]/70 to-white p-5 rounded-2xl border border-[#CFE0EE] space-y-4">
          <span className="block text-xs font-extrabold uppercase tracking-wider text-[#0B63A8]">
            3. NEET-UG, Age &amp; Passport Readiness
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0B2C5A] mb-1.5">
                NEET Qualification Status <span className="text-[#057A55]">*</span>
              </label>
              <select
                value={formData.neetStatus}
                onChange={(e) => setFormData({ ...formData, neetStatus: e.target.value })}
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-[#CFE0EE] bg-white font-semibold text-[#0B2C5A] focus:ring-2 focus:ring-[#0B63A8] focus:outline-hidden cursor-pointer"
              >
                <option value="Qualified">Qualified in NEET-UG (2024 / 2025 / 2026)</option>
                <option value="Appearing">Appearing in NEET-UG 2026</option>
                <option value="Not Qualified">Did not qualify / Below cutoff</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B2C5A] mb-1.5">
                Date of Birth (For Age Check)
              </label>
              <input
                type="date"
                required
                value={formData.dob}
                onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                className="w-full text-sm px-3.5 py-2 rounded-xl border border-[#CFE0EE] font-semibold text-[#0B2C5A] bg-white focus:ring-2 focus:ring-[#0B63A8] focus:outline-hidden"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-[#0B2C5A]">
                  Passport Readiness
                </label>
                <span className="text-[10px] font-bold text-[#0B63A8] bg-white px-2 py-0.5 rounded-full border border-[#CFE0EE]">
                  Optional
                </span>
              </div>
              <select
                value={formData.passportStatus}
                onChange={(e) => setFormData({ ...formData, passportStatus: e.target.value })}
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-[#CFE0EE] bg-white font-semibold text-[#0B2C5A] focus:ring-2 focus:ring-[#0B63A8] focus:outline-hidden cursor-pointer"
              >
                <option value="Ready / Valid for 2+ Years">Ready / Valid for 2+ Years</option>
                <option value="Applied / In Process">Applied / In Process</option>
                <option value="Not valid">Not valid</option>
                <option value="Not created yet">Not created yet</option>
              </select>
            </div>
          </div>
        </div>

        {/* Evaluate Button */}
        <div>
          <button
            type="submit"
            disabled={isEvaluating}
            className="w-full py-4 px-6 bg-linear-to-r from-[#0B2C5A] via-[#046C4E] to-[#057A55] hover:opacity-95 text-white font-extrabold rounded-2xl text-sm sm:text-base transition-all duration-200 shadow-lg flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
          >
            {isEvaluating ? (
              <span>Evaluating Academic &amp; Regulatory Eligibility...</span>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-[#A7F3D0]" />
                <span>Check Instant Admission Eligibility</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Result Card (Rendered Directly Below the Form) */}
      {evaluationResult && (
        <div ref={resultRef} className="mt-8 pt-6 border-t border-slate-200 animate-in fade-in duration-300 scroll-mt-6">
          <div
            className={`p-6 sm:p-8 rounded-3xl border shadow-sm ${
              evaluationResult.status === "Eligible"
                ? "bg-[#ECFDF5] border-[#057A55] text-[#046C4E]"
                : evaluationResult.status === "Not Eligible"
                ? "bg-rose-50/80 border-rose-300 text-rose-950"
                : "bg-amber-50/80 border-amber-300 text-amber-950"
            }`}
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-black/10">
              <div className="flex items-center gap-3">
                {evaluationResult.status === "Eligible" ? (
                  <div className="w-12 h-12 rounded-2xl bg-[#046C4E] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                ) : evaluationResult.status === "Not Eligible" ? (
                  <div className="w-12 h-12 rounded-2xl bg-[#057A55] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <XCircle className="w-7 h-7" />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-2xl bg-amber-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <AlertTriangle className="w-7 h-7" />
                  </div>
                )}
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider opacity-75">Admission Assessment Result</span>
                  <h3 className="text-xl sm:text-2xl font-black">{evaluationResult.status}</h3>
                </div>
              </div>

              <div className="text-xs font-extrabold px-3.5 py-2 rounded-xl bg-white border border-slate-200 shadow-2xs text-[#0B2C5A]">
                Age: {evaluationResult.age} Yrs • PCB: {evaluationResult.pcbPercentage}%
              </div>
            </div>

            {/* Explanation & Next Steps */}
            <div className="py-4 space-y-3 text-xs sm:text-sm">
              {evaluationResult.status === "Eligible" ? (
                <div className="space-y-2">
                  <p className="font-bold text-[#046C4E]">
                    Outstanding! You meet statutory NMC FMGL 2021 &amp; Uzbekistan University admission criteria:
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 opacity-90 text-xs text-[#0F172A]">
                    <li>12th PCB Aggregate: <strong>{evaluationResult.pcbPercentage}%</strong> (Meets minimum {evaluationResult.minPcbRequired}% benchmark for {formData.category} category).</li>
                    <li>Age requirement: <strong>{evaluationResult.age} years</strong> (Completed mandatory 17+ requirement by Dec 31, 2026).</li>
                    <li>Passport Status: <strong>{evaluationResult.passportStatus || 'Not Specified'}</strong> {
                      evaluationResult.passportStatus === "Not created yet" || evaluationResult.passportStatus === "Not valid"
                        ? "— You can still receive a provisional admission letter immediately; passport is only required later for visa processing."
                        : "— Ready for expedited student visa documentation."
                    }</li>
                    <li>Eligible for <strong>International University of Turkic States (IUTS), Tashkent</strong> (verify FMGL 2021 &amp; English-cohort confirmation before applying).</li>
                  </ul>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="font-semibold">Important Regulatory Notes:</p>
                  <ul className="list-disc pl-5 space-y-1 text-xs">
                    {evaluationResult.reasons.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                  {evaluationResult.passportStatus && (
                    <p className="text-xs opacity-80 pt-1">
                      Passport Note: <strong>{evaluationResult.passportStatus}</strong> (Can be arranged via Tatkaal scheme; our team will guide you).
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* CTA */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() =>
                  onOpenLeadModal(
                    `Eligibility Verified (${evaluationResult.status} - PCB ${evaluationResult.pcbPercentage}%)`
                  )
                }
                className="px-5 py-2.5 bg-[#046C4E] hover:bg-[#03543F] text-white font-extrabold rounded-xl text-xs sm:text-sm transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
              >
                <span>Request University Seat Matrix &amp; Letter</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footnote */}
      <div className="mt-6 text-[11px] text-slate-500 leading-relaxed flex items-start gap-2">
        <ShieldCheck className="w-4 h-4 text-[#046C4E] shrink-0 mt-0.5" />
        <p>
          *Disclaimer: This tool calculates eligibility according to National Medical Commission (NMC) Gazette notifications and standard university admission guidelines. Official confirmation is issued upon document verification by the university admissions committee.
        </p>
      </div>
      </div>
    </div>
  );
}
