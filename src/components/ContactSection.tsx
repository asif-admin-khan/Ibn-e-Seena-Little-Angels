import React, { useState } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { Inquiry } from '../types';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [className, setClassName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string; waUrl?: string } | null>(null);

  // Official school contacts (user can adjust, placeholder phone provided with WhatsApp link capability)
  const schoolWhatsApp = '923000000000'; // official WhatsApp format without +
  const schoolPhone = '+92 826 421000';
  const schoolEmail = 'info@ibneseena.edu.pk';
  const schoolAddress = 'Gharshinan / Gharshnan Road, Pishin, Balochistan, Pakistan';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !phone.trim() || !className || !message.trim()) {
      setFeedback({ type: 'error', message: 'Please complete all required fields.' });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    const inquiryId = `inq-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const inquiryData: Inquiry = {
      id: inquiryId,
      studentName: studentName.trim(),
      phone: phone.trim(),
      className,
      message: message.trim(),
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    try {
      await setDoc(doc(db, 'inquiries', inquiryId), inquiryData);

      // Prepare formatted WhatsApp text
      const waText =
        `*School Admission & Inquiry*\n` +
        `*School:* Ibn-e-Seena Little Angels High School & College, Pishin\n` +
        `*Parent / Student Name:* ${studentName.trim()}\n` +
        `*Phone:* ${phone.trim()}\n` +
        `*Class of Interest:* ${className}\n` +
        `*Message:* ${message.trim()}\n` +
        `*Ref ID:* ${inquiryId}`;

      const waUrl = `https://wa.me/${schoolWhatsApp}?text=${encodeURIComponent(waText)}`;

      setFeedback({
        type: 'success',
        message: 'Your inquiry has been successfully recorded in our school portal! Our administration will review and respond promptly.',
        waUrl,
      });

      // Reset form
      setStudentName('');
      setPhone('');
      setClassName('');
      setMessage('');
    } catch (err: unknown) {
      console.error('Inquiry submission error:', err);
      // Even if Firestore hits permission or offline, give helpful feedback
      try {
        handleFirestoreError(err, OperationType.CREATE, `inquiries/${inquiryId}`);
      } catch {
        // Fallback friendly error
      }
      setFeedback({
        type: 'error',
        message: 'There was a network issue saving your inquiry. You can also reach our staff directly on WhatsApp.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Mail className="w-3.5 h-3.5 text-emerald-700" />
            <span>Connect With Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 font-serif tracking-tight">
            Contact School Administration
          </h2>
          <p className="mt-3 text-stone-600 text-base sm:text-lg">
            We welcome your questions regarding admissions, curriculum, fee schedules, and campus visits.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: School Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-6 sm:p-8 space-y-6">
              <h3 className="text-xl font-bold text-stone-900 font-serif border-b border-stone-200 pb-4">
                School Information & Office
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-stone-500 uppercase tracking-wider">Campus Address</h4>
                    <p className="text-sm font-semibold text-stone-800 mt-0.5">
                      {schoolAddress}
                    </p>
                    <p className="text-xs text-stone-500 mt-1">Near main district educational hub</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                    <Phone className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-stone-500 uppercase tracking-wider">Phone & WhatsApp</h4>
                    <p className="text-sm font-semibold text-stone-800 mt-0.5">{schoolPhone}</p>
                    <p className="text-xs text-emerald-700 font-medium mt-0.5">WhatsApp Helpline: +92 (300) 0000000</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                    <Mail className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-stone-500 uppercase tracking-wider">Official Email</h4>
                    <p className="text-sm font-semibold text-stone-800 mt-0.5">{schoolEmail}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                    <Clock className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-stone-500 uppercase tracking-wider">Visiting Hours</h4>
                    <p className="text-sm font-semibold text-stone-800 mt-0.5">Monday – Thursday & Saturday</p>
                    <p className="text-xs text-stone-500">8:00 AM – 2:00 PM (Friday: 8:00 AM – 12:00 PM)</p>
                  </div>
                </div>
              </div>

              {/* Quick WhatsApp Button */}
              <div className="pt-2">
                <a
                  href={`https://wa.me/${schoolWhatsApp}?text=${encodeURIComponent('Assalam-o-Alaikum, I am inquiring about admissions at Ibn-e-Seena Little Angels High School & College, Pishin.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat with Administration on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-sm">
              <h3 className="text-xl font-bold text-stone-900 font-serif mb-2">
                Send an Admission Inquiry
              </h3>
              <p className="text-xs sm:text-sm text-stone-500 mb-6">
                Fill out the form below. Your message will be logged securely in our school system, and you will also have the option to forward it straight to WhatsApp.
              </p>

              {feedback && (
                <div
                  className={`p-4 rounded-xl mb-6 text-sm flex items-start gap-3 ${
                    feedback.type === 'success'
                      ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                      : 'bg-rose-50 border border-rose-200 text-rose-900'
                  }`}
                >
                  {feedback.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-2">
                    <p className="font-medium leading-relaxed">{feedback.message}</p>
                    {feedback.waUrl && (
                      <a
                        href={feedback.waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Open Details in WhatsApp</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                    Parent or Student Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g., Muhammad Tariq Khan"
                    className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-600 focus:border-transparent text-sm text-stone-900 placeholder:text-stone-400 bg-stone-50/50"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                      Contact Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g., 0333 1234567"
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-600 focus:border-transparent text-sm text-stone-900 placeholder:text-stone-400 bg-stone-50/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                      Class / Program Level *
                    </label>
                    <select
                      required
                      value={className}
                      onChange={(e) => setClassName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-600 focus:border-transparent text-sm text-stone-900 bg-stone-50/50 cursor-pointer"
                    >
                      <option value="">Select Class</option>
                      <option value="Pre-School (Playgroup/Nursery/Prep)">Pre-School (Playgroup/Nursery/Prep)</option>
                      <option value="Primary (Classes 1–5)">Primary (Classes 1–5)</option>
                      <option value="Middle (Classes 6–8)">Middle (Classes 6–8)</option>
                      <option value="Secondary (Matric 9th/10th Science)">Secondary (Matric 9th/10th Science)</option>
                      <option value="Secondary (Matric 9th/10th Arts)">Secondary (Matric 9th/10th Arts)</option>
                      <option value="College (HSSC 1st/2nd Year Pre-Med)">College (HSSC 1st/2nd Year Pre-Med)</option>
                      <option value="College (HSSC 1st/2nd Year Pre-Eng)">College (HSSC 1st/2nd Year Pre-Eng)</option>
                      <option value="Other / General Inquiry">Other / General Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                    Your Question or Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write details about your admission inquiry, previous school, or any specific questions..."
                    className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-600 focus:border-transparent text-sm text-stone-900 placeholder:text-stone-400 bg-stone-50/50 resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Submitting Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry to School</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
