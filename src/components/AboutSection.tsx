import React from 'react';
import { Target, HeartHandshake, Lightbulb, Compass, Award, Check } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column: Narrative & Mission */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5 text-emerald-700" />
              <span>About Our Institution</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight font-serif">
              Rooted in Wisdom, <br />
              <span className="text-emerald-700">Prepared for Tomorrow</span>
            </h2>

            <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
              Welcome to <strong>Ibn-e-Seena Little Angels High School & College</strong>, located on Gharshnan Road, Pishin, Balochistan. Named after the historic polymath Ibn-e-Seena (Avicenna), our institution embodies a deep commitment to scientific curiosity, moral rectitude, and intellectual discipline.
            </p>

            <p className="text-stone-600 text-base leading-relaxed">
              Our goal is to support every child through an empowering educational journey. We nurture young minds from their early developmental stages in preschool all the way to college matriculation, equipping them with the academic prowess, digital skills, and ethical grounding required to excel in higher education and serve the nation.
            </p>

            {/* Core Values Bullets */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-stone-50 border border-stone-100">
                <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800 shrink-0">
                  <Lightbulb className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-stone-900">Inquiry-Based Learning</h4>
                  <p className="text-xs text-stone-500 mt-0.5">Encouraging questioning, experimental labs, and problem solving.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-stone-50 border border-stone-100">
                <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800 shrink-0">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-stone-900">Character & Tarbiyah</h4>
                  <p className="text-xs text-stone-500 mt-0.5">Instilling honesty, civic duty, discipline, and mutual respect.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-stone-50 border border-stone-100">
                <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800 shrink-0">
                  <Target className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-stone-900">Board Exam Mastery</h4>
                  <p className="text-xs text-stone-500 mt-0.5">Dedicated coaching for BISE Quetta SSC & HSSC examinations.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-stone-50 border border-stone-100">
                <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800 shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-stone-900">Safe & Caring Campus</h4>
                  <p className="text-xs text-stone-500 mt-0.5">Disciplined, peaceful, and supportive environment for all learners.</p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-sm transition-all"
              >
                Contact School Administration
              </a>
              <a
                href="#classes"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-stone-300 hover:border-emerald-600 hover:bg-stone-50 text-stone-700 font-bold text-sm transition-all"
              >
                View Academic Classes
              </a>
            </div>
          </div>

          {/* Right Column: Visual Composite & Principal's Note */}
          <div className="relative">
            <div className="relative mx-auto rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=85"
                alt="Students learning attentively in Ibn-e-Seena Little Angels classroom"
                className="w-full h-[440px] object-cover hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-6">
                <div className="text-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">Inspiring The Future Leaders</p>
                  <p className="text-lg font-bold font-serif">A sanctuary for knowledge, character, and lifelong curiosity.</p>
                </div>
              </div>
            </div>

            {/* Float Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-xl shadow-xl border border-stone-200/80 max-w-xs hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-lg">
                  ★
                </div>
                <div>
                  <p className="font-extrabold text-stone-900 text-sm">Recognized Center</p>
                  <p className="text-xs text-stone-500">Pishin, Balochistan</p>
                </div>
              </div>
              <p className="text-xs text-stone-600 mt-2.5 leading-relaxed">
                Empowering students across Pishin district with modern science, languages, and moral ethics.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
