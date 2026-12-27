import React, { useState, useEffect } from 'react';
import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
  addDoc,
  setDoc,
  query,
  limit,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType, ADMIN_EMAIL } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { AdmissionApplication, Inquiry, Notice, NoticeCategory, AdmissionStatus } from '../types';
import {
  ShieldCheck,
  Users,
  FileText,
  Bell,
  Mail,
  Search,
  CheckCircle,
  Clock,
  Trash2,
  Plus,
  X,
  MessageCircle,
  ExternalLink,
  ChevronDown,
  Filter,
} from 'lucide-react';

interface AdminPortalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({ isOpen, onClose }) => {
  const { user, isAdmin } = useAuth();

  const [activeTab, setActiveTab] = useState<'admissions' | 'notices' | 'inquiries'>('admissions');

  // Admissions State
  const [admissions, setAdmissions] = useState<AdmissionApplication[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedAdmission, setSelectedAdmission] = useState<AdmissionApplication | null>(null);

  // Inquiries State
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  // Notices State
  const [notices, setNotices] = useState<Notice[]>([]);
  const [newNoticeTitle, setNewNoticeTitle] = useState('');
  const [newNoticeContent, setNewNoticeContent] = useState('');
  const [newNoticeCategory, setNewNoticeCategory] = useState<NoticeCategory>('academic');
  const [newNoticePinned, setNewNoticePinned] = useState(false);
  const [isPostingNotice, setIsPostingNotice] = useState(false);

  // Loading & error
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isOpen || !isAdmin) return;

    // Listen to admissions
    const unsubscribeAdmissions = onSnapshot(
      query(collection(db, 'admissions'), limit(100)),
      (snapshot) => {
        const items: AdmissionApplication[] = [];
        snapshot.forEach((d) => items.push(d.data() as AdmissionApplication));
        // Sort newest first
        items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setAdmissions(items);
        setLoading(false);
      },
      (error) => {
        console.warn('Admissions listen warning:', error);
        setLoading(false);
      }
    );

    // Listen to inquiries
    const unsubscribeInquiries = onSnapshot(
      query(collection(db, 'inquiries'), limit(100)),
      (snapshot) => {
        const items: Inquiry[] = [];
        snapshot.forEach((d) => items.push(d.data() as Inquiry));
        items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setInquiries(items);
      },
      (error) => {
        console.warn('Inquiries listen warning:', error);
      }
    );

    // Listen to notices
    const unsubscribeNotices = onSnapshot(
      query(collection(db, 'notices'), limit(100)),
      (snapshot) => {
        const items: Notice[] = [];
        snapshot.forEach((d) => {
          items.push({ id: d.id, ...(d.data() as Omit<Notice, 'id'>) });
        });
        setNotices(items);
      },
      (error) => {
        console.warn('Notices listen warning:', error);
      }
    );

    return () => {
      unsubscribeAdmissions();
      unsubscribeInquiries();
      unsubscribeNotices();
    };
  }, [isOpen, isAdmin]);

  if (!isOpen) return null;

  const handleUpdateStatus = async (appId: string, newStatus: AdmissionStatus) => {
    try {
      const docRef = doc(db, 'admissions', appId);
      await updateDoc(docRef, {
        status: newStatus,
        updatedAt: new Date().toISOString(),
      });
      if (selectedAdmission && selectedAdmission.id === appId) {
        setSelectedAdmission({ ...selectedAdmission, status: newStatus });
      }
    } catch (err: unknown) {
      console.error('Failed to update status:', err);
      handleFirestoreError(err, OperationType.UPDATE, `admissions/${appId}`);
    }
  };

  const handleUpdateNotes = async (appId: string, notes: string) => {
    try {
      const docRef = doc(db, 'admissions', appId);
      await updateDoc(docRef, {
        notes,
        updatedAt: new Date().toISOString(),
      });
    } catch (err: unknown) {
      console.error('Failed to update notes:', err);
    }
  };

  const handleCreateNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoticeTitle.trim() || !newNoticeContent.trim()) return;

    setIsPostingNotice(true);
    const noticeId = `notice-${Date.now()}`;
    const noticeData: Notice = {
      id: noticeId,
      title: newNoticeTitle.trim(),
      content: newNoticeContent.trim(),
      category: newNoticeCategory,
      authorEmail: user?.email || ADMIN_EMAIL,
      isPinned: newNoticePinned,
      createdAt: new Date().toISOString(),
    };

    try {
      await setDoc(doc(db, 'notices', noticeId), noticeData);
      setNewNoticeTitle('');
      setNewNoticeContent('');
      setNewNoticePinned(false);
    } catch (err: unknown) {
      console.error('Notice creation error:', err);
      handleFirestoreError(err, OperationType.CREATE, `notices/${noticeId}`);
    } finally {
      setIsPostingNotice(false);
    }
  };

  const handleDeleteNotice = async (noticeId: string) => {
    if (!window.confirm('Are you sure you want to delete this notice?')) return;
    try {
      await deleteDoc(doc(db, 'notices', noticeId));
    } catch (err: unknown) {
      console.error('Delete notice error:', err);
      handleFirestoreError(err, OperationType.DELETE, `notices/${noticeId}`);
    }
  };

  const handleUpdateInquiryStatus = async (inquiryId: string, status: 'new' | 'contacted' | 'closed') => {
    try {
      await updateDoc(doc(db, 'inquiries', inquiryId), { status });
    } catch (err) {
      console.error('Update inquiry status error:', err);
    }
  };

  // Filter admissions
  const filteredAdmissions = admissions.filter((item) => {
    const matchesSearch =
      item.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.fatherName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.phone.includes(searchQuery);

    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/70 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full h-[94vh] flex flex-col overflow-hidden border border-stone-200">
        {/* Top Bar */}
        <div className="bg-[#09281d] px-6 py-4 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-400 text-stone-900 rounded-xl">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-lg sm:text-xl font-serif">
                  School Administration Dashboard
                </h3>
                <span className="bg-amber-400/20 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-400/30">
                  Principal / Headmaster
                </span>
              </div>
              <p className="text-xs text-emerald-200">
                Ibn-e-Seena Little Angels High School & College · Pishin, Balochistan
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-emerald-200 hover:text-white hover:bg-emerald-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dashboard Navigation & Counters */}
        <div className="bg-stone-50 border-b border-stone-200 px-6 py-3 flex flex-wrap items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('admissions')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'admissions'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-white border border-stone-200 text-stone-600 hover:text-stone-900'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Admissions ({admissions.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('inquiries')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'inquiries'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-white border border-stone-200 text-stone-600 hover:text-stone-900'
              }`}
            >
              <Mail className="w-4 h-4" />
              <span>Inquiries ({inquiries.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('notices')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'notices'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-white border border-stone-200 text-stone-600 hover:text-stone-900'
              }`}
            >
              <Bell className="w-4 h-4" />
              <span>Notice Board ({notices.length})</span>
            </button>
          </div>

          <div className="text-xs text-stone-500 font-medium hidden sm:block">
            Connected to Firestore live database
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-stone-100/50">
          {/* TAB 1: Admissions Management */}
          {activeTab === 'admissions' && (
            <div className="space-y-6">
              {/* Filter & Search Bar */}
              <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="relative flex-1 w-full">
                  <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by student name, father name, reference ID, phone..."
                    className="w-full pl-9 pr-4 py-2 rounded-lg border border-stone-200 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-600"
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Filter className="w-4 h-4 text-stone-400" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 rounded-lg border border-stone-200 text-xs font-semibold bg-white cursor-pointer"
                  >
                    <option value="all">All Statuses</option>
                    <option value="submitted">Submitted</option>
                    <option value="under_review">Under Review</option>
                    <option value="interview_scheduled">Interview Scheduled</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>

              {/* Admissions Table / List */}
              {loading ? (
                <div className="text-center py-12 text-stone-500">
                  <div className="inline-block animate-spin w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full mb-2" />
                  <p className="text-xs font-semibold">Loading applications from Firestore...</p>
                </div>
              ) : filteredAdmissions.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-dashed border-stone-300">
                  <Users className="w-12 h-12 text-stone-300 mx-auto mb-3" />
                  <h4 className="font-bold text-stone-800 text-base">No admission applications found</h4>
                  <p className="text-xs text-stone-500 mt-1">
                    When parents or students submit forms online, they will appear here in real time.
                  </p>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm border-collapse">
                      <thead className="bg-stone-50 border-b border-stone-200 text-stone-600 uppercase font-bold text-[11px] tracking-wider">
                        <tr>
                          <th className="py-3 px-4">Ref ID</th>
                          <th className="py-3 px-4">Student & Father</th>
                          <th className="py-3 px-4">Grade Applied</th>
                          <th className="py-3 px-4">Phone / WhatsApp</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        {filteredAdmissions.map((app) => (
                          <tr key={app.id} className="hover:bg-stone-50/80 transition-colors">
                            <td className="py-3.5 px-4 font-mono font-bold text-emerald-800 text-xs">
                              {app.id}
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="font-bold text-stone-900">{app.studentName}</div>
                              <div className="text-xs text-stone-500">Father: {app.fatherName}</div>
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="font-semibold text-stone-800">{app.gradeLevel}</span>
                              <div className="text-[11px] text-stone-400">{app.gender || 'N/A'}</div>
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="text-stone-800 font-medium">{app.phone}</div>
                              {app.whatsappNumber && (
                                <a
                                  href={`https://wa.me/${app.whatsappNumber.replace(/[^0-9]/g, '')}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[11px] text-emerald-700 hover:underline"
                                >
                                  <MessageCircle className="w-3 h-3" />
                                  <span>Message Parent</span>
                                </a>
                              )}
                            </td>
                            <td className="py-3.5 px-4">
                              <select
                                value={app.status}
                                onChange={(e) => handleUpdateStatus(app.id, e.target.value as AdmissionStatus)}
                                className={`text-xs font-bold px-2.5 py-1.5 rounded-lg border cursor-pointer ${
                                  app.status === 'approved'
                                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                    : app.status === 'interview_scheduled'
                                    ? 'bg-blue-50 text-blue-800 border-blue-300'
                                    : app.status === 'under_review'
                                    ? 'bg-amber-50 text-amber-800 border-amber-300'
                                    : app.status === 'rejected'
                                    ? 'bg-rose-50 text-rose-800 border-rose-300'
                                    : 'bg-stone-100 text-stone-700 border-stone-300'
                                }`}
                              >
                                <option value="submitted">Submitted</option>
                                <option value="under_review">Under Review</option>
                                <option value="interview_scheduled">Interview Scheduled</option>
                                <option value="approved">Approved</option>
                                <option value="rejected">Rejected</option>
                              </select>
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              <button
                                onClick={() => setSelectedAdmission(app)}
                                className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs rounded-lg transition-colors cursor-pointer"
                              >
                                View Details
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Inquiries Inbox */}
          {activeTab === 'inquiries' && (
            <div className="space-y-4">
              <h4 className="font-bold text-stone-800 text-base">Inquiries & Contact Requests</h4>
              {inquiries.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-dashed border-stone-300">
                  <Mail className="w-12 h-12 text-stone-300 mx-auto mb-3" />
                  <p className="font-bold text-stone-700">No inquiries yet.</p>
                  <p className="text-xs text-stone-500 mt-1">Inquiries submitted via the website form will appear here.</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="bg-white p-5 rounded-xl border border-stone-200 shadow-xs flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-bold text-stone-900 text-base">{inq.studentName}</span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                              inq.status === 'contacted'
                                ? 'bg-emerald-100 text-emerald-800'
                                : inq.status === 'closed'
                                ? 'bg-stone-100 text-stone-600'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {inq.status}
                          </span>
                        </div>

                        <div className="text-xs text-emerald-800 font-medium mb-1">
                          Class: {inq.className} | Phone: {inq.phone}
                        </div>

                        <p className="text-xs text-stone-600 bg-stone-50 p-3 rounded-lg border border-stone-100 mt-2">
                          "{inq.message}"
                        </p>
                      </div>

                      <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between gap-2">
                        <a
                          href={`https://wa.me/${inq.phone.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp Parent</span>
                        </a>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleUpdateInquiryStatus(inq.id, 'contacted')}
                            className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer"
                          >
                            Mark Contacted
                          </button>
                          <button
                            onClick={() => handleUpdateInquiryStatus(inq.id, 'closed')}
                            className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer"
                          >
                            Close
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: Notice Board Management */}
          {activeTab === 'notices' && (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: Create Notice Form */}
              <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-stone-200 shadow-xs">
                <h4 className="font-bold text-stone-900 text-base font-serif mb-4 flex items-center gap-2">
                  <Plus className="w-4 h-4 text-emerald-700" />
                  <span>Post Official School Notice</span>
                </h4>

                <form onSubmit={handleCreateNotice} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase mb-1">
                      Notice Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={newNoticeTitle}
                      onChange={(e) => setNewNoticeTitle(e.target.value)}
                      placeholder="e.g., Summer Vacation / Mid-Term Dates"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase mb-1">
                      Category *
                    </label>
                    <select
                      value={newNoticeCategory}
                      onChange={(e) => setNewNoticeCategory(e.target.value as NoticeCategory)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm bg-white cursor-pointer"
                    >
                      <option value="academic">Academic Circular</option>
                      <option value="admission">Admission Update</option>
                      <option value="examination">Examination Schedule</option>
                      <option value="holiday">Holiday Notice</option>
                      <option value="event">Campus Event</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase mb-1">
                      Notice Content *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={newNoticeContent}
                      onChange={(e) => setNewNoticeContent(e.target.value)}
                      placeholder="Write complete notice announcement for students, parents, and teachers..."
                      className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs sm:text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-hidden resize-none"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="pinCheckbox"
                      checked={newNoticePinned}
                      onChange={(e) => setNewNoticePinned(e.target.checked)}
                      className="rounded text-emerald-700 focus:ring-emerald-600 h-4 w-4"
                    />
                    <label htmlFor="pinCheckbox" className="text-xs font-semibold text-stone-700 cursor-pointer">
                      Pin notice to top of public notice board
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isPostingNotice}
                    className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {isPostingNotice ? 'Publishing...' : 'Publish Notice to School Website'}
                  </button>
                </form>
              </div>

              {/* Right Column: Existing Notices */}
              <div className="lg:col-span-7 space-y-3">
                <h4 className="font-bold text-stone-800 text-base">Current Published Notices</h4>
                {notices.length === 0 ? (
                  <p className="text-xs text-stone-500">No notices in database yet.</p>
                ) : (
                  notices.map((n) => (
                    <div
                      key={n.id}
                      className="bg-white p-4 rounded-xl border border-stone-200 shadow-xs flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase bg-emerald-100 text-emerald-800">
                            {n.category}
                          </span>
                          {n.isPinned && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                              Pinned
                            </span>
                          )}
                          <span className="text-[11px] text-stone-400">
                            {new Date(n.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <h5 className="font-bold text-stone-900 text-sm">{n.title}</h5>
                        <p className="text-xs text-stone-600 line-clamp-2">{n.content}</p>
                      </div>

                      <button
                        onClick={() => handleDeleteNotice(n.id)}
                        className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer shrink-0"
                        title="Delete Notice"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Admission Details Drawer / Modal */}
        {selectedAdmission && (
          <div className="fixed inset-0 z-60 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b pb-3">
                <div>
                  <h4 className="text-lg font-bold text-stone-900 font-serif">
                    {selectedAdmission.studentName}
                  </h4>
                  <p className="text-xs text-stone-500 font-mono">ID: {selectedAdmission.id}</p>
                </div>
                <button
                  onClick={() => setSelectedAdmission(null)}
                  className="p-1 rounded-lg text-stone-400 hover:text-stone-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs bg-stone-50 p-4 rounded-xl">
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase">Father / Guardian</span>
                  <span className="font-bold text-stone-800">{selectedAdmission.fatherName}</span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase">Class Applied</span>
                  <span className="font-bold text-emerald-800">{selectedAdmission.gradeLevel}</span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase">Phone</span>
                  <span className="font-bold text-stone-800">{selectedAdmission.phone}</span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase">WhatsApp</span>
                  <span className="font-bold text-stone-800">
                    {selectedAdmission.whatsappNumber || selectedAdmission.phone}
                  </span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase">Gender & DOB</span>
                  <span className="font-bold text-stone-800">
                    {selectedAdmission.gender || 'N/A'} ({selectedAdmission.dateOfBirth || 'N/A'})
                  </span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase">Previous School</span>
                  <span className="font-bold text-stone-800">{selectedAdmission.previousSchool || 'N/A'}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-stone-400 block text-[10px] uppercase">Address</span>
                  <span className="font-semibold text-stone-800">{selectedAdmission.address || 'N/A'}</span>
                </div>
              </div>

              {selectedAdmission.notes && (
                <div className="text-xs bg-amber-50 p-3 rounded-lg border border-amber-200 text-amber-900">
                  <span className="font-bold block">Parent Notes / Requests:</span>
                  {selectedAdmission.notes}
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-xs font-bold text-stone-700 uppercase">Update Status</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['submitted', 'under_review', 'interview_scheduled', 'approved', 'rejected'] as AdmissionStatus[]).map(
                    (st) => (
                      <button
                        key={st}
                        onClick={() => handleUpdateStatus(selectedAdmission.id, st)}
                        className={`py-2 px-2 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer ${
                          selectedAdmission.status === st
                            ? 'bg-emerald-700 text-white shadow-xs'
                            : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                        }`}
                      >
                        {st.replace('_', ' ')}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between border-t gap-2">
                <a
                  href={`https://wa.me/${selectedAdmission.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                    `Assalam-o-Alaikum, regarding the admission application for ${selectedAdmission.studentName} at Ibn-e-Seena Little Angels High School & College, Pishin.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Parent</span>
                </a>
                <button
                  onClick={() => setSelectedAdmission(null)}
                  className="px-4 py-2 bg-stone-200 hover:bg-stone-300 rounded-xl text-xs font-bold text-stone-800 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
