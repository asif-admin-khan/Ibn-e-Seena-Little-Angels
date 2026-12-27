export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  role: 'admin' | 'student' | 'parent';
  createdAt?: string;
}

export type AdmissionStatus = 'submitted' | 'under_review' | 'interview_scheduled' | 'approved' | 'rejected';

export interface AdmissionApplication {
  id: string;
  applicantUid?: string;
  studentName: string;
  fatherName: string;
  phone: string;
  whatsappNumber?: string;
  gradeLevel: string;
  gender?: string;
  dateOfBirth?: string;
  previousSchool?: string;
  address?: string;
  status: AdmissionStatus;
  notes?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Inquiry {
  id: string;
  studentName: string;
  phone: string;
  className: string;
  message: string;
  status: 'new' | 'contacted' | 'closed';
  createdAt: string;
}

export type NoticeCategory = 'academic' | 'admission' | 'examination' | 'holiday' | 'event';

export interface Notice {
  id: string;
  title: string;
  content: string;
  category: NoticeCategory;
  authorEmail: string;
  isPinned?: boolean;
  createdAt: string;
}
