import { CrudConfig } from '../components/ui/GenericCrudPage';
import {
  Users,
  UserCheck,
  CalendarCheck,
  BookOpen,
  Clock,
  ClipboardList,
  FileText,
  BarChart3,
  History,
  FileSpreadsheet,
  Stethoscope,
  Wallet as WalletIcon,
  Receipt,
  Package,
  Library,
  IndianRupee,
  UserPlus
} from 'lucide-react';

const genericStatusOptions = [
  { label: 'Active', value: 'Active' },
  { label: 'Inactive', value: 'Inactive' },
];

export const moduleConfigs: Record<string, CrudConfig> = {
  // --- STUDENT MANAGEMENT ---
  admissions: {
    title: 'Admissions',
    subtitle: 'Manage new student applications and enrollments',
    icon: UserPlus,
    columns: [
      { key: 'appNo', label: 'App No.' },
      { key: 'name', label: 'Applicant Name' },
      { key: 'grade', label: 'Applied Grade' },
      { key: 'date', label: 'App Date' },
      { key: 'date', label: 'App Date' },{ key: 'date', label: 'App Date' },{ key: 'date', label: 'App Date' },
      { key: 'status', label: 'Status' }
    ],
    fields: [
      { name: 'appNo', label: 'Application Number', type: 'text', required: true },
      { name: 'name', label: 'Applicant Full Name', type: 'text', required: true },
      { name: 'grade', label: 'Applied Grade', type: 'select', options: [{label:'Grade 9', value:'Grade 9'}, {label:'Grade 10', value:'Grade 10'}], required: true },
      { name: 'date', label: 'Application Date', type: 'date', required: true },
      { name: 'status', label: 'Status', type: 'select', options: [{label:'Pending', value:'Pending'}, {label:'Approved', value:'Approved'}, {label:'Rejected', value:'Rejected'}] }
    ],
    initialData: [
      { id: '1', appNo: 'APP-2025-001', name: 'Kabir Singh', grade: 'Grade 9', date: '2025-03-01', status: 'Pending' },
      { id: '2', appNo: 'APP-2025-002', name: 'Meera Rao', grade: 'Grade 10', date: '2025-03-02', status: 'Approved' }
    ]
  },
  studentDirectory: {
    title: 'Student Directory',
    subtitle: 'Comprehensive database of all enrolled students',
    icon: Users,
    columns: [
      { key: 'rollNo', label: 'Roll No.' },
      { key: 'name', label: 'Full Name' },
      { key: 'class', label: 'Class/Section' },
      { key: 'parentContact', label: 'Parent Contact' },
      { key: 'status', label: 'Status' }
    ],
    fields: [
      { name: 'rollNo', label: 'Roll Number', type: 'text', required: true },
      { name: 'name', label: 'Full Name', type: 'text', required: true },
      { name: 'class', label: 'Class/Section', type: 'text', required: true },
      { name: 'parentContact', label: 'Parent Phone', type: 'text', required: true },
      { name: 'status', label: 'Status', type: 'select', options: genericStatusOptions }
    ],
    initialData: [
      { id: '1', rollNo: '1001', name: 'Aarav Sharma', class: '10-A', parentContact: '+91 9876543210', status: 'Active' },
      { id: '2', rollNo: '902', name: 'Priya Patel', class: '9-B', parentContact: '+91 9876543211', status: 'Active' }
    ]
  },
  studentAttendance: {
    title: 'Student Attendance',
    subtitle: 'Daily attendance marking and reporting',
    icon: CalendarCheck,
    columns: [
      { key: 'date', label: 'Date' },
      { key: 'class', label: 'Class' },
      { key: 'present', label: 'Present' },
      { key: 'absent', label: 'Absent' },
      { key: 'submittedBy', label: 'Submitted By' }
    ],
    fields: [
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'class', label: 'Class/Section', type: 'text', required: true },
      { name: 'present', label: 'Present Count', type: 'number', required: true },
      { name: 'absent', label: 'Absent Count', type: 'number', required: true },
      { name: 'submittedBy', label: 'Teacher Name', type: 'text', required: true }
    ],
    initialData: [
      { id: '1', date: '2025-05-15', class: '10-A', present: 38, absent: 2, submittedBy: 'Mrs. Iyer' }
    ]
  },
  academicHistory: {
    title: 'Academic History',
    subtitle: 'Term-wise performance and grades',
    icon: History,
    columns: [
      { key: 'studentName', label: 'Student' },
      { key: 'term', label: 'Term/Year' },
      { key: 'percentage', label: 'Percentage' },
      { key: 'grade', label: 'Overall Grade' }
    ],
    fields: [
      { name: 'studentName', label: 'Student Name', type: 'text', required: true },
      { name: 'term', label: 'Term/Academic Year', type: 'text', required: true },
      { name: 'percentage', label: 'Percentage', type: 'number', required: true },
      { name: 'grade', label: 'Grade', type: 'select', options: [{label:'A+', value:'A+'}, {label:'A', value:'A'}, {label:'B', value:'B'}] }
    ],
    initialData: [
      { id: '1', studentName: 'Aarav Sharma', term: 'Mid-Term 2024', percentage: 92, grade: 'A+' }
    ]
  },
  medicalRecords: {
    title: 'Medical Records',
    subtitle: 'Student health information and checkups',
    icon: Stethoscope,
    columns: [
      { key: 'studentName', label: 'Student' },
      { key: 'bloodGroup', label: 'Blood Group' },
      { key: 'allergies', label: 'Allergies' },
      { key: 'lastCheckup', label: 'Last Checkup Date' }
    ],
    fields: [
      { name: 'studentName', label: 'Student Name', type: 'text', required: true },
      { name: 'bloodGroup', label: 'Blood Group', type: 'text', required: true },
      { name: 'allergies', label: 'Known Allergies', type: 'textarea' },
      { name: 'lastCheckup', label: 'Checkup Date', type: 'date' }
    ],
    initialData: [
      { id: '1', studentName: 'Priya Patel', bloodGroup: 'O+', allergies: 'Peanuts', lastCheckup: '2025-01-10' }
    ]
  },

  // --- TEACHER MANAGEMENT ---
  teacherDirectory: {
    title: 'Teacher Directory',
    subtitle: 'Faculty and staff management',
    icon: UserCheck,
    columns: [
      { key: 'empId', label: 'Emp ID' },
      { key: 'name', label: 'Teacher Name' },
      { key: 'department', label: 'Department' },
      { key: 'qualification', label: 'Qualification' },
      { key: 'status', label: 'Status' }
    ],
    fields: [
      { name: 'empId', label: 'Employee ID', type: 'text', required: true },
      { name: 'name', label: 'Full Name', type: 'text', required: true },
      { name: 'department', label: 'Department', type: 'select', options: [{label:'Science', value:'Science'}, {label:'Mathematics', value:'Mathematics'}, {label:'Languages', value:'Languages'}] },
      { name: 'qualification', label: 'Highest Qualification', type: 'text' },
      { name: 'status', label: 'Status', type: 'select', options: genericStatusOptions }
    ],
    initialData: [
      { id: '1', empId: 'T-101', name: 'Mrs. Meena Iyer', department: 'Mathematics', qualification: 'M.Sc, B.Ed', status: 'Active' },
      { id: '2', empId: 'T-102', name: 'Anand', department: 'Science', qualification: 'Ph.D Physics', status: 'Active' }
    ]
  },
  teacherAttendance: {
    title: 'Teacher Attendance',
    subtitle: 'Staff daily attendance log',
    icon: CalendarCheck,
    columns: [
      { key: 'date', label: 'Date' },
      { key: 'empName', label: 'Teacher Name' },
      { key: 'inTime', label: 'In Time' },
      { key: 'outTime', label: 'Out Time' },
      { key: 'status', label: 'Status' }
    ],
    fields: [
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'empName', label: 'Teacher Name', type: 'text', required: true },
      { name: 'inTime', label: 'In Time (HH:MM)', type: 'text' },
      { name: 'outTime', label: 'Out Time (HH:MM)', type: 'text' },
      { name: 'status', label: 'Status', type: 'select', options: [{label:'Present', value:'Present'}, {label:'Absent', value:'Absent'}, {label:'Half-day', value:'Half-day'}] }
    ],
    initialData: [
      { id: '1', date: '2025-05-15', empName: 'Mrs. Meena Iyer', inTime: '07:45 AM', outTime: '03:15 PM', status: 'Present' }
    ]
  },
  teacherPerformance: {
    title: 'Teacher Performance',
    subtitle: 'Evaluations and feedback scores',
    icon: BarChart3,
    columns: [
      { key: 'teacherName', label: 'Teacher Name' },
      { key: 'reviewPeriod', label: 'Review Period' },
      { key: 'studentRating', label: 'Student Rating (out of 5)' },
      { key: 'peerRating', label: 'Peer Rating (out of 5)' }
    ],
    fields: [
      { name: 'teacherName', label: 'Teacher Name', type: 'text', required: true },
      { name: 'reviewPeriod', label: 'Review Period', type: 'text', required: true },
      { name: 'studentRating', label: 'Student Rating', type: 'number' },
      { name: 'peerRating', label: 'Peer Rating', type: 'number' }
    ],
    initialData: [
      { id: '1', teacherName: 'Mrs. Meena Iyer', reviewPeriod: 'Term 1 2025', studentRating: 4.8, peerRating: 4.5 }
    ]
  },
  payroll: {
    title: 'Payroll Management',
    subtitle: 'Staff salary and payslip records',
    icon: WalletIcon,
    columns: [
      { key: 'empId', label: 'Emp ID' },
      { key: 'name', label: 'Employee Name' },
      { key: 'month', label: 'Month' },
      { key: 'netSalary', label: 'Net Salary' },
      { key: 'status', label: 'Payment Status' }
    ],
    fields: [
      { name: 'empId', label: 'Employee ID', type: 'text', required: true },
      { name: 'name', label: 'Employee Name', type: 'text', required: true },
      { name: 'month', label: 'Salary Month', type: 'text', required: true },
      { name: 'netSalary', label: 'Net Salary Amount', type: 'number', required: true },
      { name: 'status', label: 'Payment Status', type: 'select', options: [{label:'Paid', value:'Paid'}, {label:'Pending', value:'Pending'}] }
    ],
    initialData: [
      { id: '1', empId: 'T-101', name: 'Mrs. Meena Iyer', month: 'April 2025', netSalary: 65000, status: 'Paid' }
    ]
  },

  // --- ACADEMICS ---
  classes: {
    title: 'Classes & Sections',
    subtitle: 'Manage class hierarchy and capacities',
    icon: Users,
    columns: [
      { key: 'grade', label: 'Grade' },
      { key: 'section', label: 'Section' },
      { key: 'classTeacher', label: 'Class Teacher' },
      { key: 'capacity', label: 'Capacity' }
    ],
    fields: [
      { name: 'grade', label: 'Grade/Standard', type: 'text', required: true },
      { name: 'section', label: 'Section', type: 'text', required: true },
      { name: 'classTeacher', label: 'Class Teacher', type: 'text', required: true },
      { name: 'capacity', label: 'Max Capacity', type: 'number', required: true }
    ],
    initialData: [
      { id: '1', grade: 'Grade 10', section: 'A', classTeacher: 'Raghava', capacity: 40 },
      { id: '2', grade: 'Grade 9', section: 'B', classTeacher: 'Anand', capacity: 40 }
    ]
  },
  subjects: {
    title: 'Subjects',
    subtitle: 'Curriculum and subject management',
    icon: BookOpen,
    columns: [
      { key: 'code', label: 'Subject Code' },
      { key: 'name', label: 'Subject Name' },
      { key: 'type', label: 'Type' },
      { key: 'credits', label: 'Credits/Weightage' }
    ],
    fields: [
      { name: 'code', label: 'Subject Code', type: 'text', required: true },
      { name: 'name', label: 'Subject Name', type: 'text', required: true },
      { name: 'type', label: 'Subject Type', type: 'select', options: [{label:'Core', value:'Core'}, {label:'Elective', value:'Elective'}] },
      { name: 'credits', label: 'Credits', type: 'number' }
    ],
    initialData: [
      { id: '1', code: 'MAT-10', name: 'Advanced Mathematics', type: 'Core', credits: 4 },
      { id: '2', code: 'CS-09', name: 'Computer Applications', type: 'Elective', credits: 2 }
    ]
  },
  exams: {
    title: 'Examinations',
    subtitle: 'Exam schedules and result processing',
    icon: FileSpreadsheet,
    columns: [
      { key: 'examName', label: 'Exam Name' },
      { key: 'classes', label: 'Target Classes' },
      { key: 'startDate', label: 'Start Date' },
      { key: 'endDate', label: 'End Date' }
    ],
    fields: [
      { name: 'examName', label: 'Examination Name', type: 'text', required: true },
      { name: 'classes', label: 'Target Classes', type: 'text', required: true },
      { name: 'startDate', label: 'Start Date', type: 'date', required: true },
      { name: 'endDate', label: 'End Date', type: 'date', required: true }
    ],
    initialData: [
      { id: '1', examName: 'Mid-Term 2025', classes: 'Grade 6 to 12', startDate: '2025-09-15', endDate: '2025-09-30' }
    ]
  },
  assignments: {
    title: 'Assignments',
    subtitle: 'Homework and project tracking',
    icon: ClipboardList,
    columns: [
      { key: 'title', label: 'Assignment Title' },
      { key: 'subject', label: 'Subject' },
      { key: 'class', label: 'Class' },
      { key: 'dueDate', label: 'Due Date' }
    ],
    fields: [
      { name: 'title', label: 'Assignment Title', type: 'text', required: true },
      { name: 'subject', label: 'Subject', type: 'text', required: true },
      { name: 'class', label: 'Class/Section', type: 'text', required: true },
      { name: 'dueDate', label: 'Due Date', type: 'date', required: true }
    ],
    initialData: [
      { id: '1', title: 'Algebra Practice Set 4', subject: 'Mathematics', class: '10-A', dueDate: '2025-05-20' }
    ]
  },

  // --- TIMETABLE ---
  classTimetable: {
    title: 'Class Timetable',
    subtitle: 'Daily period scheduling for classes',
    icon: Clock,
    columns: [
      { key: 'class', label: 'Class' },
      { key: 'day', label: 'Day' },
      { key: 'period1', label: 'Period 1' },
      { key: 'period2', label: 'Period 2' },
      { key: 'period3', label: 'Period 3' }
    ],
    fields: [
      { name: 'class', label: 'Class', type: 'text', required: true },
      { name: 'day', label: 'Day of Week', type: 'select', options: [{label:'Monday', value:'Monday'}, {label:'Tuesday', value:'Tuesday'}] },
      { name: 'period1', label: 'Period 1 (Subject - Teacher)', type: 'text' },
      { name: 'period2', label: 'Period 2 (Subject - Teacher)', type: 'text' },
      { name: 'period3', label: 'Period 3 (Subject - Teacher)', type: 'text' }
    ],
    initialData: [
      { id: '1', class: '10-A', day: 'Monday', period1: 'Math - Mrs. Iyer', period2: 'Sci - Mr. Kumar', period3: 'Eng - Ms. Smith' }
    ]
  },

  // --- FINANCE ---
  feeCollection: {
    title: 'Fee Collection',
    subtitle: 'Student fee payments and receipts',
    icon: IndianRupee,
    columns: [
      { key: 'receiptNo', label: 'Receipt No.' },
      { key: 'studentName', label: 'Student' },
      { key: 'amount', label: 'Amount' },
      { key: 'date', label: 'Payment Date' },
      { key: 'mode', label: 'Payment Mode' }
    ],
    fields: [
      { name: 'receiptNo', label: 'Receipt Number', type: 'text', required: true },
      { name: 'studentName', label: 'Student Name', type: 'text', required: true },
      { name: 'amount', label: 'Amount Received', type: 'number', required: true },
      { name: 'date', label: 'Payment Date', type: 'date', required: true },
      { name: 'mode', label: 'Payment Mode', type: 'select', options: [{label:'Cash', value:'Cash'}, {label:'Online', value:'Online'}, {label:'Cheque', value:'Cheque'}] }
    ],
    initialData: [
      { id: '1', receiptNo: 'RCP-1044', studentName: 'Aarav Sharma', amount: 15000, date: '2025-04-05', mode: 'Online' }
    ]
  },
  expenses: {
    title: 'Expenses',
    subtitle: 'Institutional expenditure tracking',
    icon: Receipt,
    columns: [
      { key: 'voucherNo', label: 'Voucher No.' },
      { key: 'category', label: 'Category' },
      { key: 'amount', label: 'Amount' },
      { key: 'date', label: 'Date' },
      { key: 'approvedBy', label: 'Approved By' }
    ],
    fields: [
      { name: 'voucherNo', label: 'Voucher Number', type: 'text', required: true },
      { name: 'category', label: 'Expense Category', type: 'select', options: [{label:'Maintenance', value:'Maintenance'}, {label:'Electricity', value:'Electricity'}, {label:'Events', value:'Events'}] },
      { name: 'amount', label: 'Amount', type: 'number', required: true },
      { name: 'date', label: 'Expense Date', type: 'date', required: true },
      { name: 'approvedBy', label: 'Approved By', type: 'text', required: true }
    ],
    initialData: [
      { id: '1', voucherNo: 'VCH-092', category: 'Maintenance', amount: 4500, date: '2025-05-10', approvedBy: 'Admin' }
    ]
  },

  // --- INVENTORY ---
  assets: {
    title: 'Assets',
    subtitle: 'Fixed asset tracking and management',
    icon: Package,
    columns: [
      { key: 'assetId', label: 'Asset ID' },
      { key: 'name', label: 'Asset Name' },
      { key: 'location', label: 'Location/Room' },
      { key: 'purchaseDate', label: 'Purchase Date' },
      { key: 'status', label: 'Status' }
    ],
    fields: [
      { name: 'assetId', label: 'Asset ID', type: 'text', required: true },
      { name: 'name', label: 'Asset Name', type: 'text', required: true },
      { name: 'location', label: 'Location', type: 'text', required: true },
      { name: 'purchaseDate', label: 'Purchase Date', type: 'date' },
      { name: 'status', label: 'Condition Status', type: 'select', options: [{label:'Good', value:'Good'}, {label:'Needs Repair', value:'Needs Repair'}] }
    ],
    initialData: [
      { id: '1', assetId: 'AST-PRJ-01', name: 'Epson Projector', location: 'Room 10-A', purchaseDate: '2023-06-15', status: 'Good' }
    ]
  },
  booksInventory: {
    title: 'Book Inventory',
    subtitle: 'Textbook and stationery stock',
    icon: BookOpen,
    columns: [
      { key: 'isbn', label: 'ISBN/Code' },
      { key: 'title', label: 'Title' },
      { key: 'stock', label: 'Current Stock' },
      { key: 'price', label: 'Unit Price' }
    ],
    fields: [
      { name: 'isbn', label: 'ISBN/Item Code', type: 'text', required: true },
      { name: 'title', label: 'Item Title', type: 'text', required: true },
      { name: 'stock', label: 'Quantity in Stock', type: 'number', required: true },
      { name: 'price', label: 'Unit Price', type: 'number', required: true }
    ],
    initialData: [
      { id: '1', isbn: '978-81-700-1111-1', title: 'Grade 10 Mathematics', stock: 150, price: 450 }
    ]
  },

  // --- LIBRARY ---
  libraryBooks: {
    title: 'Library Books',
    subtitle: 'Library catalog and circulation',
    icon: Library,
    columns: [
      { key: 'bookId', label: 'Book ID' },
      { key: 'title', label: 'Title' },
      { key: 'author', label: 'Author' },
      { key: 'category', label: 'Category' },
      { key: 'availability', label: 'Availability' }
    ],
    fields: [
      { name: 'bookId', label: 'Book ID/Accession No.', type: 'text', required: true },
      { name: 'title', label: 'Book Title', type: 'text', required: true },
      { name: 'author', label: 'Author Name', type: 'text', required: true },
      { name: 'category', label: 'Category', type: 'text', required: true },
      { name: 'availability', label: 'Status', type: 'select', options: [{label:'Available', value:'Available'}, {label:'Issued', value:'Issued'}] }
    ],
    initialData: [
      { id: '1', bookId: 'LIB-5042', title: 'A Brief History of Time', author: 'Stephen Hawking', category: 'Science', availability: 'Available' }
    ]
  },
  vendors: {
    title: 'Vendor Payments',
    subtitle: 'Manage suppliers and vendor invoices',
    icon: WalletIcon,
    columns: [
      { key: 'vendorId', label: 'Vendor ID' },
      { key: 'name', label: 'Vendor Name' },
      { key: 'service', label: 'Service/Goods' },
      { key: 'status', label: 'Payment Status' }
    ],
    fields: [
      { name: 'vendorId', label: 'Vendor ID', type: 'text', required: true },
      { name: 'name', label: 'Vendor Name', type: 'text', required: true },
      { name: 'service', label: 'Service Provided', type: 'text', required: true },
      { name: 'status', label: 'Status', type: 'select', options: [{label:'Paid', value:'Paid'}, {label:'Pending', value:'Pending'}] }
    ],
    initialData: [
      { id: '1', vendorId: 'VND-001', name: 'ABC Stationers', service: 'Exam Papers', status: 'Paid' }
    ]
  },
  labEquipment: {
    title: 'Lab Equipment',
    subtitle: 'Science and computer lab inventory',
    icon: Package,
    columns: [
      { key: 'equipId', label: 'Equipment ID' },
      { key: 'name', label: 'Item Name' },
      { key: 'lab', label: 'Lab Type' },
      { key: 'status', label: 'Status' }
    ],
    fields: [
      { name: 'equipId', label: 'Equipment ID', type: 'text', required: true },
      { name: 'name', label: 'Item Name', type: 'text', required: true },
      { name: 'lab', label: 'Lab Type', type: 'select', options: [{label:'Physics', value:'Physics'}, {label:'Chemistry', value:'Chemistry'}, {label:'Computer', value:'Computer'}] },
      { name: 'status', label: 'Status', type: 'select', options: genericStatusOptions }
    ],
    initialData: [
      { id: '1', equipId: 'LAB-PHY-12', name: 'Oscilloscope', lab: 'Physics', status: 'Active' }
    ]
  },
  recruitment: {
    title: 'Recruitment',
    subtitle: 'Hiring and candidate management',
    icon: UserPlus,
    columns: [
      { key: 'jobId', label: 'Job ID' },
      { key: 'title', label: 'Position' },
      { key: 'department', label: 'Department' },
      { key: 'applicants', label: 'Applicants' },
      { key: 'status', label: 'Status' }
    ],
    fields: [
      { name: 'jobId', label: 'Job ID', type: 'text', required: true },
      { name: 'title', label: 'Position Title', type: 'text', required: true },
      { name: 'department', label: 'Department', type: 'text', required: true },
      { name: 'applicants', label: 'No. of Applicants', type: 'number' },
      { name: 'status', label: 'Status', type: 'select', options: [{label:'Open', value:'Open'}, {label:'Closed', value:'Closed'}] }
    ],
    initialData: [
      { id: '1', jobId: 'JOB-25-01', title: 'Senior Physics Teacher', department: 'Science', applicants: 12, status: 'Open' }
    ]
  },

  // --- HR MANAGEMENT ---
  employees: {
    title: 'Employees',
    subtitle: 'Non-teaching staff management',
    icon: Users,
    columns: [
      { key: 'empId', label: 'Emp ID' },
      { key: 'name', label: 'Name' },
      { key: 'designation', label: 'Designation' },
      { key: 'department', label: 'Department' },
      { key: 'status', label: 'Status' }
    ],
    fields: [
      { name: 'empId', label: 'Employee ID', type: 'text', required: true },
      { name: 'name', label: 'Full Name', type: 'text', required: true },
      { name: 'designation', label: 'Designation', type: 'text', required: true },
      { name: 'department', label: 'Department', type: 'text', required: true },
      { name: 'status', label: 'Status', type: 'select', options: genericStatusOptions }
    ],
    initialData: [
      { id: '1', empId: 'E-501', name: 'Suresh Kumar', designation: 'Accountant', department: 'Finance', status: 'Active' }
    ]
  },
  leaveManagement: {
    title: 'Leave Management',
    subtitle: 'Staff leave requests and approvals',
    icon: FileText,
    columns: [
      { key: 'empName', label: 'Employee' },
      { key: 'leaveType', label: 'Leave Type' },
      { key: 'fromDate', label: 'From Date' },
      { key: 'toDate', label: 'To Date' },
      { key: 'status', label: 'Status' }
    ],
    fields: [
      { name: 'empName', label: 'Employee Name', type: 'text', required: true },
      { name: 'leaveType', label: 'Leave Type', type: 'select', options: [{label:'Sick Leave', value:'Sick Leave'}, {label:'Casual Leave', value:'Casual Leave'}] },
      { name: 'fromDate', label: 'From Date', type: 'date', required: true },
      { name: 'toDate', label: 'To Date', type: 'date', required: true },
      { name: 'status', label: 'Approval Status', type: 'select', options: [{label:'Pending', value:'Pending'}, {label:'Approved', value:'Approved'}, {label:'Rejected', value:'Rejected'}] }
    ],
    initialData: [
      { id: '1', empName: 'Anand', leaveType: 'Sick Leave', fromDate: '2025-05-20', toDate: '2025-05-21', status: 'Approved' }
    ]
  }
};
