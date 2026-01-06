// Type definitions for JobYes application

export type JobStatus = 'wishlist' | 'applied' | 'interviewing' | 'offer' | 'rejected';
export type RecruitmentChannel = '官网' | 'BOSS直聘' | '牛客' | '内推' | '其他';

export interface InterviewQnA {
  id: string;
  question: string;
  answer: string;
  aiFeedback?: string;
}

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  location: string;
  salary: string;
  status: JobStatus;
  appliedDate: string;
  description?: string;
  notes?: string;
  logoColor: string;
  interviewStage?: string;
  referralCode?: string;
  testLink?: string;
  channel: RecruitmentChannel;
  interviewReviews: InterviewQnA[];
}

export interface ColumnDefinition {
  id: JobStatus;
  title: string;
  icon: React.ReactNode;
  color: string;
  bgStart: string;
}

export interface ToastMessage {
  id: number;
  text: string;
  type: 'default' | 'comfort';
}
