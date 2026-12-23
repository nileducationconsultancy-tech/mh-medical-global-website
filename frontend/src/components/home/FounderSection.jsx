import React, { useState } from "react";
import {
  ShieldCheck,
  Award,
  Users,
  CheckCircle2,
  Building2,
  PhoneCall,
  Sparkles,
  Quote,
  ChevronLeft,
  ChevronRight,
  GraduationCap
} from "lucide-react";
import { siteConfig } from "../../config/site";

export function FounderSection({ onOpenLeadModal }) {
  const isFounderPhotoPlaceholder = !siteConfig.founder.photoUrl || siteConfig.founder.photoUrl.startsWith("TODO_REPLACE");

  return (
    <section className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#E2E8E5] shadow-xs font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Founder Card & Portrait Slot (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="relative mx-auto max-w-sm rounded-3xl overflow-hidden shadow-sm bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white p-1.5 border border-[#CFE5DF]">
            <div className="rounded-[22px] overflow-hidden bg-white border border-[#CFE5DF]/60">
              {/* Founder Portrait Photo Slot with Clear TODO marker */}
              {isFounderPhotoPlaceholder ? (
                <div
                  className="w-full h-80 flex flex-col items-center justify-center bg-linear-to-b from-[#E3F2EE] to-[#F2F9F7] text-[#141A18] p-6 text-center border-b border-[#CFE5DF] relative"
                  data-todo-marker="TODO_REPLACE: Founder Dr. Firoz Khan verified photo in siteConfig.founder.photoUrl"
                >
                  <div className="w-24 h-24 rounded-full bg-white border-2 border-[#CFE5DF] flex items-center justify-center mb-3 shadow-xs">
                    <GraduationCap className="w-12 h-12 text-[#0A7866]" />
                  </div>
                  <h4 className="font-extrabold text-lg text-[#141A18]">{siteConfig.founder.name}</h4>
                  <p className="text-xs text-[#0A7866] font-medium">{siteConfig.founder.qualifications || siteConfig.founder.title}</p>
                  <span className="text-[10px] text-[#0A7866] mt-2 bg-white px-3 py-1 rounded-full border border-[#CFE5DF]">
                    Lead Medical Academic Advisor
                  </span>
                </div>
              ) : (
                <div className="w-full bg-white flex items-end justify-center aspect-[4/5] max-h-[400px] overflow-hidden relative">
                  <img
                    src={siteConfig.founder.photoUrl}
                    alt={`${siteConfig.founder.name} ${siteConfig.founder.qualifications || ""}`}
                    className="w-full h-full object-contain object-bottom transition-transform duration-300 hover:scale-[1.02]"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      if (!e.currentTarget.dataset.retried) {
                        e.currentTarget.dataset.retried = "true";
                        e.currentTarget.src = "/founderImg/feeroz_pic.jpg";
                      }
                    }}
                  />
                </div>
              )}

              {/* Founder Meta Details */}
              <div className="p-5 text-[#141A18] space-y-2.5 bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white border-t border-[#CFE5DF]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-extrabold text-xl text-[#141A18] tracking-tight leading-tight">
                      {siteConfig.founder.name}
                    </h4>
                    <p className="text-xs font-bold text-[#0A7866] mt-0.5">
                      {siteConfig.founder.qualifications || "(MD Physician)"}
                    </p>
                  </div>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#0A7866] text-white shadow-xs shrink-0 tracking-wide uppercase">
                    Managing Director
                  </span>
                </div>
                <p className="text-xs font-medium text-[#141A18]">
                  {siteConfig.founder.role}
                </p>
                <p className="text-[11px] text-[#4B5853]">
                  Direct Institutional Coordination • New Delhi &amp; Tashkent
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Leadership Philosophy & Transparency Pledge (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E3F2EE] text-[#0A7866] text-xs font-bold uppercase tracking-wider border border-[#CFE5DF]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0A7866]" />
            <span>Leadership Transparency Pledge</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-black text-[#141A18] leading-tight">
            &ldquo;Clear Facts First, Direct University Payments, <span className="text-[#0A7866]">Zero Hidden Promises.</span>&rdquo;
          </h3>

          {/* AI-Quotable Direct Answer Paragraph */}
          <div className="space-y-3 text-xs sm:text-sm text-[#4B5853] leading-relaxed">
            <p>
              At <strong>MH GLOBAL EDUCATION CONSULTANT</strong>, we guide Indian families with transparent fee breakdowns, direct university bank payments, and documented pre-admission verification against NMC FMGL 2021 rules and the NMC alert of 1 April 2026.
            </p>
            <p>
              We clearly distinguish between non-governmental international institutions like IUTS and Uzbekistan&apos;s state medical universities so families can decide with complete clarity.
            </p>
          </div>

          {/* 4 Pillars of Integrity */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-2xl bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white border border-[#CFE5DF] flex items-start gap-2.5 text-xs">
              <CheckCircle2 className="w-4 h-4 text-[#0A7866] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#0A7866]">Direct University Payments:</span>
                <p className="text-[#4B5853] text-[11px] mt-0.5">Tuition is paid directly against official university invoices with zero hidden markups.</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-linear-to-b from-[#FAEAE3] via-[#FDF6F2] to-white border border-[#F0D5C8] flex items-start gap-2.5 text-xs">
              <CheckCircle2 className="w-4 h-4 text-[#B8441E] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#B8441E]">On-Ground Tashkent Support:</span>
                <p className="text-[#4B5853] text-[11px] mt-0.5">Local coordination for airport pickup, hostel check-in, registration, and student welfare.</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-linear-to-b from-[#E5F0F9] via-[#F4F9FD] to-white border border-[#CFE0EE] flex items-start gap-2.5 text-xs">
              <CheckCircle2 className="w-4 h-4 text-[#0B63A8] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#0B63A8]">FMGL 2021 Checklist:</span>
                <p className="text-[#4B5853] text-[11px] mt-0.5">We walk families through NEET, duration, language, and licensure checks before any fee is paid.</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#EAE0D1] border border-[#D8CBB8] flex items-start gap-2.5 text-xs">
              <CheckCircle2 className="w-4 h-4 text-[#8C6239] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#141A18]">Honest Counseling:</span>
                <p className="text-[#4B5853] text-[11px] mt-0.5">No false &ldquo;NMC approved&rdquo; claims and no guaranteed FMGE/NExT promises.</p>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => onOpenLeadModal("Founder Advisory Direct Session")}
              className="px-6 py-3 bg-[#0A7866] hover:bg-[#086152] text-white font-extrabold text-xs sm:text-sm rounded-xl transition-all shadow-sm flex items-center gap-2 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 text-[#A7F3D0]" />
              <span>Book 1-on-1 Guidance with Counselor</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StudentTestimonials() {
  // No invented testimonials or unverified student quotes are displayed.
  return null;
}

export default FounderSection;
