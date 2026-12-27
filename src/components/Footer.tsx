import React from 'react';
import { GraduationCap, Heart, MapPin, Phone, Mail, MessageCircle, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onOpenAdmissionModal: () => void;
  onOpenTrackerModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmissionModal, onOpenTrackerModal }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#09281d] text-emerald-100/90 pt-16 pb-10 border-t border-emerald-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-emerald-900/60">
          {/* Col 1: Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-800 text-amber-300 flex items-center justify-center shadow-md">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="font-extrabold text-white text-base block font-serif leading-tight">
                  Ibn-e-Seena Little Angels
                </span>
                <span className="text-[10px] text-amber-400 font-semibold tracking-wider uppercase">
                  High School & College · Pishin
                </span>
              </div>
            </div>

            <p className="text-xs text-emerald-200/80 leading-relaxed">
              Inspiring young minds and building strong foundations in scientific inquiry, ethical character, and academic mastery across Balochistan.
            </p>

            <div className="flex items-center gap-2 text-xs text-amber-300 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Affiliated with BISE Quetta</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-serif uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#home" className="hover:text-amber-300 transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-300 transition-colors">About Our School</a>
              </li>
              <li>
                <a href="#classes" className="hover:text-amber-300 transition-colors">Academic Classes & Wings</a>
              </li>
              <li>
                <a href="#facilities" className="hover:text-amber-300 transition-colors">Science Labs & Facilities</a>
              </li>
              <li>
                <a href="#notices" className="hover:text-amber-300 transition-colors">Latest School Notices</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-amber-300 transition-colors">Contact Administration</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Academic Admissions */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-serif uppercase tracking-wider">
              Admissions 2026–27
            </h4>
            <ul className="space-y-2 text-xs">
              <li>Pre-School (Playgroup, Nursery, Prep)</li>
              <li>Primary School (Class 1 to 5)</li>
              <li>Middle Wing (Class 6 to 8)</li>
              <li>Matric / SSC Science & Arts (Class 9 & 10)</li>
              <li>College HSSC F.Sc (Pre-Med & Pre-Eng)</li>
            </ul>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={onOpenAdmissionModal}
                className="text-left text-xs text-amber-300 hover:text-amber-200 font-bold underline cursor-pointer"
              >
                → Apply for Online Admission
              </button>
              <button
                onClick={onOpenTrackerModal}
                className="text-left text-xs text-emerald-300 hover:text-white font-semibold underline cursor-pointer"
              >
                → Track Submitted Application
              </button>
            </div>
          </div>

          {/* Col 4: Campus Contact */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-serif uppercase tracking-wider">
              Campus Location
            </h4>
            <p className="text-xs text-emerald-200/90 leading-relaxed flex items-start gap-2">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Gharshinan / Gharshnan Road, Pishin, Balochistan, Pakistan</span>
            </p>
            <p className="text-xs text-emerald-200/90 flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <span>+92 826 421000 / +92 300 0000000</span>
            </p>
            <p className="text-xs text-emerald-200/90 flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <span>info@ibneseena.edu.pk</span>
            </p>
            <p className="text-xs text-emerald-300/80">
              Office Hours: Mon–Sat (8:00 AM – 2:00 PM)
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-emerald-300/70 gap-4">
          <p>© {currentYear} Ibn-e-Seena Little Angels High School & College. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Committed to educational enlightenment in Pishin</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
