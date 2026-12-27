import React, { useState } from 'react';
import { BookOpen, GraduationCap, Trophy, Atom, Baby, ChevronRight, CheckCircle2 } from 'lucide-react';

interface AcademicProgramsProps {
  onSelectProgramForAdmission: (programName: string) => void;
}

export const AcademicPrograms: React.FC<AcademicProgramsProps> = ({ onSelectProgramForAdmission }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'school' | 'college'>('all');

  const programs = [
    {
      id: 'early-childhood',
      category: 'school',
      icon: Baby,
      title: 'Pre-School / Little Angels Wing',
      subtitle: 'Playgroup, Nursery & Kindergarten (Prep)',
      description: 'Sensory-rich, joyful foundational learning focused on phonics, motor skills, social interaction, moral stories, and basic numbers in an encouraging environment.',
      subjects: ['Urdu & English Phonics', 'Numbers & Shapes', 'Interactive Rhymes', 'Arts & Crafts', 'Islamic Etiquettes'],
      tag: 'Ages 3–5 Years',
      color: 'border-emerald-600',
      badgeColor: 'bg-emerald-50 text-emerald-800'
    },
    {
      id: 'primary',
      category: 'school',
      icon: BookOpen,
      title: 'Primary Education',
      subtitle: 'Classes 1 through 5',
      description: 'Building strong foundations in mathematics, reading fluency, bilingual language comprehension, general science observations, and ethical character building.',
      subjects: ['General Science', 'Mathematics', 'English & Urdu', 'Social Studies', 'Islamiat & Quranic Reading', 'Basic Computer'],
      tag: 'Classes 1 to 5',
      color: 'border-emerald-600',
      badgeColor: 'bg-emerald-50 text-emerald-800'
    },
    {
      id: 'middle',
      category: 'school',
      icon: GraduationCap,
      title: 'Middle Education',
      subtitle: 'Classes 6 through 8',
      description: 'Fostering analytical thinking, rigorous scientific principles, essay composition, and practical computer skills to transition seamlessly into Matric board preparation.',
      subjects: ['Physics, Chem, Bio Basics', 'Algebra & Geometry', 'Computer Literacy & Coding Basics', 'Pak Studies', 'English Grammar'],
      tag: 'Classes 6 to 8',
      color: 'border-emerald-700',
      badgeColor: 'bg-emerald-100 text-emerald-900'
    },
    {
      id: 'secondary',
      category: 'school',
      icon: Trophy,
      title: 'Secondary Education (Matric / SSC)',
      subtitle: 'Classes 9 & 10 (BISE Quetta Board)',
      description: 'High-standard preparation for Balochistan Board examinations with dedicated science laboratories, mock tests, past paper analysis, and career guidance.',
      subjects: ['Science Group (Biology)', 'Science Group (Computer Science)', 'Arts / Humanities Group', 'Maths, Physics, Chem'],
      tag: 'Matric SSC I & II',
      color: 'border-amber-500',
      badgeColor: 'bg-amber-50 text-amber-900'
    },
    {
      id: 'college-fsc',
      category: 'college',
      icon: Atom,
      title: 'College Section (HSSC / Inter)',
      subtitle: '1st & 2nd Year (Pre-Medical & Pre-Engineering)',
      description: 'Comprehensive intermediate college education with fully equipped laboratory practicals, specialized subject professors, and MDCAT/ECAT guidance for future professionals.',
      subjects: ['F.Sc Pre-Medical (Physics, Chem, Bio)', 'F.Sc Pre-Engineering (Physics, Chem, Math)', 'ICS (Computer Science)', 'English & Pak Studies'],
      tag: 'HSSC 11th & 12th',
      color: 'border-emerald-800',
      badgeColor: 'bg-emerald-800 text-emerald-100'
    }
  ];

  const filteredPrograms = activeTab === 'all'
    ? programs
    : programs.filter(p => p.category === activeTab);

  return (
    <section id="classes" className="py-20 lg:py-28 bg-stone-100/70 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <span>Academic Excellence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 font-serif tracking-tight">
            Our Academic Programs
          </h2>
          <p className="mt-3 text-stone-600 text-base sm:text-lg">
            A comprehensive educational journey from early childhood development to college graduation in Pishin.
          </p>

          {/* Filter Tabs */}
          <div className="mt-8 inline-flex p-1 bg-stone-200/80 rounded-xl">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-white text-emerald-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              All Levels
            </button>
            <button
              onClick={() => setActiveTab('school')}
              className={`px-5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'school'
                  ? 'bg-white text-emerald-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              School Wing (Pre-K to 10th)
            </button>
            <button
              onClick={() => setActiveTab('college')}
              className={`px-5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'college'
                  ? 'bg-white text-emerald-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              College Wing (11th & 12th HSSC)
            </button>
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredPrograms.map((prog) => {
            const Icon = prog.icon;
            return (
              <div
                key={prog.id}
                className="bg-white rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-200/80 flex flex-col justify-between group hover:-translate-y-1 relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 right-0 h-1.5 ${prog.color.replace('border-', 'bg-')}`} />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-emerald-700" />
                    </div>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${prog.badgeColor}`}>
                      {prog.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-stone-900 group-hover:text-emerald-800 transition-colors">
                    {prog.title}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-700 mb-3">
                    {prog.subtitle}
                  </p>

                  <p className="text-stone-600 text-sm leading-relaxed mb-5">
                    {prog.description}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-stone-100">
                    <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">Key Highlights:</p>
                    <ul className="space-y-1.5">
                      {prog.subjects.map((subj, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-stone-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{subj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-stone-100">
                  <button
                    onClick={() => onSelectProgramForAdmission(prog.title)}
                    className="w-full py-2.5 px-4 rounded-xl bg-stone-50 hover:bg-emerald-700 text-stone-800 hover:text-white font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer group/btn"
                  >
                    <span>Apply for {prog.tag}</span>
                    <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center mt-10 text-stone-500 text-xs sm:text-sm max-w-xl mx-auto">
          Please contact our admissions office or call our helpline to confirm currently available seats, subject combinations, and admission schedules.
        </p>
      </div>
    </section>
  );
};
