import React from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  ShieldCheck,
  Building2,
  CheckCircle2,
  Calculator,
  ArrowRight,
  Plane,
  Clock,
  Sparkles,
  Award,
  BookOpen,
  DollarSign,
  Utensils,
  MapPin,
  ExternalLink,
  Info
} from "lucide-react";
import SEOHead from "../components/common/SEOHead";
import { universitiesData, USD_TO_INR_RATE } from "../data/universitiesData";
import { FeeCalculator } from "../components/tools/FeeCalculator";
import { EligibilityChecker } from "../components/tools/EligibilityChecker";
import { DisclaimerBanner } from "../components/common/SourceBadge";
import { siteConfig } from "../config/site";

export function MbbsInUzbekistanPage({ onOpenLeadModal }) {
  const publishedUnis = universitiesData.filter((u) => !u.isDraft);

  const mbbsUzbekistanSchema = [
    {
      "@type": "Course",
      "@id": `${siteConfig.siteUrl}/mbbs-in-uzbekistan#course`,
      "name": "MBBS in Uzbekistan (MD Physician)",
      "description": "6-Year NMC FMGL 2021 compliant English-medium General Medicine degree in recognized government and private medical universities of Uzbekistan.",
      "provider": {
        "@type": "EducationalOrganization",
        "name": siteConfig.brandName,
        "url": siteConfig.siteUrl
      },
      "hasCourseInstance": {
        "@type": "CourseInstance",
        "courseMode": "Full-Time On-Campus",
        "courseWorkload": "6 Years (54 Months Coursework + 12 Months Internship)"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteConfig.siteUrl}/mbbs-in-uzbekistan#breadcrumb`,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": siteConfig.siteUrl
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "MBBS in Uzbekistan",
          "item": `${siteConfig.siteUrl}/mbbs-in-uzbekistan`
        }
      ]
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      <SEOHead
        title="MBBS in Uzbekistan 2026: Fees, NMC Rules & Top Colleges"
        description="Complete guide to MBBS in Uzbekistan for Indian students (2026-27). Compare 6-year fees in INR, check NMC FMGL 2021 compliance, hostel food, and admission rules."
        canonicalUrl={`${siteConfig.siteUrl}/mbbs-in-uzbekistan`}
        schema={mbbsUzbekistanSchema}
      />

      {/* Hero Banner Image (full-bleed edge-to-edge) */}
      <section className="w-full overflow-hidden bg-slate-100">
        <img
          src="/collageimages/iuts-collage-banner.jpg"
          alt="International University of Turkic States (IUTS) Tashkent campus, medical simulation lab, and lecture hall collage"
          className="w-full h-[220px] sm:h-[380px] lg:h-[520px] object-cover object-center block"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </section>

      {/* Hero Content (after the banner image) */}
      <section className="bg-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-100">
        <div className="max-w-5xl mx-auto space-y-5 text-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] text-[#057A55] text-xs font-extrabold uppercase tracking-wider border border-[#057A55]/20">
            <Sparkles className="w-3.5 h-3.5 text-[#057A55]" />
            Authoritative Medical Education Guide (2026-2027)
          </span>

          <h1 className="text-3xl sm:text-5xl font-black text-[#111827] leading-tight">
            MBBS in Uzbekistan for Indian Students: Fees, Eligibility &amp; Top Medical Universities
          </h1>

          <p className="text-sm sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            A comprehensive 2027 guide on medical universities in Uzbekistan (including Non-Governmental IUTS Tashkent and state universities), real 6-year fees in INR &amp; USD, and NMC FMGL 2021 checks.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Link
              to="/mbbs-fee-calculator"
              className="px-6 py-3.5 rounded-xl bg-[#057A55] hover:bg-[#046C4E] text-white font-extrabold text-sm transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              <Calculator className="w-4 h-4" />
              Calculate 6-Year Fees
            </Link>

            <Link
              to="/mbbs-eligibility"
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#ECFDF5] text-[#111827] hover:text-[#057A55] font-bold text-sm border border-slate-200 hover:border-[#057A55]/30 transition-all flex items-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 text-[#057A55]" />
              Check Eligibility
            </Link>

            <button
              onClick={() => onOpenLeadModal("MBBS in Uzbekistan Guide Counselling")}
              className="px-5 py-3.5 rounded-xl text-[#057A55] hover:text-[#046C4E] text-sm font-bold flex items-center gap-1.5 hover:underline cursor-pointer"
            >
              Request Free Consultation <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Quick Summary Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white p-5 rounded-2xl border border-[#CFE5DF] shadow-2xs space-y-1">
            <span className="text-[11px] text-[#0A7866] font-semibold uppercase">Total Program Duration</span>
            <p className="text-lg sm:text-xl font-extrabold text-[#141A18]">6 Years (5+1 Format)</p>
            <p className="text-xs text-[#0A7866]">54 Mo. Course + 12 Mo. Internship</p>
          </div>

          <div className="bg-linear-to-b from-[#FAEAE3] via-[#FDF6F2] to-white p-5 rounded-2xl border border-[#F0D5C8] shadow-2xs space-y-1">
            <span className="text-[11px] text-[#B8441E] font-semibold uppercase">Annual Tuition Range</span>
            <p className="text-lg sm:text-xl font-extrabold text-[#141A18]">$3,200 – $3,900 USD</p>
            <p className="text-xs text-[#B8441E]">Approx. ₹2.7L – ₹3.3L / year</p>
          </div>

          <div className="bg-linear-to-b from-[#E5F0F9] via-[#F4F9FD] to-white p-5 rounded-2xl border border-[#CFE0EE] shadow-2xs space-y-1">
            <span className="text-[11px] text-[#0B63A8] font-semibold uppercase">Medium of Instruction</span>
            <p className="text-lg sm:text-xl font-extrabold text-[#141A18]">English / Multilingual</p>
            <p className="text-xs text-[#0B63A8]">Verify cohort language in writing</p>
          </div>

          <div className="bg-[#EAE0D1] p-5 rounded-2xl border border-[#D8CBB8] shadow-2xs space-y-1">
            <span className="text-[11px] text-[#6B4C2C] font-semibold uppercase">NEET Requirement</span>
            <p className="text-lg sm:text-xl font-extrabold text-[#141A18]">Mandatory (Qualified)</p>
            <p className="text-xs text-[#0A7866]">Valid for 3 Years in India</p>
          </div>
        </div>
      </section>

      {/* Main Educational Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section 1: Overview */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#E5E7EB] shadow-xs space-y-4 leading-relaxed">
          <h2 className="text-2xl font-black text-[#046C4E]">
            1. Why Indian Medical Aspirants Are Choosing Uzbekistan
          </h2>
          <p className="text-sm text-[#475569]">
            Over the past five years, Uzbekistan has transformed into the premier medical education hub for Indian students seeking a high-quality, English-medium MBBS degree abroad. With over <strong>10,000+ Indian students</strong> currently studying across Tashkent, Samarkand, Bukhara, and Andijan, the country offers a welcoming environment, state-of-the-art hospitals, and very affordable tuition fees compared to private medical colleges in India.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-[#F7FAFC] border border-[#E5E7EB] space-y-1 text-xs">
              <span className="font-bold text-[#046C4E]">Government Teaching Hospitals:</span>
              <p className="text-[#475569]">Universities are attached to 500 to 1,500+ bed tertiary government referral centers with high patient flow.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#F7FAFC] border border-[#E5E7EB] space-y-1 text-xs">
              <span className="font-bold text-[#046C4E]">Direct Flight Connectivity:</span>
              <p className="text-[#475569]">Direct 3.5-hour flights between Delhi (DEL) and Tashkent (TAS) make regular vacations seamless.</p>
            </div>
          </div>
        </div>

        {/* Section 2: NMC Regulations */}
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-[#E5E7EB] shadow-xs space-y-6 leading-relaxed">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5E7EB] pb-5">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#046C4E] bg-[#ECFDF5] px-3.5 py-1 rounded-full border border-[#CFE5DF]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#057A55]" />
                NMC Gazette Compliant
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#046C4E]">
                2. Compliance with NMC Foreign Medical Graduate Licentiate (FMGL) Regulations 2021
              </h2>
            </div>
          </div>

          <p className="text-sm text-[#475569]">
            The National Medical Commission (NMC) in India mandates strict criteria under the Foreign Medical Graduate Licentiate (FMGL) Gazette dated November 18, 2021. Uzbekistan medical programs are aligned with every key parameter:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white border border-[#CFE5DF] shadow-2xs space-y-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#046C4E] text-white flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0A7866]">Duration</span>
                  <h3 className="text-sm font-extrabold text-[#141A18]">6 Years (54 + 12 Months)</h3>
                </div>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                54 months of theoretical &amp; clinical coursework plus 12 months in-house clinical internship.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-linear-to-b from-[#E5F0F9] via-[#F4F9FD] to-white border border-[#CFE0EE] shadow-2xs space-y-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#0B63A8] text-white flex items-center justify-center shrink-0">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B63A8]">Medium</span>
                  <h3 className="text-sm font-extrabold text-[#141A18]">English-Medium Cohort</h3>
                </div>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                English-medium instruction for international cohorts (verify in writing before enrollment; IUTS lists English, Turkish &amp; Uzbek on iuts.org.uz/eng).
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-linear-to-b from-[#FAEAE3] via-[#FDF6F2] to-white border border-[#F0D5C8] shadow-2xs space-y-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#B8441E] text-white flex items-center justify-center shrink-0">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#B8441E]">Internship Location</span>
                  <h3 className="text-sm font-extrabold text-[#141A18]">Same Institution / Hospital</h3>
                </div>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                Mandatory 1-year clinical internship completed within the same university&apos;s affiliated teaching hospital in Uzbekistan.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#F5F0E8] border border-[#D8CBB8] shadow-2xs space-y-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#6B4C2C] text-white flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B4C2C]">Host Country Registration</span>
                  <h3 className="text-sm font-extrabold text-[#141A18]">Practice License Eligibility</h3>
                </div>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                Graduates receive registration/license to practice as physicians in Uzbekistan, fulfilling FMGL parity rules.
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/90 border border-amber-200 text-amber-950 text-xs sm:text-sm flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-amber-100 border border-amber-200 flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4 h-4 text-amber-700" />
            </div>
            <div className="space-y-0.5">
              <p className="font-extrabold text-amber-900">Important Clinical Training Clarification</p>
              <p className="text-xs text-amber-900/90 leading-relaxed">
                While all classroom lectures, laboratory sessions, and exams are conducted 100% in English, basic local language (Uzbek/Russian) is taught during early semesters so students can interact smoothly with patients during hospital ward rounds.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Fee Breakdown (Target H2) */}
        <div className="space-y-6">
          <div className="bg-white p-6 sm:p-10 rounded-3xl border border-[#E5E7EB] shadow-xs space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#046C4E] bg-[#ECFDF5] px-3.5 py-1 rounded-full border border-[#CFE5DF]">
                  <DollarSign className="w-3.5 h-3.5 text-[#057A55]" />
                  Transparent Budget Structure
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#046C4E]">
                  Total Fees &amp; Hostel Expense Breakdown
                </h2>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Studying MBBS in Uzbekistan is approximately 70% cheaper than private medical colleges in India. The complete 6-year budget ranges from ₹20 Lakhs to ₹26 Lakhs INR including tuition, hostel, and authentic Indian mess food.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 shrink-0">
                <div className="p-3.5 sm:p-4 rounded-2xl bg-[#ECFDF5] border border-[#CFE5DF] text-center space-y-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0A7866] block">6-Year Budget</span>
                  <p className="text-sm sm:text-base font-black text-[#046C4E]">₹20L – ₹26L</p>
                </div>
                <div className="p-3.5 sm:p-4 rounded-2xl bg-[#FDF6F2] border border-[#F0D5C8] text-center space-y-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B8441E] block">Cost Savings</span>
                  <p className="text-sm sm:text-base font-black text-[#B8441E]">~70% Lower</p>
                </div>
                <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F4F9FD] border border-[#CFE0EE] text-center space-y-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0B63A8] block">Payment Mode</span>
                  <p className="text-sm sm:text-base font-black text-[#0B63A8]">Direct Bank</p>
                </div>
              </div>
            </div>
          </div>

          <FeeCalculator onOpenLeadModal={onOpenLeadModal} />
        </div>

        {/* Section 4: List of Medical Colleges (Target H2) */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#E5E7EB] shadow-xs space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#046C4E] bg-[#ECFDF5] px-3.5 py-1 rounded-full border border-[#E5E7EB]">
              Accredited Institutions
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#046C4E]">
              List of Medical Colleges in Uzbekistan for Indian Students
            </h2>
            <p className="text-xs sm:text-sm text-[#475569]">
              Explore top government and private medical universities offering recognized 6-year MD Physician programs in Uzbekistan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publishedUnis.map((uni, idx) => {
              const cardThemes = [
                "bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white border-[#CFE5DF]",
                "bg-linear-to-b from-[#FAEAE3] via-[#FDF6F2] to-white border-[#F0D5C8]",
                "bg-linear-to-b from-[#E5F0F9] via-[#F4F9FD] to-white border-[#CFE0EE]",
                "bg-[#EAE0D1] border-[#D8CBB8]",
                "bg-white border-[#E2E8E5]"
              ];
              return (
              <div
                key={uni.id}
                className={`p-5 rounded-2xl border hover:border-[#0A7866] transition-colors flex flex-col justify-between space-y-4 ${cardThemes[idx % 5]}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#046C4E] text-white">
                      {uni.type}
                    </span>
                    <span className="text-xs text-[#475569]">{uni.city}</span>
                  </div>
                  <h3 className="font-bold text-base text-[#046C4E] mt-2 line-clamp-1">{uni.name}</h3>
                  <p className="text-xs text-[#475569] mt-1">Est. {uni.establishedYear} • {uni.ranking}</p>
                  <p className="text-xs font-bold text-[#057A55] mt-2">
                    Tuition: ${(uni.fees?.annualTuitionUSD || 0).toLocaleString()}/yr (~₹{Math.round(((uni.fees?.annualTuitionUSD || 0) * USD_TO_INR_RATE) / 100000)}L)
                  </p>
                </div>

                <Link
                  to={`/universities/uzbekistan/${uni.slug}`}
                  className="inline-flex items-center justify-between text-xs font-bold text-[#046C4E] hover:text-[#057A55] pt-2 border-t border-[#E5E7EB]"
                >
                  <span>View Details & Fee Structure</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              );
            })}
          </div>
        </div>

        {/* Section 5: Eligibility Criteria */}
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-[#E5E7EB] shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5E7EB] pb-5">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#046C4E] bg-[#ECFDF5] px-3.5 py-1 rounded-full border border-[#CFE5DF]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#057A55]" />
                Admission Requirements
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#046C4E]">
                Eligibility Criteria for Indian Students (2026 Intake)
              </h2>
              <p className="text-xs sm:text-sm text-[#475569]">
                Admission requirements mandated by the Ministry of Higher Education of Uzbekistan and the NMC:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white border border-[#CFE5DF] shadow-2xs flex flex-col justify-between space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#046C4E] text-white flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-white text-[#046C4E] border border-[#CFE5DF]">
                  17+ Years
                </span>
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold text-[#046C4E] text-base">Age Criteria</h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Must complete at least <strong>17 years of age</strong> on or before December 31st of the admission year.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-linear-to-b from-[#E5F0F9] via-[#F4F9FD] to-white border border-[#CFE0EE] shadow-2xs flex flex-col justify-between space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#0B63A8] text-white flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-white text-[#0B63A8] border border-[#CFE0EE]">
                  50% / 40% PCB
                </span>
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold text-[#046C4E] text-base">12th PCB Aggregate</h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Minimum <strong>50% in PCB</strong> for General category; minimum <strong>40% in PCB</strong> for OBC/SC/ST categories.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-linear-to-b from-[#FAEAE3] via-[#FDF6F2] to-white border border-[#F0D5C8] shadow-2xs flex flex-col justify-between space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#B8441E] text-white flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-white text-[#B8441E] border border-[#F0D5C8]">
                  3-Year Validity
                </span>
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold text-[#046C4E] text-base">NEET Qualification</h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Must have qualified NEET-UG in the current year or within the last 2 years (3-year validity).
                </p>
              </div>
            </div>
          </div>

          <div className="pt-1">
            <DisclaimerBanner />
          </div>
        </div>

        {/* Section 6: Comprehensive Internal Linking Grid */}
        <div className="relative overflow-hidden bg-linear-to-br from-[#0B2C5A] via-[#046C4E] to-[#0A7866] text-white p-6 sm:p-10 rounded-3xl shadow-xl border border-white/15">
          {/* Ambient Multi-Color Website Palette Blend */}
          <div className="pointer-events-none absolute -top-24 -right-20 w-80 h-80 rounded-full bg-[#B8441E]/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-[#0B63A8]/35 blur-3xl" />
          <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-64 rounded-full bg-[#D8CBB8]/15 blur-3xl" />

          <div className="relative z-10 space-y-7">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/15 pb-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#A7F3D0] bg-white/10 px-3.5 py-1 rounded-full border border-white/15">
                <Sparkles className="w-3.5 h-3.5 text-[#A7F3D0]" />
                Quick Exploration Grid
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Explore Uzbekistan MBBS Hubs, Tools &amp; Admissions Portals
              </h3>
              <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                Access in-depth university profiles, budget calculators, city guides, and official regulatory frameworks.
              </p>
            </div>

            <Link
              to="/compare-universities"
              className="inline-flex items-center gap-2 self-start lg:self-auto px-4 py-2.5 rounded-xl bg-white text-[#0B2C5A] hover:bg-[#ECFDF5] font-extrabold text-xs transition-all shadow-md shrink-0"
            >
              <span>Compare All Universities</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: "Featured University",
                icon: GraduationCap,
                cardBg: "bg-linear-to-b from-[#0A7866]/35 to-white/10 border-[#A7F3D0]/25",
                iconStyle: "bg-[#A7F3D0]/20 border-[#A7F3D0]/35 text-[#A7F3D0]",
                links: [
                  { label: "IUTS Tashkent Complete Guide", to: "/universities/international-university-of-turkic-states-uzbekistan", highlight: true },
                  { label: "MBBS in Uzbekistan Fees 2027", to: "/uzbekistan-mbbs-fees" },
                  { label: "NEET & Eligibility Criteria", to: "/uzbekistan-mbbs-eligibility" },
                  { label: "NMC FMGL 2021 Checklist", to: "/nmc-guidelines-for-mbbs-abroad" }
                ]
              },
              {
                title: "Interactive Tools",
                icon: Calculator,
                cardBg: "bg-linear-to-b from-[#0B63A8]/35 to-white/10 border-[#93C5FD]/25",
                iconStyle: "bg-[#93C5FD]/20 border-[#93C5FD]/35 text-[#BAE6FD]",
                links: [
                  { label: "6-Year MBBS Fee Calculator (INR)", to: "/mbbs-fee-calculator" },
                  { label: "NEET Eligibility Predictor", to: "/mbbs-eligibility" },
                  { label: "Compare Medical Universities", to: "/compare-universities" },
                  { label: "Document Checklist Tracker", to: "/document-checklist" }
                ]
              },
              {
                title: "City Guides",
                icon: MapPin,
                cardBg: "bg-linear-to-b from-[#B8441E]/35 to-white/10 border-[#FDBA74]/25",
                iconStyle: "bg-[#FDBA74]/20 border-[#FDBA74]/35 text-[#FED7AA]",
                links: [
                  { label: "Study MBBS in Tashkent", to: "/study-mbbs-in-tashkent" },
                  { label: "Study MBBS in Samarkand", to: "/study-mbbs-in-samarkand" },
                  { label: "Study MBBS in Bukhara", to: "/study-mbbs-in-bukhara" },
                  { label: "Study MBBS in Andijan", to: "/study-mbbs-in-andijan" }
                ]
              },
              {
                title: "Guidelines & Visa",
                icon: ShieldCheck,
                cardBg: "bg-linear-to-b from-[#6B4C2C]/35 to-white/10 border-[#D8CBB8]/30",
                iconStyle: "bg-[#FDE68A]/20 border-[#FDE68A]/35 text-[#FDE68A]",
                links: [
                  { label: "NMC FMGL 2021 Rules", to: "/nmc-guidelines-for-mbbs-abroad" },
                  { label: "Uzbekistan Student Visa Guide", to: "/uzbekistan-student-visa" },
                  { label: "9-Step Admission Procedure", to: "/mbbs-admission-uzbekistan" },
                  { label: "Govt vs Private Universities", to: "/government-vs-private-medical-universities-uzbekistan" }
                ]
              }
            ].map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className={`backdrop-blur-xs p-4 sm:p-5 rounded-2xl border flex flex-col space-y-3.5 ${group.cardBg}`}
                >
                  <div className="flex items-center gap-2.5 pb-2.5 border-b border-white/15">
                    <div className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${group.iconStyle}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="font-extrabold text-white text-sm tracking-tight">{group.title}</h4>
                  </div>

                  <ul className="space-y-1.5 text-xs">
                    {group.links.map((item) => (
                      <li key={item.label}>
                        <Link
                          to={item.to}
                          className={`group flex items-center justify-between gap-2 px-3 py-2 rounded-xl transition-all ${
                            item.highlight
                              ? "bg-white/15 text-white font-bold border border-white/25 hover:bg-white/25"
                              : "text-white/90 hover:text-white hover:bg-white/12 font-medium"
                          }`}
                        >
                          <span className="leading-snug">{item.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-white/80 shrink-0 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          </div>
        </div>
      </section>
    </div>
  );
}
