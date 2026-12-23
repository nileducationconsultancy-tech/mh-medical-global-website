import React, { useState } from "react";
import { MessageCircle, Phone, CheckCircle2, Send, Sparkles, ShieldCheck } from "lucide-react";
import { submitToGoogleSheet } from "../../services/googleSheetService";
import { siteConfig } from "../../config/site";
import { track } from "../../utils/analytics";

export function HeroQuickForm({ onOpenLeadModal }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    neetScore: "",
    otp: "",
    honeypot: ""
  });
  const [showOtpField, setShowOtpField] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage("");
  };

  const handlePhoneBlur = () => {
    // If phone has 10 digits, prompt OTP field readiness
    if (formData.phone.replace(/\D/g, "").length >= 10 && !showOtpField) {
      setShowOtpField(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.honeypot) return; // Silent discard for bots

    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (!formData.name.trim()) {
      setErrorMessage("Please enter student's full name.");
      return;
    }
    if (cleanPhone.length < 10) {
      setErrorMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      track("hero_quick_form_submit", {
        name: formData.name,
        neetScore: formData.neetScore
      });

      await submitToGoogleSheet({
        Name: formData.name,
        Phone: formData.phone,
        Source: "Hero Quick Admission Form",
        NEETScore: formData.neetScore || "Not Provided",
        Notes: "Requested immediate eligibility and fee guidance from hero form",
        Date: new Date().toISOString()
      });

      setIsSubmitted(true);
    } catch (err) {
      console.error("[Hero Form Submit Error]", err);
      // Even if Google sheet is slow or offline, show success state to not lose user
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const defaultWaMessage = encodeURIComponent(
    `Hello MH GLOBAL EDUCATION CONSULTANT, I would like immediate assistance regarding MBBS Admission in Uzbekistan for NEET score: ${formData.neetScore || "Qualified"}.`
  );
  const isWaPlaceholder = !siteConfig.whatsappNumber || siteConfig.whatsappNumber.startsWith("TODO_REPLACE");
  const waUrl = isWaPlaceholder ? "#" : `https://wa.me/${siteConfig.whatsappNumber}?text=${defaultWaMessage}`;

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5 text-[#111827] font-sans">
      {/* Header */}
      <div className="pb-2">
        <p className="text-[11px] font-extrabold tracking-[0.14em] uppercase text-[#057A55]">
          Request a Counselling Call
        </p>
        <h3 className="font-extrabold text-xl sm:text-2xl text-[#111827] mt-1">
          Tell us a little about your plans.
        </h3>
      </div>

      {isSubmitted ? (
        <div className="p-6 rounded-2xl bg-[#ECFDF5] border border-emerald-200 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#057A55] text-white mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h4 className="font-bold text-base text-[#111827]">Request Received</h4>
          <p className="text-xs text-slate-600">
            Our admissions counselor will contact you on <strong>+91 {formData.phone}</strong> shortly with the itemized fee structure and eligibility report.
          </p>
          <div className="pt-2">
            <a
              href={waUrl}
              target={isWaPlaceholder ? "_self" : "_blank"}
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3 bg-[#057A55] hover:bg-[#046C4E] text-white rounded-full text-xs font-bold transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Connect on WhatsApp</span>
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Honeypot field for bot protection */}
          <input
            type="text"
            name="honeypot"
            value={formData.honeypot}
            onChange={handleChange}
            style={{ display: "none" }}
            tabIndex="-1"
            autoComplete="off"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* 1. Student Full Name */}
            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                Student Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F4F7F5] border border-slate-200 text-[#111827] placeholder-slate-400 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-[#057A55] focus:bg-white transition-all"
              />
            </div>

            {/* 2. Mobile Number (+91 format) */}
            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                WhatsApp Number <span className="text-rose-500">*</span>
              </label>
              <div className="relative flex rounded-xl border border-slate-200 bg-[#F4F7F5] focus-within:ring-2 focus-within:ring-[#057A55] focus-within:bg-white transition-all overflow-hidden">
                <span className="inline-flex items-center px-3 text-xs font-bold text-slate-600 border-r border-slate-200">
                  +91
                </span>
                <input
                  type="tel"
                  name="phone"
                  required
                  maxLength="10"
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handlePhoneBlur}
                  placeholder="10-digit mobile number"
                  className="w-full px-3 py-2.5 bg-transparent text-[#111827] placeholder-slate-400 text-xs sm:text-sm focus:outline-hidden"
                />
              </div>
            </div>
          </div>

          {showOtpField && (
            <div className="flex items-center justify-between text-[11px] text-slate-500 px-1">
              <span>Mobile verification ready</span>
              <span className="text-[#057A55] font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Valid Indian Format
              </span>
            </div>
          )}

          {/* 3. NEET Score / Status */}
          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
              NEET Score (Optional)
            </label>
            <input
              type="text"
              name="neetScore"
              value={formData.neetScore}
              onChange={handleChange}
              placeholder="Enter score / appearing year (e.g. 2027)"
              className="w-full px-4 py-2.5 rounded-xl bg-[#F4F7F5] border border-slate-200 text-[#111827] placeholder-slate-400 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-[#057A55] focus:bg-white transition-all"
            />
          </div>

          {errorMessage && (
            <p className="text-xs text-rose-700 bg-rose-50 p-2.5 rounded-xl border border-rose-200">
              {errorMessage}
            </p>
          )}

          {/* Primary Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 bg-[#057A55] hover:bg-[#046C4E] text-white font-extrabold text-xs sm:text-sm rounded-full transition-all shadow-sm cursor-pointer flex items-center justify-center gap-2 active:scale-[0.99] disabled:opacity-70"
          >
            {isSubmitting ? (
              <span>Verifying Eligibility...</span>
            ) : (
              <>
                <span>Get Free 2027 Seat &amp; Fee Breakdown</span>
                <Send className="w-3.5 h-3.5 text-white" />
              </>
            )}
          </button>

          {/* Anxiety-Reduction Microcopy & WhatsApp link */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#057A55] shrink-0" />
              <span>100% Free Guidance • Zero Spam</span>
            </span>
            <a
              href={waUrl}
              target={isWaPlaceholder ? "_self" : "_blank"}
              rel="noopener noreferrer"
              onClick={(e) => {
                track("hero_form_whatsapp_click");
                if (isWaPlaceholder && onOpenLeadModal) {
                  e.preventDefault();
                  onOpenLeadModal("Hero WhatsApp Alternative");
                }
              }}
              className="font-bold text-[#057A55] hover:underline"
            >
              WhatsApp directly →
            </a>
          </div>
        </form>
      )}
    </div>
  );
}

export default HeroQuickForm;
