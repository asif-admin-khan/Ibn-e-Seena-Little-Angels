import React from 'react';
import { Microscope, Monitor, BookOpen, HeartHandshake, Shield, Trophy, CheckCircle, Sparkles } from 'lucide-react';

export const FacilitiesSection: React.FC = () => {
  const facilities = [
    {
      icon: Microscope,
      title: 'Advanced Science Labs',
      description: 'Dedicated, well-ventilated Physics, Chemistry, and Biology laboratories equipped with modern apparatus for hands-on experimentation and board practical exams.',
      badge: 'Practical Learning'
    },
    {
      icon: Monitor,
      title: 'Modern Computer & IT Lab',
      description: 'High-speed internet workstations providing digital literacy, coding foundations, office productivity tools, and computer science curriculum.',
      badge: 'Digital Era'
    },
    {
      icon: HeartHandshake,
      title: 'Character Building & Discipline',
      description: 'Islamic moral values, respect, honesty, daily assemblies, and civic responsibility woven into every stage of student life.',
      badge: 'Tarbiyah Focus'
    },
    {
      icon: BookOpen,
      title: 'Comprehensive Library',
      description: 'Curated collection of reference encyclopedias, Islamic history, Urdu literature, English readers, and competitive exam preparation resources.',
      badge: 'Reading Culture'
    },
    {
      icon: Trophy,
      title: 'Sports & Physical Health',
      description: 'Spacious outdoor courtyard for cricket, football, badminton, annual sports galas, and fitness training under qualified supervision.',
      badge: 'Active Campus'
    },
    {
      icon: Shield,
      title: 'Safe & Secure Campus',
      description: 'Gated boundary wall, 24/7 security vigilance, clean drinking water, and uninterrupted power backup ensuring peace of mind for families.',
      badge: 'Protected Environment'
    }
  ];

  return (
    <section id="facilities" className="py-20 lg:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Why Choose Ibn-e-Seena</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 font-serif tracking-tight">
            Campus Facilities & Values
          </h2>
          <p className="mt-3 text-stone-600 text-base sm:text-lg">
            Empowering students in Pishin with state-of-the-art facilities, supportive mentorship, and moral education.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((fac, idx) => {
            const Icon = fac.icon;
            return (
              <div
                key={idx}
                className="p-7 rounded-2xl bg-stone-50 border border-stone-200/90 hover:border-emerald-500/60 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-white border border-stone-200 text-emerald-800 flex items-center justify-center shadow-xs group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100/70 text-emerald-900">
                      {fac.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-stone-900 mb-2 group-hover:text-emerald-800 transition-colors">
                    {fac.title}
                  </h3>

                  <p className="text-stone-600 text-sm leading-relaxed">
                    {fac.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-stone-200/60 flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Available on Pishin Campus</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
