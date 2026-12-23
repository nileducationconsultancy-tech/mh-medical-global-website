import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Calculator,
  CheckCircle2,
  FileCheck2,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Home,
  GraduationCap,
  Building2,
  BookOpen,
  PhoneCall,
  ShieldCheck,
  Phone
} from "lucide-react";
import { siteConfig } from "../../config/site";

export function Navbar({ onOpenLeadModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);

  const location = useLocation();

  // Close dropdowns on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(null);
  }, [location?.pathname]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
    setDropdownOpen(null);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200/90 shadow-2xs font-sans">
      {/* MAIN NAVIGATION HEADER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-22 sm:h-24 md:h-26 gap-4">
          {/* Left: Official Brand Logo */}
          <Link
            to="/"
            onClick={handleNavClick}
            className="flex items-center shrink-0 group focus:outline-hidden py-1"
          >
            <img
              src="/mh-medical-logo.png"
              alt="MH GLOBAL EDUCATION CONSULTANT"
              className="h-14 sm:h-16 md:h-18 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 2xl:gap-2 text-[13px] font-bold text-[#046C4E] whitespace-nowrap">
            {/* 1. Home (Pill Style) */}
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `whitespace-nowrap px-4 py-2 rounded-full transition-all duration-200 font-extrabold ${
                  isActive
                    ? "bg-[#057A55] text-white shadow-xs"
                    : "text-[#111827] hover:text-[#057A55] hover:bg-[#ECFDF5]"
                }`
              }
            >
              Home
            </NavLink>

            {/* 2. MBBS in Uzbekistan (Target Country) */}
            <NavLink
              to="/mbbs-in-uzbekistan"
              className={({ isActive }) =>
                `whitespace-nowrap px-3 py-2 rounded-lg transition-colors hover:text-[#057A55] hover:bg-slate-100/70 ${
                  isActive ? "text-[#057A55] font-extrabold bg-blue-50/70" : ""
                }`
              }
            >
              MBBS in Uzbekistan
            </NavLink>

            {/* 3. IUTS Uzbekistan */}
            <NavLink
              to="/universities/international-university-of-turkic-states-uzbekistan"
              className={({ isActive }) =>
                `whitespace-nowrap px-3 py-2 rounded-lg transition-colors hover:text-[#057A55] hover:bg-slate-100/70 ${
                  isActive ? "text-[#057A55] font-extrabold bg-blue-50/70" : ""
                }`
              }
            >
              IUTS Uzbekistan
            </NavLink>

            {/* 4. Fees & Eligibility Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen("fees")}
              onMouseLeave={() => setDropdownOpen(null)}
            >
              <button
                className={`whitespace-nowrap flex items-center gap-1 px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                  location.pathname === "/mbbs-fee-calculator" ||
                  location.pathname === "/mbbs-eligibility" ||
                  location.pathname === "/document-checklist"
                    ? "text-[#057A55] font-extrabold bg-blue-50/70"
                    : "hover:text-[#057A55] hover:bg-slate-100/70"
                }`}
              >
                <span>Fees & Eligibility</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70 shrink-0 text-[#057A55]" />
              </button>

              {dropdownOpen === "fees" && (
                <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 text-xs animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                  <Link
                    to="/mbbs-fee-calculator"
                    onClick={() => setDropdownOpen(null)}
                    className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-blue-50 text-slate-800 font-semibold"
                  >
                    <Calculator className="w-4 h-4 text-[#057A55] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-extrabold text-[#046C4E]">6-Year Fee Calculator</p>
                      <p className="text-[11px] text-slate-500 font-normal">Calculate total USD & INR budget</p>
                    </div>
                  </Link>

                  <Link
                    to="/mbbs-eligibility"
                    onClick={() => setDropdownOpen(null)}
                    className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-blue-50 text-slate-800 font-semibold"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-extrabold text-[#046C4E]">NEET Eligibility Checker</p>
                      <p className="text-[11px] text-slate-500 font-normal">Instant NMC rule evaluation</p>
                    </div>
                  </Link>

                  <Link
                    to="/document-checklist"
                    onClick={() => setDropdownOpen(null)}
                    className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-blue-50 text-slate-800 font-semibold"
                  >
                    <FileCheck2 className="w-4 h-4 text-[#057A55] mt-0.5 shrink-0" />
                    <div>
                      <p className="font-extrabold text-[#046C4E]">Document Checklist</p>
                      <p className="text-[11px] text-slate-500 font-normal">Apostille & Visa readiness</p>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* 5. About Us */}
            <NavLink
              to="/about-us"
              className={({ isActive }) =>
                `whitespace-nowrap px-3 py-2 rounded-lg transition-colors hover:text-[#057A55] hover:bg-slate-100/70 ${
                  isActive ? "text-[#057A55] font-extrabold bg-blue-50/70" : ""
                }`
              }
            >
              About Us
            </NavLink>

            {/* 6. Blogs */}
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                `whitespace-nowrap px-3 py-2 rounded-lg transition-colors hover:text-[#057A55] hover:bg-slate-100/70 ${
                  isActive ? "text-[#057A55] font-extrabold bg-blue-50/70" : ""
                }`
              }
            >
              Blogs
            </NavLink>

            {/* 7. Contact */}
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `whitespace-nowrap px-3 py-2 rounded-lg transition-colors hover:text-[#057A55] hover:bg-slate-100/70 ${
                  isActive ? "text-[#057A55] font-extrabold bg-blue-50/70" : ""
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          {/* Right-Side Action: Free Counselling CTA */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => onOpenLeadModal("Navbar Free Counselling CTA")}
              className="whitespace-nowrap px-5 py-3 rounded-full bg-[#057A55] hover:bg-[#046C4E] text-white font-black text-xs sm:text-sm tracking-wide transition-all duration-200 shadow-md active:scale-95 cursor-pointer flex items-center gap-1.5"
            >
              <span>Free Counselling</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Right Bar (Apply + Menu Toggle) */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={() => onOpenLeadModal("Mobile Header Free Counselling")}
              className="px-3.5 py-1.5 rounded-full bg-[#057A55] hover:bg-[#046C4E] text-white font-extrabold text-xs shadow-xs"
            >
              Apply
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#046C4E] hover:bg-slate-100 transition-colors focus:outline-hidden"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. MOBILE DRAWER MENU */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-4 pb-20 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200 max-h-[85vh] overflow-y-auto shadow-lg">
          {/* Quick Tool Cards */}
          <div className="grid grid-cols-2 gap-2.5">
            <NavLink
              to="/mbbs-fee-calculator"
              onClick={handleNavClick}
              className={({ isActive }) =>
                `flex items-center gap-2.5 p-3 rounded-2xl border text-xs font-extrabold transition-all ${
                  isActive
                    ? "bg-[#046C4E] text-white border-[#046C4E] shadow-xs"
                    : "bg-[#ECFDF5] text-[#046C4E] border-[#CFE5DF]"
                }`
              }
            >
              <Calculator className="w-4 h-4 shrink-0" />
              <span>Fee Calculator</span>
            </NavLink>
            <NavLink
              to="/mbbs-eligibility"
              onClick={handleNavClick}
              className={({ isActive }) =>
                `flex items-center gap-2.5 p-3 rounded-2xl border text-xs font-extrabold transition-all ${
                  isActive
                    ? "bg-[#0B63A8] text-white border-[#0B63A8] shadow-xs"
                    : "bg-[#EFF6FF] text-[#0B2C5A] border-[#CFE0EE]"
                }`
              }
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Eligibility</span>
            </NavLink>
          </div>

          {/* Primary Navigation Links */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-2 space-y-1">
            {[
              { to: "/", label: "Home", icon: Home, end: true },
              { to: "/mbbs-in-uzbekistan", label: "MBBS in Uzbekistan", icon: GraduationCap },
              { to: "/universities/international-university-of-turkic-states-uzbekistan", label: "IUTS Uzbekistan", icon: Building2 },
              { to: "/document-checklist", label: "Document Checklist & Visa", icon: FileCheck2 },
              { to: "/about-us", label: "About Us", icon: ShieldCheck },
              { to: "/blog", label: "Blogs & Knowledge Hub", icon: BookOpen },
              { to: "/contact", label: "Contact Us", icon: PhoneCall }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={handleNavClick}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                      isActive
                        ? "bg-[#046C4E] text-white shadow-xs"
                        : "text-[#0B2C5A] hover:bg-white"
                    }`
                  }
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0 opacity-85" />
                    <span>{item.label}</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                </NavLink>
              );
            })}
          </div>

          {/* Quick Call + Book Free Counselling */}
          <div className="space-y-2.5 pt-1">
            <a
              href={`tel:${siteConfig.phone?.replace(/\s+/g, "") || "+919310648055"}`}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0B2C5A] font-bold text-xs flex items-center justify-center gap-2 border border-slate-200 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#057A55]" />
              <span>Call Admissions Desk: {siteConfig.phoneDisplay || "+91 93106 48055"}</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLeadModal("Mobile Menu Free Consultation");
              }}
              className="w-full py-3.5 bg-[#057A55] hover:bg-[#046C4E] text-white font-black rounded-xl text-sm text-center shadow-md cursor-pointer transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Book Free Counselling</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;