import React, { useState, useEffect } from "react";
import {
  MessageCircle,
  Phone,
  X,
  CheckCircle2,
  Send,
  User,
  CheckSquare,
  Building2,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Ban,
  Headphones,
  ChevronDown,
  GraduationCap
} from "lucide-react";
import { saveLead } from "../../data/mockLeads";
import { submitToGoogleSheet } from "../../services/googleSheetService";
import { siteConfig } from "../../config/site";
import { track } from "../../utils/analytics";

export function WhatsAppFloat({ onOpenLeadModal }) {
  const [isOpen, setIsOpen] = useState(false);

  const defaultMessage = encodeURIComponent(
    "Hello MH GLOBAL EDUCATION CONSULTANT, I would like guidance regarding MBBS Admission in Uzbekistan (2026-2027 intake)."
  );
  
  const isWaPlaceholder = !siteConfig.whatsappNumber || siteConfig.whatsappNumber.startsWith("TODO_REPLACE");
  const whatsappUrl = isWaPlaceholder
    ? "#"
    : `https://wa.me/${siteConfig.whatsappNumber}?text=${defaultMessage}`;

  const handleWhatsAppClick = (e) => {
    track("whatsapp_click", { location: "whatsapp_float" });
    if (isWaPlaceholder) {
      e.preventDefault();
      setIsOpen(false);
      if (onOpenLeadModal) onOpenLeadModal("WhatsApp Widget (Direct Helpline)");
    }
  };

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-3 font-sans">
      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 w-72 sm:w-80 animate-in fade-in slide-in-from-bottom-5 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
              <p className="font-bold text-sm text-[#046C4E]">MBBS Expert Online</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-slate-700 p-1 rounded-full hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="py-3 text-xs text-slate-600 space-y-1.5 leading-relaxed">
            <p>
              👋 Have questions about <strong>Uzbekistan universities, NMC rules, or 6-year fees</strong>?
            </p>
            <p className="text-slate-500">Connect directly with a verified senior counsellor.</p>
          </div>
          <div className="space-y-2 pt-1">
            <a
              href={whatsappUrl}
              target={isWaPlaceholder ? "_self" : "_blank"}
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4 text-white fill-white" />
              Chat on WhatsApp Directly
            </a>
            <button
              onClick={() => {
                setIsOpen(false);
                if (onOpenLeadModal) onOpenLeadModal("WhatsApp Widget Quick Consultation");
              }}
              className="w-full flex items-center justify-center gap-2 bg-slate-50 hover:bg-slate-100 text-[#046C4E] border border-slate-200 font-bold py-2 px-4 rounded-xl text-xs transition-colors cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-[#046C4E]" />
              Request Free Call Back
            </button>
          </div>
        </div>
      )}

      {/* Compact Icon on Mobile, Pill on Desktop — never covers text or cards */}
      <a
        href={whatsappUrl}
        target={isWaPlaceholder ? "_self" : "_blank"}
        rel="noopener noreferrer"
        onClick={handleWhatsAppClick}
        aria-label="Chat with Our Expert on WhatsApp"
        className="group flex items-center gap-2.5 bg-white p-1.5 sm:pl-2 sm:pr-4 sm:py-2 rounded-full shadow-lg hover:shadow-xl border border-slate-200/90 hover:border-emerald-300 transition-all duration-200 cursor-pointer"
      >
        <div className="relative w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-sm shrink-0">
          <MessageCircle className="w-5 h-5 fill-white text-white" />
        </div>
        <div className="hidden sm:block text-left leading-tight">
          <p className="text-xs font-black text-[#046C4E] tracking-tight group-hover:text-[#057A55] transition-colors">
            WhatsApp Expert
          </p>
          <p className="text-[10px] font-bold text-emerald-600">
            Instant Guidance
          </p>
        </div>
      </a>
    </div>
  );
}

export function LeadCaptureModal({ isOpen, onClose, initialTitle = "Book Free MBBS Abroad Counselling" }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    whatsapp: "",
    email: "",
    city: "",
    neetStatus: "Qualified",
    neetScore: "",
    pcbPercentage: "",
    preferredUniversity: "International University of Turkic States (IUTS)",
    budget: "₹20L - ₹25L",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  useEffect(() => {
    if (!isOpen || typeof window === "undefined") return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSubmitted(false);
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const sourcePath = typeof window !== "undefined" ? window.location.pathname : "";

    const leadPayload = {
      ...formData,
      state: formData.city,
      source: initialTitle,
      sourcePage: sourcePath,
      budgetRange: formData.budget,
      initialNote: formData.message
    };

    // Track analytics event for lead generation
    track("lead_form_submitted", {
      form_name: initialTitle,
      source_page: sourcePath,
      preferred_university: formData.preferredUniversity,
      budget: formData.budget
    });
    track("generate_lead", {
      value: formData.budget,
      currency: "INR"
    });

    // Submit directly to Google Sheet Webhook, Backend API & mirror in CRM
    await submitToGoogleSheet(leadPayload);

    setIsSubmitting(false);
    setSubmitted(true);
  };

  // User-facing heading (sanitizes internal button tracking labels like "Navbar...", "Mobile...", etc.)
  const getUserFacingTitle = () => {
    if (!initialTitle) return "Free MBBS Counsellor Session";
    const lower = initialTitle.toLowerCase();
    if (
      lower.includes("navbar") ||
      lower.includes("top bar") ||
      lower.includes("mobile") ||
      lower.includes("footer") ||
      lower.includes("book free mbbs") ||
      lower.includes("cta") ||
      lower.includes("widget") ||
      lower.includes("founder")
    ) {
      return "Free MBBS Counsellor Session";
    }
    return initialTitle;
  };

  const displayTitle = getUserFacingTitle();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto font-sans"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleReset();
      }}
    >
      <div className="relative bg-white w-full max-w-md sm:max-w-lg rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200/90 overflow-hidden animate-in fade-in zoom-in-95 duration-200 my-auto max-h-[92vh] flex flex-col">
        {/* ========================================================= */}
        {/* 1. TOP HEADER */}
        {/* ========================================================= */}
        <div className="bg-linear-to-r from-[#0B2C5A] via-[#046C4E] to-[#057A55] text-white px-5 py-3.5 flex items-center justify-between gap-3 relative border-b border-white/15 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
              <GraduationCap className="w-4.5 h-4.5 text-[#A7F3D0]" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-extrabold text-white leading-tight tracking-tight truncate">
                {displayTitle}
              </h3>
              <p className="text-[11px] text-emerald-100/90 font-medium truncate">
                Free 1-on-1 MBBS Admissions &amp; Fee Guidance
              </p>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-all cursor-pointer shrink-0 active:scale-95 border border-white/15"
            aria-label="Close Modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ========================================================= */}
        {/* 2. COMPACT MODAL BODY */}
        {/* ========================================================= */}
        <div className="p-4 sm:p-5 bg-white overflow-y-auto">
          {submitted ? (
            <div className="text-center py-4 sm:py-5 space-y-4">
              <div className="w-14 h-14 bg-[#ECFDF5] text-[#057A55] rounded-2xl flex items-center justify-center mx-auto border border-[#CFE5DF] shadow-sm">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-1.5">
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#046C4E] bg-[#ECFDF5] px-3 py-0.5 rounded-full border border-[#CFE5DF]">
                  Request Confirmed
                </span>
                <h4 className="text-xl sm:text-2xl font-black text-[#0B2C5A]">
                  Thank You, {formData.name || "Student"}!
                </h4>
                <p className="text-slate-600 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                  Your counsellor session is booked. Our senior MBBS counsellor will reach out on{" "}
                  <strong className="text-[#0B2C5A]">{formData.phone || formData.whatsapp}</strong>{" "}
                  shortly with details for{" "}
                  <strong className="text-[#046C4E]">{formData.preferredUniversity}</strong>.
                </p>
              </div>

              {/* Next Steps Card */}
              <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-3.5 text-left space-y-2 text-xs text-slate-700">
                <p className="font-extrabold text-[#0B2C5A] text-[11px] uppercase tracking-wider">
                  What Happens Next
                </p>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#057A55] shrink-0" />
                  <span>1-on-1 call from our MBBS Uzbekistan counsellor within 15–30 mins</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#057A55] shrink-0" />
                  <span>Official 6-year fee structure &amp; university prospectus on WhatsApp</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#057A55] shrink-0" />
                  <span>Free NEET &amp; NMC FMGL 2021 eligibility verification</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                    `Hello Counsellor, I just submitted my MBBS enquiry (${formData.name} - ${formData.phone || formData.whatsapp}). Please share the prospectus and fee details.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-xl text-xs sm:text-sm font-extrabold transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Chat with Counsellor on WhatsApp</span>
                </a>
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-[#0B2C5A] rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Row 1: Student Full Name & Mobile / WhatsApp No. */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-bold text-[#111827] mb-1.5">
                      <User className="w-3.5 h-3.5 text-[#057A55]" />
                      <span>Student Full Name</span>
                      <span className="text-[#057A55] font-bold">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Priya Sharma"
                      className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#057A55] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-bold text-[#111827] mb-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#057A55]" />
                      <span>Mobile / WhatsApp No.</span>
                      <span className="text-[#057A55] font-bold">*</span>
                    </label>
                    <div className="flex items-center rounded-xl border border-slate-200 bg-[#F8FAFC] focus-within:ring-2 focus-within:ring-[#057A55] focus-within:bg-white transition-all overflow-hidden">
                      <div className="flex items-center gap-1 pl-3 pr-2 py-2.5 text-xs font-bold text-slate-700 shrink-0 border-r border-slate-200 bg-slate-50">
                        <span className="text-sm leading-none">🇮🇳</span>
                        <ChevronDown className="w-3 h-3 text-slate-400" />
                      </div>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value, whatsapp: e.target.value })
                        }
                        placeholder="+91 93106 48055"
                        className="w-full text-xs sm:text-sm px-3 py-2.5 bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-hidden"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 2: NEET Status & Preferred University */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-bold text-[#111827] mb-1.5">
                      <CheckSquare className="w-3.5 h-3.5 text-[#057A55] shrink-0" />
                      <span>NEET Status</span>
                    </label>
                    <select
                      value={formData.neetStatus}
                      onChange={(e) => setFormData({ ...formData, neetStatus: e.target.value })}
                      className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#057A55] focus:bg-white transition-all cursor-pointer"
                    >
                      <option value="Qualified">Qualified</option>
                      <option value="Appearing (2026/2027)">Appearing (2026/2027)</option>
                      <option value="Not Qualified">Not Qualified</option>
                      <option value="Exempt / NRI">Exempt / NRI</option>
                    </select>
                  </div>

                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-bold text-[#111827] mb-1.5">
                      <Building2 className="w-3.5 h-3.5 text-[#057A55] shrink-0" />
                      <span>Preferred University</span>
                    </label>
                    <select
                      value={formData.preferredUniversity}
                      onChange={(e) => setFormData({ ...formData, preferredUniversity: e.target.value })}
                      className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#057A55] focus:bg-white transition-all cursor-pointer"
                    >
                      <option value="International University of Turkic States (IUTS)">International University of Turkic States (IUTS), Tashkent</option>
                      <option value="Undecided / Need Counsellor Suggestion">Undecided / Need Counsellor Suggestion</option>
                    </select>
                  </div>
                </div>

                {/* Row 3: City / State */}
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-[#111827] mb-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#057A55]" />
                    <span>Your City / State (Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Jaipur, Rajasthan"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#057A55] focus:bg-white transition-all"
                  />
                </div>

                {/* Primary CTA Button */}
                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-full bg-[#057A55] hover:bg-[#046C4E] text-white font-extrabold text-xs sm:text-sm tracking-wide transition-all duration-200 shadow-md active:scale-98 disabled:opacity-70 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Submitting...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-white" />
                        <span>Get Free University Prospectus &amp; Guidance</span>
                        <ArrowRight className="w-4 h-4 text-white" />
                      </>
                    )}
                  </button>
                </div>

                {/* Trust Badges */}
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-[10px] sm:text-xs text-slate-600 font-semibold pt-1">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#057A55]" />
                    <span>100% Privacy Guaranteed</span>
                  </div>
                  <span className="text-slate-300 hidden sm:inline">|</span>
                  <div className="flex items-center gap-1.5">
                    <Ban className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#057A55]" />
                    <span>Zero Spam</span>
                  </div>
                  <span className="text-slate-300 hidden sm:inline">|</span>
                  <div className="flex items-center gap-1.5">
                    <Headphones className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#057A55]" />
                    <span>Free Guidance</span>
                  </div>
                </div>
              </form>
            )}
        </div>

        {/* Bottom Decorative Curved Accent Bar */}
        <div className="h-1.5 w-full bg-linear-to-r from-[#88081E] via-[#057A55] to-[#88081E] shrink-0" />
      </div>
    </div>
  );
}

export default LeadCaptureModal;
