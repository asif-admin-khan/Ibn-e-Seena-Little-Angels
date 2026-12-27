import React, { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy, limit, addDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { Notice, NoticeCategory } from '../types';
import { Bell, Calendar, Pin, AlertCircle, Sparkles, Filter } from 'lucide-react';

export const NoticeBoard: React.FC = () => {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  useEffect(() => {
    const noticesPath = 'notices';
    try {
      const q = query(collection(db, noticesPath), limit(50));
      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          if (!snapshot.empty) {
            const items: Notice[] = [];
            snapshot.forEach((docSnap) => {
              const data = docSnap.data();
              items.push({
                id: docSnap.id,
                title: data.title || '',
                content: data.content || '',
                category: (data.category as NoticeCategory) || 'academic',
                authorEmail: data.authorEmail || '',
                isPinned: Boolean(data.isPinned),
                createdAt: data.createdAt || new Date().toISOString(),
              });
            });
            // Sort by pinned first, then by date descending
            items.sort((a, b) => {
              if (a.isPinned && !b.isPinned) return -1;
              if (!a.isPinned && b.isPinned) return 1;
              return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            });
            setNotices(items);
          } else {
            // Fallback default notices if collection is fresh
            setNotices(defaultNotices);
          }
          setLoading(false);
        },
        (error) => {
          console.warn('Notice board snapshot error, falling back to cached notices:', error);
          setNotices(defaultNotices);
          setLoading(false);
        }
      );

      return () => unsubscribe();
    } catch (err) {
      console.warn('Could not initialize notices listener:', err);
      setNotices(defaultNotices);
      setLoading(false);
    }
  }, []);

  const defaultNotices: Notice[] = [
    {
      id: 'default-1',
      title: 'Admissions Open for Academic Session 2026–2027',
      content: 'Registration and admissions are open from Pre-School (Playgroup, Nursery, Prep), Primary, Middle, High School (Matric 9th/10th), and College (HSSC 1st Year Pre-Medical & Pre-Engineering). Limited seats available. Apply online or visit our school office.',
      category: 'admission',
      authorEmail: 'admin@ibneseena.edu.pk',
      isPinned: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'default-2',
      title: 'BISE Quetta Board Matric & Inter Examination Preparation Classes',
      content: 'Special evening revision tutorials and practical lab sessions for Class 9, 10, and F.Sc College students will commence next Monday. Students are advised to collect their mock syllabus from the department.',
      category: 'examination',
      authorEmail: 'admin@ibneseena.edu.pk',
      isPinned: true,
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    },
    {
      id: 'default-3',
      title: 'Parent-Teacher Progress Meeting (PTM) Scheduled',
      content: 'Parents and guardians are cordially invited to attend the bi-monthly academic review meeting on Saturday from 9:00 AM to 1:00 PM to review student report cards, homework portfolios, and teacher assessments.',
      category: 'academic',
      authorEmail: 'admin@ibneseena.edu.pk',
      isPinned: false,
      createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    },
    {
      id: 'default-4',
      title: 'Annual Science Fair & Computer Exhibition 2026',
      content: 'Students from Middle and Secondary wings are encouraged to register their scientific working models, robotics projects, and software applications before the end of the month with the Science Faculty.',
      category: 'event',
      authorEmail: 'admin@ibneseena.edu.pk',
      isPinned: false,
      createdAt: new Date(Date.now() - 86400000 * 9).toISOString(),
    },
  ];

  const filteredNotices = activeCategory === 'all'
    ? notices
    : notices.filter(n => n.category === activeCategory);

  const getCategoryBadge = (category: NoticeCategory) => {
    switch (category) {
      case 'admission':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'examination':
        return 'bg-purple-100 text-purple-900 border-purple-300';
      case 'holiday':
        return 'bg-rose-100 text-rose-900 border-rose-300';
      case 'event':
        return 'bg-blue-100 text-blue-900 border-blue-300';
      default:
        return 'bg-emerald-100 text-emerald-900 border-emerald-300';
    }
  };

  return (
    <section id="notices" className="py-20 bg-stone-50 border-y border-stone-200/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
              <Bell className="w-3.5 h-3.5 text-emerald-700" />
              <span>Official Announcements</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 font-serif tracking-tight">
              School Notice Board
            </h2>
            <p className="mt-2 text-stone-600 text-sm sm:text-base">
              Stay updated with academic circulars, exam dates, fee deadlines, and campus events.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center flex-wrap gap-2 text-xs font-bold">
            {['all', 'admission', 'examination', 'academic', 'event', 'holiday'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg capitalize transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'bg-white border border-stone-200 text-stone-600 hover:text-stone-900 hover:border-stone-300'
                }`}
              >
                {cat === 'all' ? 'All Notices' : cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="py-12 text-center text-stone-500">
            <div className="inline-block animate-spin w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full mb-3" />
            <p className="text-sm font-semibold">Loading official notices from database...</p>
          </div>
        ) : filteredNotices.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-dashed border-stone-300 max-w-lg mx-auto">
            <AlertCircle className="w-10 h-10 text-stone-400 mx-auto mb-3" />
            <h4 className="font-bold text-stone-800 text-base">No Notices in this category</h4>
            <p className="text-xs text-stone-500 mt-1">Check back later or choose another filter above.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredNotices.map((notice) => (
              <div
                key={notice.id}
                className={`bg-white rounded-2xl p-6 border shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between relative ${
                  notice.isPinned ? 'border-amber-300 ring-1 ring-amber-200/60' : 'border-stone-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider border ${getCategoryBadge(
                        notice.category
                      )}`}
                    >
                      {notice.category}
                    </span>

                    <div className="flex items-center gap-2 text-xs text-stone-400 font-medium">
                      {notice.isPinned && (
                        <span className="flex items-center gap-1 text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded-md text-[11px]">
                          <Pin className="w-3 h-3 text-amber-600" />
                          Pinned
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-stone-400" />
                        {new Date(notice.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-stone-900 mb-2 leading-snug">
                    {notice.title}
                  </h3>

                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                    {notice.content}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-400">
                  <span>Ibn-e-Seena Administration</span>
                  <span className="font-medium text-emerald-800">Pishin Campus</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
