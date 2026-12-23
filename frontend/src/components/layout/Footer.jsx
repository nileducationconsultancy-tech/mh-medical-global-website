import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Building2,
  BookOpen,
  Sparkles
} from "lucide-react";
import { siteConfig } from "../../config/site";

export function Footer({ onOpenLeadModal }) {
  const isPhonePlaceholder = !siteConfig.phone || siteConfig.phone.startsWith("TODO_REPLACE");
  const isIndiaOfficePlaceholder = !siteConfig.indiaOffice.streetAddress || siteConfig.indiaOffice.streetAddress.startsWith("TODO_REPLACE");
  return (
    <>
      {/* Separate Pre-Footer CTA Section */}
      <section className="bg-[#F7FAF9] py-10 sm:py-14 border-t border-[#E2E8E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-linear-to-br from-[#E3F2EE] via-[#F2F9F7] to-white rounded-3xl p-8 sm:p-10 text-[#141A18] shadow-sm relative overflow-hidden border border-[#CFE5DF]">
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center lg:text-left">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#0A7866] border border-[#CFE5DF] text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  NMC FMGL 2021 Eligibility Guidance
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#141A18]">
                  Begin Your Medical Career in Uzbekistan
                </h3>
                <p className="text-[#4B5853] text-sm max-w-2xl">
                  Get impartial university comparisons, itemized 6-year fee structures, and end-to-end admission and visa guidance with zero hidden charges.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                <Link
                  to="/mbbs-fee-calculator"
                  className="px-5 py-3 rounded-full bg-[#0A7866] text-white hover:bg-[#086152] font-bold text-xs sm:text-sm transition-all shadow-sm"
                >
                  Calculate 6-Yr Budget
                </Link>
                <button
                  onClick={() => onOpenLeadModal("Footer Banner Counselling")}
                  className="px-5 py-3 rounded-full bg-white hover:bg-[#FAEAE3] text-[#141A18] border border-[#E2E8E5] font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer"
                >
                  Talk to Senior Counsellor
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#F3F7F5] text-[#4B5853] font-sans pt-10 pb-24 sm:pb-16 border-t border-[#E2E8E5] overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* 4-Column Compact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-slate-200">
          {/* Brand & Overview */}
          <div className="space-y-3">
            <Link to="/" className="inline-block group">
              <img
                src="/mh-medical-logo.png"
                alt="MH GLOBAL EDUCATION CONSULTANT"
                className="h-11 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </Link>
            <p className="text-xs text-slate-600 leading-relaxed">
              Verified guidance, fee breakdowns, and on-ground student support for MBBS in Uzbekistan.
            </p>
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>NMC (FMGL 2021) &amp; WDOMS Guided</span>
            </p>
          </div>

          {/* Quick Links / Discovery */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-extrabold text-[#111827] uppercase tracking-wider flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#057A55]" />
              Uzbekistan Guides
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-600">
              <li>
                <Link to="/universities/international-university-of-turkic-states-uzbekistan" className="text-[#057A55] hover:underline font-bold inline-flex items-center gap-1.5">
                  <span>IUTS Tashkent</span>
                  <span className="text-[9px] bg-[#057A55] text-white px-1.5 py-0.5 rounded font-black">2027</span>
                </Link>
              </li>
              <li>
                <Link to="/mbbs-in-uzbekistan" className="hover:text-[#057A55] transition-colors">
                  MBBS in Uzbekistan 2027
                </Link>
              </li>
              <li>
                <Link to="/uzbekistan-mbbs-fees" className="hover:text-[#057A55] transition-colors">
                  Tuition &amp; Hostel Fees
                </Link>
              </li>
              <li>
                <Link to="/government-vs-private-medical-universities-uzbekistan" className="hover:text-[#057A55] transition-colors">
                  Govt vs Private Universities
                </Link>
              </li>
            </ul>
          </div>

          {/* Interactive Tools & Guides */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-extrabold text-[#111827] uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#057A55]" />
              Tools &amp; Resources
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-600">
              <li>
                <Link to="/mbbs-fee-calculator" className="hover:text-[#057A55] transition-colors">
                  6-Year Fee Calculator
                </Link>
              </li>
              <li>
                <Link to="/mbbs-eligibility" className="hover:text-[#057A55] transition-colors">
                  NEET Eligibility Checker
                </Link>
              </li>
              <li>
                <Link to="/nmc-guidelines-for-mbbs-abroad" className="hover:text-[#057A55] transition-colors">
                  NMC FMGL 2021 Checklist
                </Link>
              </li>
              <li>
                <Link to="/uzbekistan-student-visa" className="hover:text-[#057A55] transition-colors">
                  Student Visa Process
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Contact & Head Office */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-extrabold text-[#111827] uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#057A55]" />
              Offices &amp; Support
            </h4>
            <div className="space-y-1.5 text-xs text-slate-600">
              <p>
                <span className="font-bold text-[#111827]">Delhi:</span>{" "}
                <a
                  href={siteConfig.indiaOffice.mapsUrl || "https://www.google.com/maps/search/?api=1&query=G-4,+Maan+House,+School+Block,+Shakarpur,+New+Delhi,+Delhi+110092,+India"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#057A55] hover:underline"
                >
                  Shakarpur, New Delhi 110092
                </a>
              </p>
              <p>
                <span className="font-bold text-[#111827]">Tashkent:</span>{" "}
                Farabi St, Olmazor District, 100109
              </p>
              <div className="pt-1 flex flex-col gap-1">
                {!isPhonePlaceholder && (
                  <a href={`tel:${siteConfig.phone}`} className="inline-flex items-center gap-1.5 font-semibold text-[#057A55] hover:underline">
                    <Phone className="w-3.5 h-3.5" />
                    {siteConfig.phoneDisplay}
                  </a>
                )}
                <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-1.5 font-semibold text-[#057A55] hover:underline">
                  <Mail className="w-3.5 h-3.5" />
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {siteConfig.brandName}. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/about-us" className="hover:text-[#057A55] transition-colors">
              About Us
            </Link>
            <Link to="/contact" className="hover:text-[#057A55] transition-colors">
              Contact
            </Link>
            <Link to="/privacy-policy" className="hover:text-[#057A55] transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}
