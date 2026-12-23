import React, { useState, useEffect } from "react";
import {
  FileCheck2,
  CheckCircle2,
  Circle,
  Printer,
  RotateCcw,
  Sparkles,
  Download,
  AlertCircle,
  ShieldCheck,
  ChevronRight
} from "lucide-react";

export function DocumentChecklistTracker({ onOpenLeadModal }) {
  const defaultDocuments = [
    {
      id: "doc-1",
      category: "Academic Records",
      title: "Class 10th Marksheet & Passing Certificate",
      description: "Original required for age and date of birth verification. Minimum 2 attested copies.",
      required: true
    },
    {
      id: "doc-2",
      category: "Academic Records",
      title: "Class 12th Marksheet (PCB Subjects)",
      description: "Must show minimum 50% aggregate in Physics, Chemistry, Biology (40% for SC/ST/OBC).",
      required: true
    },
    {
      id: "doc-3",
      category: "Statutory Entrance",
      title: "NEET-UG Scorecard (Valid 3 Years)",
      description: "Must meet qualifying percentile cutoff under NMC Gazette FMGL regulations.",
      required: true
    },
    {
      id: "doc-4",
      category: "Travel & Identity",
      title: "Original Passport (Min. 18 Months Validity)",
      description: "Must contain at least 2 blank visa pages. Clear front and back bio-data scans.",
      required: true
    },
    {
      id: "doc-5",
      category: "Medical Clearance",
      title: "Government Hospital Health & HIV Negative Certificate",
      description: "Issued within 30 days of application. Certified blood report showing negative HIV and Hepatitis B/C.",
      required: true
    },
    {
      id: "doc-6",
      category: "Consular Legalization",
      title: "Ministry of External Affairs (MEA) Apostille Attestation",
      description: "Original 12th marksheet must have an apostille sticker issued by the MEA, Government of India.",
      required: true
    },
    {
      id: "doc-7",
      category: "Consular Legalization",
      title: "Notarized Russian / Uzbek Legal Translation",
      description: "English marksheet and birth certificate translated and notarized by a sworn official translator.",
      required: true
    },
    {
      id: "doc-8",
      category: "Photographs",
      title: "15 Passport-Size Photographs (35mm x 45mm)",
      description: "Matte finish, white background, 80% face coverage, without spectacles or glare.",
      required: true
    },
    {
      id: "doc-9",
      category: "Financial Documents",
      title: "Parent / Sponsor Bank Statement & Sponsorship Affidavit",
      description: "Last 6 months bank statement showing minimum ₹4-5 Lakhs closing balance for student maintenance.",
      required: false
    },
    {
      id: "doc-10",
      category: "Travel & Identity",
      title: "Police Clearance Certificate (PCC)",
      description: "Issued by Regional Passport Office (RPO) within 3 months of departure.",
      required: false
    }
  ];

  // Load state from localStorage
  const [checkedDocs, setCheckedDocs] = useState(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("mh_doc_checklist");
        return saved ? JSON.parse(saved) : {};
      } catch (e) {
        return {};
      }
    }
    return {};
  });

  const handleToggle = (id) => {
    const updated = { ...checkedDocs, [id]: !checkedDocs[id] };
    setCheckedDocs(updated);
    try {
      localStorage.setItem("mh_doc_checklist", JSON.stringify(updated));
    } catch (e) {
      // Ignore
    }
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset your checklist progress?")) {
      setCheckedDocs({});
      localStorage.removeItem("mh_doc_checklist");
    }
  };

  const totalCount = defaultDocuments.length;
  const completedCount = Object.values(checkedDocs).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  const handlePrint = () => {
    window.print();
  };

  const mandatoryDocs = defaultDocuments.filter((d) => d.required);
  const mandatoryRemaining = mandatoryDocs.filter((d) => !checkedDocs[d.id]).length;

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-[#CFE5DF] p-6 sm:p-8 lg:p-10 font-sans space-y-6 print:shadow-none print:border-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ECFDF5] text-[#046C4E] text-xs font-extrabold uppercase tracking-wider border border-[#CFE5DF]">
            <FileCheck2 className="w-3.5 h-3.5 text-[#057A55]" />
            <span>Interactive Document Tracker</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#0B2C5A] tracking-tight">
            Uzbekistan MBBS Document Readiness Checklist
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm">
            Track your required admission, Apostille, and A-2 student visa documents step-by-step.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 self-start sm:self-auto shrink-0 print:hidden">
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#046C4E] border border-[#CFE5DF] text-xs font-extrabold transition-colors cursor-pointer shadow-2xs"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Checklist</span>
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-rose-50 hover:text-[#B8441E] text-slate-600 border border-slate-200 text-xs font-bold transition-colors cursor-pointer"
            title="Reset checked items"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Progress Summary Card */}
      <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0B2C5A]">
              Your Document Readiness
            </span>
            <p className="text-xs text-slate-500">
              {mandatoryRemaining === 0
                ? "All mandatory documents are marked ready!"
                : `${mandatoryRemaining} mandatory document${mandatoryRemaining > 1 ? "s" : ""} remaining`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white border border-[#CFE5DF] text-xs font-extrabold text-[#046C4E]">
              {completedCount} / {totalCount} Completed
            </span>
            <span className="px-3 py-1 rounded-full bg-[#046C4E] text-white text-xs font-extrabold">
              {progressPercent}%
            </span>
          </div>
        </div>
        <div className="w-full h-3 bg-slate-200/70 rounded-full overflow-hidden">
          <div
            className="h-full bg-linear-to-r from-[#0B2C5A] via-[#046C4E] to-[#10B981] transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* 2-Column Document Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {defaultDocuments.map((doc, idx) => {
          const isChecked = !!checkedDocs[doc.id];
          return (
            <div
              key={doc.id}
              onClick={() => handleToggle(doc.id)}
              className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                isChecked
                  ? "bg-[#ECFDF5] border-[#057A55] shadow-xs"
                  : "bg-white border-slate-200 hover:border-[#CFE5DF] hover:bg-slate-50/70 shadow-2xs"
              }`}
            >
              <div className="pt-0.5 shrink-0">
                {isChecked ? (
                  <CheckCircle2 className="w-5 h-5 text-[#057A55]" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-300" />
                )}
              </div>

              <div className="flex-1 space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#E5F0F9] text-[#0B63A8] border border-[#CFE0EE]">
                    {doc.category}
                  </span>
                  {doc.required ? (
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#FAEAE3] text-[#B8441E] border border-[#F0D5C8]">
                      Mandatory
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                      Optional
                    </span>
                  )}
                </div>

                <h4
                  className={`text-sm font-extrabold leading-snug ${
                    isChecked ? "line-through text-slate-500" : "text-[#0B2C5A]"
                  }`}
                >
                  {idx + 1}. {doc.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">{doc.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Assistance Footer Card */}
      <div className="p-5 sm:p-6 rounded-2xl bg-linear-to-r from-[#0B2C5A] via-[#046C4E] to-[#057A55] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md print:hidden">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6 text-[#A7F3D0]" />
          </div>
          <div className="space-y-0.5">
            <p className="text-sm font-extrabold text-white">
              Need Help with MEA Apostille &amp; Notarization?
            </p>
            <p className="text-xs text-emerald-100/90 leading-relaxed">
              MH GLOBAL EDUCATION CONSULTANT handles complete government apostille, embassy translation, and visa teletex clearances.
            </p>
          </div>
        </div>
        <button
          onClick={() => onOpenLeadModal("Apostille & Document Support Request")}
          className="px-5 py-2.5 bg-white hover:bg-[#ECFDF5] text-[#0B2C5A] text-xs font-extrabold rounded-xl transition-colors shrink-0 cursor-pointer shadow-sm active:scale-98"
        >
          Get Free Document Assistance
        </button>
      </div>
    </div>
  );
}
