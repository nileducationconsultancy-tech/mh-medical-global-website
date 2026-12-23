import React from "react";
import { Link } from "react-router-dom";
import SEOHead from "../components/common/SEOHead";
import BannerBackground from "../components/common/BannerBackground";
import {
  GraduationCap,
  FileCheck2,
  Plane,
  ShieldAlert,
  Scale,
  CheckCircle2,
  Clock,
  ArrowRight,
  AlertTriangle,
  Building2,
  Calendar,
  Sparkles
} from "lucide-react";
import { DocumentChecklistTracker } from "../components/tools/DocumentChecklistTracker";
import { DisclaimerBanner } from "../components/common/SourceBadge";
import { siteConfig } from "../config/site";

export function AdmissionProcessPage({ onOpenLeadModal }) {
  const steps = [
    {
      step: "01",
      title: "Free Expert Counselling & Profile Analysis",
      desc: "Discuss career goals, budget preferences, NEET score, and government vs private college options with an experienced MH GLOBAL EDUCATION CONSULTANT senior academic advisor."
    },
    {
      step: "02",
      title: "Eligibility Verification & Document Submission",
      desc: "Submit scanned copies of 10th & 12th marksheets, NEET-UG scorecard, and valid passport for preliminary eligibility screening."
    },
    {
      step: "03",
      title: "University Application & Interview Assessment",
      desc: "Application dossier is formally submitted to the university international admission committee for basic English proficiency assessment."
    },
    {
      step: "04",
      title: "Official Admission / Offer Letter Issuance",
      desc: "The university issues the official unconditional Admission Letter confirming seat reservation in the 6-year MD Physician English program."
    },
    {
      step: "05",
      title: "Ministry of Foreign Affairs (MFA) Teletex Clearance",
      desc: "The university requests official electronic student visa support (Teletex confirmation code) from the Ministry of Foreign Affairs of Uzbekistan."
    },
    {
      step: "06",
      title: "Document Legalization & MEA Apostille",
      desc: "Academic documents undergo official Apostille attestation by the Ministry of External Affairs (MEA), Government of India, plus legal translation."
    },
    {
      step: "07",
      title: "Student Visa (A-2) Stamping & Processing",
      desc: "Submission of visa application to the Embassy of Uzbekistan in New Delhi or issuance of electronic student e-visa."
    },
    {
      step: "08",
      title: "Pre-Departure Briefing & Group Travel",
      desc: "Briefing session on currency exchange, winter clothing, packing list, forex card, and airport coordination from New Delhi to Tashkent."
    },
    {
      step: "09",
      title: "On-Ground Reception & Hostel Registration",
      desc: "Airport reception in Tashkent by our coordinator team, transit to university hostel, medical checkup, biometric registration, and orientation."
    }
  ];

  return (
    <div className="space-y-12 pb-16 font-sans">
      <SEOHead
        title="MBBS Admission in Uzbekistan 2026: 9-Step Process, Documents & Timeline | MH GLOBAL EDUCATION CONSULTANT"
        description="Step-by-step admission roadmap for Indian students studying MBBS in Uzbekistan. From counselling and offer letter to MFA visa teletex and hostel check-in."
        canonicalUrl={`${siteConfig.siteUrl}/mbbs-admission-uzbekistan`}
      />

      <section className="relative overflow-hidden bg-linear-to-b from-[#046C4E] via-[#057A55] to-[#03543F] text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-[#03543F]">
        <BannerBackground image="/collageimages/banner-2.png" />
        <div className="relative max-w-4xl mx-auto text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 text-white text-xs font-bold uppercase tracking-wider">
            Admission Roadmap
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white">
            Uzbekistan MBBS Admission Process (2026-2027)
          </h1>
          <p className="text-sm text-slate-200 max-w-2xl mx-auto">
            A transparent 9-step timeline designed to ensure effortless university enrollment, visa approval, and smooth on-ground transition.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-4">
          {steps.map((item, index) => {
            const cardThemes = [
              "bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white border-[#CFE5DF]",
              "bg-linear-to-b from-[#FAEAE3] via-[#FDF6F2] to-white border-[#F0D5C8]",
              "bg-linear-to-b from-[#E5F0F9] via-[#F4F9FD] to-white border-[#CFE0EE]",
              "bg-[#EAE0D1] border-[#D8CBB8]",
              "bg-white border-[#E2E8E5]"
            ];
            return (
            <div
              key={index}
              className={`p-6 rounded-3xl border shadow-xs flex items-start gap-4 sm:gap-6 hover:border-[#0A7866]/40 transition-colors ${cardThemes[index % 5]}`}
            >
              <div className="w-12 h-12 rounded-2xl bg-[#0A7866] text-white flex items-center justify-center font-black text-base shrink-0 shadow-md">
                {item.step}
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold text-base sm:text-lg text-[#141A18]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#4B5853] leading-relaxed">{item.desc}</p>
              </div>
            </div>
            );
          })}
        </div>

        <div className="bg-linear-to-r from-[#E3F2EE] via-[#F2F9F7] to-white p-6 rounded-3xl border border-[#CFE5DF] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#046C4E] space-y-1">
            <p className="font-bold text-sm">Ready to start your admission process?</p>
            <p className="text-slate-600">Our senior admission directors will guide you through university selection and documentation.</p>
          </div>
          <button
            onClick={() => onOpenLeadModal("Admission Timeline Free Registration")}
            className="px-6 py-3 bg-[#057A55] hover:bg-[#046C4E] text-white font-bold rounded-xl text-xs sm:text-sm transition-colors shrink-0 cursor-pointer shadow-xs active:scale-98"
          >
            Start Free Application
          </button>
        </div>
      </section>
    </div>
  );
}

export function DocumentChecklistPage({ onOpenLeadModal }) {
  return (
    <div className="space-y-12 pb-16 font-sans">
      <SEOHead
        title="MBBS in Uzbekistan Document Checklist 2026: Marksheets, Apostille & Visa Docs | MH GLOBAL EDUCATION CONSULTANT"
        description="Interactive document checklist for Indian medical students applying to Uzbekistan. Track passport validity, MEA Apostille, NEET scorecards, and medical test reports."
        canonicalUrl={`${siteConfig.siteUrl}/document-checklist`}
      />

      <section className="relative overflow-hidden bg-linear-to-b from-[#046C4E] via-[#057A55] to-[#03543F] text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-[#03543F]">
        <BannerBackground image="/collageimages/banner-3.png" />
        <div className="relative max-w-4xl mx-auto text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 text-white text-xs font-bold uppercase tracking-wider">
            Document Tracker
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white">
            Document Checklist for MBBS in Uzbekistan
          </h1>
          <p className="text-sm text-slate-200 max-w-2xl mx-auto">
            Interactive readiness tracker with real-time progress saving, printable checklist, and MEA Apostille guidelines.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <DocumentChecklistTracker onOpenLeadModal={onOpenLeadModal} />
      </section>
    </div>
  );
}

export function VisaGuidePage({ onOpenLeadModal }) {
  return (
    <div className="space-y-12 pb-16 font-sans">
      <SEOHead
        title="Uzbekistan Student Visa (A-2) Guide for Indian Students 2026 | MH GLOBAL EDUCATION CONSULTANT"
        description="Complete guide to obtaining Uzbekistan Student Visa (A-2). Learn about Ministry teletex invitations, consular submissions, embassy fees, and OVIR residency registration."
        canonicalUrl={`${siteConfig.siteUrl}/uzbekistan-student-visa`}
      />

      <section className="relative overflow-hidden bg-linear-to-b from-[#046C4E] via-[#057A55] to-[#03543F] text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-[#03543F]">
        <BannerBackground image="/collageimages/banner-4.png" />
        <div className="relative max-w-4xl mx-auto text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 text-white text-xs font-bold uppercase tracking-wider">
            Immigration & Travel
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white">
            Uzbekistan Student Visa (A-2) Guide
          </h1>
          <p className="text-sm text-slate-200 max-w-2xl mx-auto">
            Authoritative breakdown of the Ministry teletex issuance, Embassy visa stamping, and in-country OVIR residence permits.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <h2 className="text-xl font-black text-[#046C4E]">1. Understanding the Uzbekistan A-2 Student Visa</h2>
          <p>
            International students accepted into state and recognized private medical universities in Uzbekistan enter under the <strong>A-2 Category Student Visa</strong>. The visa is initially issued for entry and subsequently extended annually into a formal residence registration (OVIR/Prapiska) by the university international department.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <h2 className="text-xl font-black text-[#046C4E]">2. Key Stages in Visa Processing</h2>
          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="font-bold text-[#046C4E]">Stage 1: Ministry Teletex Confirmation (Visa Support)</p>
              <p className="text-slate-600 text-xs mt-0.5">The university submits the student's passport and admission file to the Ministry of Foreign Affairs (MFA) in Tashkent. MFA generates an electronic teletex code sent to the Embassy of Uzbekistan in New Delhi.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="font-bold text-[#046C4E]">Stage 2: Embassy Visa Stamping or Electronic Visa</p>
              <p className="text-slate-600 text-xs mt-0.5">Application is lodged with original passport, photos, HIV test report, and visa fees. Normal processing window: 10 to 15 working days.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="font-bold text-[#046C4E]">Stage 3: Arrival & OVIR Residence Registration</p>
              <p className="text-slate-600 text-xs mt-0.5">Within 3 business days of landing in Uzbekistan, the university registers the student's address with local migration authorities (OVIR) valid for 1 academic year.</p>
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200 space-y-2 mt-4">
            <h3 className="text-base font-extrabold text-[#057A55]">NMC Public Alert (1 April 2026) — Uzbekistan Caution</h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Based on feedback from the Embassy of India in Tashkent, the NMC issued an alert on 1 April 2026 warning Indian students against over-admissions beyond sanctioned capacity, non-English teaching, inadequate clinical training, and unauthorized franchise/offshore setups. Always verify WDOMS listing and FMGL 2021 compliance directly before enrollment.
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-xs font-bold">
              <Link to="/universities/international-university-of-turkic-states-uzbekistan" className="text-[#046C4E] underline">IUTS Tashkent Guide →</Link>
              <Link to="/mbbs-in-uzbekistan" className="text-[#046C4E] underline">MBBS in Uzbekistan 2027 →</Link>
              <Link to="/government-vs-private-medical-universities-uzbekistan" className="text-[#046C4E] underline">Country &amp; University Comparison →</Link>
            </div>
          </div>
        </div>

        <DisclaimerBanner />
      </section>
    </div>
  );
}

export function NmcGuidelinesPage({ onOpenLeadModal }) {
  return (
    <div className="space-y-12 pb-16 font-sans">
      <SEOHead
        title="NMC Guidelines for MBBS Abroad 2026: FMGL Rules & NExT Exam"
        description="Comprehensive analysis of the National Medical Commission (NMC) Foreign Medical Graduate Licentiate regulations. Learn about 54 months coursework, 12 months internship, and NExT exam."
        canonicalUrl={`${siteConfig.siteUrl}/nmc-guidelines-for-mbbs-abroad`}
      />

      <section className="relative overflow-hidden bg-linear-to-b from-[#046C4E] via-[#057A55] to-[#03543F] text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-[#03543F]">
        <BannerBackground image="/collageimages/banner-5.png" />
        <div className="relative max-w-4xl mx-auto text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 text-white text-xs font-bold uppercase tracking-wider">
            <ShieldAlert className="w-3.5 h-3.5" />
            Statutory Regulatory Breakdown
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white">
            NMC FMGL 2021 Guidelines for MBBS Abroad: Compliance Guide for Indian Students
          </h1>
          <p className="text-sm text-slate-200 max-w-2xl mx-auto">
            Essential facts every Indian student and parent must understand before enrolling in any overseas medical college.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <h2 className="text-xl font-black text-[#046C4E]">The FMGL Gazette Notification (November 18, 2021)</h2>
          <p>
            Under the National Medical Commission (Foreign Medical Graduate Licentiate) Regulations, foreign medical degrees are recognized for practice in India only when they strictly comply with five non-negotiable legal criteria:
          </p>

          <div className="space-y-3 pt-2">
            <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-200 space-y-1">
              <span className="font-extrabold text-[#046C4E]">1. Course Duration: Minimum 54 Months (4.5 Years)</span>
              <p className="text-slate-600 text-xs">The primary theoretical and clinical course must be minimum 54 months. Uzbekistan programs provide 60 months (5 academic years), fully exceeding this requirement.</p>
            </div>

            <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-200 space-y-1">
              <span className="font-extrabold text-[#046C4E]">2. In-Country Internship: Minimum 12 Months (1 Year)</span>
              <p className="text-slate-600 text-xs">Internship must be completed in the same medical institution / teaching hospital in Uzbekistan prior to graduating.</p>
            </div>

            <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-200 space-y-1">
              <span className="font-extrabold text-[#046C4E]">3. English Medium Instruction</span>
              <p className="text-slate-600 text-xs">The entire instruction, laboratory experiments, and examinations must be in English. Always get written confirmation from the university before paying fees.</p>
            </div>

            <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-200 space-y-1">
              <span className="font-extrabold text-[#046C4E]">4. Foreign License to Practice</span>
              <p className="text-slate-600 text-xs">The candidate must be granted a license / registration to practice as a doctor in Uzbekistan with parity to domestic citizens.</p>
            </div>

            <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-200 space-y-1">
              <span className="font-extrabold text-[#046C4E]">5. Mandatory NEET-UG Qualification</span>
              <p className="text-slate-600 text-xs">NEET-UG qualification is legally mandatory before departing India.</p>
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200 space-y-2 mt-4">
            <h3 className="text-base font-extrabold text-[#057A55]">NMC Public Alert (1 April 2026) — Uzbekistan Caution</h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Based on feedback from the Embassy of India in Tashkent, the NMC issued an alert on 1 April 2026 warning Indian students against over-admissions beyond sanctioned capacity, non-English teaching, inadequate clinical training, and unauthorized franchise/offshore setups. Always verify WDOMS listing and FMGL 2021 compliance directly before enrollment.
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-xs font-bold">
              <Link to="/universities/international-university-of-turkic-states-uzbekistan" className="text-[#046C4E] underline">IUTS Tashkent Guide →</Link>
              <Link to="/mbbs-in-uzbekistan" className="text-[#046C4E] underline">MBBS in Uzbekistan 2027 →</Link>
              <Link to="/government-vs-private-medical-universities-uzbekistan" className="text-[#046C4E] underline">Country &amp; University Comparison →</Link>
            </div>
          </div>
        </div>

        <DisclaimerBanner />
      </section>
    </div>
  );
}

export function GovtVsPrivatePage({ onOpenLeadModal }) {
  return (
    <div className="space-y-12 pb-16 font-sans">
      <SEOHead
        title="Government vs Private Medical Universities in Uzbekistan 2026: Unbiased Comparison | MH GLOBAL EDUCATION CONSULTANT"
        description="Detailed comparison between Uzbekistan state government medical universities (TMA, SSMU, BSMI) and modern private colleges (CAU, EMU) on fees, infrastructure, and hospital beds."
        canonicalUrl={`${siteConfig.siteUrl}/government-vs-private-medical-universities-uzbekistan`}
      />

      <section className="relative overflow-hidden bg-linear-to-b from-[#046C4E] via-[#057A55] to-[#03543F] text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-[#03543F]">
        <BannerBackground image="/collageimages/banner-6.png" />
        <div className="relative max-w-4xl mx-auto text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 text-white text-xs font-bold uppercase tracking-wider">
            Unbiased Comparative Guide
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white">
            Government vs Private Medical Universities in Uzbekistan
          </h1>
          <p className="text-sm text-slate-200 max-w-2xl mx-auto">
            Understand the real differences in tuition costs, hospital infrastructure, clinical bedside training, and academic legacy.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6">
          <h2 className="text-xl font-black text-[#046C4E]">Comprehensive Comparison Matrix</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse min-w-[550px]">
              <thead>
                <tr className="bg-slate-50 text-[#046C4E] font-bold uppercase border-b border-slate-200">
                  <th className="p-3.5 rounded-l-xl">Feature</th>
                  <th className="p-3.5 text-[#057A55] bg-blue-50/70">Government Universities (TMA, SSMU, BSMI)</th>
                  <th className="p-3.5 text-[#046C4E] bg-slate-50 rounded-r-xl">Private Universities (CAU, EMU)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[#046C4E]">
                <tr>
                  <td className="p-3.5 font-bold text-[#046C4E]">Annual Tuition Fee</td>
                  <td className="p-3.5 font-bold text-[#057A55]">$3,200 – $3,900 USD (~₹2.7L – ₹3.3L/yr)</td>
                  <td className="p-3.5 font-bold text-slate-800">$3,600 – $6,500 USD (~₹3.0L – ₹5.5L/yr)</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-[#046C4E]">Historical Legacy</td>
                  <td className="p-3.5 text-slate-600">35 to 100+ years of medical tradition</td>
                  <td className="p-3.5 text-slate-600">Founded recently (2019 – 2021)</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-[#046C4E]">Hospital Bed Capacity</td>
                  <td className="p-3.5 text-slate-600">2,000 to 3,500+ government clinical beds</td>
                  <td className="p-3.5 text-slate-600">1,000 to 1,500+ private tertiary beds</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-[#046C4E]">Campus Infrastructure</td>
                  <td className="p-3.5 text-slate-600">Historic, grand campuses with modernized labs</td>
                  <td className="p-3.5 text-slate-600">Ultra-modern digital architecture & USMLE simulation labs</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-[#046C4E]">FMGL 2021 &amp; WDOMS Check</td>
                  <td className="p-3.5 text-slate-700 font-semibold">Verify WDOMS listing &amp; English-cohort confirmation individually</td>
                  <td className="p-3.5 text-slate-700 font-semibold">Non-governmental (e.g., IUTS, CAU, EMU): confirm WDOMS &amp; cohort language in writing</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Uzbekistan vs Russia, Kazakhstan, Kyrgyzstan */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-5">
          <h2 className="text-xl font-black text-[#046C4E]">Uzbekistan vs Russia, Kazakhstan &amp; Kyrgyzstan (2027 Comparison)</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Indian students comparing MBBS abroad in 2027 typically weigh Uzbekistan against Russia, Kazakhstan, and Kyrgyzstan on course duration, travel time from New Delhi, climate, and NMC FMGL 2021 structure.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-[#046C4E] text-white font-bold">
                  <th className="p-3">Parameter</th>
                  <th className="p-3">Uzbekistan</th>
                  <th className="p-3">Russia</th>
                  <th className="p-3">Kazakhstan</th>
                  <th className="p-3">Kyrgyzstan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="p-3 font-bold text-[#046C4E]">Standard Duration</td>
                  <td className="p-3">6 Years (5+1)</td>
                  <td className="p-3">6 Years (incl. internship)</td>
                  <td className="p-3">5–6 Years (check 54+12 mo. rule)</td>
                  <td className="p-3">5–6 Years (check 54+12 mo. rule)</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-[#046C4E]">Direct Flight (DEL)</td>
                  <td className="p-3">~3.5 hrs (DEL–TAS)</td>
                  <td className="p-3">~6.5–7 hrs (to Moscow)</td>
                  <td className="p-3">~3.5–4 hrs (Almaty/Astana)</td>
                  <td className="p-3">~3 hrs (Bishkek)</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-[#046C4E]">Language Verification</td>
                  <td className="p-3">Verify English cohort in writing</td>
                  <td className="p-3">Many bilingual/Russian tracks</td>
                  <td className="p-3">Verify English cohort in writing</td>
                  <td className="p-3">Verify English cohort in writing</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-[#046C4E]">NMC Caution</td>
                  <td className="p-3" colSpan={4}>No country is blanket-approved; verify WDOMS, FMGL 2021 rules, and NMC 1 April 2026 alert criteria for the specific university.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap gap-3 pt-2 text-xs font-bold">
            <Link to="/universities/international-university-of-turkic-states-uzbekistan" className="text-[#057A55] underline">IUTS Tashkent Guide →</Link>
            <Link to="/mbbs-in-uzbekistan" className="text-[#046C4E] underline">MBBS in Uzbekistan 2027 →</Link>
            <Link to="/nmc-guidelines-for-mbbs-abroad" className="text-[#046C4E] underline">NMC / FMGL Checklist →</Link>
            <Link to="/uzbekistan-mbbs-fees" className="text-[#046C4E] underline">Uzbekistan MBBS Fees →</Link>
            <Link to="/uzbekistan-mbbs-eligibility" className="text-[#046C4E] underline">NEET &amp; Eligibility →</Link>
          </div>
        </div>

        <div className="bg-blue-50/60 p-6 rounded-3xl border border-blue-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-600">
            <p className="font-bold text-[#046C4E]">Need personalized counselling on which fits your budget?</p>
            <p>Our advisors help you choose based on your NEET score, financial plan, and career aspirations.</p>
          </div>
          <button
            onClick={() => onOpenLeadModal("Govt vs Private University Guidance")}
            className="px-5 py-2.5 bg-[#057A55] hover:bg-[#046C4E] text-white font-bold rounded-xl text-xs transition-colors shrink-0 cursor-pointer shadow-xs active:scale-98"
          >
            Get Free Guidance
          </button>
        </div>
      </section>
    </div>
  );
}
