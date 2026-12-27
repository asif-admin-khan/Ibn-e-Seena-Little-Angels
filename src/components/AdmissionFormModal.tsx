import React, { useState } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import confetti from 'canvas-confetti';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { AdmissionApplication } from '../types';
import { X, CheckCircle2, GraduationCap, Printer, MessageCircle, AlertCircle, Copy, Check } from 'lucide-react';

interface AdmissionFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProgram?: string;
}

export const AdmissionFormModal: React.FC<AdmissionFormModalProps> = ({
  isOpen,
  onClose,
  defaultProgram = '',
}) => {
  const { user } = useAuth();

  const [studentName, setStudentName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [gradeLevel, setGradeLevel] = useState(defaultProgram || 'Primary (Class 1–5)');
  const [gender, setGender] = useState('Male');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [previousSchool, setPreviousSchool] = useState('');
  const [address, setAddress] = useState('Pishin, Balochistan');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submittedApp, setSubmittedApp] = useState<AdmissionApplication | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!studentName.trim() || !fatherName.trim() || !phone.trim() || !gradeLevel) {
      setErrorMsg('Please fill in all mandatory fields.');
      return;
    }

    setSubmitting(true);

    // Generate clean unique application reference ID e.g., ISLA-2026-7842
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const appId = `ISLA-2026-${randomSuffix}`;

    const newApp: AdmissionApplication = {
      id: appId,
      applicantUid: user ? user.uid : 'guest',
      studentName: studentName.trim(),
      fatherName: fatherName.trim(),
      phone: phone.trim(),
      whatsappNumber: whatsappNumber.trim() || phone.trim(),
      gradeLevel,
      gender,
      dateOfBirth,
      previousSchool: previousSchool.trim() || 'N/A',
      address: address.trim() || 'Pishin, Balochistan',
      status: 'submitted',
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      await setDoc(doc(db, 'admissions', appId), newApp);

      // Trigger Confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#087f5b', '#f5bd45', '#12372a', '#ffffff'],
        });
      } catch {
        // Safe if confetti fails
      }

      setSubmittedApp(newApp);
    } catch (err: unknown) {
      console.error('Admission submission error:', err);
      try {
        handleFirestoreError(err, OperationType.CREATE, `admissions/${appId}`);
      } catch {
        // Fallback user error
      }
      setErrorMsg('Failed to save application to the school database. Please check your connection or contact our office.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyId = () => {
    if (submittedApp) {
      navigator.clipboard.writeText(submittedApp.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const schoolWhatsApp = '923000000000';
  const getWhatsAppShareUrl = () => {
    if (!submittedApp) return '#';
    const text =
      `*Online Admission Submission*\n` +
      `*School:* Ibn-e-Seena Little Angels High School & College, Pishin\n` +
      `*Ref ID:* ${submittedApp.id}\n` +
      `*Student Name:* ${submittedApp.studentName}\n` +
      `*Father Name:* ${submittedApp.fatherName}\n` +
      `*Class Applied:* ${submittedApp.gradeLevel}\n` +
      `*Phone:* ${submittedApp.phone}\n` +
      `*Address:* ${submittedApp.address}\n\n` +
      `Please confirm receipt and let us know when the assessment/interview is scheduled. Thank you!`;
    return `https://wa.me/${schoolWhatsApp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden border border-stone-200 animate-in fade-in zoom-in-95 duration-200 my-auto">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-900 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-400 text-stone-900 rounded-xl">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg sm:text-xl font-serif">
                {submittedApp ? 'Admission Form Submitted' : 'Online Admission Application'}
              </h3>
              <p className="text-xs text-emerald-200">
                Ibn-e-Seena Little Angels High School & College · Session 2026–2027
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-emerald-200 hover:text-white hover:bg-emerald-700/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {submittedApp ? (
            /* Success Receipt View */
            <div className="space-y-6">
              <div className="text-center py-4">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-bold text-stone-900 font-serif">
                  Application Successfully Received!
                </h4>
                <p className="text-xs sm:text-sm text-stone-600 mt-1">
                  Your admission form has been registered in the school database.
                </p>
              </div>

              {/* Reference ID Card */}
              <div className="p-5 bg-stone-50 rounded-xl border border-stone-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">
                    Application Reference Number
                  </span>
                  <button
                    onClick={handleCopyId}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-900 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-emerald-800 tracking-wider">
                  {submittedApp.id}
                </div>
                <p className="text-xs text-stone-500">
                  Please keep this reference number to track your application status online.
                </p>
              </div>

              {/* Summary Details */}
              <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm bg-stone-50/60 p-4 rounded-xl border border-stone-200">
                <div>
                  <span className="text-stone-400 block text-[11px] uppercase">Student Name</span>
                  <span className="font-bold text-stone-800">{submittedApp.studentName}</span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[11px] uppercase">Father Name</span>
                  <span className="font-bold text-stone-800">{submittedApp.fatherName}</span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[11px] uppercase">Class Applied</span>
                  <span className="font-bold text-emerald-700">{submittedApp.gradeLevel}</span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[11px] uppercase">Contact Phone</span>
                  <span className="font-bold text-stone-800">{submittedApp.phone}</span>
                </div>
              </div>

              {/* Next Steps Instructions */}
              <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 space-y-1.5">
                <p className="font-bold text-sm">Next Steps for Enrollment:</p>
                <p>1. Our admissions committee will review your form within 1–2 working days.</p>
                <p>2. You will receive an SMS or call regarding the test / interview date.</p>
                <p>3. Please bring 4 passport photos, B-Form copy, and previous School Leaving Certificate (SLC).</p>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={getWhatsAppShareUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all text-center"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Notify School on WhatsApp</span>
                </a>

                <button
                  onClick={() => window.print()}
                  className="py-3 px-4 rounded-xl border border-stone-300 hover:bg-stone-100 text-stone-700 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Receipt</span>
                </button>

                <button
                  onClick={() => {
                    setSubmittedApp(null);
                    onClose();
                  }}
                  className="py-3 px-4 rounded-xl bg-stone-200 hover:bg-stone-300 text-stone-800 font-bold text-xs sm:text-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            /* Interactive Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Student Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g. Asif Khan"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Father / Guardian Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fatherName}
                    onChange={(e) => setFatherName(e.target.value)}
                    placeholder="e.g. Abdul Rahman"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Primary Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0333 1234567"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder="e.g. 0333 1234567"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Grade / Program Applying For *
                  </label>
                  <select
                    value={gradeLevel}
                    onChange={(e) => setGradeLevel(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-hidden cursor-pointer bg-white"
                  >
                    <option value="Pre-School (Playgroup/Nursery/Prep)">Pre-School (Playgroup/Nursery/Prep)</option>
                    <option value="Class 1">Class 1</option>
                    <option value="Class 2">Class 2</option>
                    <option value="Class 3">Class 3</option>
                    <option value="Class 4">Class 4</option>
                    <option value="Class 5">Class 5</option>
                    <option value="Middle School (Class 6)">Middle School (Class 6)</option>
                    <option value="Middle School (Class 7)">Middle School (Class 7)</option>
                    <option value="Middle School (Class 8)">Middle School (Class 8)</option>
                    <option value="Secondary SSC-I (Class 9 Science - Biology)">Secondary SSC-I (Class 9 Science - Biology)</option>
                    <option value="Secondary SSC-I (Class 9 Science - Computer)">Secondary SSC-I (Class 9 Science - Computer)</option>
                    <option value="Secondary SSC-II (Class 10 Science)">Secondary SSC-II (Class 10 Science)</option>
                    <option value="Secondary SSC (Arts / Humanities)">Secondary SSC (Arts / Humanities)</option>
                    <option value="College HSSC-I (1st Year F.Sc Pre-Medical)">College HSSC-I (1st Year F.Sc Pre-Medical)</option>
                    <option value="College HSSC-I (1st Year F.Sc Pre-Engineering)">College HSSC-I (1st Year F.Sc Pre-Engineering)</option>
                    <option value="College HSSC-II (2nd Year F.Sc)">College HSSC-II (2nd Year F.Sc)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                      Gender
                    </label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-hidden bg-white cursor-pointer"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      value={dateOfBirth}
                      onChange={(e) => setDateOfBirth(e.target.value)}
                      className="w-full px-2.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-hidden bg-white"
                    />
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Previous School & Marks / %
                  </label>
                  <input
                    type="text"
                    value={previousSchool}
                    onChange={(e) => setPreviousSchool(e.target.value)}
                    placeholder="e.g. Govt Primary School / 85%"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Residential Address (Pishin / Tehsil)
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="e.g. Gharshnan Road, Pishin"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Additional Notes / Scholarship Requests
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional: Mention any siblings studying here, transport requirements, or fee concession request..."
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-hidden resize-none"
                />
              </div>

              {user ? (
                <div className="p-2.5 bg-emerald-50 rounded-xl text-[11px] text-emerald-800 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    Linked to your Google account <strong>{user.email}</strong>. You can view its real-time status in your portal.
                  </span>
                </div>
              ) : (
                <div className="p-2.5 bg-stone-50 rounded-xl text-[11px] text-stone-500">
                  Tip: You can submit as a guest, or sign in with Google to automatically track all your applications.
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-100 font-semibold text-xs sm:text-sm cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm shadow-sm transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Submitting to Database...</span>
                    </>
                  ) : (
                    <span>Submit Application</span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
