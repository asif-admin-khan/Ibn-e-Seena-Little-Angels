import React from 'react';
import { ArrowRight, FileCheck, CheckCircle2, Phone, Calendar, Award } from 'lucide-react';

interface AdmissionSectionProps {
  onOpenAdmissionModal: () => void;
  onOpenTrackerModal: () => void;
}

export const AdmissionSection: React.FC<AdmissionSectionProps> = ({
  onOpenAdmissionModal,
  onOpenTrackerModal,
}) => {
  return (
    <section id="admission" className="py-20 bg-[#12372a] text-white scroll-mt-20 relative overflow-hidden">
      {/* Decorative background aura */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/90 border border-emerald-500/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-amber-300" />
            <span>Admissions Session 2026–2027</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif tracking-tight text-white">
            Admissions Information & Enrollment
          </h2>

          <p className="text-emerald-100/90 text-base sm:text-lg leading-relaxed">
            Looking for a reputable, disciplined school and college for your child? Discover quality education, moral mentorship, and modern science facilities at Ibn-e-Seena Little Angels in Pishin.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenAdmissionModal}
              className="px-7 py-3.5 bg-amber-400 hover:bg-amber-300 text-stone-900 rounded-xl font-bold text-base shadow-lg shadow-black/30 hover:scale-102 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Enquire & Apply Online</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={onOpenTrackerModal}
              className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-emerald-100 border border-white/25 rounded-xl font-bold text-sm backdrop-blur-xs transition-all cursor-pointer"
            >
              Track Existing Application
            </button>
          </div>
        </div>

        {/* Required Documents & Key Information Cards */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-stone-900">
          <div className="bg-white/95 rounded-2xl p-6 shadow-md backdrop-blur-xs border-t-4 border-amber-400">
            <div className="flex items-center gap-2.5 text-emerald-800 font-bold text-base mb-3">
              <FileCheck className="w-5 h-5 text-emerald-700" />
              <span>Required Documents</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Student B-Form / CNIC copy & Father CNIC copy</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>4 passport-sized recent photographs with blue background</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Previous School Leaving Certificate (SLC) / Character Certificate</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Previous academic report card or board mark sheet</span>
              </li>
            </ul>
          </div>

          <div className="bg-white/95 rounded-2xl p-6 shadow-md backdrop-blur-xs border-t-4 border-emerald-600">
            <div className="flex items-center gap-2.5 text-emerald-800 font-bold text-base mb-3">
              <Calendar className="w-5 h-5 text-emerald-700" />
              <span>Admission Procedure</span>
            </div>
            <ol className="space-y-2 text-xs sm:text-sm text-stone-600 list-decimal list-inside">
              <li>Submit online application form or visit campus admissions counter.</li>
              <li>Receive unique Application Reference ID for tracking.</li>
              <li>Basic entrance assessment / interview for student & parent.</li>
              <li>Fee voucher issuance & final registration confirmation.</li>
            </ol>
          </div>

          <div className="bg-white/95 rounded-2xl p-6 shadow-md backdrop-blur-xs border-t-4 border-amber-400 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 text-emerald-800 font-bold text-base mb-3">
              <Award className="w-5 h-5 text-amber-600" />
              <span>Scholarships & Concessions</span>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              We believe financial constraints should never stand between a bright child and quality education:
            </p>
            <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-stone-600">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                <span>Merit scholarship for high achievers in BISE Board.</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                <span>Sibling discounts for families with multiple students.</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                <span>Need-based fee concession on merit.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
