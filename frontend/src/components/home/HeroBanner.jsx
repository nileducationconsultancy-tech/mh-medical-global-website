import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Landmark,
  IndianRupee,
  Globe,
  Building2,
  CheckCircle2,
  Calculator,
  ArrowRight
} from "lucide-react";
import { track } from "../../utils/analytics";

export function HeroBanner({ onOpenLeadModal }) {
  const highlights = [
    {
      title: "2027 Intake Open",
      icon: CheckCircle2,
      bgColor: "bg-amber-50",
      textColor: "text-[#B48811]"
    },
    {
      title: "Hacettepe Partnership",
      icon: Landmark,
      bgColor: "bg-blue-50",
      textColor: "text-[#0B2C5A]"
    },
    {
      title: "Tashkent Capital",
      icon: Building2,
      bgColor: "bg-slate-100",
      textColor: "text-[#0B2C5A]"
    },
    {
      title: "Transparent USD/INR Fees",
      icon: IndianRupee,
      bgColor: "bg-rose-50",
      textColor: "text-[#D50032]"
    },
    {
      title: "FMGL 2021 Checklist",
      icon: ShieldCheck,
      bgColor: "bg-emerald-50",
      textColor: "text-emerald-700"
    }
  ];

  return (
    <section className="relative overflow-hidden bg-linear-to-b from-[#EBF3FA] via-[#F3F7FC] to-white pt-8 sm:pt-12 lg:pt-14 pb-14 sm:pb-20 border-b border-[#D9E2EC] font-sans">
      {/* Desktop Editorial Illustration (labeled transparently) */}
      <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[48%] xl:w-[46%] pointer-events-none z-0 overflow-hidden">
        <img
          src="/hero/banner-image.png"
          alt="Editorial illustration of medical education pathway to IUTS Tashkent, Uzbekistan"
          className="w-full h-full object-cover object-left-top xl:object-center select-none"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-y-0 left-0 w-36 bg-linear-to-r from-[#F3F7FC] via-[#F3F7FC]/80 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-white via-white/40 to-transparent pointer-events-none" />
        <span className="absolute bottom-4 right-5 text-[10px] font-semibold text-[#0B2C5A]/80 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-md border border-[#D9E2EC]">
          Illustration: Study Medicine in Tashkent
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 xl:col-span-7 space-y-5 sm:space-y-6 text-left">
            {/* Intake & Status Pill */}
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#C59B27]/40 text-[#0B2C5A] text-xs font-bold tracking-wide shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#D50032]" />
              <span>2027 Intake • Non-Governmental International University • Tashkent</span>
            </div>

            {/* Exact Required H1 */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B2C5A] leading-[1.12] tracking-tight">
              Study Medicine at IUTS, Tashkent, Uzbekistan
            </h1>

            {/* Direct 2-3 Sentence GEO Answer */}
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl">
              The <strong>International University of Turkic States (IUTS)</strong> in Tashkent is a non-governmental international university established in January 2025 under Presidential Decree PQ-24 in academic partnership with Türkiye&apos;s Council of Higher Education (YÖK) and <strong>Hacettepe University</strong>. For the <strong>2027 intake</strong>, Indian students can pursue a 6-year General Medicine (MD Physician) pathway—provided they qualify NEET-UG and verify all NMC FMGL 2021 requirements before enrolling.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#eligibility-admission"
                onClick={() => track("hero_check_eligibility_click")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D50032] hover:bg-[#B00029] text-white font-extrabold text-sm shadow-md transition-all active:scale-[0.98]"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Check Eligibility</span>
              </a>

              <a
                href="#iuts-fees"
                onClick={() => track("hero_get_fee_details_click")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B2C5A] hover:bg-[#154586] text-white font-extrabold text-sm shadow-md transition-all active:scale-[0.98]"
              >
                <Calculator className="w-4 h-4 text-[#E5B94C]" />
                <span>Get Fee Details</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  track("hero_counselor_click");
                  onOpenLeadModal("IUTS 2027 Intake Enquiry");
                }}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-xl bg-white hover:bg-[#EBF3FA] text-[#0B2C5A] border border-[#D9E2EC] font-bold text-sm transition-all cursor-pointer"
              >
                <span>Talk to Counselor</span>
                <ArrowRight className="w-4 h-4 text-[#D50032]" />
              </button>
            </div>

            {/* Key Highlight Pills */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-[#D9E2EC] shadow-2xs text-xs font-bold text-[#0B2C5A]"
                  >
                    <span className={`w-6 h-6 rounded-lg ${item.bgColor} flex items-center justify-center`}>
                      <Icon className={`w-3.5 h-3.5 ${item.textColor}`} />
                    </span>
                    <span>{item.title}</span>
                  </div>
                );
              })}
            </div>

            {/* Official Source & Author Line */}
            <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-600">
              <span>
                Official IUTS Site:{" "}
                <a
                  href="https://iuts.org.uz/eng"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0B2C5A] underline hover:text-[#D50032]"
                >
                  iuts.org.uz/eng
                </a>
              </span>
              <span>•</span>
              <span>
                <Link to="/universities/international-university-of-turkic-states-uzbekistan" className="font-bold text-[#0B2C5A] underline hover:text-[#D50032]">
                  Read Full IUTS Guide
                </Link>
              </span>
              <span>•</span>
              <span>Reviewed by Dr. Firoz Khan (MD Physician) • Updated Dec 2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;
