export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'teacher' | 'student' | 'parent';
  avatar?: string;
  roleDisplay: string;
  academicYear: string;
  schoolName: string;
}

export interface MenuItem {
  label: string;
  icon?: any;
  path?: string;
  children?: MenuItem[];
  roles?: string[];
  badge?: string;
}

export interface KPIData {
  title: string;
  value: string | number;
  change?: number;
  icon: any;
  color: string;
  bgColor: string;
  subtitle?: string;
}

export interface Student {
  id: string;
  name: string;
  grade: string;
  section: string;
  rollNo: string;
  email: string;
  phone: string;
  attendance: number;
  performance: 'Excellent' | 'Good' | 'Average' | 'At Risk';
  riskScore?: number;
}

export interface AIPrediction {
  studentName: string;
  attendance: number;
  marks: number;
  assignments: number;
  behavior: number;
  riskPercent: number;
  weakSubjects: string[];
  suggestions: string[];
}

export interface CareerRecommendation {
  career: string;
  matchScore: number;
  description: string;
  colleges: string[];
  scholarships: string[];
  courses: string[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'warning' | 'success' | 'error';
}
