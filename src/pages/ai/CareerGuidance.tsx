import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Briefcase,
  Award,
  BookOpen,
  TrendingUp,
  Star,
  Sparkles,
  ChevronRight,
  Target,
  DollarSign,
  Building2,
  Calendar,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import Card from '../../components/ui/Card';
import PageHeader from '../../components/ui/PageHeader';

const careerOptions = [
  {
    career: 'Software Engineer',
    matchScore: 94,
    description: 'Design and develop software systems, applications, and platforms. Strong demand in the IT industry.',
    colleges: ['IIT Bombay', 'IIT Delhi', 'BITS Pilani', 'NIT Trichy', 'IIIT Hyderabad'],
    scholarships: ['KVPY Fellowship', 'NTSE Scholarship', 'Inspire Scholarship', 'Google Generation Scholarship'],
    courses: ['B.Tech Computer Science', 'BCA + MCA', 'Full Stack Development', 'Data Science Specialization'],
    salary: '₹8-25 LPA (Entry)',
    demand: 'Very High',
    color: '#3b82f6',
  },
  {
    career: 'Data Scientist',
    matchScore: 88,
    description: 'Analyze complex data sets to help organizations make data-driven decisions using ML and AI.',
    colleges: ['IIT Madras', 'ISI Kolkata', 'IIT Kharagpur', 'BITS Pilani', 'IIIT Bangalore'],
    scholarships: ['Prime Minister Research Fellowship', 'Tata Scholarship', 'Adobe Research Women in Tech'],
    courses: ['B.Tech + M.Tech (Dual Degree)', 'M.Sc Statistics', 'Post Grad in Data Science', 'Certifications in ML'],
    salary: '₹10-30 LPA (Entry)',
    demand: 'Very High',
    color: '#8b5cf6',
  },
  {
    career: 'Doctor (MBBS)',
    matchScore: 72,
    description: 'Medical practice, patient care, and specialization in various fields of medicine.',
    colleges: ['AIIMS Delhi', 'CMC Vellore', 'JIPMER', 'Maulana Azad Medical College', 'KMC Manipal'],
    scholarships: ['NEET Scholarship', 'Central Sector Scholarship', 'State Merit Scholarship'],
    courses: ['MBBS (5.5 years)', 'BDS', 'BAMS', 'BHMS', 'B.Pharm'],
    salary: '₹6-20 LPA (Entry)',
    demand: 'High',
    color: '#10b981',
  },
  {
    career: 'Chartered Accountant',
    matchScore: 68,
    description: 'Financial accounting, auditing, taxation, and financial advisory services.',
    colleges: ['ICAI (Direct Entry)', 'St. Xaviers College', 'SRCC Delhi', 'Loyola College'],
    scholarships: ['ICAI Scholarship', 'CA Foundation Merit Scholarship'],
    courses: ['CA Foundation', 'CA Intermediate', 'CA Final', 'Articleship Training'],
    salary: '₹7-18 LPA (Entry)',
    demand: 'Steady',
    color: '#f59e0b',
  },
  {
    career: 'Research Scientist',
    matchScore: 81,
    description: 'Conduct scientific research in laboratories, universities, or R&D departments.',
    colleges: ['IISc Bangalore', 'TIFR Mumbai', 'IIT Kanpur', 'NCBS Bangalore', 'HBCSE'],
    scholarships: ['PMRF', 'CSIR-JRF', 'UGC NET', 'Inspire Faculty Award'],
    courses: ['B.Sc + M.Sc (Integrated)', 'BS-MS Dual Degree', 'Ph.D after Masters'],
    salary: '₹6-15 LPA (Entry)',
    demand: 'Growing',
    color: '#06b6d4',
  },
];

export default function CareerGuidance() {
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [selectedCareer, setSelectedCareer] = useState<number | null>(0);
  const [studentName] = useState('Aarav Sharma');
  const [studentGrade] = useState('Grade 10');

  const startAnalysis = async () => {
    setAnalyzing(true);
    setAnalyzed(false);
    await new Promise(r => setTimeout(r, 2200));
    setAnalyzed(true);
    setAnalyzing(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Career Guidance"
        subtitle="Discover personalized career paths, colleges, scholarships, and roadmaps powered by AI."
      />

      {!analyzed && !analyzing && (
        <Card className="py-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-200">
              <Sparkles size={40} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Find Your Perfect Career Path</h2>
            <p className="text-slate-500 mb-8 leading-relaxed">
              Our AI analyzes academic performance, interests, aptitude, and personality to recommend
              the best-suited career options for {studentName} ({studentGrade}), along with top colleges,
              scholarships, and a step-by-step roadmap.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              {[
                { icon: Target, label: 'Aptitude Mapping', color: 'bg-blue-50 text-blue-600' },
                { icon: TrendingUp, label: 'Market Trends', color: 'bg-purple-50 text-purple-600' },
                { icon: Award, label: 'Scholarships', color: 'bg-emerald-50 text-emerald-600' },
                { icon: BookOpen, label: 'Roadmap', color: 'bg-amber-50 text-amber-600' },
              ].map((f, i) => {
                const Icon = f.icon;
                return (
                  <div key={i} className={`p-4 rounded-xl ${f.color} border border-current/20`}>
                    <Icon size={24} className="mx-auto mb-2" />
                    <div className="text-xs font-semibold">{f.label}</div>
                  </div>
                );
              })}
            </div>
            <button
              onClick={startAnalysis}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-200 hover:shadow-xl transition-all text-base"
            >
              <Sparkles size={18} />
              Start AI Career Analysis
            </button>
          </div>
        </Card>
      )}

      {analyzing && (
        <Card className="py-16">
          <div className="flex flex-col items-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-4 shadow-lg"
            >
              <GraduationCap size={32} className="text-white" />
            </motion.div>
            <h3 className="text-lg font-semibold text-slate-900">Analyzing Student Profile...</h3>
            <p className="text-sm text-slate-500 mt-2">Matching academic records with 500+ career paths</p>
            <div className="w-96 max-w-full h-2 bg-slate-100 rounded-full mt-6 overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 2, repeat: Infinity }}
                className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
              />
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4 text-center">
              <div>
                <CheckCircle2 size={18} className="text-emerald-500 mx-auto mb-1" />
                <span className="text-xs text-slate-500">Academic History</span>
              </div>
              <div>
                <CheckCircle2 size={18} className="text-emerald-500 mx-auto mb-1" />
                <span className="text-xs text-slate-500">Interest Mapping</span>
              </div>
              <div>
                <Loader2 size={18} className="text-blue-500 mx-auto mb-1 animate-spin" />
                <span className="text-xs text-slate-500">Matching Careers</span>
              </div>
            </div>
          </div>
        </Card>
      )}

      {analyzed && (
        <>
          {/* Match Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-2xl p-6 text-white shadow-xl shadow-blue-200"
          >
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl -translate-y-32 translate-x-32" />
            </div>
            <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                  <Sparkles size={28} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Career Analysis Complete for {studentName}</h3>
                  <p className="text-white/80 text-sm mt-1">
                    Found <strong>5 highly matched careers</strong> based on academic performance, aptitude, and interests.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-center px-4 py-2 bg-white/10 backdrop-blur rounded-xl">
                  <div className="text-2xl font-bold">94%</div>
                  <div className="text-[10px] text-white/80 uppercase font-medium">Top Match</div>
                </div>
                <div className="text-center px-4 py-2 bg-white/10 backdrop-blur rounded-xl">
                  <div className="text-2xl font-bold">15+</div>
                  <div className="text-[10px] text-white/80 uppercase font-medium">Colleges</div>
                </div>
                <div className="text-center px-4 py-2 bg-white/10 backdrop-blur rounded-xl">
                  <div className="text-2xl font-bold">12+</div>
                  <div className="text-[10px] text-white/80 uppercase font-medium">Scholarships</div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Career list */}
            <div className="lg:col-span-1 space-y-3">
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider px-1">Recommended Careers</h3>
              {careerOptions.map((career, idx) => (
                <motion.button
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => setSelectedCareer(idx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    selectedCareer === idx
                      ? 'bg-white border-blue-200 shadow-soft-lg ring-2 ring-blue-500/20'
                      : 'bg-white border-slate-100 shadow-soft hover:shadow-soft-lg hover:border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: career.color + '20' }}
                        >
                          <Briefcase size={16} style={{ color: career.color }} />
                        </div>
                        <span className="font-semibold text-slate-900 text-sm truncate">{career.career}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <TrendingUp size={12} />
                        Demand: {career.demand}
                      </div>
                    </div>
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div className="relative w-12 h-12">
                        <svg viewBox="0 0 36 36" className="transform -rotate-90">
                          <circle cx="18" cy="18" r="15" fill="none" stroke="#f1f5f9" strokeWidth="3" />
                          <circle
                            cx="18"
                            cy="18"
                            r="15"
                            fill="none"
                            stroke={career.color}
                            strokeWidth="3"
                            strokeDasharray={`${(career.matchScore / 100) * 94} 94`}
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-slate-900">
                          {career.matchScore}%
                        </div>
                      </div>
                    </div>
                  </div>
                  {selectedCareer === idx && (
                    <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-1 text-xs font-medium" style={{ color: career.color }}>
                      View details <ChevronRight size={12} />
                    </div>
                  )}
                </motion.button>
              ))}
            </div>

            {/* Career details */}
            <div className="lg:col-span-2">
              {selectedCareer !== null && (
                <motion.div
                  key={selectedCareer}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <Card noPadding>
                    <div
                      className="p-5 rounded-t-2xl text-white"
                      style={{ background: `linear-gradient(135deg, ${careerOptions[selectedCareer].color}, ${careerOptions[selectedCareer].color}dd)` }}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-1">Top Match #{selectedCareer + 1}</div>
                          <h2 className="text-2xl font-bold">{careerOptions[selectedCareer].career}</h2>
                          <p className="text-white/90 text-sm mt-2 max-w-lg leading-relaxed">{careerOptions[selectedCareer].description}</p>
                        </div>
                        <div className="flex-shrink-0 text-right">
                          <div className="text-4xl font-bold">{careerOptions[selectedCareer].matchScore}%</div>
                          <div className="text-xs font-medium opacity-90">Match Score</div>
                        </div>
                      </div>
                    </div>
                    <div className="p-5 grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                        <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                          <DollarSign size={18} className="text-emerald-600" />
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-500 uppercase font-medium">Avg. Salary</div>
                          <div className="text-sm font-bold text-slate-900">{careerOptions[selectedCareer].salary}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                        <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                          <TrendingUp size={18} className="text-blue-600" />
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-500 uppercase font-medium">Market Demand</div>
                          <div className="text-sm font-bold text-slate-900">{careerOptions[selectedCareer].demand}</div>
                        </div>
                      </div>
                    </div>
                  </Card>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card title="Top Colleges" subtitle="Recommended institutions">
                      <div className="space-y-2">
                        {careerOptions[selectedCareer].colleges.map((c, i) => (
                          <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 transition-colors">
                            <Building2 size={14} className="text-blue-500 flex-shrink-0" />
                            <span className="text-sm text-slate-700">{c}</span>
                            {i < 2 && (
                              <Star size={12} className="text-amber-400 ml-auto flex-shrink-0" />
                            )}
                          </div>
                        ))}
                      </div>
                    </Card>

                    <Card title="Available Scholarships" subtitle="Financial aid opportunities">
                      <div className="space-y-2">
                        {careerOptions[selectedCareer].scholarships.map((s, i) => (
                          <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 transition-colors">
                            <Award size={14} className="text-emerald-500 flex-shrink-0" />
                            <span className="text-sm text-slate-700">{s}</span>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </div>

                  <Card title="Recommended Courses & Path" subtitle="Academic preparation roadmap">
                    <div className="space-y-2">
                      {careerOptions[selectedCareer].courses.map((c, i) => (
                        <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-r from-blue-50/50 to-purple-50/50 border border-blue-100">
                          <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center flex-shrink-0 text-xs font-bold text-blue-600 shadow-sm">
                            {i + 1}
                          </div>
                          <div className="flex items-center gap-2 flex-1">
                            <BookOpen size={14} className="text-purple-500 flex-shrink-0" />
                            <span className="text-sm text-slate-700">{c}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>

                  {/* Career Roadmap */}
                  <Card title="Career Roadmap" subtitle="Step-by-step timeline">
                    <div className="relative">
                      <div className="absolute left-5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500" />
                      {[
                        { year: '2025-26', title: 'Complete Grade 10', desc: 'Focus on Math, Science, and English. Choose stream carefully.', icon: BookOpen, color: 'text-blue-600 bg-blue-100' },
                        { year: '2026-28', title: 'Grade 11-12 (Science/CS)', desc: 'Take JEE prep courses, build programming portfolio.', icon: Target, color: 'text-purple-600 bg-purple-100' },
                        { year: '2028-32', title: 'B.Tech / Bachelor\'s', desc: 'Enroll in top engineering college. Complete internships.', icon: GraduationCap, color: 'text-indigo-600 bg-indigo-100' },
                        { year: '2032+', title: 'Career Launch', desc: 'Join top tech company or pursue Masters in specialization.', icon: Briefcase, color: 'text-emerald-600 bg-emerald-100' },
                      ].map((step, i) => {
                        const Icon = step.icon;
                        return (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.15 }}
                            className="relative flex items-start gap-4 pl-0 py-3 first:pt-0 last:pb-0"
                          >
                            <div className={`w-10 h-10 rounded-full ${step.color} flex items-center justify-center flex-shrink-0 z-10 ring-4 ring-white`}>
                              <Icon size={16} />
                            </div>
                            <div className="flex-1 pb-3">
                              <div className="flex items-center gap-2 mb-0.5">
                                <Calendar size={12} className="text-slate-400" />
                                <span className="text-xs font-semibold text-slate-500">{step.year}</span>
                              </div>
                              <h4 className="text-sm font-semibold text-slate-900">{step.title}</h4>
                              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{step.desc}</p>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </Card>
                </motion.div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
