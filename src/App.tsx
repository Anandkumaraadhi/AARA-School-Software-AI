import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, useAuth } from './context/AuthContext';
import MainLayout from './components/layout/MainLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import StudentPredictor from './pages/ai/StudentPredictor';
import ReportGenerator from './pages/ai/ReportGenerator';
import CareerGuidance from './pages/ai/CareerGuidance';

// Students
import Admissions from './pages/Students/Admissions';
import StudentDirectory from './pages/Students/StudentDirectory';
import StudentAttendance from './pages/Students/StudentAttendance';
import AcademicHistory from './pages/Students/AcademicHistory';
import MedicalRecords from './pages/Students/MedicalRecords';

// Teachers
import TeacherDirectory from './pages/Teachers/TeacherDirectory';
import TeacherAttendance from './pages/Teachers/TeacherAttendance';
import TeacherTimetable from './pages/Teachers/TeacherTimetable';
import LeaveManagement from './pages/Teachers/LeaveManagement';
import TeacherPerformance from './pages/Teachers/TeacherPerformance';
import Payroll from './pages/Teachers/Payroll';

// Academics
import Classes from './pages/Academics/Classes';
import Subjects from './pages/Academics/Subjects';
import Exams from './pages/Academics/Exams';
import Assignments from './pages/Academics/Assignments';

// Timetable
import ClassTimetable from './pages/Timetable/ClassTimetable';
import TeacherTimetableModule from './pages/Timetable/TeacherTimetable';
import ExamTimetable from './pages/Timetable/ExamTimetable';

// Finance
import FeeCollection from './pages/Finance/FeeCollection';
import Expenses from './pages/Finance/Expenses';
import Vendors from './pages/Finance/Vendors';
import GstReports from './pages/Finance/GstReports';

// Inventory
import Assets from './pages/Inventory/Assets';
import LabEquipment from './pages/Inventory/LabEquipment';
import Computers from './pages/Inventory/Computers';
import Books from './pages/Inventory/Books';

// Library
import LibraryBooks from './pages/Library/LibraryBooks';
import QrManagement from './pages/Library/QrManagement';
import Fines from './pages/Library/Fines';

// Transport
import Buses from './pages/Transport/Buses';
import RoutesModule from './pages/Transport/Routes';
import Drivers from './pages/Transport/Drivers';
import GpsTracking from './pages/Transport/GpsTracking';

// HR
import Employees from './pages/HR/Employees';
import HrLeaveManagement from './pages/HR/LeaveManagement';
import Recruitment from './pages/HR/Recruitment';

// Attendance
import FaceRecognition from './pages/Attendance/FaceRecognition';
import Rfid from './pages/Attendance/Rfid';
import Gps from './pages/Attendance/Gps';

// Parents
import Whatsapp from './pages/Parents/Whatsapp';
import Communication from './pages/Parents/Communication';

// Core Extras
import Reports from './pages/Reports/Reports';
import Settings from './pages/Settings/Settings';

import { GraduationCap } from 'lucide-react';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center animate-pulse">
            <GraduationCap size={28} className="text-white" />
          </div>
          <p className="text-slate-500 text-sm font-medium">Loading AARA AI...</p>
        </div>
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  return <MainLayout>{children}</MainLayout>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

      {/* AI Intelligence */}
      <Route path="/ai/student-predictor" element={<ProtectedRoute><StudentPredictor /></ProtectedRoute>} />
      <Route path="/ai/report-generator" element={<ProtectedRoute><ReportGenerator /></ProtectedRoute>} />
      <Route path="/ai/career-guidance" element={<ProtectedRoute><CareerGuidance /></ProtectedRoute>} />

      {/* Student Management */}
      <Route path="/students/admissions" element={<ProtectedRoute><Admissions /></ProtectedRoute>} />
      <Route path="/students/directory" element={<ProtectedRoute><StudentDirectory /></ProtectedRoute>} />
      <Route path="/students/attendance" element={<ProtectedRoute><StudentAttendance /></ProtectedRoute>} />
      <Route path="/students/history" element={<ProtectedRoute><AcademicHistory /></ProtectedRoute>} />
      <Route path="/students/medical" element={<ProtectedRoute><MedicalRecords /></ProtectedRoute>} />

      {/* Teacher Management */}
      <Route path="/teachers/directory" element={<ProtectedRoute><TeacherDirectory /></ProtectedRoute>} />
      <Route path="/teachers/attendance" element={<ProtectedRoute><TeacherAttendance /></ProtectedRoute>} />
      <Route path="/teachers/timetable" element={<ProtectedRoute><TeacherTimetable /></ProtectedRoute>} />
      <Route path="/teachers/leave" element={<ProtectedRoute><LeaveManagement /></ProtectedRoute>} />
      <Route path="/teachers/performance" element={<ProtectedRoute><TeacherPerformance /></ProtectedRoute>} />
      <Route path="/teachers/payroll" element={<ProtectedRoute><Payroll /></ProtectedRoute>} />

      {/* Academics */}
      <Route path="/academics/classes" element={<ProtectedRoute><Classes /></ProtectedRoute>} />
      <Route path="/academics/subjects" element={<ProtectedRoute><Subjects /></ProtectedRoute>} />
      <Route path="/academics/exams" element={<ProtectedRoute><Exams /></ProtectedRoute>} />
      <Route path="/academics/assignments" element={<ProtectedRoute><Assignments /></ProtectedRoute>} />

      {/* Timetable */}
      <Route path="/timetable/class" element={<ProtectedRoute><ClassTimetable /></ProtectedRoute>} />
      <Route path="/timetable/teacher" element={<ProtectedRoute><TeacherTimetableModule /></ProtectedRoute>} />
      <Route path="/timetable/exam" element={<ProtectedRoute><ExamTimetable /></ProtectedRoute>} />

      {/* Finance */}
      <Route path="/finance/fees" element={<ProtectedRoute><FeeCollection /></ProtectedRoute>} />
      <Route path="/finance/expenses" element={<ProtectedRoute><Expenses /></ProtectedRoute>} />
      <Route path="/finance/vendors" element={<ProtectedRoute><Vendors /></ProtectedRoute>} />
      <Route path="/finance/gst" element={<ProtectedRoute><GstReports /></ProtectedRoute>} />

      {/* Inventory */}
      <Route path="/inventory/assets" element={<ProtectedRoute><Assets /></ProtectedRoute>} />
      <Route path="/inventory/lab" element={<ProtectedRoute><LabEquipment /></ProtectedRoute>} />
      <Route path="/inventory/computers" element={<ProtectedRoute><Computers /></ProtectedRoute>} />
      <Route path="/inventory/books" element={<ProtectedRoute><Books /></ProtectedRoute>} />

      {/* Library */}
      <Route path="/library/books" element={<ProtectedRoute><LibraryBooks /></ProtectedRoute>} />
      <Route path="/library/qr" element={<ProtectedRoute><QrManagement /></ProtectedRoute>} />
      <Route path="/library/fines" element={<ProtectedRoute><Fines /></ProtectedRoute>} />

      {/* Transport */}
      <Route path="/transport/buses" element={<ProtectedRoute><Buses /></ProtectedRoute>} />
      <Route path="/transport/routes" element={<ProtectedRoute><RoutesModule /></ProtectedRoute>} />
      <Route path="/transport/drivers" element={<ProtectedRoute><Drivers /></ProtectedRoute>} />
      <Route path="/transport/gps" element={<ProtectedRoute><GpsTracking /></ProtectedRoute>} />

      {/* HR */}
      <Route path="/hr/employees" element={<ProtectedRoute><Employees /></ProtectedRoute>} />
      <Route path="/hr/leave" element={<ProtectedRoute><HrLeaveManagement /></ProtectedRoute>} />
      <Route path="/hr/recruitment" element={<ProtectedRoute><Recruitment /></ProtectedRoute>} />

      {/* Attendance */}
      <Route path="/attendance/face-recognition" element={<ProtectedRoute><FaceRecognition /></ProtectedRoute>} />
      <Route path="/attendance/rfid" element={<ProtectedRoute><Rfid /></ProtectedRoute>} />
      <Route path="/attendance/gps" element={<ProtectedRoute><Gps /></ProtectedRoute>} />

      {/* Parents */}
      <Route path="/parents/whatsapp" element={<ProtectedRoute><Whatsapp /></ProtectedRoute>} />
      <Route path="/parents/communication" element={<ProtectedRoute><Communication /></ProtectedRoute>} />

      {/* Core Extras */}
      <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}
