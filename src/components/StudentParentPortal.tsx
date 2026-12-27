import React, { useEffect, useState } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { AdmissionApplication } from '../types';
import { X, FileText, CheckCircle2, Clock, Calendar, Plus, Printer, ShieldAlert } from 'lucide-react';

interface StudentParentPortalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAdmissionModal: () => void;
}

export const StudentParentPortal: React.FC<StudentParentPortalProps> = ({
  isOpen,
  onClose,
  onOpenAdmissionModal,
}) => {
  const { user } = useAuth();
  const [applications, setApplications] = useState<AdmissionApplication[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isOpen || !user) return;

    setLoading(true);
    try {
      const q = query(
        collection(db, 'admissions'),
        where('applicantUid', '==', user.uid)
      );

      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const list: AdmissionApplication[] = [];
          snapshot.forEach((doc) => {
            list.push(doc.data() as AdmissionApplication);
          });
          list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
          setApplications(list);
          setLoading(false);
        },
        (error) => {
          console.warn('Parent portal snapshot error:', error);
          setLoading(false);
        }
      );

      return () => unsubscribe();
    } catch (err) {
      console.warn('Could not listen to user applications:', err);
      setLoading(false);
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-stone-200 animate-in fade-in zoom-in-95 duration-200 my-auto">
        {/* Header */}
        <div className="bg-emerald-900 px-6 py-4 text-white flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg font-serif">Parent & Student Portal</h3>
            <p className="text-xs text-emerald-200">
              Logged in as {user?.displayName || user?.email}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-emerald-200 hover:text-white hover:bg-emerald-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-stone-900 text-base">My Submitted Applications</h4>
            <button
              onClick={() => {
                onClose();
                onOpenAdmissionModal();
              }}
              className="px-3.5 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>New Admission Form</span>
            </button>
          </div>

          {loading ? (
            <div className="py-12 text-center text-stone-500">
              <div className="inline-block animate-spin w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full mb-2" />
              <p className="text-xs font-semibold">Fetching your registered admission records...</p>
            </div>
          ) : applications.length === 0 ? (
            <div className="bg-stone-50 rounded-2xl p-10 text-center border border-dashed border-stone-300">
              <FileText className="w-12 h-12 text-stone-300 mx-auto mb-2" />
              <p className="font-bold text-stone-800 text-sm">No applications linked to this Google account</p>
              <p className="text-xs text-stone-500 mt-1 max-w-sm mx-auto">
                If you recently filled out an admission form as a guest, you can track it anytime using your Application Reference Number.
              </p>
              <button
                onClick={() => {
                  onClose();
                  onOpenAdmissionModal();
                }}
                className="mt-4 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl cursor-pointer"
              >
                Apply for Admission Now
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="bg-stone-50 rounded-2xl p-5 border border-stone-200/90 shadow-xs space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full">
                        {app.id}
                      </span>
                      <h5 className="font-bold text-stone-900 text-base mt-2">
                        {app.studentName}
                      </h5>
                      <p className="text-xs text-stone-500">
                        Father: {app.fatherName} | Class: {app.gradeLevel}
                      </p>
                    </div>

                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full capitalize ${
                        app.status === 'approved'
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                          : app.status === 'interview_scheduled'
                          ? 'bg-blue-100 text-blue-900 border border-blue-300'
                          : app.status === 'under_review'
                          ? 'bg-amber-100 text-amber-900 border border-amber-300'
                          : app.status === 'rejected'
                          ? 'bg-rose-100 text-rose-900 border border-rose-300'
                          : 'bg-stone-200 text-stone-700'
                      }`}
                    >
                      {app.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-white p-3 rounded-xl border border-stone-100">
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase">Phone</span>
                      <span className="font-semibold text-stone-800">{app.phone}</span>
                    </div>
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase">Gender</span>
                      <span className="font-semibold text-stone-800">{app.gender || 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase">Applied On</span>
                      <span className="font-semibold text-stone-800">
                        {new Date(app.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase">Address</span>
                      <span className="font-semibold text-stone-800 truncate block">{app.address}</span>
                    </div>
                  </div>

                  {app.notes && (
                    <div className="text-xs bg-amber-50 p-2.5 rounded-lg border border-amber-200 text-amber-900">
                      <strong>School Administration Feedback:</strong> {app.notes}
                    </div>
                  )}

                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      onClick={() => window.print()}
                      className="px-3 py-1.5 rounded-lg border border-stone-300 hover:bg-stone-100 text-stone-700 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print Form</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
