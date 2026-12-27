import React from 'react';
import { Sparkles, ArrowRight, CheckCircle2, BookOpen, Users, Award, ShieldCheck, MessageCircle } from 'lucide-react';

interface HeroProps {
  onOpenAdmissionModal: () => void;
  onOpenTrackerModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAdmissionModal, onOpenTrackerModal }) => {
  return (
    <section id="home" className="relative min-h-[640px] flex items-center overflow-hidden">
      {/* Background with Dark Forest Green overlay & Unsplash image */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0 scale-105 transform transition-transform duration-1000"
        style={{
          backgroundImage: `linear-gradient(92deg, rgba(7, 45, 32, 0.94) 0%, rgba(7, 45, 32, 0.82) 48%, rgba(7, 45, 32, 0.62) 100%), url('https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1920&q=85')`,
        }}
      />

      {/* Decorative ambient subtle light */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-white">
        <div className="max-w-3xl space-y-6">
          {/* Institutional Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-900/80 border border-emerald-600/40 text-amber-300 text-xs sm:text-sm font-semibold tracking-wider uppercase backdrop-blur-xs">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Excellence in Education · Pishin, Balochistan</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-serif tracking-tight leading-[1.15] text-white">
            Ibn-e-Seena Little Angels <br />
            <span className="text-amber-300">High School & College</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg lg:text-xl text-emerald-100/90 font-normal leading-relaxed max-w-2xl">
            Inspiring young minds, building strong foundations in scientific inquiry and moral virtue, and preparing students from Pre-School to College for a brighter future.
          </p>

          {/* Actions */}
          <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              onClick={onOpenAdmissionModal}
              className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-stone-900 rounded-xl font-bold text-base shadow-lg shadow-amber-900/30 hover:shadow-xl transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Apply for Admission</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <a
              href="#about"
              className="px-6 py-3.5 bg-emerald-800/90 hover:bg-emerald-700/90 text-white border border-emerald-600/50 rounded-xl font-bold text-base backdrop-blur-xs transition-all flex items-center gap-2"
            >
              <span>Discover Our Campus</span>
            </a>

            <button
              onClick={onOpenTrackerModal}
              className="px-5 py-3.5 bg-black/20 hover:bg-black/35 text-emerald-200 border border-white/20 rounded-xl font-semibold text-sm backdrop-blur-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Track Application</span>
            </button>
          </div>

          {/* Highlights Row */}
          <div className="pt-8 border-t border-emerald-800/60 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-stone-200">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-emerald-800/60 text-amber-300">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-sm text-white">Pre-K to HSSC</p>
                <p className="text-xs text-emerald-200/80">Complete Pathway</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-emerald-800/60 text-amber-300">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-sm text-white">BISE Board</p>
                <p className="text-xs text-emerald-200/80">Affiliated Center</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-emerald-800/60 text-amber-300">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-sm text-white">Science & Labs</p>
                <p className="text-xs text-emerald-200/80">Modern Facilities</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-emerald-800/60 text-amber-300">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-sm text-white">Expert Faculty</p>
                <p className="text-xs text-emerald-200/80">Dedicated Mentors</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
