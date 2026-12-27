import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, Menu, X, User as UserIcon, LogOut, ShieldCheck, FileText, Compass, PhoneCall } from 'lucide-react';

interface NavbarProps {
  onOpenAdmissionModal: () => void;
  onOpenTrackerModal: () => void;
  onOpenAdminPortal: () => void;
  onOpenParentPortal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAdmissionModal,
  onOpenTrackerModal,
  onOpenAdminPortal,
  onOpenParentPortal,
}) => {
  const { user, isAdmin, signInWithGoogle, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  return (
    <>
      {/* Top Banner */}
      <div className="bg-[#09281d] text-emerald-100 text-xs py-2 px-4 border-b border-emerald-900/60">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-block w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            <span>Admissions Open for Session 2026–2027 | Pre-School to HSSC College</span>
          </div>
          <div className="flex items-center gap-4 text-emerald-200/90 text-[11px] sm:text-xs">
            <span className="flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 text-amber-400" />
              Gharshnan Road, Pishin, Balochistan
            </span>
            <span className="hidden md:inline">|</span>
            <span className="hidden md:flex items-center gap-1">
              <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
              Inquiries: +92 300 0000000
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="bg-white/95 backdrop-blur-md sticky top-0 z-40 border-b border-stone-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 gap-4">
            {/* School Branding */}
            <a href="#home" className="flex items-center gap-3.5 group">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-700 to-emerald-900 text-white flex items-center justify-center shadow-md shadow-emerald-900/20 group-hover:scale-105 transition-transform">
                <GraduationCap className="w-7 h-7 text-amber-300" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-stone-900 text-lg sm:text-xl tracking-tight leading-snug group-hover:text-emerald-800 transition-colors">
                  Ibn-e-Seena Little Angels
                </span>
                <span className="text-[11px] font-semibold text-emerald-700 tracking-wider uppercase">
                  High School & College · Pishin
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-stone-700">
              <a href="#home" className="hover:text-emerald-700 transition-colors">Home</a>
              <a href="#about" className="hover:text-emerald-700 transition-colors">About Us</a>
              <a href="#classes" className="hover:text-emerald-700 transition-colors">Classes</a>
              <a href="#facilities" className="hover:text-emerald-700 transition-colors">Facilities</a>
              <a href="#admission" className="hover:text-emerald-700 transition-colors">Admissions</a>
              <a href="#notices" className="hover:text-emerald-700 transition-colors">Notices</a>
              <a href="#contact" className="hover:text-emerald-700 transition-colors">Contact</a>

              <button
                onClick={onOpenTrackerModal}
                className="text-stone-600 hover:text-emerald-700 font-medium text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200/80 transition-colors"
                title="Check status of your admission application"
              >
                <FileText className="w-3.5 h-3.5 text-emerald-700" />
                Track Application
              </button>
            </nav>

            {/* Action & Auth CTA */}
            <div className="hidden sm:flex items-center gap-3">
              <button
                onClick={onOpenAdmissionModal}
                className="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-all hover:shadow-md cursor-pointer flex items-center gap-2"
              >
                <span>Apply Online</span>
              </button>

              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    className="flex items-center gap-2.5 p-1.5 rounded-full hover:bg-stone-100 transition-colors cursor-pointer border border-stone-200"
                    aria-label="User menu"
                  >
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt={user.displayName || 'User'}
                        className="w-8 h-8 rounded-full object-cover border border-emerald-600"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold text-xs">
                        {user.displayName?.[0] || user.email?.[0] || 'U'}
                      </div>
                    )}
                    <span className="hidden xl:inline text-xs font-semibold text-stone-800 max-w-[120px] truncate">
                      {user.displayName || user.email?.split('@')[0]}
                    </span>
                  </button>

                  {/* Dropdown Menu */}
                  {profileDropdownOpen && (
                    <div
                      className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-stone-200 py-2 z-50 text-stone-800"
                      onClick={() => setProfileDropdownOpen(false)}
                    >
                      <div className="px-4 py-2 border-b border-stone-100">
                        <p className="text-xs text-stone-500 font-medium">Signed in as</p>
                        <p className="text-sm font-bold text-stone-900 truncate">{user.displayName || user.email}</p>
                        {isAdmin && (
                          <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                            <ShieldCheck className="w-3 h-3 text-amber-700" />
                            School Administrator / Principal
                          </span>
                        )}
                      </div>

                      {isAdmin ? (
                        <button
                          onClick={onOpenAdminPortal}
                          className="w-full text-left px-4 py-2.5 text-sm hover:bg-emerald-50 text-emerald-800 font-semibold flex items-center gap-2 cursor-pointer"
                        >
                          <ShieldCheck className="w-4 h-4 text-emerald-700" />
                          Admin Dashboard
                        </button>
                      ) : (
                        <button
                          onClick={onOpenParentPortal}
                          className="w-full text-left px-4 py-2.5 text-sm hover:bg-emerald-50 text-emerald-800 font-semibold flex items-center gap-2 cursor-pointer"
                        >
                          <FileText className="w-4 h-4 text-emerald-700" />
                          My Applications & Inquiries
                        </button>
                      )}

                      <button
                        onClick={onOpenTrackerModal}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-stone-50 text-stone-700 flex items-center gap-2 cursor-pointer"
                      >
                        <FileText className="w-4 h-4 text-stone-500" />
                        Track Application
                      </button>

                      <div className="border-t border-stone-100 my-1"></div>

                      <button
                        onClick={logout}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-red-50 text-red-600 font-medium flex items-center gap-2 cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 text-red-500" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={signInWithGoogle}
                  className="border border-stone-300 hover:border-emerald-600 hover:bg-emerald-50 text-stone-700 hover:text-emerald-800 px-3.5 py-2 rounded-lg font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer"
                  title="Sign in with Google for Parent/Student or Staff Portal"
                >
                  <UserIcon className="w-4 h-4 text-emerald-700" />
                  <span>Sign In</span>
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={onOpenAdmissionModal}
                className="bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold"
              >
                Apply
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-stone-700 hover:text-emerald-700 focus:outline-hidden"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-stone-200 bg-white px-4 pt-3 pb-6 space-y-3">
            <div className="grid gap-2 font-medium text-stone-700">
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-stone-100"
              >
                Home
              </a>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-stone-100"
              >
                About Us
              </a>
              <a
                href="#classes"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-stone-100"
              >
                Classes & Programs
              </a>
              <a
                href="#facilities"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-stone-100"
              >
                Facilities
              </a>
              <a
                href="#admission"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-stone-100"
              >
                Admissions
              </a>
              <a
                href="#notices"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-stone-100"
              >
                Notices
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-stone-100"
              >
                Contact
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTrackerModal();
                }}
                className="text-left px-3 py-2 rounded-lg hover:bg-stone-100 text-emerald-800 font-semibold"
              >
                Track Admission Application
              </button>
            </div>

            <div className="border-t border-stone-200 pt-3 flex flex-col gap-2">
              {user ? (
                <>
                  <div className="px-3 py-2 bg-stone-50 rounded-lg">
                    <p className="text-xs text-stone-500">Signed in as</p>
                    <p className="text-sm font-bold text-stone-900">{user.displayName || user.email}</p>
                    {isAdmin && (
                      <span className="inline-block mt-1 text-[11px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                        Administrator
                      </span>
                    )}
                  </div>

                  {isAdmin ? (
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenAdminPortal();
                      }}
                      className="w-full text-center py-2.5 rounded-lg bg-emerald-700 text-white font-bold text-sm"
                    >
                      Open Admin Dashboard
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenParentPortal();
                      }}
                      className="w-full text-center py-2.5 rounded-lg bg-emerald-700 text-white font-bold text-sm"
                    >
                      My Applications & Inquiries
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      logout();
                    }}
                    className="w-full text-center py-2 rounded-lg border border-red-200 text-red-600 font-semibold text-sm"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    signInWithGoogle();
                  }}
                  className="w-full text-center py-2.5 rounded-lg border border-emerald-600 bg-emerald-50 text-emerald-800 font-bold text-sm"
                >
                  Sign In with Google
                </button>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
};
