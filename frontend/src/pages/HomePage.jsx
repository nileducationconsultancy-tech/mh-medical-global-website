import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  AlertTriangle,
  Landmark,
  CheckCircle2,
  FileText,
  Plane,
  Home,
  Utensils,
  MapPin,
  Phone,
  Mail,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ExternalLink,
  Scale,
  BookOpen,
  Calendar
} from "lucide-react";
import SEOHead from "../components/common/SEOHead";
import { HeroBanner } from "../components/home/HeroBanner";
import { HeroQuickForm } from "../components/home/HeroQuickForm";
import { FounderSection } from "../components/home/FounderSection";
import {
  universitiesData,
  USD_TO_INR_RATE,
  EXCHANGE_RATE_DATE,
  get6YearCompletePackageUSD,
  get6YearCompletePackageINR,
  formatLakhs
} from "../data/universitiesData";
import { siteConfig } from "../config/site";
import { track } from "../utils/analytics";

const iutsUni = universitiesData.find((u) => u.id === "international-university-of-turkic-states");

const quickFactsRows = [
  { label: "University Name", value: "International University of Turkic States (IUTS) — Turkiy davlatlar xalqaro universiteti" },
  { label: "Founded", value: "January 24, 2025 (Presidential Decree No. PQ-24)" },
  { label: "Institution Type", value: "Non-Governmental International University (not a government university)" },
  { label: "Academic Partner", value: "Hacettepe University (Ankara, Türkiye) & Council of Higher Education of Türkiye (YÖK)" },
  { label: "Degree Offered", value: "General Medicine (Davolash Ishi / MD Physician, MBBS equivalent)" },
  { label: "Course Duration", value: "6 Years (54 months academic/clinical study + 12 months mandatory internship)" },
  { label: "Medium of Instruction", value: "English, Turkish & Uzbek (listed on iuts.org.uz/eng; confirm English cohort in writing)" },
  { label: "Indicative Annual Tuition", value: "$3,800 USD/year (~₹3.21 Lakhs/year at ₹84.50/USD) — confirm via official invoice" },
  { label: "Location", value: "Uchtepa District, Kichik halqa yo'li 3/3A, Tashkent, Uzbekistan" },
  { label: "WDOMS / FAIMER / ECFMG", value: "Pending independent confirmation for IUTS standalone listing; verify directly on WDOMS before applying" },
  { label: "Last Verified", value: "December 22, 2026 (Official site: iuts.org.uz/eng)" }
];

const iutsYearlyFees = [
  { year: "Year 1", tuitionUSD: 3800, hostelUSD: 700, messUSD: 1100, insuranceVisaUSD: 330, oneTimeUSD: 1100 },
  { year: "Year 2", tuitionUSD: 3800, hostelUSD: 700, messUSD: 1100, insuranceVisaUSD: 330, oneTimeUSD: 0 },
  { year: "Year 3", tuitionUSD: 3800, hostelUSD: 700, messUSD: 1100, insuranceVisaUSD: 330, oneTimeUSD: 0 },
  { year: "Year 4", tuitionUSD: 3800, hostelUSD: 700, messUSD: 1100, insuranceVisaUSD: 330, oneTimeUSD: 0 },
  { year: "Year 5", tuitionUSD: 3800, hostelUSD: 700, messUSD: 1100, insuranceVisaUSD: 330, oneTimeUSD: 0 },
  { year: "Year 6 (Internship)", tuitionUSD: 3800, hostelUSD: 700, messUSD: 1100, insuranceVisaUSD: 330, oneTimeUSD: 0 }
];

const homeFaqs = [
  {
    q: "Is IUTS Tashkent a government or non-governmental university?",
    a: "IUTS (International University of Turkic States) is a non-governmental international university in Tashkent established under Presidential Decree PQ-24 (January 2025) in partnership with Türkiye's Council of Higher Education (YÖK). It should not be confused with Uzbekistan's state-run government medical academies."
  },
  {
    q: "What is the medium of instruction at IUTS Uzbekistan?",
    a: "According to the official IUTS website (iuts.org.uz/eng), the university lists English, Turkish, and Uzbek as languages of instruction. Indian applicants should obtain written confirmation from IUTS that their entire 54-month medical coursework and 12-month internship will be taught and examined in English, as required by NMC FMGL 2021."
  },
  {
    q: "What is the indicative total 6-year cost of studying medicine at IUTS?",
    a: "Based on indicative estimates ($3,800 USD/year tuition, $700/year hostel, $1,100/year Indian mess, $330/year insurance and visa renewal, plus $1,100 one-time first-year registration), the total 6-year package is approximately $36,680 USD (~₹30.99 Lakhs at ₹84.50/USD). Always confirm the official 2027 rectorate fee invoice before paying."
  },
  {
    q: "What did the NMC alert of 1 April 2026 highlight for Uzbekistan?",
    a: "On 1 April 2026, the National Medical Commission (NMC) cautioned Indian students about over-admissions, non-English instruction, inadequate clinical training, and unauthorized franchise/offshore setups in some foreign institutions. Students must verify FMGL 2021 rules—NEET qualification, 54+12 months at the same institution, English medium, and local licensure—before admission."
  },
  {
    q: "Is IUTS listed in WDOMS, FAIMER, or ECFMG?",
    a: "Because IUTS was established in January 2025, standalone WDOMS, FAIMER, and ECFMG directory status for IUTS itself is pending independent confirmation (distinct from its Turkish partner Hacettepe University). We recommend checking the live WDOMS portal directly before submitting tuition."
  },
  {
    q: "Does MH Global Medical guarantee FMGE or NExT passing?",
    a: "No. Neither MH Global Medical nor any university can promise licensing or FMGE/NExT exam outcomes. Clearing NExT/FMGE depends on the student's academic preparation and fulfilling all statutory NMC FMGL 2021 eligibility rules."
  }
];

export function HomePage({ onOpenLeadModal }) {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const inr = (usd) => `₹${Math.round(usd * USD_TO_INR_RATE).toLocaleString("en-IN")}`;
  const comparedUniversities = universitiesData.slice(0, 5);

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
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": siteConfig.siteUrl
        }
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
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.a
        }
      }))
    }
  ];

  return (
    <div className="bg-[#F3F7FC] text-slate-800 font-sans pb-16">
      <SEOHead
        title="MBBS in Uzbekistan 2027 | IUTS Tashkent Admission Guide"
        description="Complete 2027 guide to studying medicine at IUTS (International University of Turkic States), Tashkent, Uzbekistan. Check Hacettepe partnership, fees in USD & INR, NEET & NMC FMGL 2021 rules."
        canonicalUrl={siteConfig.siteUrl}
        schema={homeSchema}
      />

      {/* 1. HERO SECTION */}
      <HeroBanner onOpenLeadModal={onOpenLeadModal} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-18 pt-10 sm:pt-14">
        {/* 2. QUICK FACTS TABLE */}
        <section id="quick-facts" className="bg-white rounded-3xl p-6 sm:p-10 border border-[#D9E2EC] shadow-xs scroll-mt-24">
          <div className="space-y-3 mb-6">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#0B2C5A] bg-[#EBF3FA] px-3 py-1 rounded-full border border-[#D9E2EC]">
              Quick Facts • Last Verified Dec 22, 2026
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2C5A]">
              What Are the Key Facts About IUTS Tashkent?
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
              The International University of Turkic States (IUTS) is a non-governmental international university in Tashkent established on January 24, 2025 under Presidential Decree PQ-24. It collaborates with Türkiye&apos;s Council of Higher Education (YÖK) and Hacettepe University, offering a 6-year General Medicine pathway.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#D9E2EC]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <tbody className="divide-y divide-[#D9E2EC]">
                {quickFactsRows.map((row, idx) => (
                  <tr key={row.label} className={idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFD]"}>
                    <th scope="row" className="py-3.5 px-4 sm:px-6 font-bold text-[#0B2C5A] w-1/3 align-top">
                      {row.label}
                    </th>
                    <td className="py-3.5 px-4 sm:px-6 text-slate-700">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. WHY IUTS & HACETTEPE UNIVERSITY PARTNERSHIP */}
        <section id="why-iuts" className="bg-white rounded-3xl p-6 sm:p-10 border border-[#D9E2EC] shadow-xs scroll-mt-24">
          <div className="space-y-3 mb-8">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#B48811] bg-[#FBF6E8] px-3 py-1 rounded-full border border-[#C59B27]/40">
              Academic Collaboration
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2C5A]">
              Why Choose IUTS Uzbekistan &amp; What Is the Hacettepe University Partnership?
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
              IUTS was created through bilateral cooperation between Uzbekistan and Türkiye under the Organization of Turkic States framework. Its medical curriculum is benchmarked with Hacettepe University (Ankara)—one of Türkiye&apos;s most respected public research and medical universities—alongside ITU, METU, and Ege University for technical and health sciences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-[#F3F7FC] border border-[#D9E2EC] space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#0B2C5A] text-white flex items-center justify-center">
                <Landmark className="w-5 h-5 text-[#E5B94C]" />
              </div>
              <h3 className="text-lg font-extrabold text-[#0B2C5A]">Hacettepe &amp; YÖK Benchmarking</h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Curriculum design and faculty coordination draw on Hacettepe University standards under YÖK guidance, bringing structured preclinical and clinical syllabi to Tashkent.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F3F7FC] border border-[#D9E2EC] space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#0B2C5A] text-white flex items-center justify-center">
                <Building2Icon />
              </div>
              <h3 className="text-lg font-extrabold text-[#0B2C5A]">Tashkent Capital Location</h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Located in Tashkent&apos;s Uchtepa District, students benefit from urban transit, Indian grocery access, and direct ~3.5-hour flights from New Delhi (DEL to TAS).
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F3F7FC] border border-[#D9E2EC] space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#D50032] text-white flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold text-[#0B2C5A]">Transparent Documentation</h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Official site{" "}
                <a href="https://iuts.org.uz/eng" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-[#0B2C5A]">
                  iuts.org.uz/eng
                </a>{" "}
                lists English, Turkish, and Uzbek. We help applicants obtain written confirmation of English-medium instruction and direct university invoices.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#D9E2EC]">
            <p className="text-xs text-slate-600">
              Want the complete curriculum, clinical training, and FAQ for IUTS?
            </p>
            <Link
              to="/universities/international-university-of-turkic-states-uzbekistan"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#D50032] hover:text-[#B00029]"
            >
              <span>Explore Full IUTS Tashkent Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* 4. IMPORTANT CHECKS BEFORE APPLYING */}
        <section id="nmc-checks" className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-[#D50032]/25 shadow-xs scroll-mt-24">
          <div className="space-y-3 mb-6">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#D50032] bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
              <AlertTriangle className="w-3.5 h-3.5" />
              Mandatory Regulatory Due Diligence
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2C5A]">
              What Must Indian Students Check Before Applying (NEET, FMGL 2021 &amp; NMC Alert of 1 April 2026)?
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
              Before paying any fee to any foreign medical university, Indian students must verify compliance with the National Medical Commission (NMC) FMGL Regulations 2021 and review the NMC public alert issued on 1 April 2026 regarding Uzbekistan. Failing even one FMGL rule can disqualify a graduate from appearing in FMGE/NExT in India.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-[#F8FAFD] border border-[#D9E2EC] space-y-2">
              <h3 className="text-base font-extrabold text-[#0B2C5A]">1. NEET-UG Qualification</h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Qualifying NEET-UG is mandatory for all Indian citizens pursuing MBBS abroad (score valid for 3 years for admission). Without a valid NEET-UG qualification, you cannot practice in India.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#F8FAFD] border border-[#D9E2EC] space-y-2">
              <h3 className="text-base font-extrabold text-[#0B2C5A]">2. NMC FMGL Regulations 2021</h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Requires at least <strong>54 months</strong> of coursework + <strong>12 months</strong> internship at the <em>same</em> foreign institution, entire instruction &amp; exams in <strong>English</strong>, and local medical licensure in the host country.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-2">
              <h3 className="text-base font-extrabold text-[#D50032]">3. NMC Alert (1 April 2026)</h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Following inputs from the Indian Embassy in Tashkent, the NMC warned against over-admissions, non-English teaching, weak clinical exposure, and unauthorized franchise setups. Verify WDOMS listing and English-medium proof independently.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs">
            <Link to="/nmc-guidelines-for-mbbs-abroad" className="font-bold text-[#0B2C5A] underline hover:text-[#D50032]">
              Read Complete NMC &amp; FMGL 2021 Checklist →
            </Link>
            <a
              href="https://www.nmc.org.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-slate-600 hover:text-[#0B2C5A]"
            >
              <span>Official NMC Portal (nmc.org.in)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>

        {/* 5. FEES: YEAR-BY-YEAR TABLE IN USD AND INR */}
        <section id="iuts-fees" className="bg-white rounded-3xl p-6 sm:p-10 border border-[#D9E2EC] shadow-xs scroll-mt-24">
          <div className="space-y-3 mb-6">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#0B2C5A] bg-[#EBF3FA] px-3 py-1 rounded-full border border-[#D9E2EC]">
              2027 Indicative Budget • 1 USD = ₹{USD_TO_INR_RATE.toFixed(2)} ({EXCHANGE_RATE_DATE})
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2C5A]">
              What Are the Year-by-Year IUTS Fees in USD and INR?
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
              The indicative 6-year total cost for studying medicine at IUTS Tashkent is <strong>$36,680 USD (~₹30.99 Lakhs)</strong>, covering tuition ($3,800/year), hostel ($700/year), Indian mess ($1,100/year), medical insurance &amp; visa renewal ($330/year), and first-year one-time charges ($1,100). Exact 2027 fees must be confirmed on the official university invoice before payment.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#D9E2EC]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0B2C5A] text-white">
                  <th className="py-3.5 px-4 font-bold">Year</th>
                  <th className="py-3.5 px-4 font-bold">Tuition (USD)</th>
                  <th className="py-3.5 px-4 font-bold">Hostel (USD)</th>
                  <th className="py-3.5 px-4 font-bold">Indian Mess (USD)</th>
                  <th className="py-3.5 px-4 font-bold">Insurance &amp; Visa</th>
                  <th className="py-3.5 px-4 font-bold">One-Time</th>
                  <th className="py-3.5 px-4 font-bold">Total (USD)</th>
                  <th className="py-3.5 px-4 font-bold">Approx. INR</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D9E2EC]">
                {iutsYearlyFees.map((row, idx) => {
                  const rowTotal = row.tuitionUSD + row.hostelUSD + row.messUSD + row.insuranceVisaUSD + row.oneTimeUSD;
                  return (
                    <tr key={row.year} className={idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFD]"}>
                      <td className="py-3 px-4 font-bold text-[#0B2C5A]">{row.year}</td>
                      <td className="py-3 px-4">${row.tuitionUSD.toLocaleString()}</td>
                      <td className="py-3 px-4">${row.hostelUSD.toLocaleString()}</td>
                      <td className="py-3 px-4">${row.messUSD.toLocaleString()}</td>
                      <td className="py-3 px-4">${row.insuranceVisaUSD.toLocaleString()}</td>
                      <td className="py-3 px-4">${row.oneTimeUSD.toLocaleString()}</td>
                      <td className="py-3 px-4 font-bold text-[#0B2C5A]">${rowTotal.toLocaleString()}</td>
                      <td className="py-3 px-4 font-semibold text-slate-700">{inr(rowTotal)}</td>
                    </tr>
                  );
                })}
                <tr className="bg-[#EBF3FA] font-extrabold text-[#0B2C5A]">
                  <td className="py-3.5 px-4">6-Year Total (Indicative)</td>
                  <td className="py-3.5 px-4">$22,800</td>
                  <td className="py-3.5 px-4">$4,200</td>
                  <td className="py-3.5 px-4">$6,600</td>
                  <td className="py-3.5 px-4">$1,980</td>
                  <td className="py-3.5 px-4">$1,100</td>
                  <td className="py-3.5 px-4 text-[#D50032]">$36,680</td>
                  <td className="py-3.5 px-4 text-[#D50032]">{inr(36680)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-600">
              One-time first-year charges ($1,100) cover admission processing, registration, medical checkup, and local documentation. Airfare and personal expenses are extra.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/mbbs-fee-calculator" className="px-4 py-2 rounded-xl bg-[#0B2C5A] text-white text-xs font-bold hover:bg-[#154586]">
                Open Interactive Fee Calculator
              </Link>
              <Link to="/uzbekistan-mbbs-fees" className="px-4 py-2 rounded-xl bg-[#F3F7FC] text-[#0B2C5A] border border-[#D9E2EC] text-xs font-bold hover:bg-[#EBF3FA]">
                Full Uzbekistan Fees Guide
              </Link>
            </div>
          </div>
        </section>

        {/* 6. ELIGIBILITY, ADMISSION STEPS, DOCUMENTS & VISA */}
        <section id="eligibility-admission" className="bg-white rounded-3xl p-6 sm:p-10 border border-[#D9E2EC] shadow-xs scroll-mt-24">
          <div className="space-y-3 mb-8">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#0B2C5A] bg-[#EBF3FA] px-3 py-1 rounded-full border border-[#D9E2EC]">
              2027 Admission Pathway
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2C5A]">
              What Are the Eligibility Criteria, Admission Steps, Documents &amp; Visa Rules?
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
              Indian applicants need at least 50% in Class 12 PCB (40% for reserved categories), a minimum age of 17 years by December 31 of the admission year, and a qualifying NEET-UG score. Admissions are merit-based with no donation, followed by university invitation letter, Uzbekistan student visa, and arrival registration.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#F8FAFD] border border-[#D9E2EC] space-y-4">
              <h3 className="text-lg font-extrabold text-[#0B2C5A] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#D50032]" />
                Eligibility &amp; Required Documents
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                <li>• <strong>Academic:</strong> 10+2 with Physics, Chemistry, Biology (50% General/EWS; 40% SC/ST/OBC) + English.</li>
                <li>• <strong>NEET-UG:</strong> Valid qualifying NEET-UG scorecard (valid 3 years for abroad admission).</li>
                <li>• <strong>Documents:</strong> Valid passport (18+ months validity), 10th &amp; 12th marksheets, NEET scorecard, birth certificate, medical fitness &amp; HIV-negative certificate, passport photos.</li>
              </ul>
              <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold">
                <Link to="/mbbs-eligibility" className="text-[#D50032] underline">Check Eligibility Tool →</Link>
                <Link to="/document-checklist" className="text-[#0B2C5A] underline">Document Checklist →</Link>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#F8FAFD] border border-[#D9E2EC] space-y-4">
              <h3 className="text-lg font-extrabold text-[#0B2C5A] flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#0B2C5A]" />
                Admission &amp; Student Visa Steps
              </h3>
              <ol className="space-y-2 text-xs sm:text-sm text-slate-700 list-decimal list-inside">
                <li>Submit application, 10+2 marksheets, passport, and NEET scorecard for eligibility review.</li>
                <li>Receive official Offer / Admission Letter and verify English-medium terms &amp; fee invoice.</li>
                <li>University applies for Ministry of Foreign Affairs (MFA) Visa Teletex approval in Uzbekistan.</li>
                <li>Apply for student visa at the Embassy of Uzbekistan in New Delhi and book DEL–TAS flight.</li>
              </ol>
              <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold">
                <Link to="/mbbs-admission-uzbekistan" className="text-[#0B2C5A] underline">Admission Process Guide →</Link>
                <Link to="/uzbekistan-student-visa" className="text-[#0B2C5A] underline">Uzbekistan Visa Guide →</Link>
              </div>
            </div>
          </div>
        </section>

        {/* 7. HOSTEL, FOOD, SAFETY & TRAVEL */}
        <section id="hostel-travel" className="bg-white rounded-3xl p-6 sm:p-10 border border-[#D9E2EC] shadow-xs scroll-mt-24">
          <div className="space-y-3 mb-8">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#0B2C5A] bg-[#EBF3FA] px-3 py-1 rounded-full border border-[#D9E2EC]">
              Student Life in Tashkent
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2C5A]">
              How Are Hostel, Indian Food, Safety &amp; Travel in Tashkent?
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
              Tashkent is one of Central Asia&apos;s safest, cleanest capital cities with a metro network, central-heated student hostels, and accessible Indian mess facilities. Direct flights from New Delhi to Tashkent take approximately 3.5 hours, making travel convenient for both students and visiting parents.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-5 rounded-2xl bg-[#F3F7FC] border border-[#D9E2EC] space-y-2">
              <Home className="w-6 h-6 text-[#0B2C5A]" />
              <h3 className="text-base font-extrabold text-[#0B2C5A]">Hostel Accommodation</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Separate boys&apos; and girls&apos; hostels with 2–3 seater furnished rooms, central heating for winter, Wi-Fi, and CCTV/security.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#F3F7FC] border border-[#D9E2EC] space-y-2">
              <Utensils className="w-6 h-6 text-[#D50032]" />
              <h3 className="text-base font-extrabold text-[#0B2C5A]">Indian Mess &amp; Food</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                North and South Indian vegetarian and halal non-vegetarian meal options available (~$1,100 USD/year).
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#F3F7FC] border border-[#D9E2EC] space-y-2">
              <ShieldCheck className="w-6 h-6 text-emerald-700" />
              <h3 className="text-base font-extrabold text-[#0B2C5A]">Campus &amp; City Safety</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Tashkent has low street crime, 24/7 hostel wardens, and local Indian student coordination support.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#F3F7FC] border border-[#D9E2EC] space-y-2">
              <Plane className="w-6 h-6 text-[#0B2C5A]" />
              <h3 className="text-base font-extrabold text-[#0B2C5A]">Direct Flight Travel</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                ~3.5-hour direct flights between New Delhi (DEL) and Tashkent (TAS) via Uzbekistan Airways and IndiGo.
              </p>
            </div>
          </div>
        </section>

        {/* 8. COMPARISON WITH OTHER UZBEK UNIVERSITIES */}
        <section id="university-comparison" className="bg-white rounded-3xl p-6 sm:p-10 border border-[#D9E2EC] shadow-xs scroll-mt-24">
          <div className="space-y-3 mb-6">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#0B2C5A] bg-[#EBF3FA] px-3 py-1 rounded-full border border-[#D9E2EC]">
              <Scale className="w-3.5 h-3.5" />
              Objective Comparison
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2C5A]">
              How Does IUTS Compare With Other Medical Universities in Uzbekistan?
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
              IUTS is a newly established (2025) non-governmental international university with Hacettepe University collaboration, whereas Tashkent Medical Academy (1919), Samarkand State Medical University (1930), and Bukhara State Medical Institute (1990) are long-standing government universities. Compare institutional type, city, annual tuition, and 6-year total packages side by side below.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#D9E2EC]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0B2C5A] text-white">
                  <th className="py-3.5 px-4 font-bold">University</th>
                  <th className="py-3.5 px-4 font-bold">Type</th>
                  <th className="py-3.5 px-4 font-bold">Est.</th>
                  <th className="py-3.5 px-4 font-bold">City</th>
                  <th className="py-3.5 px-4 font-bold">Annual Tuition</th>
                  <th className="py-3.5 px-4 font-bold">6-Yr Package (INR)</th>
                  <th className="py-3.5 px-4 font-bold">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D9E2EC]">
                {comparedUniversities.map((u, idx) => {
                  const totalUSD = get6YearCompletePackageUSD(u);
                  const totalINR = get6YearCompletePackageINR(u);
                  const detailUrl =
                    u.id === "international-university-of-turkic-states"
                      ? "/universities/international-university-of-turkic-states-uzbekistan"
                      : `/universities/uzbekistan/${u.slug}`;
                  return (
                    <tr key={u.id} className={idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFD]"}>
                      <td className="py-3.5 px-4 font-bold text-[#0B2C5A]">{u.name}</td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${u.type === "Government" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-[#B48811]"}`}>
                          {u.type}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">{u.establishedYear}</td>
                      <td className="py-3.5 px-4">{u.city}</td>
                      <td className="py-3.5 px-4 font-semibold">${u.fees?.annualTuitionUSD?.toLocaleString()}</td>
                      <td className="py-3.5 px-4 font-bold text-[#0B2C5A]">
                        {formatLakhs(totalINR)} (${totalUSD.toLocaleString()})
                      </td>
                      <td className="py-3.5 px-4">
                        <Link to={detailUrl} className="text-[#D50032] font-bold hover:underline">
                          View →
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex flex-wrap gap-3 text-xs font-bold">
            <Link to="/compare-universities" className="px-4 py-2 rounded-xl bg-[#0B2C5A] text-white hover:bg-[#154586]">
              Compare Universities Side-by-Side
            </Link>
            <Link to="/government-vs-private-medical-universities-uzbekistan" className="px-4 py-2 rounded-xl bg-[#F3F7FC] text-[#0B2C5A] border border-[#D9E2EC] hover:bg-[#EBF3FA]">
              Uzbekistan vs Russia / Kazakhstan / Kyrgyzstan
            </Link>
            <Link to="/mbbs-in-uzbekistan" className="px-4 py-2 rounded-xl bg-[#F3F7FC] text-[#0B2C5A] border border-[#D9E2EC] hover:bg-[#EBF3FA]">
              MBBS in Uzbekistan 2027 Guide
            </Link>
          </div>
        </section>

        {/* 9. COUNSELOR PROFILES, OFFICE ADDRESSES, FAQ & ENQUIRY FORM */}
        <section id="counselor-contact-faq" className="space-y-10 scroll-mt-24">
          <FounderSection onOpenLeadModal={onOpenLeadModal} />

          {/* Office Addresses & Direct Enquiry Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#D9E2EC] shadow-xs space-y-6">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0B2C5A] bg-[#EBF3FA] px-3 py-1 rounded-full border border-[#D9E2EC]">
                  Verified Offices
                </span>
                <h2 className="text-2xl font-extrabold text-[#0B2C5A] mt-3">
                  Where Are Our Counseling Offices Located?
                </h2>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700">
                <div className="p-4 rounded-2xl bg-[#F8FAFD] border border-[#D9E2EC] space-y-1.5">
                  <p className="font-extrabold text-[#0B2C5A] flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#D50032]" />
                    {siteConfig.indiaOffice.name}
                  </p>
                  <p>{siteConfig.indiaOffice.fullAddress}</p>
                  <p className="text-xs text-slate-500">{siteConfig.indiaOffice.operatingHours}</p>
                </div>

                <div className="p-4 rounded-2xl bg-[#F8FAFD] border border-[#D9E2EC] space-y-1.5">
                  <p className="font-extrabold text-[#0B2C5A] flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#0B2C5A]" />
                    {siteConfig.uzbekistanOffice.name}
                  </p>
                  <p>{siteConfig.uzbekistanOffice.streetAddress}, {siteConfig.uzbekistanOffice.addressLocality} {siteConfig.uzbekistanOffice.postalCode}, Uzbekistan</p>
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <a href={`tel:${siteConfig.phone}`} className="inline-flex items-center gap-2 font-bold text-[#0B2C5A] hover:text-[#D50032]">
                    <Phone className="w-4 h-4 text-[#D50032]" />
                    <span>{siteConfig.phoneDisplay}</span>
                  </a>
                  <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2 font-bold text-[#0B2C5A] hover:text-[#D50032]">
                    <Mail className="w-4 h-4 text-[#0B2C5A]" />
                    <span>{siteConfig.email}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <HeroQuickForm onOpenLeadModal={onOpenLeadModal} />
            </div>
          </div>

          {/* FAQ Section */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#D9E2EC] shadow-xs">
            <div className="space-y-2 mb-6">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0B2C5A] bg-[#EBF3FA] px-3 py-1 rounded-full border border-[#D9E2EC]">
                Frequently Asked Questions
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2C5A]">
                Common Questions About IUTS Tashkent &amp; MBBS in Uzbekistan 2027
              </h2>
            </div>

            <div className="space-y-3">
              {homeFaqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.q} className="rounded-2xl border border-[#D9E2EC] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left bg-[#F8FAFD] hover:bg-[#EBF3FA]/60 transition-colors cursor-pointer"
                    >
                      <span className="font-bold text-sm sm:text-base text-[#0B2C5A]">{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#D50032] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#0B2C5A] shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="p-4 sm:p-5 bg-white text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-[#D9E2EC]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function Building2Icon() {
  return <Calendar className="w-5 h-5 text-[#E5B94C]" />;
}

export default HomePage;
