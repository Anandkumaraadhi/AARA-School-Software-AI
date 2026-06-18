import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Sparkles,
  Loader2,
  Download,
  Award,
  AlertTriangle,
  Target,
  User,
  BookOpen,
  Star,
  ChevronDown,
  Check,
  GraduationCap,
} from 'lucide-react';
import Card from '../../components/ui/Card';
import PageHeader from '../../components/ui/PageHeader';

const mockStudents = [
  { id: '1', name: 'Aarav Sharma', grade: '10-A', roll: '1001' },
  { id: '2', name: 'Priya Patel', grade: '9-B', roll: '902' },
  { id: '3', name: 'Rohan Kumar', grade: '9-A', roll: '915' },
  { id: '4', name: 'Sneha Reddy', grade: '11-A', roll: '1103' },
];

const subjects = ['Mathematics', 'Science', 'English', 'Social Studies', 'Hindi', 'Computer Science'];

export default function ReportGenerator() {
  const [selectedStudent, setSelectedStudent] = useState(mockStudents[0]);
  const [selectedTerm, setSelectedTerm] = useState('Mid-Term 2025');
  const [generating, setGenerating] = useState(false);
  const [report, setReport] = useState<null | {
    strengths: string[];
    weaknesses: string[];
    teacherRemarks: string;
    recommendations: string[];
    overallGrade: string;
    percentage: number;
    subjects: { name: string; marks: number; grade: string; comment: string }[];
    attendance: number;
    rank: string;
  }>(null);

  const generateReport = async () => {
    setGenerating(true);
    setReport(null);
    await new Promise(r => setTimeout(r, 2500));

    const marks = subjects.map(s => {
      const m = 60 + Math.round(Math.random() * 40);
      const grade = m >= 90 ? 'A+' : m >= 80 ? 'A' : m >= 70 ? 'B+' : m >= 60 ? 'B' : m >= 50 ? 'C' : 'D';
      const comments: Record<string, string> = {
        'A+': 'Outstanding performance. Exceptional understanding.',
        'A': 'Excellent work. Very good command of the subject.',
        'B+': 'Good performance. Shows solid understanding.',
        'B': 'Satisfactory work. Room for improvement.',
        'C': 'Fair performance. Needs more attention.',
        'D': 'Below average. Requires significant effort.',
      };
      return { name: s, marks: m, grade, comment: comments[grade] };
    });

    setReport({
      strengths: [
        'Exceptional performance in Science and Computer Science',
        'Excellent class participation and questioning',
        'Strong analytical and problem-solving skills',
        'Regular assignment submission with neat presentation',
      ],
      weaknesses: [
        'Needs improvement in mathematical calculation speed',
        'Hindi grammar requires additional practice',
        'Can improve time management during examinations',
      ],
      teacherRemarks: `${selectedStudent.name} is a sincere and hardworking student who shows great enthusiasm for learning. They demonstrate strong critical thinking abilities and are always willing to help peers. While excelling in science and technology subjects, they need to devote more time to language and mathematics practice. Overall, a delightful student to teach with great potential.`,
      recommendations: [
        'Daily math practice of 30 minutes focusing on weak topics',
        'Read English newspapers to improve vocabulary and comprehension',
        'Participate more in Hindi debates and elocution competitions',
        'Join the after-school Science club for advanced learning',
        'Practice previous years\' question papers to improve time management',
      ],
      overallGrade: 'A',
      percentage: Math.round(marks.reduce((a, b) => a + b.marks, 0) / marks.length),
      subjects: marks,
      attendance: 92 + Math.round(Math.random() * 7),
      rank: `${Math.ceil(Math.random() * 3)}/45`,
    });
    setGenerating(false);
  };

  const [studentDropdown, setStudentDropdown] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Report Card Generator"
        subtitle="Generate comprehensive, personalized report cards with AI-powered insights."
        actions={
          report && (
            <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-md shadow-blue-200">
              <Download size={15} />
              Download PDF
            </button>
          )
        }
      />

      {/* Configuration */}
      <Card title="Configure Report" subtitle="Select student and term to generate report">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Student</label>
            <button
              onClick={() => setStudentDropdown(!studentDropdown)}
              className="w-full flex items-center justify-between px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm hover:bg-white transition-colors"
            >
              <div className="flex items-center gap-2">
                <User size={16} className="text-slate-400" />
                <span className="text-slate-900 font-medium">{selectedStudent.name}</span>
                <span className="text-xs text-slate-400">({selectedStudent.grade})</span>
              </div>
              <ChevronDown size={16} className="text-slate-400" />
            </button>
            {studentDropdown && (
              <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-soft-lg border border-slate-200 overflow-hidden">
                {mockStudents.map(s => (
                  <button
                    key={s.id}
                    onClick={() => { setSelectedStudent(s); setStudentDropdown(false); setReport(null); }}
                    className="w-full px-4 py-2.5 text-left text-sm hover:bg-slate-50 flex items-center justify-between"
                  >
                    <span className="font-medium text-slate-900">{s.name}</span>
                    <span className="text-xs text-slate-400">{s.grade}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Term/Examination</label>
            <select
              value={selectedTerm}
              onChange={e => { setSelectedTerm(e.target.value); setReport(null); }}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300 focus:bg-white"
            >
              <option>Unit Test 1</option>
              <option>Mid-Term 2025</option>
              <option>Unit Test 2</option>
              <option>Final Term 2025</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={generateReport}
              disabled={generating}
              className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-md shadow-blue-200 hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {generating ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Generate AI Report
                </>
              )}
            </button>
          </div>
        </div>
      </Card>

      {/* Loading State */}
      {generating && (
        <Card className="py-16">
          <div className="flex flex-col items-center">
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.1, 1] }}
              transition={{ rotate: { duration: 2, repeat: Infinity, ease: 'linear' }, scale: { duration: 1, repeat: Infinity } }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-4 shadow-lg shadow-blue-200"
            >
              <FileText size={30} className="text-white" />
            </motion.div>
            <h3 className="text-lg font-semibold text-slate-900">Generating Comprehensive Report...</h3>
            <p className="text-sm text-slate-500 mt-2">AI is analyzing academic performance, behavior, and progress</p>
            <div className="w-80 h-2 bg-slate-100 rounded-full mt-6 overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
              />
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-500">
              <span className="flex items-center gap-1"><Check size={12} className="text-emerald-500" /> Processing marks</span>
              <span className="flex items-center gap-1"><Check size={12} className="text-emerald-500" /> Analyzing trends</span>
              <span className="flex items-center gap-1"><Loader2 size={12} className="animate-spin text-blue-500" /> Writing remarks</span>
            </div>
          </div>
        </Card>
      )}

      {/* Report Output */}
      {report && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Header Card */}
          <Card noPadding>
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white rounded-t-2xl">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                    <GraduationCap size={32} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{selectedStudent.name}</h2>
                    <p className="text-white/80 text-sm">Class {selectedStudent.grade} • Roll No. {selectedStudent.roll}</p>
                    <p className="text-white/80 text-sm mt-0.5">{selectedTerm}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-5xl font-bold">{report.percentage}%</div>
                  <div className="inline-flex items-center gap-1.5 mt-1 px-3 py-1 bg-white/20 backdrop-blur rounded-full text-sm font-semibold">
                    <Award size={14} />
                    Grade {report.overallGrade}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-slate-50 rounded-xl">
                <div className="text-xs text-slate-500 uppercase font-medium mb-1">Attendance</div>
                <div className="text-xl font-bold text-slate-900">{report.attendance}%</div>
              </div>
              <div className="text-center p-3 bg-slate-50 rounded-xl">
                <div className="text-xs text-slate-500 uppercase font-medium mb-1">Class Rank</div>
                <div className="text-xl font-bold text-slate-900">{report.rank}</div>
              </div>
              <div className="text-center p-3 bg-slate-50 rounded-xl">
                <div className="text-xs text-slate-500 uppercase font-medium mb-1">Subjects</div>
                <div className="text-xl font-bold text-slate-900">{report.subjects.length}</div>
              </div>
              <div className="text-center p-3 bg-emerald-50 rounded-xl">
                <div className="text-xs text-emerald-600 uppercase font-medium mb-1">Status</div>
                <div className="text-xl font-bold text-emerald-700">Promoted</div>
              </div>
            </div>
          </Card>

          {/* Subject-wise marks */}
          <Card title="Subject-wise Performance" subtitle="Detailed marks and teacher comments">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider pb-3">Subject</th>
                    <th className="text-center text-xs font-semibold text-slate-500 uppercase tracking-wider pb-3">Marks</th>
                    <th className="text-center text-xs font-semibold text-slate-500 uppercase tracking-wider pb-3">Grade</th>
                    <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider pb-3">Comment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {report.subjects.map((s, i) => (
                    <tr key={i}>
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <BookOpen size={14} className="text-blue-500" />
                          <span className="text-sm font-medium text-slate-900">{s.name}</span>
                        </div>
                      </td>
                      <td className="py-3 text-center">
                        <span className="text-sm font-bold text-slate-900">{s.marks}/100</span>
                      </td>
                      <td className="py-3 text-center">
                        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-bold ${
                          s.grade.startsWith('A') ? 'bg-emerald-100 text-emerald-700' :
                          s.grade.startsWith('B') ? 'bg-blue-100 text-blue-700' :
                          s.grade.startsWith('C') ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {s.grade}
                        </span>
                      </td>
                      <td className="py-3 text-sm text-slate-600">{s.comment}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Strengths, Weaknesses, Recommendations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card title="Strengths" subtitle="Areas where the student excels">
              <div className="space-y-2">
                {report.strengths.map((s, i) => (
                  <div key={i} className="flex items-start gap-2 p-2.5 bg-emerald-50 rounded-lg">
                    <Star size={14} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-emerald-800">{s}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card title="Areas for Improvement" subtitle="Weak subjects and skills">
              <div className="space-y-2">
                {report.weaknesses.map((w, i) => (
                  <div key={i} className="flex items-start gap-2 p-2.5 bg-orange-50 rounded-lg">
                    <AlertTriangle size={14} className="text-orange-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-orange-800">{w}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Teacher Remarks */}
          <Card title="Class Teacher Remarks" subtitle="Personalized feedback from class teacher">
            <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
              <p className="text-sm text-slate-700 leading-relaxed italic">
                "{report.teacherRemarks}"
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
                  MI
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">Mrs. Meena Iyer</div>
                  <div className="text-xs text-slate-500">Class Teacher • Grade 10-A</div>
                </div>
              </div>
            </div>
          </Card>

          {/* Recommendations */}
          <Card title="AI Recommendations for Next Term" subtitle="Personalized action plan for improvement">
            <div className="space-y-2">
              {report.recommendations.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 hover:bg-blue-50 transition-colors"
                >
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">
                    {i + 1}
                  </div>
                  <div className="flex items-center gap-2">
                    <Target size={14} className="text-blue-500 flex-shrink-0" />
                    <span className="text-sm text-slate-700">{r}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
