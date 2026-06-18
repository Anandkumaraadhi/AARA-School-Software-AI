import {
  Users,
  UserCheck,
  CalendarCheck,
  Wallet,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  FileText,
  GraduationCap,
  BookOpen,
  Brain,
  Mic,
  Route,
  MessageCircle,
  ClipboardList,
  BarChart3,
  Award,
  Clock,
} from 'lucide-react';

export const kpiCards = [
  {
    title: 'Total Students',
    value: '2,847',
    change: 12.5,
    icon: Users,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    subtitle: 'Active enrollment',
  },
  {
    title: 'Total Teachers',
    value: '186',
    change: 4.2,
    icon: UserCheck,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    subtitle: 'Faculty members',
  },
  {
    title: 'Attendance Rate',
    value: '94.8%',
    change: 2.1,
    icon: CalendarCheck,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    subtitle: 'Today\'s average',
  },
  {
    title: 'Fee Collection',
    value: '87.3%',
    change: -1.4,
    icon: Wallet,
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
    subtitle: 'Q4 collection',
  },
  {
    title: 'Revenue (MTD)',
    value: '₹48.2L',
    change: 8.7,
    icon: TrendingUp,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    subtitle: 'Month to date',
  },
  {
    title: 'Expenses (MTD)',
    value: '₹18.6L',
    change: -3.2,
    icon: TrendingDown,
    color: 'text-red-500',
    bgColor: 'bg-red-50',
    subtitle: 'Month to date',
  },
  {
    title: 'Students At Risk',
    value: '47',
    change: -5.8,
    icon: AlertTriangle,
    color: 'text-orange-500',
    bgColor: 'bg-orange-50',
    subtitle: 'AI predicted',
  },
  {
    title: 'Upcoming Exams',
    value: '12',
    change: 0,
    icon: FileText,
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
    subtitle: 'Next 7 days',
  },
];

export const sidebarMenu = [
  { label: 'Dashboard', icon: BarChart3, path: '/dashboard' },
  {
    label: 'Student Management',
    icon: Users,
    children: [
      { label: 'Admissions', path: '/students/admissions' },
      { label: 'Student Directory', path: '/students/directory' },
      { label: 'Attendance', path: '/students/attendance' },
      { label: 'Academic History', path: '/students/history' },
      { label: 'Medical Records', path: '/students/medical' },
    ],
  },
  {
    label: 'Teacher Management',
    icon: UserCheck,
    children: [
      { label: 'Teacher Directory', path: '/teachers/directory' },
      { label: 'Attendance', path: '/teachers/attendance' },
      { label: 'Timetable', path: '/teachers/timetable' },
      { label: 'Leave Management', path: '/teachers/leave' },
      { label: 'Performance', path: '/teachers/performance' },
      { label: 'Payroll', path: '/teachers/payroll' },
    ],
  },
  {
    label: 'AI Intelligence',
    icon: Brain,
    badge: 'AI',
    children: [
      { label: 'Student Predictor', path: '/ai/student-predictor' },
      { label: 'AI Report Generator', path: '/ai/report-generator' },
      { label: 'AI Career Guidance', path: '/ai/career-guidance' },
      { label: 'AI Insights', path: '/ai/insights' },
    ],
  },
  {
    label: 'Attendance Management',
    icon: CalendarCheck,
    children: [
      { label: 'Face Recognition', path: '/attendance/face-recognition' },
      { label: 'RFID', path: '/attendance/rfid' },
      { label: 'GPS Attendance', path: '/attendance/gps' },
    ],
  },
  {
    label: 'Parent Assistant',
    icon: MessageCircle,
    children: [
      { label: 'WhatsApp Integration', path: '/parents/whatsapp' },
      { label: 'Parent Communication', path: '/parents/communication' },
    ],
  },
  {
    label: 'Academics',
    icon: BookOpen,
    children: [
      { label: 'Classes', path: '/academics/classes' },
      { label: 'Subjects', path: '/academics/subjects' },
      { label: 'Exams', path: '/academics/exams' },
      { label: 'Assignments', path: '/academics/assignments' },
    ],
  },
  {
    label: 'Timetable Management',
    icon: Clock,
    children: [
      { label: 'Class Timetable', path: '/timetable/class' },
      { label: 'Teacher Timetable', path: '/timetable/teacher' },
      { label: 'Exam Timetable', path: '/timetable/exam' },
    ],
  },
  {
    label: 'Finance & Accounts',
    icon: Wallet,
    children: [
      { label: 'Fee Collection', path: '/finance/fees' },
      { label: 'Expenses', path: '/finance/expenses' },
      { label: 'Vendor Payments', path: '/finance/vendors' },
      { label: 'GST Reports', path: '/finance/gst' },
    ],
  },
  {
    label: 'Inventory Management',
    icon: ClipboardList,
    children: [
      { label: 'Assets', path: '/inventory/assets' },
      { label: 'Lab Equipment', path: '/inventory/lab' },
      { label: 'Computers', path: '/inventory/computers' },
      { label: 'Books', path: '/inventory/books' },
    ],
  },
  {
    label: 'Library Management',
    icon: BookOpen,
    children: [
      { label: 'Books', path: '/library/books' },
      { label: 'QR Management', path: '/library/qr' },
      { label: 'Fine Management', path: '/library/fines' },
    ],
  },
  {
    label: 'Transport Management',
    icon: Route,
    children: [
      { label: 'Buses', path: '/transport/buses' },
      { label: 'Routes', path: '/transport/routes' },
      { label: 'Drivers', path: '/transport/drivers' },
      { label: 'GPS Tracking', path: '/transport/gps' },
    ],
  },
  {
    label: 'HR Management',
    icon: Users,
    children: [
      { label: 'Employees', path: '/hr/employees' },
      { label: 'Leave', path: '/hr/leave' },
      { label: 'Recruitment', path: '/hr/recruitment' },
    ],
  },
  { label: 'Reports & Analytics', icon: Award, path: '/reports' },
  { label: 'Settings', icon: Route, path: '/settings' },
];

export const performanceTrend = [
  { month: 'Apr', grade6: 78, grade7: 82, grade8: 75, grade9: 71, grade10: 84 },
  { month: 'May', grade6: 80, grade7: 84, grade8: 77, grade9: 68, grade10: 86 },
  { month: 'Jun', grade6: 82, grade7: 81, grade8: 79, grade9: 65, grade10: 85 },
  { month: 'Jul', grade6: 79, grade7: 83, grade8: 76, grade9: 62, grade10: 88 },
  { month: 'Aug', grade6: 83, grade7: 85, grade8: 80, grade9: 60, grade10: 87 },
  { month: 'Sep', grade6: 85, grade7: 87, grade8: 82, grade9: 64, grade10: 89 },
];

export const attendanceData = [
  { day: 'Mon', present: 2680, absent: 167 },
  { day: 'Tue', present: 2720, absent: 127 },
  { day: 'Wed', present: 2650, absent: 197 },
  { day: 'Thu', present: 2790, absent: 57 },
  { day: 'Fri', present: 2750, absent: 97 },
  { day: 'Sat', present: 2520, absent: 327 },
];

export const feeCollectionData = [
  { month: 'Apr', collected: 42, pending: 8 },
  { month: 'May', collected: 45, pending: 5 },
  { month: 'Jun', collected: 38, pending: 12 },
  { month: 'Jul', collected: 48, pending: 2 },
  { month: 'Aug', collected: 41, pending: 9 },
  { month: 'Sep', collected: 46, pending: 4 },
];

export const classPerformance = [
  { class: 'Grade 6', average: 82, target: 80 },
  { class: 'Grade 7', average: 85, target: 80 },
  { class: 'Grade 8', average: 78, target: 80 },
  { class: 'Grade 9', average: 68, target: 75 },
  { class: 'Grade 10', average: 89, target: 85 },
  { class: 'Grade 11', average: 81, target: 80 },
  { class: 'Grade 12', average: 86, target: 85 },
];

export const subjectPerformance = [
  { subject: 'Mathematics', average: 72, color: '#3b82f6' },
  { subject: 'Science', average: 81, color: '#8b5cf6' },
  { subject: 'English', average: 85, color: '#10b981' },
  { subject: 'Social Studies', average: 78, color: '#f59e0b' },
  { subject: 'Hindi', average: 83, color: '#ef4444' },
  { subject: 'Computer', average: 91, color: '#06b6d4' },
];

export const teacherProductivity = [
  { week: 'W1', classes: 45, feedback: 4.2 },
  { week: 'W2', classes: 48, feedback: 4.4 },
  { week: 'W3', classes: 42, feedback: 4.1 },
  { week: 'W4', classes: 50, feedback: 4.6 },
  { week: 'W5', classes: 47, feedback: 4.5 },
  { week: 'W6', classes: 52, feedback: 4.7 },
];

export const aiInsights = [
  {
    type: 'warning',
    title: 'Students At Risk',
    value: '47',
    description: 'Students predicted to fail in upcoming exams based on attendance, assignment submission, and past performance.',
    color: 'from-orange-400 to-red-500',
    bgLight: 'bg-orange-50',
    icon: AlertTriangle,
  },
  {
    type: 'info',
    title: 'Weak Subjects',
    value: 'Math, Physics',
    description: 'Grade 9 Mathematics performance has dropped by 12%. Additional coaching sessions recommended.',
    color: 'from-blue-400 to-indigo-500',
    bgLight: 'bg-blue-50',
    icon: BookOpen,
  },
  {
    type: 'success',
    title: 'Top Performers',
    value: '124 Students',
    description: 'Students scoring above 85% aggregate. Eligible for merit scholarships and advanced placement programs.',
    color: 'from-emerald-400 to-teal-500',
    bgLight: 'bg-emerald-50',
    icon: Award,
  },
  {
    type: 'purple',
    title: 'AI Recommendation',
    value: '8 Actions',
    description: 'Personalized learning paths generated for 247 students. Review and approve to assign to classes.',
    color: 'from-purple-400 to-violet-500',
    bgLight: 'bg-purple-50',
    icon: Brain,
  },
];

export const quickActions = [
  { label: 'Add Student', icon: Users, color: 'bg-blue-500', path: '/students/admissions' },
  { label: 'Add Teacher', icon: UserCheck, color: 'bg-purple-500', path: '/teachers/directory' },
  { label: 'Generate Report Card', icon: FileText, color: 'bg-emerald-500', path: '/ai/report-generator' },
  { label: 'Create Timetable', icon: Clock, color: 'bg-amber-500', path: '/timetable/class' },
  { label: 'Collect Fees', icon: Wallet, color: 'bg-pink-500', path: '/finance/fees' },
  { label: 'Inventory Entry', icon: ClipboardList, color: 'bg-cyan-500', path: '/inventory/assets' },
  { label: 'Library Issue', icon: BookOpen, color: 'bg-indigo-500', path: '/library/books' },
  { label: 'Send Notification', icon: MessageCircle, color: 'bg-rose-500', path: '/parents/communication' },
];

export const aiRecommendations = [
  'Grade 9 Mathematics performance has dropped by 12%. Additional coaching sessions recommended on Wednesdays and Fridays.',
  '32 students have attendance below 75%. Schedule parent-teacher meetings immediately.',
  'Science lab utilization is at 45%. Consider reorganizing lab schedules for better efficiency.',
  'Teacher performance score for English department increased by 8% this month. Consider recognition.',
  'Fee pending for 127 students. Send automated WhatsApp reminders to parents.',
];

export const recentNotifications = [
  { id: '1', title: 'New Admission Request', message: '5 new admission requests pending approval', time: '5 min ago', read: false, type: 'info' as const },
  { id: '2', title: 'Fee Payment Received', message: '₹2,45,000 collected today', time: '1 hour ago', read: false, type: 'success' as const },
  { id: '3', title: 'Attendance Alert', message: 'Grade 9-B attendance below 70% today', time: '2 hours ago', read: true, type: 'warning' as const },
  { id: '4', title: 'Exam Schedule Published', message: 'Mid-term exams start next Monday', time: '3 hours ago', read: true, type: 'info' as const },
  { id: '5', title: 'Staff Leave Request', message: '3 teachers applied for leave tomorrow', time: '5 hours ago', read: true, type: 'info' as const },
];

export const productHighlights = [
  { icon: Brain, title: 'AI Student Predictor', description: 'Identify at-risk students early' },
  { icon: CalendarCheck, title: 'AI Attendance', description: 'Face recognition & RFID tracking' },
  { icon: MessageCircle, title: 'AI Parent Assistant', description: '24/7 WhatsApp support' },
  { icon: Mic, title: 'AI Voice Learning', description: 'Interactive voice-based learning' },
  { icon: GraduationCap, title: 'AI Career Guidance', description: 'Personalized career roadmaps' },
];

export const mockStudents = [
  { id: '1', name: 'Aarav Sharma', grade: '10', section: 'A', rollNo: '1001', email: 'aarav@school.edu', phone: '9876543210', attendance: 96, performance: 'Excellent' as const, riskScore: 5 },
  { id: '2', name: 'Priya Patel', grade: '9', section: 'B', rollNo: '902', email: 'priya@school.edu', phone: '9876543211', attendance: 92, performance: 'Excellent' as const, riskScore: 8 },
  { id: '3', name: 'Rohan Kumar', grade: '9', section: 'A', rollNo: '915', email: 'rohan@school.edu', phone: '9876543212', attendance: 68, performance: 'At Risk' as const, riskScore: 78 },
  { id: '4', name: 'Sneha Reddy', grade: '11', section: 'A', rollNo: '1103', email: 'sneha@school.edu', phone: '9876543213', attendance: 88, performance: 'Good' as const, riskScore: 22 },
  { id: '5', name: 'Arjun Singh', grade: '12', section: 'B', rollNo: '1208', email: 'arjun@school.edu', phone: '9876543214', attendance: 72, performance: 'Average' as const, riskScore: 45 },
  { id: '6', name: 'Ananya Gupta', grade: '8', section: 'A', rollNo: '812', email: 'ananya@school.edu', phone: '9876543215', attendance: 94, performance: 'Good' as const, riskScore: 12 },
  { id: '7', name: 'Vikram Joshi', grade: '10', section: 'B', rollNo: '1023', email: 'vikram@school.edu', phone: '9876543216', attendance: 65, performance: 'At Risk' as const, riskScore: 82 },
  { id: '8', name: 'Ishita Mehta', grade: '7', section: 'A', rollNo: '705', email: 'ishita@school.edu', phone: '9876543217', attendance: 98, performance: 'Excellent' as const, riskScore: 3 },
];
