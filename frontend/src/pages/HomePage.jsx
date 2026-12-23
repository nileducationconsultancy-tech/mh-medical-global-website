import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Landmark,
  MapPin,
  Phone,
  Mail,
  Plus,
  Minus,
  ArrowRight,
  Sparkles,
  Clock,
  IndianRupee,
  BookOpen,
  ShieldCheck,
  Building2,
  ExternalLink,
  ClipboardCheck,
  FileText,
  MailCheck,
  Plane
} from "lucide-react";
import SEOHead from "../components/common/SEOHead";
import { HeroBanner } from "../components/home/HeroBanner";
import { HeroQuickForm } from "../components/home/HeroQuickForm";
import { FounderSection } from "../components/home/FounderSection";
import {
  universitiesData,
  USD_TO_INR_RATE,
  EXCHANGE_RATE_DATE
} from "../data/universitiesData";
import { siteConfig } from "../config/site";

const quickFactsGrid = [
  { label: "University", value: "International University of Turkic States (IUTS)" },
  { label: "Established", value: "January 24, 2025 (Presidential Decree PQ-24)" },
  { label: "Institution type", value: "Non-governmental international university" },
  { label: "Charter", value: "Presidential Decree PQ-24 (Uzbekistan)" },
  { label: "Course duration", value: "6 years — 54 months study + 12 months internship" },
  { label: "Location", value: "Uchtepa District, Tashkent, Uzbekistan" },
  { label: "Medium of instruction", value: "English, Turkish & Uzbek (per iuts.org.uz/eng)" },
  { label: "Indicative tuition", value: "$3,800 USD/year (~₹3.21L) — confirm via invoice" },
  { label: "WDOMS / FAIMER / ECFMG", value: "Pending independent confirmation for IUTS" },
  { label: "Last verified", value: "December 22, 2026 (iuts.org.uz/eng)" }
];

const iutsYearlyFees = [
  { year: "Year 1", tuitionUSD: 3800, hostelUSD: 700, messUSD: 1100, insuranceVisaUSD: 330, oneTimeUSD: 1100 },
  { year: "Year 2", tuitionUSD: 3800, hostelUSD: 700, messUSD: 1100, insuranceVisaUSD: 330, oneTimeUSD: 0 },
  { year: "Year 3", tuitionUSD: 3800, hostelUSD: 700, messUSD: 1100, insuranceVisaUSD: 330, oneTimeUSD: 0 },
  { year: "Year 4", tuitionUSD: 3800, hostelUSD: 700, messUSD: 1100, insuranceVisaUSD: 330, oneTimeUSD: 0 },
  { year: "Year 5", tuitionUSD: 3800, hostelUSD: 700, messUSD: 1100, insuranceVisaUSD: 330, oneTimeUSD: 0 },
  { year: "Year 6", tuitionUSD: 3800, hostelUSD: 700, messUSD: 1100, insuranceVisaUSD: 330, oneTimeUSD: 0 }
];

const admissionSteps = [
  {
    num: "01",
    tag: "Eligibility",
    title: "Check eligibility",
    desc: "Review Class 12 PCB marks (50% Gen / 40% Reserved), NEET-UG qualification, and 17+ age requirement.",
    icon: ClipboardCheck
  },
  {
    num: "02",
    tag: "Documentation",
    title: "Prepare documents",
    desc: "Passport, 10th & 12th marksheets, NEET scorecard, medical fitness & HIV certificates, and photographs.",
    icon: FileText
  },
  {
    num: "03",
    tag: "Admission",
    title: "Receive offer",
    desc: "Review the official IUTS admission letter, written English-cohort terms, and direct university fee invoice.",
    icon: MailCheck
  },
  {
    num: "04",
    tag: "Departure",
    title: "Visa & travel",
    desc: "Complete MFA teletex & student visa stamping in New Delhi and plan DEL–TAS arrival in Tashkent.",
    icon: Plane
  }
];

const studentLifeCards = [
  {
    title: "Accommodation",
    desc: "Furnished 2–3 seater hostels with heating and Wi-Fi",
    image: "/student-life/accommodation.jpg",
    alt: "Furnished student hostel room in Tashkent"
  },
  {
    title: "Food",
    desc: "Indian mess & vegetarian/halal meal guidance",
    image: "/student-life/food.jpg",
    alt: "Fresh Indian vegetarian and halal student meal"
  },
  {
    title: "Safety",
    desc: "24/7 campus security & Tashkent city support",
    image: "/student-life/safety.jpg",
    alt: "Modern university campus security and walkway in Tashkent"
  },
  {
    title: "Travel",
    desc: "~3.5-hr direct flights from New Delhi to Tashkent",
    image: "/student-life/travel.jpg",
    alt: "Direct flight travel between New Delhi and Tashkent"
  }
];

const homeFaqs = [
  {
    q: "Is IUTS a government or non-government university?",
    a: "IUTS (International University of Turkic States) is a non-governmental international university in Tashkent established under Presidential Decree PQ-24 (January 2025) in partnership with Türkiye's Council of Higher Education (YÖK). It is not a state-run government medical university."
  },
  {
    q: "What is the medium of instruction at IUTS?",
    a: "According to the official IUTS website (iuts.org.uz/eng), the university lists English, Turkish, and Uzbek as languages of instruction. Indian applicants should obtain written confirmation from IUTS that their entire 54-month coursework and 12-month internship are taught and examined in English, as required by NMC FMGL 2021."
  },
  {
    q: "What is the indicative total 6-year cost?",
    a: "Based on indicative estimates ($3,800 USD/year tuition, $700/year hostel, $1,100/year Indian mess, $330/year insurance and visa renewal, plus $1,100 one-time first-year charges), the total 6-year package is approximately $36,680 USD (~₹30.99 Lakhs at ₹84.50/USD). Confirm the official 2027 rectorate invoice before paying."
  },
  {
    q: "What should I verify about NMC / FMGL eligibility and the 1 April 2026 alert?",
    a: "Under NMC FMGL Regulations 2021 and the NMC public alert of 1 April 2026, you must qualify NEET-UG, complete 54+12 months at the same institution in English, obtain local licensure, and check WDOMS listing directly. Neither MH Global Medical nor any consultancy can guarantee FMGE or NExT outcomes."
  }
];

export function HomePage({ onOpenLeadModal }) {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const iutsOnlyList = universitiesData.filter((u) => u.id === "international-university-of-turkic-states");

  const homeSchema = [
    {
      "@type": "Organization",
      "@id": `${siteConfig.siteUrl}/#organization`,
      "name": siteConfig.brandName,
      "legalName": siteConfig.legalName,
      "url": siteConfig.siteUrl,
      "logo": `${siteConfig.siteUrl}/mh-medical-logo.png`,
      "telephone": siteConfig.phone,
      "email": siteConfig.email,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": siteConfig.indiaOffice.streetAddress,
        "addressLocality": siteConfig.indiaOffice.addressLocality,
        "addressRegion": siteConfig.indiaOffice.addressRegion,
        "postalCode": siteConfig.indiaOffice.postalCode,
        "addressCountry": siteConfig.indiaOffice.addressCountry
      }
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.siteUrl}/#website`,
      "url": siteConfig.siteUrl,
      "name": siteConfig.brandName,
      "description": "MBBS in Uzbekistan 2027 and IUTS Tashkent admission guide for Indian students.",
      "publisher": { "@id": `${siteConfig.siteUrl}/#organization` }
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteConfig.siteUrl}/#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": siteConfig.siteUrl }
      ]
    },
    {
      "@type": "Article",
      "@id": `${siteConfig.siteUrl}/#article`,
      "headline": "MBBS in Uzbekistan 2027 | IUTS Tashkent Admission Guide",
      "datePublished": "2026-10-01",
      "dateModified": "2026-12-22",
      "author": {
        "@type": "Person",
        "name": `${siteConfig.founder.name} ${siteConfig.founder.qualifications}`.trim()
      },
      "publisher": { "@id": `${siteConfig.siteUrl}/#organization` },
      "mainEntityOfPage": siteConfig.siteUrl
    },
    {
      "@type": "CollegeOrUniversity",
      "@id": `${siteConfig.siteUrl}/universities/international-university-of-turkic-states-uzbekistan/#college`,
      "name": "International University of Turkic States (IUTS)",
      "alternateName": "Turkiy davlatlar xalqaro universiteti (IUTS)",
      "url": "https://iuts.org.uz/eng",
      "foundingDate": "2025-01-24",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Kichik halqa yo'li street 3/3A, Uchtepa District",
        "addressLocality": "Tashkent",
        "addressCountry": "UZ"
      }
    },
    {
      "@type": "FAQPage",
      "@id": `${siteConfig.siteUrl}/#faq`,
      "mainEntity": homeFaqs.map((f) => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": { "@type": "Answer", "text": f.a }
      }))
    }
  ];

  return (
    <div className="bg-white text-[#111827] font-sans">
      <SEOHead
        title="MBBS in Uzbekistan 2027 | IUTS Tashkent Admission Guide"
        description="Complete 2027 guide to studying medicine at IUTS (International University of Turkic States), Tashkent, Uzbekistan. Check fees in USD & INR, NEET eligibility, and NMC FMGL 2021 rules."
        canonicalUrl={siteConfig.siteUrl}
        schema={homeSchema}
      />

      {/* 1. HERO SECTION (Kept Current) */}
      <HeroBanner onOpenLeadModal={onOpenLeadModal} />

      {/* SLOW RIGHT-TO-LEFT MARQUEE STAT STRIP */}
      <section className="bg-white border-b border-slate-200/80 overflow-hidden">
        <div className="py-9 sm:py-11">
          <div className="animate-marquee-slow items-center">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center divide-x divide-slate-200 shrink-0" aria-hidden={dup === 1}>
                <div className="px-10 sm:px-16 space-y-1 shrink-0">
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#111827] whitespace-nowrap">2025</p>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500 whitespace-nowrap">Established</p>
                </div>
                <div className="px-10 sm:px-16 space-y-1 shrink-0">
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#111827] whitespace-nowrap">6 YEARS</p>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500 whitespace-nowrap">Course Pathway</p>
                </div>
                <div className="px-10 sm:px-16 space-y-1 shrink-0">
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#111827] whitespace-nowrap">TASHKENT</p>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500 whitespace-nowrap">Capital City Campus</p>
                </div>
                <div className="px-10 sm:px-16 space-y-1 shrink-0">
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#057A55] whitespace-nowrap">2027 INTAKE</p>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500 whitespace-nowrap">Admissions Open</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. UNIVERSITY AT A GLANCE — ENGAGING BENTO KEY FACTS */}
      <section id="quick-facts" className="bg-[#F7FAF9] py-14 sm:py-18 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#057A55]">
              University at a Glance
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#111827] leading-tight">
              The key facts, <span className="text-[#057A55]">clearly explained.</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              The International University of Turkic States (IUTS) is a non-governmental international university in Tashkent established on January 24, 2025 under Presidential Decree PQ-24, offering a 6-year General Medicine pathway.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Featured Identity Card (4 cols) */}
            <div className="lg:col-span-4 rounded-3xl bg-[#0A7866] text-white p-7 flex flex-col justify-between space-y-6 shadow-sm">
              <div className="space-y-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 text-emerald-50 text-[11px] font-bold uppercase tracking-wider">
                  Non-Governmental
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                  International University of Turkic States (IUTS)
                </h3>
                <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                  Established on <strong>January 24, 2025</strong> under Presidential Decree No. PQ-24 in Tashkent, Uzbekistan.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/15">
                <div className="flex items-center gap-2.5 text-xs text-emerald-50">
                  <MapPin className="w-4 h-4 text-[#A7F3D0] shrink-0" />
                  <span>Uchtepa District, Tashkent, Uzbekistan</span>
                </div>
                <Link
                  to="/universities/international-university-of-turkic-states-uzbekistan"
                  className="w-full py-3 px-4 rounded-full bg-white text-[#046C4E] hover:bg-emerald-50 font-extrabold text-xs text-center transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <span>Explore Full IUTS Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right 2x3 Interactive Fact Cards (8 cols) */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div className="rounded-2xl p-5 bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white border border-[#CFE5DF] hover:shadow-md transition-all flex flex-col justify-between space-y-3">
                <div className="w-9 h-9 rounded-xl bg-white text-[#0A7866] flex items-center justify-center shadow-2xs">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#0A7866]">Course Duration</p>
                  <p className="text-base font-extrabold text-[#141A18]">6 Years Total</p>
                  <p className="text-xs text-[#4B5853]">54 months study + 12 months internship</p>
                </div>
              </div>

              <div className="rounded-2xl p-5 bg-linear-to-b from-[#FAEAE3] via-[#FDF6F2] to-white border border-[#F0D5C8] hover:shadow-md transition-all flex flex-col justify-between space-y-3">
                <div className="w-9 h-9 rounded-xl bg-white text-[#B8441E] flex items-center justify-center shadow-2xs">
                  <IndianRupee className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#B8441E]">Indicative Tuition</p>
                  <p className="text-base font-extrabold text-[#141A18]">$3,800 USD / yr</p>
                  <p className="text-xs text-[#4B5853]">~₹3.21L/yr — confirm via invoice</p>
                </div>
              </div>

              <div className="rounded-2xl p-5 bg-linear-to-b from-[#E5F0F9] via-[#F4F9FD] to-white border border-[#CFE0EE] hover:shadow-md transition-all flex flex-col justify-between space-y-3">
                <div className="w-9 h-9 rounded-xl bg-white text-[#0B63A8] flex items-center justify-center shadow-2xs">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#0B63A8]">Medium of Instruction</p>
                  <p className="text-base font-extrabold text-[#141A18]">English, Turkish &amp; Uzbek</p>
                  <p className="text-xs text-[#4B5853]">Per iuts.org.uz/eng; confirm in writing</p>
                </div>
              </div>

              <div className="rounded-2xl p-5 bg-white border border-[#E2E8E5] hover:shadow-md transition-all flex flex-col justify-between space-y-3">
                <div className="w-9 h-9 rounded-xl bg-[#E3F2EE] text-[#0A7866] flex items-center justify-center">
                  <Building2 className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#4B5853]">Institution Type</p>
                  <p className="text-base font-extrabold text-[#141A18]">Non-Governmental</p>
                  <p className="text-xs text-[#4B5853]">International university (Decree PQ-24)</p>
                </div>
              </div>

              <div className="rounded-2xl p-5 bg-[#EAE0D1] border border-[#D8CBB8] hover:shadow-md transition-all flex flex-col justify-between space-y-3">
                <div className="w-9 h-9 rounded-xl bg-white text-[#8C6239] flex items-center justify-center shadow-2xs">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#6B4C2C]">Campus Location</p>
                  <p className="text-base font-extrabold text-[#141A18]">Tashkent, Uzbekistan</p>
                  <p className="text-xs text-[#4B5853]">~3.5-hr direct flight from New Delhi</p>
                </div>
              </div>

              <div className="rounded-2xl p-5 bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white border border-[#CFE5DF] hover:shadow-md transition-all flex flex-col justify-between space-y-3">
                <div className="w-9 h-9 rounded-xl bg-white text-[#0A7866] flex items-center justify-center shadow-2xs">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#0A7866]">Degree &amp; Verification</p>
                  <p className="text-base font-extrabold text-[#141A18]">MD Physician</p>
                  <p className="text-xs text-[#4B5853]">Last verified Dec 22, 2026</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY IUTS IN TASHKENT */}
      <section id="why-iuts" className="bg-white py-10 sm:py-14 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2.5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#057A55]">
              IUTS Overview
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#111827] leading-tight">
              A clearer view of studying medicine at IUTS
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              IUTS was founded in Tashkent under Presidential Decree PQ-24 (January 2025) to deliver General Medicine (Davolash Ishi / MD Physician) with structured preclinical and clinical training.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl p-6 border border-[#CFE5DF] bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white space-y-2.5">
              <span className="text-xl font-extrabold text-[#0A7866] block">01</span>
              <h3 className="text-base font-extrabold text-[#141A18]">Academic framework</h3>
              <p className="text-xs sm:text-sm text-[#4B5853] leading-relaxed">
                6-year General Medicine (MD Physician) structure comprising 54 months of coursework and 12 months of internship.
              </p>
            </div>

            <div className="rounded-2xl p-6 border border-[#F0D5C8] bg-linear-to-b from-[#FAEAE3] via-[#FDF6F2] to-white space-y-2.5">
              <span className="text-xl font-extrabold text-[#B8441E] block">02</span>
              <h3 className="text-base font-extrabold text-[#141A18]">Tashkent location</h3>
              <p className="text-xs sm:text-sm text-[#4B5853] leading-relaxed">
                Campus in Tashkent&apos;s Uchtepa District with urban transit and ~3.5-hour direct flights from New Delhi (DEL–TAS).
              </p>
            </div>

            <div className="rounded-2xl p-6 border border-[#CFE0EE] bg-linear-to-b from-[#E5F0F9] via-[#F4F9FD] to-white space-y-2.5">
              <span className="text-xl font-extrabold text-[#0B63A8] block">03</span>
              <h3 className="text-base font-extrabold text-[#141A18]">Written confirmation</h3>
              <p className="text-xs sm:text-sm text-[#4B5853] leading-relaxed">
                Official site{" "}
                <a href="https://iuts.org.uz/eng" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-[#0A7866]">
                  iuts.org.uz/eng
                </a>{" "}
                lists English, Turkish, and Uzbek. Always confirm English-medium terms and fees in writing before paying.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BEFORE YOU APPLY — REGULATORY CALLOUT STRIP */}
      <section id="nmc-checks" className="bg-white py-6 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#FAF6EC] border border-[#E7DEC3] px-6 py-5 sm:px-8 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#B45309]">
                Before You Apply
              </p>
              <p className="text-sm sm:text-base font-extrabold text-[#111827]">
                Check NEET eligibility, FMGL 2021 requirements, and the NMC alert of 1 April 2026.
              </p>
            </div>
            <Link
              to="/nmc-guidelines-for-mbbs-abroad"
              className="text-xs font-extrabold uppercase tracking-wider text-[#B45309] hover:underline shrink-0"
            >
              Review Checklist →
            </Link>
          </div>
        </div>
      </section>

      {/* 5. TRANSPARENT COST PLANNING — 6-YEAR FEES */}
      <section id="iuts-fees" className="bg-[#F7FAF9] py-14 sm:py-18 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center max-w-3xl mx-auto space-y-2.5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0A7866]">
              Transparent Cost Planning
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#141A18] leading-tight">
              Understand the full 6-year budget
            </h2>
            <p className="text-sm sm:text-base text-[#4B5853] leading-relaxed">
              Separate recurring annual expenses from one-time charges (1 USD = ₹{USD_TO_INR_RATE.toFixed(2)}, {EXCHANGE_RATE_DATE}). All estimates are indicative and subject to official university invoices.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[580px] text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#057A55] text-white text-[11px] uppercase tracking-wider">
                  <th className="py-3.5 px-4 sm:px-6 font-bold">Year</th>
                  <th className="py-3.5 px-4 font-bold">Tuition</th>
                  <th className="py-3.5 px-4 font-bold">Hostel</th>
                  <th className="py-3.5 px-4 font-bold">Indian Mess</th>
                  <th className="py-3.5 px-4 font-bold">Insurance + Visa</th>
                  <th className="py-3.5 px-4 font-bold">One-Time</th>
                  <th className="py-3.5 px-4 sm:px-6 font-bold">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {iutsYearlyFees.map((row, idx) => {
                  const rowTotal = row.tuitionUSD + row.hostelUSD + row.messUSD + row.insuranceVisaUSD + row.oneTimeUSD;
                  return (
                    <tr key={row.year} className={idx % 2 === 0 ? "bg-[#F8FAF8]" : "bg-white"}>
                      <td className="py-3.5 px-4 sm:px-6 font-bold text-[#111827]">{row.year}</td>
                      <td className="py-3.5 px-4 text-slate-700">${row.tuitionUSD.toLocaleString()}</td>
                      <td className="py-3.5 px-4 text-slate-700">${row.hostelUSD.toLocaleString()}</td>
                      <td className="py-3.5 px-4 text-slate-700">${row.messUSD.toLocaleString()}</td>
                      <td className="py-3.5 px-4 text-slate-700">${row.insuranceVisaUSD.toLocaleString()}</td>
                      <td className="py-3.5 px-4 text-slate-700">{row.oneTimeUSD ? `$${row.oneTimeUSD.toLocaleString()}` : "—"}</td>
                      <td className="py-3.5 px-4 sm:px-6 font-bold text-[#111827]">${rowTotal.toLocaleString()}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl bg-[#EBF5F0] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#057A55]">
              6-Year Indicative Total
            </span>
            <span className="text-sm sm:text-base font-extrabold text-[#057A55]">
              $36,680 / Approx. ₹30.99 lakh
            </span>
          </div>
        </div>
      </section>

      {/* 6. ADMISSION PATHWAY — ELIGIBILITY TO ARRIVAL */}
      <section id="eligibility-admission" className="bg-white py-10 sm:py-14 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-2.5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#057A55]">
              Admission Pathway
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#111827] leading-tight">
              From eligibility to arrival in Tashkent
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              A simple, sequential journey reduces uncertainty and helps students prepare documents, NEET records, and visa paperwork in the right order.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical timeline spine */}
            <div
              className="absolute left-4 sm:left-5 md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#057A55]/50 via-[#057A55]/30 to-[#057A55]/10"
              aria-hidden="true"
            />

            <div className="space-y-6 md:space-y-8">
              {admissionSteps.map((step, index) => {
                const Icon = step.icon;
                const isLeft = index % 2 === 0;
                const cardThemes = [
                  "border-[#CFE5DF] bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white",
                  "border-[#F0D5C8] bg-linear-to-b from-[#FAEAE3] via-[#FDF6F2] to-white",
                  "border-[#CFE0EE] bg-linear-to-b from-[#E5F0F9] via-[#F4F9FD] to-white",
                  "border-[#D8CBB8] bg-[#EAE0D1]"
                ];
                const accentThemes = [
                  "text-[#0A7866]",
                  "text-[#B8441E]",
                  "text-[#0B63A8]",
                  "text-[#8C6239]"
                ];
                const card = (
                  <div
                    className={`group rounded-2xl p-6 border hover:shadow-md transition-all duration-200 space-y-3 ${cardThemes[index % 4]}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[11px] font-extrabold uppercase tracking-wider ${accentThemes[index % 4]}`}
                      >
                        Step {step.num} · {step.tag}
                      </span>
                      <div
                        className={`w-9 h-9 rounded-xl bg-white flex items-center justify-center group-hover:bg-[#0A7866] group-hover:text-white transition-colors ${accentThemes[index % 4]}`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#141A18]">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-[#4B5853] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                );

                return (
                  <div key={step.num} className="relative md:grid md:grid-cols-2 md:gap-12 items-center">
                    {/* Center node on spine */}
                    <div className="absolute left-4 sm:left-5 -translate-x-1/2 md:left-1/2 top-6 md:top-1/2 md:-translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#057A55] text-white text-[11px] sm:text-xs font-extrabold flex items-center justify-center ring-4 ring-[#ECFDF5] shadow-sm">
                      {step.num}
                    </div>

                    {isLeft ? (
                      <>
                        <div className="pl-11 sm:pl-14 md:pl-0 md:pr-6">{card}</div>
                        <div className="hidden md:block" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <div className="hidden md:block" aria-hidden="true" />
                        <div className="pl-11 sm:pl-14 md:pl-6">{card}</div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 text-xs font-bold">
            <Link to="/mbbs-eligibility" className="px-4 py-2 rounded-full border border-slate-200 text-[#057A55] hover:bg-[#ECFDF5]">
              Check Eligibility Tool →
            </Link>
            <Link to="/document-checklist" className="px-4 py-2 rounded-full border border-slate-200 text-[#111827] hover:bg-[#F7FAF9]">
              Document Checklist →
            </Link>
            <Link to="/uzbekistan-student-visa" className="px-4 py-2 rounded-full border border-slate-200 text-[#111827] hover:bg-[#F7FAF9]">
              Student Visa Guide →
            </Link>
          </div>
        </div>
      </section>

      {/* 7. LIFE BEYOND THE CLASSROOM — HOSTEL, FOOD, SAFETY, TRAVEL */}
      <section id="hostel-travel" className="bg-[#F7FAF9] py-10 sm:py-14 scroll-mt-24 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="text-center max-w-3xl mx-auto space-y-2.5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0A7866]">
              Life Beyond the Classroom
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#141A18] leading-tight">
              Practical support for student life
            </h2>
            <p className="text-sm sm:text-base text-[#4B5853] leading-relaxed">
              Essential hostel, Indian food, campus safety, and direct Delhi–Tashkent flight details presented clearly without clutter.
            </p>
          </div>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="hidden sm:block absolute inset-y-0 left-0 w-16 bg-linear-to-r from-[#F7FAF9] to-transparent z-10 pointer-events-none" />
          <div className="hidden sm:block absolute inset-y-0 right-0 w-16 bg-linear-to-l from-[#F7FAF9] to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee-slow py-2">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="flex items-stretch gap-5 pr-5 shrink-0"
                aria-hidden={dup === 1}
              >
                {studentLifeCards.map((card, idx) => {
                  const cardThemes = [
                    "border-[#CFE5DF] bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white",
                    "border-[#F0D5C8] bg-linear-to-b from-[#FAEAE3] via-[#FDF6F2] to-white",
                    "border-[#CFE0EE] bg-linear-to-b from-[#E5F0F9] via-[#F4F9FD] to-white",
                    "border-[#D8CBB8] bg-[#EAE0D1]"
                  ];
                  return (
                    <div
                      key={`${dup}-${card.title}`}
                      className={`group w-[78vw] max-w-[300px] sm:w-[300px] shrink-0 rounded-2xl overflow-hidden border hover:shadow-md transition-all duration-200 flex flex-col ${cardThemes[idx % 4]}`}
                    >
                      <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-100">
                        <img
                          src={card.image}
                          alt={card.alt}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-5 space-y-2 flex-1">
                        <h3 className="text-base font-extrabold text-[#141A18]">{card.title}</h3>
                        <p className="text-xs sm:text-sm text-[#4B5853] leading-relaxed">
                          {card.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. OBJECTIVE COMPARISON */}
      <section id="university-comparison" className="bg-white py-10 sm:py-14 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-2.5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#057A55]">
              Objective Comparison
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#111827] leading-tight">
              Compare pathways with context, not hype
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              IUTS is a non-governmental international university established in 2025, distinct from Uzbekistan&apos;s state medical universities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {iutsOnlyList.map((u) => (
              <div
                key={u.id}
                className="rounded-2xl border border-[#CFE5DF] bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white p-6 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white text-[#0A7866] border border-[#CFE5DF] text-[11px] font-extrabold uppercase tracking-wider">
                      {u.type}
                    </span>
                    <span className="text-xs font-semibold text-[#4B5853]">Est. 2025</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-[#141A18] leading-snug">
                    {u.name}
                  </h3>

                  <dl className="divide-y divide-[#CFE5DF]/80 border-t border-b border-[#CFE5DF]/80 text-xs sm:text-sm">
                    <div className="py-3 flex items-center justify-between gap-4">
                      <dt className="text-[#4B5853] font-medium">Type</dt>
                      <dd className="font-bold text-[#141A18] text-right">{u.type}</dd>
                    </div>
                    <div className="py-3 flex items-center justify-between gap-4">
                      <dt className="text-[#4B5853] font-medium">City</dt>
                      <dd className="font-bold text-[#141A18] text-right">{u.city}</dd>
                    </div>
                    <div className="py-3 flex items-center justify-between gap-4">
                      <dt className="text-[#4B5853] font-medium">Annual Tuition</dt>
                      <dd className="font-extrabold text-[#0A7866] text-right">
                        ${u.fees?.annualTuitionUSD?.toLocaleString()} indicative
                      </dd>
                    </div>
                  </dl>
                </div>

                <Link
                  to="/universities/international-university-of-turkic-states-uzbekistan"
                  className="w-full py-3 px-5 rounded-full bg-[#0A7866] hover:bg-[#086152] text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  View IUTS guide <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}

            <div className="rounded-2xl border border-[#F0D5C8] bg-linear-to-b from-[#FAEAE3] via-[#FDF6F2] to-white p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-white text-[#B8441E] border border-[#F0D5C8] text-[11px] font-extrabold uppercase tracking-wider">
                    Government
                  </span>
                  <span className="text-xs font-semibold text-[#4B5853]">Benchmark</span>
                </div>

                <h3 className="text-lg sm:text-xl font-extrabold text-[#141A18] leading-snug">
                  State medical universities (benchmark)
                </h3>

                <dl className="divide-y divide-[#F0D5C8]/70 border-t border-b border-[#F0D5C8]/70 text-xs sm:text-sm">
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#4B5853] font-medium">Type</dt>
                    <dd className="font-bold text-[#141A18] text-right">Government</dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#4B5853] font-medium">City</dt>
                    <dd className="font-bold text-[#141A18] text-right">Uzbekistan</dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#4B5853] font-medium">Annual Tuition</dt>
                    <dd className="font-extrabold text-[#B8441E] text-right">$3,200–$3,900*</dd>
                  </div>
                </dl>
              </div>

              <Link
                to="/government-vs-private-medical-universities-uzbekistan"
                className="w-full py-3 px-5 rounded-full bg-[#B8441E] hover:bg-[#9A3412] text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
              >
                Compare official terms <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. LEADERSHIP, CONTACT + ENQUIRY, AND FAQ */}
      <section id="counselor-contact-faq" className="bg-[#F7FAF9] py-12 sm:py-18 space-y-16 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <FounderSection onOpenLeadModal={onOpenLeadModal} />

          {/* LET'S TALK + REQUEST A COUNSELLING CALL */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6 pt-2">
              <div className="space-y-2">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#057A55]">
                  Let&apos;s Talk
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                  Get guidance for your next step.
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Ask about eligibility, fees, documents, and the admission process. A counselor can help you understand what to verify.
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#057A55]">India Office</p>
                  <p className="font-semibold text-[#111827] mt-0.5">{siteConfig.indiaOffice.fullAddress}</p>
                </div>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#057A55]">Uzbekistan Support</p>
                  <p className="font-semibold text-[#111827] mt-0.5">
                    {siteConfig.uzbekistanOffice.streetAddress}, {siteConfig.uzbekistanOffice.addressLocality} {siteConfig.uzbekistanOffice.postalCode}, Uzbekistan
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#057A55]">Phone / WhatsApp</p>
                  <a href={`tel:${siteConfig.phone}`} className="font-bold text-[#111827] hover:text-[#057A55] mt-0.5 inline-block">
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#057A55]">Email</p>
                  <a href={`mailto:${siteConfig.email}`} className="font-bold text-[#111827] hover:text-[#057A55] mt-0.5 inline-block">
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <HeroQuickForm onOpenLeadModal={onOpenLeadModal} />
            </div>
          </div>

          {/* COMMON QUESTIONS — 2-COLUMN BALANCED FAQ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-4 border-t border-slate-100">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5 pt-4">
              <div className="space-y-2.5">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#057A55]">
                  Common Questions
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] leading-tight">
                  Answers before you enquire.
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Key facts on IUTS governance, English-medium verification, total 6-year budget, and NMC FMGL compliance.
                </p>
              </div>

              <div className="rounded-2xl bg-[#EAE0D1] border border-[#D8CBB8] p-5 space-y-3">
                <p className="text-sm font-extrabold text-[#111827]">
                  Still have specific questions?
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Speak directly with our counselling desk for written fee breakdowns and NEET eligibility checks.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenLeadModal?.()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#057A55] hover:bg-[#046C4E] text-white text-xs font-extrabold transition-colors cursor-pointer"
                >
                  Request a Call Back <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3 pt-4">
              {homeFaqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border transition-colors overflow-hidden ${
                      isOpen
                        ? "border-[#057A55]/35 bg-[#F7FAF9]"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <span className="font-bold text-xs sm:text-sm text-[#111827]">{faq.q}</span>
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#057A55] text-white"
                            : "bg-[#ECFDF5] text-[#057A55]"
                        }`}
                      >
                        {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 pt-3">
                        {faq.a}
                      </div>
                    )}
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

export default HomePage;
