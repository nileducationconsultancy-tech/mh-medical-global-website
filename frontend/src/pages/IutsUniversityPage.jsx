import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  MapPin,
  CheckCircle2,
  Users,
  BookOpen,
  ArrowRight,
  AlertCircle,
  Sparkles,
  ChevronDown,
  ChevronUp,
  HeartHandshake,
  GraduationCap,
  BadgeCheck,
  Globe2,
  Check,
  Send,
  MessageCircle,
  ShieldCheck,
  Phone,
  Landmark,
  Stethoscope,
  Clock,
  Calendar,
  User,
  CheckSquare
} from "lucide-react";
import SEOHead from "../components/common/SEOHead";
import { siteConfig } from "../config/site";
import { track } from "../utils/analytics";
import { submitToGoogleSheet } from "../services/googleSheetService";

export function IutsUniversityPage({ onOpenLeadModal }) {
  // 1. FAQ Accordion State (first open by default)
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // 2. High-converting Enquiry Form State (matching site-wide 5-field counselling form)
  const [formData, setFormData] = useState({
    studentName: "",
    whatsappNumber: "",
    neetStatus: "Qualified",
    preferredUniversity: "International University of Turkic States (IUTS), Tashkent",
    currentCity: "",
    consent: true
  });
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!formData.studentName.trim()) {
      setFormError("Please enter the student's full name.");
      return;
    }
    if (!formData.whatsappNumber.trim() || formData.whatsappNumber.replace(/\D/g, "").length < 10) {
      setFormError("Please enter a valid 10-digit WhatsApp / Mobile number.");
      return;
    }
    if (!formData.consent) {
      setFormError("Please provide your consent to receive admission details.");
      return;
    }

    setFormSubmitting(true);

    const leadPayload = {
      name: formData.studentName,
      phone: formData.whatsappNumber,
      whatsapp: formData.whatsappNumber,
      city: formData.currentCity,
      state: formData.currentCity,
      neetStatus: formData.neetStatus,
      preferredUniversity: formData.preferredUniversity,
      budget: "₹20L - ₹25L",
      source: "IUTS Uzbekistan Landing Page Dedicated Form",
      sourcePage: "/universities/international-university-of-turkic-states-uzbekistan",
      message: `Enquiry for ${formData.preferredUniversity}`
    };

    track("lead_form_submitted", {
      form_name: "IUTS Uzbekistan Landing Page Form",
      source_page: "/universities/international-university-of-turkic-states-uzbekistan",
      preferred_university: "International University of Turkic States (IUTS)",
      neet_status: formData.neetStatus
    });

    track("generate_lead", {
      value: "IUTS Admission",
      currency: "INR"
    });

    try {
      await submitToGoogleSheet(leadPayload);
      setFormSubmitting(false);
      setFormSubmitted(true);
    } catch (err) {
      console.error("[IUTS Lead Submission Error]", err);
      setFormSubmitting(false);
      setFormSubmitted(true); // Graceful fallback
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const canonicalUrl = `${siteConfig.siteUrl}/universities/international-university-of-turkic-states-uzbekistan`;

  // 12 FAQs matching prompt
  const faqs = [
    {
      q: "What is IUTS University in Uzbekistan?",
      a: "The International University of Turkic States (IUTS) — known in Uzbek as Turkiy davlatlar xalqaro universiteti — is an international higher education institution located in Tashkent, Uzbekistan. It was officially established pursuant to Presidential Decree No. PQ-24 signed on January 24, 2025 by President Shavkat Mirziyoyev, as part of a high-level strategic collaboration between Uzbekistan and Türkiye under the Council of Higher Education of Türkiye (YÖK). The university delivers dual-credential and internationally benchmarked curricula, including modern General Medicine (MBBS equivalent)."
    },
    {
      q: "Where is International University of Turkic States located?",
      a: "IUTS is situated in Tashkent, the capital city of Uzbekistan, in the Uchtepa District along Kichik halqa avtomobil yo'li street (3 and 3A). This prime metropolitan location provides students with advanced urban infrastructure, modern transit connectivity, safe residential environments, and convenient access to leading municipal clinical teaching hospitals."
    },
    {
      q: "Does IUTS offer MBBS for Indian students?",
      a: "Yes. IUTS offers an undergraduate General Medicine programme (Davolash ishi / MD Physician) structured as an undergraduate medical curriculum tailored for international students. The course curriculum is designed to adhere to internationally recognized standards and meets the prerequisites of Indian students planning to practice medicine globally or return to India."
    },
    {
      q: "What is the duration of the MBBS programme at IUTS?",
      a: "The General Medicine / MBBS equivalent program at IUTS is structured as a comprehensive 6-year course (consisting of 5 years of theoretical, laboratory, and preclinical medical training followed by a mandatory 1-year clinical rotational internship in university-affiliated teaching hospitals)."
    },
    {
      q: "What is the MBBS fee structure at IUTS?",
      a: "The estimated annual tuition fee at IUTS is approximately $3,500 to $4,200 USD per year (roughly ₹2.95 Lakhs to ₹3.55 Lakhs INR per year, depending on current exchange rates). Additional recurring living expenses include student hostel accommodation (~$600–$800/yr) and campus Indian mess food (~$1,000–$1,200/yr). Official fee notifications are published annually by the university rectorate. Please contact MH Global Medical for the latest official verified fee sheet."
    },
    {
      q: "Is IUTS recognised by NMC?",
      a: "No foreign university is 'NMC approved' in advance. Under the National Medical Commission (NMC) Foreign Medical Graduate Licentiate (FMGL) Regulations 2021 (and the NMC alert of 1 April 2026), Indian students must qualify NEET-UG, complete 54 months of coursework plus 12 months of internship at the same institution, study in English, and obtain local licensure. Students should also independently verify WDOMS/FAIMER listing for IUTS before enrolling."
    },
    {
      q: "Is NEET required for Indian students applying to IUTS?",
      a: "Yes. Qualifying NEET-UG is a mandatory statutory requirement established by the National Medical Commission (NMC) and the Ministry of Health and Family Welfare, Government of India, for all Indian citizens desiring to pursue undergraduate medical education abroad. Your NEET scorecard is valid for 3 years for foreign admissions."
    },
    {
      q: "What is the eligibility for MBBS admission at IUTS?",
      a: "Applicants must: (1) Have completed 10+2 with Physics, Chemistry, and Biology with minimum 50% aggregate marks (40% for reserved SC/ST/OBC categories); (2) Have studied English as a compulsory subject; (3) Be at least 17 years old on or before December 31 of the admission year; (4) Possess a qualifying NEET-UG score; and (5) Hold a valid Indian passport."
    },
    {
      q: "What is the medium of instruction at IUTS?",
      a: "According to the official IUTS website (https://iuts.org.uz/eng), the university lists English, Turkish, and Uzbek as languages of instruction. Indian applicants should obtain written confirmation from IUTS that their entire General Medicine coursework and examinations will be delivered in English."
    },
    {
      q: "Does IUTS provide hostel facilities?",
      a: "Yes. IUTS provides dedicated international student hostel accommodation equipped with central heating, biometric security, CCTV surveillance, Wi-Fi connectivity, laundry facilities, study lounges, and furnished rooms (typically 2 to 3 students per room). Nutritious Indian food (vegetarian and non-vegetarian) is prepared by professional Indian mess cooks."
    },
    {
      q: "How can Indian students apply to IUTS?",
      a: "Indian students can apply directly through MH Global Medical, the official admission assistance partner for IUTS. Simply submit your 10th and 12th marksheets, NEET scorecard, and passport copy. Our team handles document verification, university admission filing, offer letter issuance, Ministry visa invitation processing, Apostille attestation, and escorted travel to Tashkent."
    },
    {
      q: "Does MH Global Medical have a direct tie-up with IUTS?",
      a: "Yes. MH Global Medical works directly with the International University of Turkic States (IUTS), Uzbekistan, to assist aspiring students with university admission enquiries and application guidance. This direct institutional tie-up eliminates unauthorized middlemen, ensures transparent university tuition payments, and provides complete on-ground pastoral care for students in Tashkent."
    }
  ];

  // Comprehensive JSON-LD Structured Data
  const pageSchema = [
    {
      "@type": "CollegeOrUniversity",
      "@id": `${canonicalUrl}#university`,
      "name": "International University of Turkic States (IUTS)",
      "alternateName": [
        "IUTS College",
        "IUTS Medical College Uzbekistan",
        "International University of Turkic States Tashkent",
        "Turkiy davlatlar xalqaro universiteti",
        "TDXU",
        "IUTS Uzbekistan",
        "IUTS Tashkent"
      ],
      "url": "https://iuts.org.uz",
      "sameAs": [
        "https://iuts.org.uz",
        "https://iuts.org.uz/eng"
      ],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Kichik halqa avtomobil yo'li street 3/3A, Uchtepa District",
        "addressLocality": "Tashkent",
        "addressRegion": "Tashkent",
        "addressCountry": "UZ"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 41.2995,
        "longitude": 69.2401
      },
      "areaServed": ["IN", "UZ"],
      "description": "International University of Turkic States (IUTS College) in Tashkent, Uzbekistan, established under Presidential Decree No. PQ-24 on January 24, 2025 in collaboration with the Council of Higher Education of Türkiye (YÖK). Offers 6-year MBBS / General Medicine (MD Physician) in English for Indian and international students.",
      "foundingDate": "2025-01-24"
    },
    {
      "@type": "Course",
      "@id": `${canonicalUrl}#mbbs-course`,
      "name": "MBBS in Uzbekistan (General Medicine / MD Physician) at IUTS",
      "description": "6-year undergraduate General Medicine (MBBS equivalent) degree at International University of Turkic States (IUTS), Tashkent, Uzbekistan, including 54 months academic study and 12 months clinical internship.",
      "provider": {
        "@id": `${canonicalUrl}#university`
      },
      "courseMode": "full-time",
      "timeRequired": "P6Y",
      "inLanguage": "en",
      "educationalCredentialAwarded": "MD Physician (MBBS Equivalent)",
      "offers": {
        "@type": "Offer",
        "category": "Tuition Fee",
        "priceCurrency": "USD",
        "price": "3500",
        "availability": "https://schema.org/InStock",
        "url": canonicalUrl
      }
    },
    {
      "@type": "WebPage",
      "@id": canonicalUrl,
      "url": canonicalUrl,
      "inLanguage": "en-IN",
      "datePublished": "2026-01-15",
      "dateModified": "2026-12-24",
      "name": "IUTS College Uzbekistan MBBS 2027: Fees, Admission & Details",
      "description": "Study MBBS in Uzbekistan at International University of Turkic States (IUTS College), Tashkent. Check 2027 MBBS college fees ($3,500–$4,200/yr), NEET eligibility, hostel & NMC rules.",
      "mainEntity": {
        "@id": `${canonicalUrl}#university`
      },
      "about": {
        "@id": `${canonicalUrl}#mbbs-course`
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": ["h1", "#iuts-ai-summary", "#faq"]
      },
      "breadcrumb": {
        "@type": "BreadcrumbList",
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
            "name": "Universities in Uzbekistan",
            "item": `${siteConfig.siteUrl}/universities/uzbekistan`
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "International University of Turkic States (IUTS)",
            "item": canonicalUrl
          }
        ]
      }
    },
    {
      "@type": "EducationalOrganization",
      "@id": `${siteConfig.siteUrl}/#organization`,
      "name": siteConfig.legalName,
      "alternateName": siteConfig.brandName,
      "url": siteConfig.siteUrl,
      "telephone": siteConfig.phone,
      "email": siteConfig.email,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": siteConfig.indiaOffice.streetAddress,
        "addressLocality": siteConfig.indiaOffice.addressLocality,
        "addressRegion": siteConfig.indiaOffice.addressRegion,
        "postalCode": siteConfig.indiaOffice.postalCode,
        "addressCountry": "IN"
      }
    },
    {
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      "mainEntity": faqs.map((f) => ({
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
    <div className="bg-slate-50 text-slate-800 font-sans antialiased selection:bg-[#057A55] selection:text-white">
      {/* 0. SEO HEAD META & STRUCTURED DATA */}
      <SEOHead
        title="IUTS College Uzbekistan MBBS 2027: Fees, Admission & Details | MH Global Medical"
        description="Study MBBS in Uzbekistan at International University of Turkic States (IUTS College), Tashkent. Check 2027 MBBS college fees ($3,500–$4,200/yr), NEET eligibility, hostel & NMC rules."
        keywords="IUTS college, IUTS university Uzbekistan, International University of Turkic States Uzbekistan, MBBS in Uzbekistan, MBBS in Uzbekistan 2027, IUTS Tashkent MBBS fees, Uzbekistan MBBS college details, IUTS medical college admission"
        canonicalUrl={canonicalUrl}
        robots="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        geo={{
          region: "UZ-TK",
          placename: "Tashkent, Uzbekistan",
          position: "41.2995;69.2401"
        }}
        schema={pageSchema}
        ogType="article"
      />

      {/* BREADCRUMB NAVIGATION */}
      <div className="bg-slate-100/90 border-b border-slate-200 py-2.5 px-4 sm:px-6 lg:px-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto whitespace-nowrap">
          <Link to="/" className="hover:text-[#057A55] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/universities/uzbekistan" className="hover:text-[#057A55] transition-colors">
            Universities in Uzbekistan
          </Link>
          <span>/</span>
          <span className="text-[#046C4E] font-bold">
            International University of Turkic States (IUTS)
          </span>
        </div>
      </div>

      {/* ========================================================
          SECTION 1 – PREMIUM HERO BANNER
         ======================================================== */}
      <section className="relative overflow-hidden bg-linear-to-br from-[#E3F2EE] via-[#F7FAF9] to-[#FAEAE3]/65 pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-[#CFE5DF]">
        {/* Subtle decorative background gradient glows */}
        <div className="absolute -top-24 -right-20 w-96 h-96 bg-[#0B63A8]/12 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-20 w-96 h-96 bg-[#057A55]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-[#B8441E]/8 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Content (7 Cols) */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              {/* Trust Tag Strip */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#046C4E] text-white text-[11px] font-extrabold uppercase tracking-wider shadow-xs">
                  <BadgeCheck className="w-3.5 h-3.5 text-[#A7F3D0]" />
                  Direct University Partnership
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#0B2C5A] text-xs font-bold border border-[#CFE0EE] shadow-2xs">
                  <MapPin className="w-3.5 h-3.5 text-[#0B63A8]" />
                  Tashkent, Uzbekistan
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#B8441E] text-xs font-bold border border-[#F0D5C8] shadow-2xs">
                  <Globe2 className="w-3.5 h-3.5 text-[#B8441E]" />
                  Türkiye (YÖK) &amp; Uzbekistan Tie-Up
                </span>
              </div>

              {/* Main H1 Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B2C5A] tracking-tight leading-[1.14]">
                Study MBBS at{" "}
                <span className="text-[#057A55]">
                  International University of Turkic States (IUTS)
                </span>
                , Uzbekistan
              </h1>

              {/* Supporting Text */}
              <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Explore medical education opportunities in Tashkent, Uzbekistan, through MH Global Medical&apos;s direct university partnership with IUTS. Access world-standard clinical training, English-medium instruction, and transparent admissions guidance.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection("enquire")}
                  className="px-7 py-3.5 rounded-xl bg-[#046C4E] hover:bg-[#03543F] text-white font-extrabold text-sm sm:text-base transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2 cursor-pointer active:scale-[0.98]"
                >
                  <span>Apply for IUTS Admission</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection("overview")}
                  className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#ECFDF5] text-[#0B2C5A] font-bold text-sm sm:text-base border border-[#CFE5DF] transition-all duration-200 shadow-2xs flex items-center gap-2 cursor-pointer active:scale-[0.98]"
                >
                  <BookOpen className="w-4 h-4 text-[#057A55]" />
                  <span>Get University Details</span>
                </button>
              </div>

              {/* Verified Trust Badges Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#CFE5DF]/80">
                <div className="bg-linear-to-b from-[#E3F2EE] to-white p-3.5 rounded-2xl border border-[#CFE5DF] shadow-2xs">
                  <p className="text-[10px] text-[#0A7866] uppercase font-extrabold tracking-wider">Intake</p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#141A18] mt-0.5">Autumn 2026–2027</p>
                </div>
                <div className="bg-linear-to-b from-[#E5F0F9] to-white p-3.5 rounded-2xl border border-[#CFE0EE] shadow-2xs">
                  <p className="text-[10px] text-[#0B63A8] uppercase font-extrabold tracking-wider">Course Duration</p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#141A18] mt-0.5">6 Years (5+1 Model)</p>
                </div>
                <div className="bg-linear-to-b from-[#FAEAE3] to-white p-3.5 rounded-2xl border border-[#F0D5C8] shadow-2xs">
                  <p className="text-[10px] text-[#B8441E] uppercase font-extrabold tracking-wider">Instruction</p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#141A18] mt-0.5">English, Turkish &amp; Uzbek</p>
                </div>
                <div className="bg-linear-to-b from-[#EAE0D1] to-[#F7F3EC] p-3.5 rounded-2xl border border-[#D8CBB8] shadow-2xs">
                  <p className="text-[10px] text-[#6B4C2C] uppercase font-extrabold tracking-wider">Flight Time</p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#141A18] mt-0.5">3.5h Direct (DEL–TAS)</p>
                </div>
              </div>
            </div>

            {/* Right Visual Card (5 Cols) */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-[#CFE5DF] bg-white group">
                {/* Crisp Unobstructed IUTS Collage Image */}
                <div className="relative h-60 sm:h-72 overflow-hidden bg-slate-100">
                  <img
                    src="/collageimages/iuts-collage-banner.jpg"
                    alt="International University of Turkic States (IUTS) Tashkent campus, medical simulation lab, and lecture hall collage"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    loading="eager"
                    fetchPriority="high"
                  />
                  <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="bg-white/95 backdrop-blur-xs text-[#0B2C5A] text-[11px] font-extrabold px-3 py-1 rounded-full inline-flex items-center gap-1.5 shadow-sm border border-[#CFE5DF]">
                      <Building2 className="w-3.5 h-3.5 text-[#057A55]" />
                      <span>Tashkent Campus</span>
                    </span>
                    <span className="bg-[#046C4E] text-white text-[11px] font-extrabold px-3 py-1 rounded-full shadow-sm">
                      Admissions 2026 Open
                    </span>
                  </div>
                </div>

                {/* Structured Info Footer */}
                <div className="bg-linear-to-br from-[#0B2C5A] via-[#046C4E] to-[#057A55] p-5 sm:p-6 text-white space-y-2.5">
                  <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                    Turkiy Davlatlar Xalqaro Universiteti (IUTS)
                  </h2>
                  <p className="text-xs text-emerald-100/90 leading-relaxed">
                    Established under Presidential Decree PQ-24 in collaboration with the Council of Higher Education of Türkiye (YÖK).
                  </p>
                  <div className="pt-2.5 border-t border-white/15 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#A7F3D0]">Direct Tie-up: MH Global Medical</span>
                    <span className="font-bold text-white bg-white/15 px-2.5 py-1 rounded-lg border border-white/20">
                      Non-Govt Intl. Univ.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          AI & SEARCH QUICK FACTS SUMMARY (GEO / AI SEO)
         ======================================================== */}
      <section id="iuts-ai-summary" className="py-6 bg-[#F7FAF9] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-[#CFE5DF] p-5 sm:p-6 shadow-2xs">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#046C4E] mb-2">
              IUTS College Uzbekistan — MBBS Key Details (2026–2027)
            </p>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
              <strong>International University of Turkic States (IUTS College)</strong> is a medical and multidisciplinary university in <strong>Tashkent, Uzbekistan</strong>, established under Presidential Decree PQ-24 (2025). For Indian students searching for <strong>MBBS in Uzbekistan</strong>, IUTS offers a <strong>6-year General Medicine (MD Physician / MBBS)</strong> program with estimated tuition of <strong>$3,500–$4,200 USD/year</strong>, NEET-UG mandatory eligibility, and direct admission assistance through <strong>MH Global Medical</strong>.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-[#F8FAFC] rounded-xl p-3 border border-slate-200/80">
                <span className="block text-[11px] font-bold text-slate-500">University / College</span>
                <span className="font-extrabold text-[#0B2C5A]">IUTS, Tashkent</span>
              </div>
              <div className="bg-[#F8FAFC] rounded-xl p-3 border border-slate-200/80">
                <span className="block text-[11px] font-bold text-slate-500">Course &amp; Duration</span>
                <span className="font-extrabold text-[#0B2C5A]">6-Year MBBS (MD)</span>
              </div>
              <div className="bg-[#F8FAFC] rounded-xl p-3 border border-slate-200/80">
                <span className="block text-[11px] font-bold text-slate-500">Est. Tuition Fee</span>
                <span className="font-extrabold text-[#046C4E]">$3,500 – $4,200 / yr</span>
              </div>
              <div className="bg-[#F8FAFC] rounded-xl p-3 border border-slate-200/80">
                <span className="block text-[11px] font-bold text-slate-500">Eligibility</span>
                <span className="font-extrabold text-[#0B2C5A]">50% PCB + NEET-UG</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 2 – UNIVERSITY OVERVIEW
         ======================================================== */}
      <section id="overview" className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#046C4E] bg-[#ECFDF5] px-3.5 py-1 rounded-full border border-[#CFE5DF]">
              <Building2 className="w-3.5 h-3.5 text-[#057A55]" />
              Institutional Overview
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0B2C5A]">
              About International University of Turkic States (IUTS)
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              A high-profile bilateral institution established between Uzbekistan and Türkiye to pioneer advanced healthcare and scientific education in Central Asia.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left 7 Columns - Structured Overview Cards */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <div className="p-6 rounded-3xl bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white border border-[#CFE5DF] shadow-xs space-y-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#046C4E] text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0A7866]">Legal Charter &amp; Bilateral Mandate</span>
                    <h3 className="text-base font-extrabold text-[#0B2C5A]">Presidential Decree No. PQ-24 (Jan 24, 2025)</h3>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  The <strong>International University of Turkic States (IUTS)</strong>, legally designated in Uzbek as <em>Turkiy davlatlar xalqaro universiteti</em>, is an international higher education institution headquartered in Tashkent, Uzbekistan. Founded under <strong>Presidential Decree No. PQ-24</strong> issued by President Shavkat Mirziyoyev, it reflects a landmark bilateral commitment between Uzbekistan and the Republic of Türkiye.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-linear-to-b from-[#E5F0F9] via-[#F4F9FD] to-white border border-[#CFE0EE] shadow-xs space-y-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0B63A8] text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B63A8]">Medical Faculty</span>
                    <h3 className="text-base font-extrabold text-[#0B2C5A]">Faculty of General Medicine (Davolash ishi)</h3>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Operating under <strong>Presidential Decree No. PQ-24</strong>, IUTS was established in Tashkent to foster an integrated academic, medical, and scientific ecosystem, featuring the <strong>Faculty of General Medicine (Davolash ishi)</strong>.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-linear-to-b from-[#FAEAE3] via-[#FDF6F2] to-white border border-[#F0D5C8] shadow-xs space-y-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#B8441E] text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#B8441E]">Curriculum &amp; Clinical Training</span>
                    <h3 className="text-base font-extrabold text-[#0B2C5A]">English-Medium &amp; Simulation-Driven</h3>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  IUTS delivers dual-competency medical programs that integrate modern European credit transfer principles, digital simulation laboratories, and extensive bedside patient interaction in Tashkent&apos;s municipal hospital network. The curriculum for international cohorts is administered <strong>entirely in the English language</strong> by experienced international and bilingual clinical professors.
                </p>
              </div>
            </div>

            {/* Right 5 Columns - Structured Identity Card */}
            <div className="lg:col-span-5 flex">
              <div className="w-full bg-white rounded-3xl border border-[#CFE5DF] shadow-md overflow-hidden flex flex-col justify-between">
                <div className="bg-linear-to-r from-[#0B2C5A] via-[#046C4E] to-[#057A55] px-6 py-4 flex items-center justify-between text-white">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-white/15 border border-white/20 flex items-center justify-center">
                      <Building2 className="w-4 h-4 text-[#A7F3D0]" />
                    </div>
                    <span className="font-extrabold text-base">Key University Facts</span>
                  </div>
                  <span className="text-[11px] font-bold text-[#A7F3D0] bg-white/15 px-2.5 py-0.5 rounded-full border border-white/20">
                    Verified
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <dl className="divide-y divide-slate-100 text-xs sm:text-sm">
                    <div className="flex justify-between gap-4 py-2.5">
                      <dt className="text-slate-500 font-medium shrink-0">Official Name</dt>
                      <dd className="font-bold text-[#0B2C5A] text-right">Turkiy Davlatlar Xalqaro Universiteti</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-2.5">
                      <dt className="text-slate-500 font-medium shrink-0">Abbreviation</dt>
                      <dd className="font-black text-[#057A55]">IUTS</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-2.5">
                      <dt className="text-slate-500 font-medium shrink-0">Location</dt>
                      <dd className="font-bold text-[#0B2C5A] text-right">Tashkent (Uchtepa District), Uzbekistan</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-2.5">
                      <dt className="text-slate-500 font-medium shrink-0">Establishment Decree</dt>
                      <dd className="font-bold text-[#0B2C5A] text-right">Presidential Decree No. PQ-24 (Jan 24, 2025)</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-2.5">
                      <dt className="text-slate-500 font-medium shrink-0">Institution Type</dt>
                      <dd className="font-bold text-[#0B2C5A] text-right">Non-Governmental International University</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-2.5">
                      <dt className="text-slate-500 font-medium shrink-0">Medical Program</dt>
                      <dd className="font-bold text-[#0B2C5A] text-right">General Medicine (MD / MBBS Equivalent)</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-2.5">
                      <dt className="text-slate-500 font-medium shrink-0">Instruction Language</dt>
                      <dd className="font-bold text-[#0B2C5A] text-right">English, Turkish &amp; Uzbek (per iuts.org.uz/eng)</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-2.5">
                      <dt className="text-slate-500 font-medium shrink-0">Admission Partner</dt>
                      <dd className="font-bold text-[#057A55] text-right">MH Global Medical (Direct Tie-Up)</dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => scrollToSection("enquire")}
                    className="w-full py-3.5 px-4 bg-[#046C4E] hover:bg-[#03543F] text-white font-extrabold text-xs sm:text-sm rounded-xl transition-all text-center flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-[0.98]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Enquire for IUTS 2027 Admissions</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 3 – WHY CHOOSE IUTS?
          Card-based section with verified value propositions
         ======================================================== */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#057A55] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
              Strategic Advantages
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#046C4E]">
              Why Choose IUTS Uzbekistan for MBBS?
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              A balance of international academic rigor, capital city infrastructure, and direct institutional partnership support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1: Direct Tie-Up */}
            <div className="bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white rounded-3xl p-6 border border-[#CFE5DF] hover:border-[#0A7866] transition-all shadow-xs hover:shadow-md group">
              <div className="w-12 h-12 rounded-2xl bg-white text-[#0A7866] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-2xs">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-[#046C4E] mb-2">Direct Institutional Partnership</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                MH Global Medical maintains a direct institutional tie-up with IUTS. Aspiring Indian students receive verified university circulars, transparent official fee guidance, and zero middle-agent exploitation.
              </p>
            </div>

            {/* Card 2: International Collaboration */}
            <div className="bg-linear-to-b from-[#FAEAE3] via-[#FDF6F2] to-white rounded-3xl p-6 border border-[#F0D5C8] hover:border-[#B8441E]/50 transition-all shadow-xs hover:shadow-md group">
              <div className="w-12 h-12 rounded-2xl bg-white text-[#B8441E] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-2xs">
                <Globe2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-[#046C4E] mb-2">Modern Medical Curriculum</h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Structured 6-year General Medicine (Davolash ishi) coursework and clinical rotations in Tashkent.
              </p>
            </div>

            {/* Card 3: Capital City Advantage */}
            <div className="bg-linear-to-b from-[#E5F0F9] via-[#F4F9FD] to-white rounded-3xl p-6 border border-[#CFE0EE] hover:border-[#0B63A8]/50 transition-all shadow-xs hover:shadow-md group">
              <div className="w-12 h-12 rounded-2xl bg-white text-[#0B63A8] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-2xs">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-[#046C4E] mb-2">Prime Tashkent Metropolitan Location</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Situated in Tashkent, students enjoy modern urban transit, safe and secure residential neighborhoods, multicultural dining, and immediate access to tertiary multi-specialty clinical centers.
              </p>
            </div>

            {/* Card 4: English Medium */}
            <div className="bg-[#EAE0D1] rounded-3xl p-6 border border-[#D8CBB8] hover:border-[#0A7866]/40 transition-all shadow-xs hover:shadow-md group">
              <div className="w-12 h-12 rounded-2xl bg-white text-[#8C6239] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-2xs">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-[#046C4E] mb-2">Multilingual Campus (English, Turkish &amp; Uzbek)</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                The official IUTS site (iuts.org.uz/eng) lists English, Turkish, and Uzbek. We assist Indian students in requesting written confirmation of their English-medium cohort before admission.
              </p>
            </div>

            {/* Card 5: Modern Campus & Laboratories */}
            <div className="bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white rounded-3xl p-6 border border-[#CFE5DF] hover:border-[#0A7866]/40 transition-all shadow-xs hover:shadow-md group">
              <div className="w-12 h-12 rounded-2xl bg-white text-[#0A7866] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-2xs">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-[#046C4E] mb-2">Modern Academic Infrastructure</h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Modern multimedia lecture halls, modern digital anatomy dissection suites, histology and microbiology laboratories, and dedicated student study libraries.
              </p>
            </div>

            {/* Card 6: On-Ground Student Welfare */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 hover:border-blue-300 transition-all shadow-xs hover:shadow-md group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-[#046C4E] mb-2">Comprehensive Pastoral Support</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                MH Global Medical provides full on-ground pastoral care in Tashkent: airport reception, hostel check-in, registration, visa extension assistance, and access to wholesome Indian mess facilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 4 – MBBS PROGRAMME DETAILS
         ======================================================== */}
      {/* ========================================================
          SECTION 4 – MBBS AT IUTS UZBEKISTAN (ACADEMIC STRUCTURE)
         ======================================================== */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#046C4E] bg-[#ECFDF5] px-3.5 py-1 rounded-full border border-[#CFE5DF]">
              <GraduationCap className="w-3.5 h-3.5 text-[#057A55]" />
              Academic Structure
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0B2C5A]">
              MBBS at IUTS Uzbekistan
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Standardized European-model 6-year medical degree curriculum designed for comprehensive clinical competency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                label: "Programme Name",
                value: "General Medicine (Davolash Ishi / MD Physician)",
                note: "Equivalent to undergraduate MBBS in India",
                icon: GraduationCap,
                theme: "bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white border-[#CFE5DF]",
                iconBg: "bg-[#046C4E] text-white",
                labelColor: "text-[#0A7866]"
              },
              {
                label: "Degree-Awarding Body",
                value: "International University of Turkic States (IUTS)",
                note: "Official state-recognized higher education credential",
                icon: Landmark,
                theme: "bg-linear-to-b from-[#E5F0F9] via-[#F4F9FD] to-white border-[#CFE0EE]",
                iconBg: "bg-[#0B63A8] text-white",
                labelColor: "text-[#0B63A8]"
              },
              {
                label: "Course Duration",
                value: "6 Years (72 Months Total)",
                note: "5 Years Academic Studies + 1 Year Rotating Internship",
                icon: Clock,
                theme: "bg-linear-to-b from-[#FAEAE3] via-[#FDF6F2] to-white border-[#F0D5C8]",
                iconBg: "bg-[#B8441E] text-white",
                labelColor: "text-[#B8441E]"
              },
              {
                label: "Medium of Instruction",
                value: "English, Turkish & Uzbek (per iuts.org.uz/eng)",
                note: "Obtain written English-cohort confirmation before fee payment",
                icon: Globe2,
                theme: "bg-linear-to-b from-[#EAE0D1] via-[#F7F3EC] to-white border-[#D8CBB8]",
                iconBg: "bg-[#6B4C2C] text-white",
                labelColor: "text-[#6B4C2C]"
              },
              {
                label: "Clinical Training",
                value: "Bedside Rotations in Municipal Teaching Bases",
                note: "Internal Medicine, Surgery, OB-GYN, Pediatrics, Trauma",
                icon: Stethoscope,
                theme: "bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white border-[#CFE5DF]",
                iconBg: "bg-[#046C4E] text-white",
                labelColor: "text-[#0A7866]"
              },
              {
                label: "Teaching Hospitals",
                value: "Affiliated Tashkent Clinical Bases",
                badge: "Specific hospital roster: To be confirmed with university",
                icon: Building2,
                theme: "bg-linear-to-b from-[#E5F0F9] via-[#F4F9FD] to-white border-[#CFE0EE]",
                iconBg: "bg-[#0B63A8] text-white",
                labelColor: "text-[#0B63A8]"
              },
              {
                label: "Annual Intake",
                value: "September / October (Autumn Intake)",
                note: "Applications actively processed from May to October",
                icon: Calendar,
                theme: "bg-linear-to-b from-[#FAEAE3] via-[#FDF6F2] to-white border-[#F0D5C8]",
                iconBg: "bg-[#B8441E] text-white",
                labelColor: "text-[#B8441E]"
              },
              {
                label: "Internship Structure",
                value: "12-Month Compulsory Clinical Rotation",
                note: "Mandatory rotational hospital exposure in final year",
                icon: CheckCircle2,
                theme: "bg-linear-to-b from-[#EAE0D1] via-[#F7F3EC] to-white border-[#D8CBB8]",
                iconBg: "bg-[#6B4C2C] text-white",
                labelColor: "text-[#6B4C2C]"
              },
              {
                label: "Licensing Pathway",
                value: "State Medical Examination & NExT / FMGE",
                note: "Prepares students for global medical licensing",
                icon: ShieldCheck,
                theme: "bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white border-[#CFE5DF]",
                iconBg: "bg-[#046C4E] text-white",
                labelColor: "text-[#0A7866]"
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`rounded-3xl p-6 border shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-3 ${item.theme}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-2xs ${item.iconBg}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className={`text-[11px] font-extrabold uppercase tracking-wider ${item.labelColor}`}>
                      {item.label}
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-base font-extrabold text-[#0B2C5A] leading-snug">{item.value}</p>
                    {item.note && <p className="text-xs text-slate-600 leading-relaxed">{item.note}</p>}
                    {item.badge && (
                      <span className="inline-block text-[11px] text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg font-semibold border border-amber-200">
                        {item.badge}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Regulatory Transparency Box */}
          <div className="rounded-3xl bg-linear-to-r from-[#E5F0F9]/70 via-[#F4F9FD] to-[#E3F2EE]/70 p-5 sm:p-6 border border-[#CFE0EE] text-xs sm:text-sm text-slate-700 flex items-start gap-3.5 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-[#0B2C5A] text-white flex items-center justify-center shrink-0 mt-0.5">
              <AlertCircle className="w-4 h-4 text-[#A7F3D0]" />
            </div>
            <div className="space-y-1">
              <p className="font-extrabold text-[#0B2C5A]">NMC Regulatory Compliance &amp; Verification Notice</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                The National Medical Commission (NMC) requires foreign medical graduates to complete a course of minimum 54 months duration with 12 months of compulsory internship in English, and clear the National Exit Test (NExT) / FMGE screening examination in India. While IUTS structures its 6-year program to satisfy these structural tenets, applicants must note that university-specific documentary verifications and notifications are subject to ongoing bilateral and regulatory updates. MH Global Medical provides transparent updates as issued by official authorities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 5 – ELIGIBILITY CRITERIA FOR INDIAN STUDENTS
         ======================================================== */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#046C4E] bg-[#ECFDF5] px-3.5 py-1 rounded-full border border-[#CFE5DF]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#057A55]" />
              Admission Prerequisites
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0B2C5A]">
              Eligibility Criteria for Indian Students
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Standard admission requirements established in accordance with applicable Indian and Uzbek higher medical education regulations.
            </p>
          </div>

          {/* Vertical Alternating Right-to-Left Timeline Cards */}
          <div className="relative">
            {/* Center Vertical Timeline Line (Desktop) */}
            <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 bg-linear-to-b from-[#046C4E] via-[#0B63A8] to-[#B8441E] opacity-30" />

            <div className="space-y-6">
              {[
                {
                  num: "01",
                  title: "10+2 Higher Secondary",
                  badge: "CBSE / ICSE / State",
                  desc: (
                    <>
                      Applicants must have completed 10+2 / intermediate schooling from a recognized board (CBSE, ICSE, or State Education Boards) with Physics, Chemistry, and Biology.
                    </>
                  ),
                  cardTheme: "bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white border-[#CFE5DF]",
                  badgeTheme: "bg-white text-[#046C4E] border-[#CFE5DF]",
                  numBg: "bg-[#046C4E] text-white"
                },
                {
                  num: "02",
                  title: "Minimum PCB Percentage",
                  badge: "50% Gen / 40% Res.",
                  desc: (
                    <>
                      <strong>General / EWS:</strong> Minimum 50% aggregate marks in Physics, Chemistry, and Biology.<br />
                      <strong>SC / ST / OBC:</strong> Minimum 40% aggregate marks in PCB subjects.
                    </>
                  ),
                  cardTheme: "bg-linear-to-b from-[#E5F0F9] via-[#F4F9FD] to-white border-[#CFE0EE]",
                  badgeTheme: "bg-white text-[#0B63A8] border-[#CFE0EE]",
                  numBg: "bg-[#0B63A8] text-white"
                },
                {
                  num: "03",
                  title: "English Subject Mandatory",
                  badge: "Core Subject",
                  desc: (
                    <>
                      Candidates must have studied and passed English as a core compulsory language subject in both Class 11 and Class 12.
                    </>
                  ),
                  cardTheme: "bg-linear-to-b from-[#FAEAE3] via-[#FDF6F2] to-white border-[#F0D5C8]",
                  badgeTheme: "bg-white text-[#B8441E] border-[#F0D5C8]",
                  numBg: "bg-[#B8441E] text-white"
                },
                {
                  num: "04",
                  title: "NEET-UG Qualification",
                  badge: "3-Year Validity",
                  desc: (
                    <>
                      A valid qualifying NEET-UG scorecard is mandatory for Indian applicants. The scorecard remains valid for 3 years from the date of result declaration for foreign medical study.
                    </>
                  ),
                  cardTheme: "bg-linear-to-b from-[#EAE0D1] via-[#F7F3EC] to-white border-[#D8CBB8]",
                  badgeTheme: "bg-white text-[#6B4C2C] border-[#D8CBB8]",
                  numBg: "bg-[#6B4C2C] text-white"
                },
                {
                  num: "05",
                  title: "Age Requirement",
                  badge: "17+ Years",
                  desc: (
                    <>
                      Applicants must have attained a minimum age of 17 years on or before December 31 of the year of admission. No upper age limit currently applies as per NMC guidelines.
                    </>
                  ),
                  cardTheme: "bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white border-[#CFE5DF]",
                  badgeTheme: "bg-white text-[#046C4E] border-[#CFE5DF]",
                  numBg: "bg-[#046C4E] text-white"
                },
                {
                  num: "06",
                  title: "Passport & Medical Fitness",
                  badge: "18–24 Mo. Validity",
                  desc: (
                    <>
                      Valid Indian International Passport with minimum 18 to 24 months validity, alongside a certified medical fitness report confirming absence of contagious diseases.
                    </>
                  ),
                  cardTheme: "bg-linear-to-b from-[#E5F0F9] via-[#F4F9FD] to-white border-[#CFE0EE]",
                  badgeTheme: "bg-white text-[#0B63A8] border-[#CFE0EE]",
                  numBg: "bg-[#0B63A8] text-white"
                }
              ].map((item, idx) => {
                const isRight = idx % 2 === 0; // Start on Right (01 Right -> 02 Left -> 03 Right -> 04 Left...)
                return (
                  <div
                    key={item.num}
                    className={`relative flex flex-col md:flex-row items-center ${
                      isRight ? "md:justify-end" : "md:justify-start"
                    }`}
                  >
                    {/* Center Timeline Node (Desktop) */}
                    <div
                      className={`hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full items-center justify-center font-black text-xs shadow-md ring-4 ring-slate-50 z-10 ${item.numBg}`}
                    >
                      {item.num}
                    </div>

                    {/* Card */}
                    <div
                      className={`w-full md:w-[calc(50%-2.25rem)] rounded-3xl p-6 border shadow-xs hover:shadow-md transition-all space-y-2.5 ${item.cardTheme}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`md:hidden w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs shrink-0 ${item.numBg}`}
                          >
                            {item.num}
                          </span>
                          <h3 className="text-base font-extrabold text-[#0B2C5A]">{item.title}</h3>
                        </div>
                        <span
                          className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border shrink-0 ${item.badgeTheme}`}
                        >
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mandatory Student Verification Note */}
          <div className="mt-10 p-4 sm:p-5 rounded-2xl bg-white border border-[#CFE0EE] shadow-2xs text-center text-xs sm:text-sm text-[#0B2C5A] font-semibold flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#057A55] shrink-0" />
            <span>&ldquo;Students should verify the latest NMC regulations and university-specific admission requirements before applying.&rdquo;</span>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 6 – ADMISSION PROCESS (6-STEP TIMELINE)
         ======================================================== */}
      <section id="admission-process" className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#057A55] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
              Enrolment Roadmap
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#046C4E]">
              IUTS Uzbekistan 6-Step Admission Process
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              A transparent, streamlined pathway coordinated directly between MH Global Medical and IUTS university administration.
            </p>
          </div>

          {/* 6 Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-3 relative hover:border-[#057A55] transition-all">
              <div className="w-10 h-10 rounded-2xl bg-[#057A55] text-white flex items-center justify-center font-black text-sm shadow-xs">
                1
              </div>
              <h3 className="text-base font-bold text-[#046C4E]">Submit Admission Enquiry</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Begin by filling out the online consultation form or contacting MH Global Medical via our dedicated WhatsApp helpline with your 12th marks and NEET score.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-3 relative hover:border-[#057A55] transition-all">
              <div className="w-10 h-10 rounded-2xl bg-[#057A55] text-white flex items-center justify-center font-black text-sm shadow-xs">
                2
              </div>
              <h3 className="text-base font-bold text-[#046C4E]">Free Counselling with MH Global Medical</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Participate in a 1-on-1 academic advisory session led by medical education specialists. Review university curriculum, budget estimates, and campus life in Tashkent.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-3 relative hover:border-[#057A55] transition-all">
              <div className="w-10 h-10 rounded-2xl bg-[#057A55] text-white flex items-center justify-center font-black text-sm shadow-xs">
                3
              </div>
              <h3 className="text-base font-bold text-[#046C4E]">Document Verification</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Submit digital copies of Class 10/12 certificates, NEET scorecard, and passport. MH Global Medical verifies statutory eligibility and initiates official translations.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-3 relative hover:border-[#057A55] transition-all">
              <div className="w-10 h-10 rounded-2xl bg-[#057A55] text-white flex items-center justify-center font-black text-sm shadow-xs">
                4
              </div>
              <h3 className="text-base font-bold text-[#046C4E]">University Application & Admission Decision</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Application is lodged directly with the IUTS admission committee. Upon evaluation, the university rectorate issues the official Provisional Admission Offer Letter.
              </p>
            </div>

            {/* Step 5 */}
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-3 relative hover:border-[#057A55] transition-all">
              <div className="w-10 h-10 rounded-2xl bg-[#057A55] text-white flex items-center justify-center font-black text-sm shadow-xs">
                5
              </div>
              <h3 className="text-base font-bold text-[#046C4E]">Invitation & Visa Assistance</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                MH Global Medical secures the official Ministry Visa Invitation Letter from Tashkent and assists with student visa documentation and submission to the Uzbekistan Embassy.
              </p>
            </div>

            {/* Step 6 */}
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-3 relative hover:border-[#057A55] transition-all">
              <div className="w-10 h-10 rounded-2xl bg-[#057A55] text-white flex items-center justify-center font-black text-sm shadow-xs">
                6
              </div>
              <h3 className="text-base font-bold text-[#046C4E]">Pre-departure Guidance & Enrolment</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Attend pre-departure briefings in New Delhi, travel in escorted student batches, arrive at Tashkent International Airport, complete hostel check-in, and register at IUTS.
              </p>
            </div>
          </div>

          {/* Realistic Disclaimer */}
          <div className="mt-8 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
            <strong>Important Process Notice:</strong> MH Global Medical provides guidance, document verification, translation, and application facilitation. We do not guarantee admission or visa issuance; admission decisions are made exclusively by the IUTS academic committee, and student visas are granted at the discretion of the Ministry of Foreign Affairs of the Republic of Uzbekistan.
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 7 – FEE STRUCTURE
         ======================================================== */}
      <section id="fees" className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#057A55] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
              Estimated Expenses
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#046C4E]">
              IUTS MBBS Fees for Indian Students
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Estimated annual breakdown for planning purposes. Official fees are payable directly to the official university bank account.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#046C4E] text-white">
                  <tr>
                    <th className="py-3.5 px-4 font-bold">Expense Category</th>
                    <th className="py-3.5 px-4 font-bold text-right">Estimated USD ($)</th>
                    <th className="py-3.5 px-4 font-bold text-right">Estimated INR (₹ @ 84.50)</th>
                    <th className="py-3.5 px-4 font-bold">Payment Frequency</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-bold text-[#046C4E]">
                      Tuition Fees (Annual)
                      <span className="block text-[11px] font-normal text-slate-500">Direct to university account</span>
                    </td>
                    <td className="py-3 px-4 text-right font-extrabold text-[#057A55]">$3,500 – $4,200</td>
                    <td className="py-3 px-4 text-right font-extrabold text-[#057A55]">₹2.95L – ₹3.55L</td>
                    <td className="py-3 px-4 text-slate-500">Yearly</td>
                  </tr>

                  <tr className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-semibold text-slate-800">
                      Hostel Accommodation
                      <span className="block text-[11px] font-normal text-slate-500">Furnished 2-3 bed room with heating & Wi-Fi</span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">$600 – $800</td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">₹50,000 – ₹68,000</td>
                    <td className="py-3 px-4 text-slate-500">Yearly</td>
                  </tr>

                  <tr className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-semibold text-slate-800">
                      Indian Mess / Food Expenses
                      <span className="block text-[11px] font-normal text-slate-500">3 Indian meals daily (Veg & Non-Veg)</span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">$1,000 – $1,200</td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">₹84,500 – ₹1.01L</td>
                    <td className="py-3 px-4 text-slate-500">Yearly (Optional/Direct)</td>
                  </tr>

                  <tr className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-semibold text-slate-800">
                      Medical Insurance
                      <span className="block text-[11px] font-normal text-slate-500">Mandatory coverage in Uzbekistan</span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">$150 – $200</td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">₹12,600 – ₹16,900</td>
                    <td className="py-3 px-4 text-slate-500">Yearly</td>
                  </tr>

                  <tr className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-semibold text-slate-800">
                      Student Visa Extension & Registration
                      <span className="block text-[11px] font-normal text-slate-500">Official OVIR police registration</span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">$150 – $200</td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">₹12,600 – ₹16,900</td>
                    <td className="py-3 px-4 text-slate-500">Yearly</td>
                  </tr>

                  <tr className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-semibold text-slate-800">
                      First-Year One-Time Charges
                      <span className="block text-[11px] font-normal text-slate-500">Equivalence, translation, airport reception</span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">$1,000 – $1,200</td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">₹84,500 – ₹1.01L</td>
                    <td className="py-3 px-4 text-slate-500">First Year Only</td>
                  </tr>

                  <tr className="bg-blue-50 font-black text-[#046C4E]">
                    <td className="py-3.5 px-4 text-sm">Estimated Total 1st Year Expenses</td>
                    <td className="py-3.5 px-4 text-right text-sm sm:text-base text-[#057A55]">$6,400 – $7,800</td>
                    <td className="py-3.5 px-4 text-right text-sm sm:text-base text-[#057A55]">₹5.40L – ₹6.59L</td>
                    <td className="py-3.5 px-4 text-xs font-bold text-[#057A55]">Includes Living + Mess</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Note & CTA bar */}
            <div className="p-5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-600 space-y-0.5 text-center sm:text-left">
                <p className="font-bold text-[#046C4E]">
                  Contact MH Global Medical for the latest official fee structure.
                </p>
                <p>Fee amounts are fixed by official university rectorate decisions and billed in USD or Uzbek Som.</p>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection("enquire")}
                className="px-5 py-2.5 bg-[#057A55] hover:bg-[#046C4E] text-white font-bold text-xs rounded-xl transition-all shrink-0 cursor-pointer shadow-xs active:scale-98"
              >
                Request Verified Fee Breakdown
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 8 – CAMPUS AND STUDENT LIFE
          Gallery with descriptive alt tags & authentic visuals
         ======================================================== */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#057A55] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
              Campus Experience
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#046C4E]">
              Campus and Student Life in Tashkent
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Modern educational facilities combined with the cultural vibrancy and safety of Central Asia's largest metropolitan center.
            </p>
          </div>

          <div className="relative overflow-hidden">
            <div className="hidden sm:block absolute inset-y-0 left-0 w-16 bg-linear-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="hidden sm:block absolute inset-y-0 right-0 w-16 bg-linear-to-l from-white to-transparent z-10 pointer-events-none" />

            <div className="animate-marquee-slow py-2">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  className="flex items-stretch gap-6 pr-6 shrink-0"
                  aria-hidden={dup === 1}
                >
                  {[
                    {
                      src: "/iuts-campus/academic-facilities.jpg",
                      alt: "IUTS modern university digital lecture halls and academic facilities in Tashkent",
                      tag: "Lecture Halls",
                      title: "Academic Facilities",
                      desc: "Digital lecture halls, seminar rooms, and collaborative scientific study zones."
                    },
                    {
                      src: "/iuts-campus/simulation-lab.jpg",
                      alt: "Modern medical diagnostic and anatomical simulation laboratories used for student practical training",
                      tag: "Simulation Labs",
                      title: "Diagnostic & Simulation Laboratories",
                      desc: "Hands-on histology, biochemistry, and anatomical model simulation suites."
                    },
                    {
                      src: "/iuts-campus/clinical-hospital.jpg",
                      alt: "Affiliated tertiary teaching hospital base in Tashkent for bedside clinical rotations",
                      tag: "Clinical Rounds",
                      title: "Clinical Hospital Postings",
                      desc: "Bedside clinical instruction across multi-specialty municipal hospital bases."
                    },
                    {
                      src: "/iuts-campus/student-hostel.jpg",
                      alt: "Comfortable student hostel accommodation rooms with study desks and heating in Tashkent",
                      tag: "Hostel Rooms",
                      title: "Student Accommodation",
                      desc: "Furnished 2-3 bedded rooms with central heating, biometric security, and Wi-Fi."
                    },
                    {
                      src: "/iuts-campus/tashkent-city.jpg",
                      alt: "Tashkent metropolitan cityscape showing modern transit, green parks, and cultural heritage",
                      tag: "Capital City",
                      title: "Tashkent Metropolitan Life",
                      desc: "Peaceful capital city environment with modern underground metro lines and rich culture."
                    },
                    {
                      src: "/iuts-campus/indian-mess.jpg",
                      alt: "Nutritious Indian food and culinary options prepared for international students in Uzbekistan",
                      tag: "Indian Cuisine",
                      title: "Indian Mess & Culinary Comfort",
                      desc: "Dedicated Indian chefs preparing North and South Indian vegetarian and halal dishes."
                    }
                  ].map((card) => (
                    <div
                      key={`${dup}-${card.title}`}
                      className="group w-[80vw] max-w-[340px] sm:w-[340px] shrink-0 rounded-3xl overflow-hidden border border-[#CFE5DF] bg-white shadow-xs hover:shadow-md transition-all flex flex-col"
                    >
                      <div className="relative h-52 overflow-hidden bg-slate-100">
                        <img
                          src={card.src}
                          alt={card.alt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <span className="absolute top-3 left-3 text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-white/95 text-[#046C4E] border border-[#CFE5DF] shadow-xs">
                          {card.tag}
                        </span>
                      </div>
                      <div className="p-5 space-y-1.5 flex-1">
                        <h4 className="text-base font-extrabold text-[#0B2C5A]">{card.title}</h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 9 – MH GLOBAL MEDICAL DIRECT PARTNERSHIP
          Deep Navy & Blue Gradient Brand Section
         ======================================================== */}
      <section className="py-16 bg-linear-to-br from-[#046C4E] via-[#057A55] to-[#03543F] text-white border-b border-[#03543F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left 7 Columns */}
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#A7F3D0] bg-white/10 px-3.5 py-1 rounded-full border border-white/20">
                Official Admission Assistance Partner
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight">
                Your Official Admission Assistance Partner for IUTS Uzbekistan
              </h2>
              <p className="text-sm sm:text-base text-sky-100 font-medium leading-relaxed">
                "MH Global Medical works directly with the International University of Turkic States (IUTS), Uzbekistan, to assist aspiring students with university admission enquiries and application guidance."
              </p>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                As a medical education advisory founded and led by medical professionals, MH Global Medical bridges Indian students directly with the university administration in Tashkent. We eliminate unauthorized middlemen, ensure zero hidden fees, and safeguard every student's academic journey.
              </p>

              {/* 6 Key Pillars of Assistance */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 font-black" />
                  <div>
                    <p className="text-xs font-bold text-white">Direct University Coordination</p>
                    <p className="text-[11px] text-slate-300">No multi-tiered agent networks</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 font-black" />
                  <div>
                    <p className="text-xs font-bold text-white">Application Assistance</p>
                    <p className="text-[11px] text-slate-300">Filing directly with the rectorate</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 font-black" />
                  <div>
                    <p className="text-xs font-bold text-white">Documentation Guidance</p>
                    <p className="text-[11px] text-slate-300">Apostille & certified translations</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 font-black" />
                  <div>
                    <p className="text-xs font-bold text-white">Personalized Counselling</p>
                    <p className="text-[11px] text-slate-300">Under Dr. Firoz Khan (MD Physician)</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 font-black" />
                  <div>
                    <p className="text-xs font-bold text-white">Visa Support & Stamping</p>
                    <p className="text-[11px] text-slate-300">Uzbekistan Embassy clearance</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 font-black" />
                  <div>
                    <p className="text-xs font-bold text-white">On-Ground Tashkent Desk</p>
                    <p className="text-[11px] text-slate-300">Hostel, mess & pastoral support</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 Columns - Leadership Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl text-slate-800 space-y-4 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row items-center gap-4 border-b border-slate-200 pb-4">
                  <img
                    src="/founderImg/feeroz_pic.jpg"
                    alt="Dr. Firoz Khan (MD Physician) - Founder & Academic Advisor at MH Global Medical"
                    className="w-20 h-20 rounded-full object-cover border-2 border-[#057A55] shadow-md shrink-0"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80";
                    }}
                  />
                  <div>
                    <h3 className="text-base font-black text-[#046C4E]">Dr. Firoz Khan (MD Physician)</h3>
                    <p className="text-xs font-bold text-[#057A55]">Founder & Managing Director</p>
                    <p className="text-xs text-slate-500">MBBS Academic Advisor & International Admissions Facilitator</p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed italic">
                  "Our mission at MH Global Medical is to ensure every Indian medical aspirant receives genuine, verified university counsel. With our direct tie-up with IUTS in Tashkent, students and parents can trust in completely transparent processes from application to graduation."
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hello Dr. Firoz Khan, I would like direct guidance regarding IUTS Uzbekistan MBBS Admission.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("whatsapp_click", { location: "iuts_partnership_card" })}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Chat on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onOpenLeadModal ? onOpenLeadModal("IUTS Official Admission Desk Consultation") : scrollToSection("enquire")}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#057A55] hover:bg-[#046C4E] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs active:scale-98"
                  >
                    <span>Request Callback</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 10 – FAQ SECTION (12 QUESTIONS ACCORDION)
         ======================================================== */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#057A55] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#046C4E]">
              IUTS Uzbekistan MBBS FAQs
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Clear, authentic answers to common queries regarding admissions, recognition, eligibility, and fees.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white shadow-2xs overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="w-full py-4 px-5 text-left font-bold text-sm sm:text-base text-[#046C4E] flex items-center justify-between gap-4 cursor-pointer hover:text-[#057A55] transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="text-xs text-[#057A55] font-black">Q{idx + 1}.</span>
                      <span>{faq.q}</span>
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#057A55] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 11 – HIGH-CONVERSION LEAD GENERATION FORM
         ======================================================== */}
      <section id="enquire" className="py-16 bg-linear-to-b from-[#EBF3FB] via-[#F7FAF9] to-[#F8FAFD] border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10 relative overflow-hidden">
            {/* Top Badge */}
            <div className="text-center space-y-2 mb-8">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 text-[#057A55] text-xs font-bold uppercase tracking-wider border border-blue-200">
                <Sparkles className="w-3.5 h-3.5 text-[#057A55]" />
                Official Admission Desk
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#046C4E]">
                Get Free IUTS Admission Counselling
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
                Connect directly with MH Global Medical's senior medical counsellors for verified university prospectuses, fee sheets, and personalized eligibility review.
              </p>
            </div>

            {formSubmitted ? (
              <div className="text-center py-10 space-y-4 animate-in fade-in zoom-in duration-300">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border-2 border-emerald-500">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-[#046C4E]">Application Submitted Successfully!</h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.studentName}</strong>. Our senior MBBS counsellor will connect with you on WhatsApp at <strong>{formData.whatsappNumber}</strong> within 2 hours with verified IUTS university details.
                </p>
                <div className="pt-2">
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(`Hello MH Global Medical, I submitted an admission enquiry for IUTS Uzbekistan for ${formData.studentName}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs rounded-xl transition-colors shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Instant WhatsApp Connect</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                {formError && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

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
                      name="studentName"
                      value={formData.studentName}
                      onChange={handleInputChange}
                      placeholder="e.g. Priya Sharma"
                      required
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
                        <span className="text-sm leading-none">IN</span>
                        <ChevronDown className="w-3 h-3 text-slate-400" />
                      </div>
                      <input
                        type="tel"
                        name="whatsappNumber"
                        value={formData.whatsappNumber}
                        onChange={handleInputChange}
                        placeholder="+91 93106 48055"
                        required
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
                      name="neetStatus"
                      value={formData.neetStatus}
                      onChange={handleInputChange}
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
                      name="preferredUniversity"
                      value={formData.preferredUniversity}
                      onChange={handleInputChange}
                      className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#057A55] focus:bg-white transition-all cursor-pointer"
                    >
                      <option value="International University of Turkic States (IUTS), Tashkent">
                        International University of Turkic States (IUTS), Tashkent
                      </option>
                      <option value="Undecided / Need Counsellor Suggestion">
                        Undecided / Need Counsellor Suggestion
                      </option>
                    </select>
                  </div>
                </div>

                {/* Row 3: Your City / State (Optional) */}
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-[#111827] mb-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#057A55]" />
                    <span>Your City / State (Optional)</span>
                  </label>
                  <input
                    type="text"
                    name="currentCity"
                    value={formData.currentCity}
                    onChange={handleInputChange}
                    placeholder="e.g. Jaipur, Rajasthan"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#057A55] focus:bg-white transition-all"
                  />
                </div>

                {/* Consent Checkbox */}
                <div className="flex items-start gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="consent"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleInputChange}
                    className="mt-0.5 rounded border-slate-300 text-[#057A55] focus:ring-[#057A55]"
                  />
                  <label htmlFor="consent" className="text-[11px] text-slate-500 leading-snug">
                    I authorize MH Global Medical to contact me via Call, SMS, Email, and WhatsApp with official university details and admission notifications. View our{" "}
                    <Link to="/privacy-policy" className="underline text-[#057A55] hover:text-[#046C4E]">
                      Privacy Policy
                    </Link>.
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="w-full py-4 px-6 rounded-xl bg-[#057A55] hover:bg-[#046C4E] text-white font-black text-sm sm:text-base transition-all duration-200 shadow-md hover:shadow-red-950/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed active:scale-98"
                >
                  {formSubmitting ? (
                    <span>Submitting to Admissions Desk...</span>
                  ) : (
                    <>
                      <span>Get Free IUTS Admission Counselling</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 12 – UZBEKISTAN SEO CONTENT CLUSTER & INTERNAL LINKS
         ======================================================== */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-t border-slate-200 pt-14 space-y-10">
            <div className="max-w-3xl mx-auto text-center space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#046C4E] bg-[#ECFDF5] px-3.5 py-1 rounded-full border border-[#CFE5DF]">
                <Sparkles className="w-3.5 h-3.5 text-[#057A55]" />
                Related Knowledge Hub
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#0B2C5A]">
                Explore Uzbekistan MBBS Admissions &amp; Tools
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Access verified comparisons, regulatory guidelines, living cost breakdowns, and university directory profiles.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  to: "/mbbs-in-uzbekistan",
                  title: "MBBS in Uzbekistan Guide",
                  desc: "Complete 2026-2027 admission manual",
                  icon: BookOpen,
                  theme: "bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white border-[#CFE5DF] hover:border-[#0A7866]",
                  iconBg: "bg-[#046C4E] text-white"
                },
                {
                  to: "/mbbs-fee-calculator",
                  title: "6-Year Fee Calculator",
                  desc: "Itemized USD and INR calculations",
                  icon: GraduationCap,
                  theme: "bg-linear-to-b from-[#E5F0F9] via-[#F4F9FD] to-white border-[#CFE0EE] hover:border-[#0B63A8]",
                  iconBg: "bg-[#0B63A8] text-white"
                },
                {
                  to: "/mbbs-eligibility",
                  title: "NEET Eligibility Checker",
                  desc: "Instant NMC rule evaluation",
                  icon: CheckCircle2,
                  theme: "bg-linear-to-b from-[#FAEAE3] via-[#FDF6F2] to-white border-[#F0D5C8] hover:border-[#B8441E]",
                  iconBg: "bg-[#B8441E] text-white"
                },
                {
                  to: "/study-mbbs-in-tashkent",
                  title: "Tashkent Medical City Guide",
                  desc: "Campus life, transit & amenities",
                  icon: MapPin,
                  theme: "bg-linear-to-b from-[#EAE0D1] via-[#F7F3EC] to-white border-[#D8CBB8] hover:border-[#6B4C2C]",
                  iconBg: "bg-[#6B4C2C] text-white"
                },
                {
                  to: "/compare-universities",
                  title: "Compare Medical Colleges",
                  desc: "Side-by-side fee & clinical comparison",
                  icon: Building2,
                  theme: "bg-linear-to-b from-[#E3F2EE] via-[#F2F9F7] to-white border-[#CFE5DF] hover:border-[#0A7866]",
                  iconBg: "bg-[#046C4E] text-white"
                },
                {
                  to: "/document-checklist",
                  title: "Document Checklist & Apostille",
                  desc: "Step-by-step paperwork readiness",
                  icon: BadgeCheck,
                  theme: "bg-linear-to-b from-[#E5F0F9] via-[#F4F9FD] to-white border-[#CFE0EE] hover:border-[#0B63A8]",
                  iconBg: "bg-[#0B63A8] text-white"
                },
                {
                  to: "/uzbekistan-student-visa",
                  title: "Uzbekistan Student Visa Guide",
                  desc: "Embassy invitation & stamping steps",
                  icon: Globe2,
                  theme: "bg-linear-to-b from-[#FAEAE3] via-[#FDF6F2] to-white border-[#F0D5C8] hover:border-[#B8441E]",
                  iconBg: "bg-[#B8441E] text-white"
                },
                {
                  to: "/nmc-guidelines-for-mbbs-abroad",
                  title: "NMC FMGL 2021 & NExT Rules",
                  desc: "Licensing requirements in India",
                  icon: ShieldCheck,
                  theme: "bg-linear-to-b from-[#EAE0D1] via-[#F7F3EC] to-white border-[#D8CBB8] hover:border-[#6B4C2C]",
                  iconBg: "bg-[#6B4C2C] text-white"
                }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`group p-5 rounded-3xl border shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 ${item.theme}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-2xs ${item.iconBg}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0B2C5A] group-hover:translate-x-1 transition-all" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-extrabold text-[#0B2C5A] leading-snug">{item.title}</p>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
export default IutsUniversityPage;
