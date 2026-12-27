import React, { useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { AdmissionApplication, AdmissionStatus } from '../types';
import { X, Search, CheckCircle2, Clock, Calendar, AlertCircle, FileText } from 'lucide-react';

interface ApplicationTrackerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ApplicationTracker: React.FC<ApplicationTrackerProps> = ({ isOpen, onClose }) => {
  const [refId, setRefId] = useState('');
  const [loading, setLoading] = useState(false);
  const [application, setApplication] = useState<AdmissionApplication | null>(null);
  const [searched, setSearched] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanId = refId.trim().toUpperCase();
    if (!cleanId) return;

    setLoading(true);
    setErrorMessage(null);
    setSearched(true);
    setApplication(null);

    try {
      const docRef = doc(db, 'admissions', cleanId);
      const snap = await getDoc(docRef);
      if (snap.exists()) {
        setApplication(snap.data() as AdmissionApplication);
      } else {
        setApplication(null);
      }
    } catch (err: unknown) {
      console.warn('Tracker query notice:', err);
      setErrorMessage('Unable to look up application details. Please verify your reference ID.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusStep = (status: AdmissionStatus) => {
    switch (status) {
      case 'submitted':
        return 1;
      case 'under_review':
        return 2;
      case 'interview_scheduled':
        return 3;
      case 'approved':
        return 4;
      case 'rejected':
        return -1;
      default:
        return 1;
    }
  };

  const currentStep = application ? getStatusStep(application.status) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full flex flex-col overflow-hidden border border-stone-200 animate-in fade-in zoom-in-95 duration-200 my-auto">
        {/* Header */}
        <div className="bg-emerald-900 px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Search className="w-5 h-5 text-amber-300" />
            <h3 className="font-bold text-lg font-serif">Track Admission Application</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-emerald-200 hover:text-white hover:bg-emerald-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Body */}
        <div className="p-6 space-y-6">
          <form onSubmit={handleSearch} className="space-y-3">
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
              Enter Application Reference ID
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                required
                value={refId}
                onChange={(e) => setRefId(e.target.value)}
                placeholder="e.g. ISLA-2026-1234"
                className="flex-1 px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-hidden font-mono uppercase"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-bold text-xs sm:text-sm cursor-pointer disabled:opacity-50 flex items-center gap-1.5"
              >
                {loading ? 'Searching...' : 'Track'}
              </button>
            </div>
            <p className="text-xs text-stone-500">
              The reference ID was provided upon submitting the online admission form.
            </p>
          </form>

          {errorMessage && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {searched && !loading && !application && !errorMessage && (
            <div className="text-center py-6 bg-stone-50 rounded-xl border border-dashed border-stone-300">
              <FileText className="w-10 h-10 text-stone-400 mx-auto mb-2" />
              <p className="text-sm font-bold text-stone-700">No application found with ID "{refId}"</p>
              <p className="text-xs text-stone-500 mt-1">
                Please double check the format (e.g. ISLA-2026-XXXX) or visit the admissions counter.
              </p>
            </div>
          )}

          {application && (
            <div className="space-y-5 bg-stone-50 p-5 rounded-2xl border border-stone-200">
              <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                <div>
                  <h4 className="font-extrabold text-stone-900 text-base">{application.studentName}</h4>
                  <p className="text-xs text-stone-500">Father: {application.fatherName}</p>
                </div>
                <div className="text-right">
                  <span className="font-mono text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full">
                    {application.id}
                  </span>
                  <p className="text-[11px] text-stone-400 mt-1">{application.gradeLevel}</p>
                </div>
              </div>

              {/* Progress Milestones */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-stone-600 uppercase tracking-wider">Application Status</p>
                <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-bold">
                  <div
                    className={`p-2 rounded-lg ${
                      currentStep >= 1 ? 'bg-emerald-700 text-white' : 'bg-stone-200 text-stone-500'
                    }`}
                  >
                    1. Submitted
                  </div>
                  <div
                    className={`p-2 rounded-lg ${
                      currentStep >= 2 ? 'bg-emerald-700 text-white' : 'bg-stone-200 text-stone-500'
                    }`}
                  >
                    2. Under Review
                  </div>
                  <div
                    className={`p-2 rounded-lg ${
                      currentStep >= 3 ? 'bg-emerald-700 text-white' : 'bg-stone-200 text-stone-500'
                    }`}
                  >
                    3. Interview
                  </div>
                  <div
                    className={`p-2 rounded-lg ${
                      currentStep >= 4
                        ? 'bg-emerald-700 text-white'
                        : application.status === 'rejected'
                        ? 'bg-rose-600 text-white'
                        : 'bg-stone-200 text-stone-500'
                    }`}
                  >
                    {application.status === 'rejected' ? 'Decision: Review Needed' : '4. Approved'}
                  </div>
                </div>
              </div>

              {/* Status explanation */}
              <div className="p-3.5 bg-white rounded-xl border border-stone-200 text-xs space-y-1">
                <span className="font-bold text-stone-800">Current Phase: </span>
                <span className="capitalize font-semibold text-emerald-700">
                  {application.status.replace('_', ' ')}
                </span>
                <p className="text-stone-500 mt-1">
                  {application.status === 'submitted' &&
                    'Application submitted successfully. Staff will schedule document verification.'}
                  {application.status === 'under_review' &&
                    'Your application is actively under review by the admissions committee.'}
                  {application.status === 'interview_scheduled' &&
                    'Please bring original documents and visit school administration office between 9:00 AM - 1:00 PM.'}
                  {application.status === 'approved' &&
                    'Congratulations! Your admission has been officially approved. Proceed to fee counter to complete registration.'}
                  {application.status === 'rejected' &&
                    'Please contact the school admissions desk regarding seat availability.'}
                </p>
              </div>

              {application.notes && (
                <div className="text-xs text-stone-500 italic">
                  Note from school: {application.notes}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
