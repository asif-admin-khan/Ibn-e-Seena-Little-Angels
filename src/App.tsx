import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { AcademicPrograms } from './components/AcademicPrograms';
import { FacilitiesSection } from './components/FacilitiesSection';
import { AdmissionSection } from './components/AdmissionSection';
import { NoticeBoard } from './components/NoticeBoard';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AdmissionFormModal } from './components/AdmissionFormModal';
import { ApplicationTracker } from './components/ApplicationTracker';
import { AdminPortal } from './components/AdminPortal';
import { StudentParentPortal } from './components/StudentParentPortal';
import { MessageCircle } from 'lucide-react';

function SchoolApp() {
  const [isAdmissionModalOpen, setIsAdmissionModalOpen] = useState(false);
  const [isTrackerModalOpen, setIsTrackerModalOpen] = useState(false);
  const [isAdminPortalOpen, setIsAdminPortalOpen] = useState(false);
  const [isParentPortalOpen, setIsParentPortalOpen] = useState(false);
  const [preselectedProgram, setPreselectedProgram] = useState('');

  const handleOpenAdmissionWithProgram = (program: string) => {
    setPreselectedProgram(program);
    setIsAdmissionModalOpen(true);
  };

  const handleOpenGeneralAdmission = () => {
    setPreselectedProgram('');
    setIsAdmissionModalOpen(true);
  };

  const schoolWhatsApp = '923000000000';

  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-800 selection:bg-emerald-700 selection:text-white">
      {/* Navigation */}
      <Navbar
        onOpenAdmissionModal={handleOpenGeneralAdmission}
        onOpenTrackerModal={() => setIsTrackerModalOpen(true)}
        onOpenAdminPortal={() => setIsAdminPortalOpen(true)}
        onOpenParentPortal={() => setIsParentPortalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero
          onOpenAdmissionModal={handleOpenGeneralAdmission}
          onOpenTrackerModal={() => setIsTrackerModalOpen(true)}
        />

        <AboutSection />

        <AcademicPrograms onSelectProgramForAdmission={handleOpenAdmissionWithProgram} />

        <FacilitiesSection />

        <AdmissionSection
          onOpenAdmissionModal={handleOpenGeneralAdmission}
          onOpenTrackerModal={() => setIsTrackerModalOpen(true)}
        />

        <NoticeBoard />

        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenAdmissionModal={handleOpenGeneralAdmission}
        onOpenTrackerModal={() => setIsTrackerModalOpen(true)}
      />

      {/* Floating WhatsApp Action Button */}
      <a
        href={`https://wa.me/${schoolWhatsApp}?text=${encodeURIComponent(
          'Assalam-o-Alaikum, I am inquiring about Ibn-e-Seena Little Angels High School & College, Pishin.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#1EBE5D] text-white p-3.5 sm:px-4 sm:py-3 rounded-full shadow-2xl flex items-center gap-2 font-bold text-sm hover:scale-105 transition-all"
        title="Chat with School on WhatsApp"
        aria-label="WhatsApp Inquiry"
      >
        <MessageCircle className="w-6 h-6 fill-white" />
        <span className="hidden sm:inline">WhatsApp Helpdesk</span>
      </a>

      {/* Modals & Portals */}
      <AdmissionFormModal
        isOpen={isAdmissionModalOpen}
        onClose={() => setIsAdmissionModalOpen(false)}
        defaultProgram={preselectedProgram}
      />

      <ApplicationTracker
        isOpen={isTrackerModalOpen}
        onClose={() => setIsTrackerModalOpen(false)}
      />

      <AdminPortal
        isOpen={isAdminPortalOpen}
        onClose={() => setIsAdminPortalOpen(false)}
      />

      <StudentParentPortal
        isOpen={isParentPortalOpen}
        onClose={() => setIsParentPortalOpen(false)}
        onOpenAdmissionModal={handleOpenGeneralAdmission}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <SchoolApp />
    </AuthProvider>
  );
}
