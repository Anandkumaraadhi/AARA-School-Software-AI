import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import {
  Plus,
  Sparkles,
  ArrowUpRight,
  CalendarCheck,
  ChevronRight,
  Download,
  Filter,
} from 'lucide-react';
import KPICard from '../components/ui/KPICard';
import Card from '../components/ui/Card';
import PageHeader from '../components/ui/PageHeader';
import {
  kpiCards,
  aiInsights,
  quickActions,
  performanceTrend,
  attendanceData,
  feeCollectionData,
  classPerformance,
  subjectPerformance,
  teacherProductivity,
  aiRecommendations,
} from '../data/mockData';

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];

export default function Dashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('6M');

  const breadcrumbActions = (
    <>
      <button className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
        <Filter size={15} />
        <span className="hidden sm:inline">Filter</span>
      </button>
      <button className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
        <Download size={15} />
        <span className="hidden sm:inline">Export</span>
      </button>
      <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-md shadow-blue-200 hover:shadow-lg transition-all">
        <Plus size={15} />
        Add Student
      </button>
    </>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard Overview"
        subtitle="Welcome back! Here's what's happening at your school today."
        actions={breadcrumbActions}
      />

      {/* Period selector */}
      <div className="flex items-center gap-2">
        {['7D', '30D', '3M', '6M', '1Y'].map(period => (
          <button
            key={period}
            onClick={() => setSelectedPeriod(period)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
              selectedPeriod === period
                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                : 'text-slate-500 hover:bg-slate-100 border border-transparent'
            }`}
          >
            {period}
          </button>
        ))}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-4">
        {kpiCards.map((kpi, idx) => (
          <KPICard key={idx} {...kpi} delay={idx * 0.05} />
        ))}
      </div>

      {/* AI Insights Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {aiInsights.map((insight, idx) => {
          const Icon = insight.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + idx * 0.1 }}
              whileHover={{ y: -3 }}
              className="bg-white rounded-2xl p-5 shadow-soft border border-slate-100 relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${insight.color} opacity-10 rounded-full -translate-y-8 translate-x-8`} />
              <div className={`w-10 h-10 rounded-xl ${insight.bgLight} flex items-center justify-center mb-3`}>
                <Icon size={20} className={`bg-gradient-to-br ${insight.color} bg-clip-text`} style={{ color: idx === 0 ? '#f97316' : idx === 1 ? '#3b82f6' : idx === 2 ? '#10b981' : '#8b5cf6' }} />
              </div>
              <div className="text-xl font-bold text-slate-900">{insight.value}</div>
              <div className="text-sm font-medium text-slate-600 mt-0.5">{insight.title}</div>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed line-clamp-3">{insight.description}</p>
              <button className="text-xs font-medium text-blue-600 mt-3 inline-flex items-center gap-1 hover:gap-2 transition-all">
                View details <ChevronRight size={12} />
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* AI Recommendation Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.6 }}
        className="relative overflow-hidden rounded-2xl p-6 text-black shadow-xl shadow-blue-200"
      >
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-1xl -translate-y-32 translate-x-32" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-300 rounded-full blur-3xl translate-y-24 -translate-x-24" />
        </div>
        <div className="relative flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-6">
          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center flex-shrink-0">
            <Sparkles size={24} />
          </div>
          <div className="flex-1">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full mb-2">
              AI Recommendation Engine
            </div>
            <h3 className="text-lg font-semibold mb-1">Intelligent Insights for Today</h3>
            <ul className="space-y-1 mt-2">
              {aiRecommendations.slice(0, 2).map((rec, i) => (
                <li key={i} className="text-sm text-black flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white mt-1.5 flex-shrink-0" />
                  {rec}
                </li>
              ))}
            </ul>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-colors shadow-lg whitespace-nowrap">
            View All Insights
            <ArrowUpRight size={16} />
          </button>
        </div>
      </motion.div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Student Performance Trend" subtitle="Class-wise average scores over time">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceTrend}>
                <defs>
                  {['grade6', 'grade7', 'grade8', 'grade9', 'grade10'].map((grade, i) => (
                    <linearGradient key={grade} id={`color${grade}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS[i]} stopOpacity={0.3} />
                      <stop offset="95%" stopColor={COLORS[i]} stopOpacity={0} />
                    </linearGradient>
                  ))}
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={{ stroke: '#e2e8f0' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={{ stroke: '#e2e8f0' }} domain={[50, 100]} />
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                {['grade6', 'grade7', 'grade8', 'grade9', 'grade10'].map((grade, i) => (
                  <Area
                    key={grade}
                    type="monotone"
                    dataKey={grade}
                    stroke={COLORS[i]}
                    strokeWidth={2}
                    fillOpacity={1}
                    fill={`url(#color${grade})`}
                    name={`Grade ${6 + i}`}
                  />
                ))}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Attendance Analytics" subtitle="Weekly attendance overview">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={{ stroke: '#e2e8f0' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={{ stroke: '#e2e8f0' }} />
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="present" name="Present" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="absent" name="Absent" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Fee Collection" subtitle="Monthly collection vs pending (in Lakhs)" className="lg:col-span-2">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={feeCollectionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={{ stroke: '#e2e8f0' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={{ stroke: '#e2e8f0' }} />
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line type="monotone" dataKey="collected" name="Collected" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6' }} />
                <Line type="monotone" dataKey="pending" name="Pending" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b' }} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Subject Performance" subtitle="Average scores by subject">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={subjectPerformance}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="average"
                  nameKey="subject"
                >
                  {subjectPerformance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {subjectPerformance.map((s, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                <span className="text-slate-600 truncate">{s.subject}</span>
                <span className="font-semibold text-slate-900 ml-auto">{s.average}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Charts Row 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Class Performance Comparison" subtitle="Average vs Target score per class">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classPerformance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis type="number" tick={{ fontSize: 12, fill: '#64748b' }} domain={[0, 100]} axisLine={{ stroke: '#e2e8f0' }} />
                <YAxis dataKey="class" type="category" tick={{ fontSize: 12, fill: '#64748b' }} width={60} axisLine={{ stroke: '#e2e8f0' }} />
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="average" name="Class Average" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
                <Bar dataKey="target" name="Target" fill="#e2e8f0" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Teacher Productivity" subtitle="Weekly classes & feedback score">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={teacherProductivity}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="week" tick={{ fontSize: 12, fill: '#64748b' }} />
                <PolarRadiusAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Radar name="Classes" dataKey="classes" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                <Radar name="Feedback" dataKey="feedback" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card
        title="Quick Actions"
        subtitle="Frequently used operations"
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {quickActions.map((action, idx) => {
            const Icon = action.icon;
            return (
              <motion.button
                key={idx}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-slate-100 hover:border-slate-200 hover:shadow-soft transition-all bg-white group"
              >
                <div className={`w-11 h-11 ${action.color} rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow`}>
                  <Icon size={20} className="text-white" />
                </div>
                <span className="text-xs font-medium text-slate-700 text-center leading-tight">{action.label}</span>
              </motion.button>
            );
          })}
        </div>
      </Card>

      {/* Recent Activity / Upcoming */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Upcoming Events" subtitle="Next 7 days schedule">
          <div className="space-y-3">
            {[
              { day: 'Mon', date: '15', title: 'Parent-Teacher Meeting', time: '10:00 AM - 2:00 PM', bgClass: 'bg-blue-50 border-blue-100', textClass: 'text-blue-600' },
              { day: 'Wed', date: '17', title: 'Mid-term Examinations Begin', time: '9:00 AM onwards', bgClass: 'bg-red-50 border-red-100', textClass: 'text-red-600' },
              { day: 'Fri', date: '19', title: 'Science Exhibition', time: '11:00 AM', bgClass: 'bg-purple-50 border-purple-100', textClass: 'text-purple-600' },
              { day: 'Sat', date: '20', title: 'Staff Development Workshop', time: '2:00 PM', bgClass: 'bg-emerald-50 border-emerald-100', textClass: 'text-emerald-600' },
            ].map((event, idx) => (
              <div key={idx} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
                <div className={`w-14 h-14 rounded-xl border flex flex-col items-center justify-center flex-shrink-0 ${event.bgClass}`}>
                  <span className="text-[10px] font-semibold text-slate-500 uppercase">{event.day}</span>
                  <span className={`text-lg font-bold leading-none ${event.textClass}`}>{event.date}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-slate-900 truncate">{event.title}</div>
                  <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                    <CalendarCheck size={12} />
                    {event.time}
                  </div>
                </div>
                <ChevronRight size={16} className="text-slate-300" />
              </div>
            ))}
          </div>
        </Card>

        <Card title="At-Risk Students" subtitle="AI-flagged students needing attention">
          <div className="space-y-3">
            {[
              { name: 'Rohan Kumar', grade: '9-A', risk: 78, issue: 'Low attendance + poor math scores' },
              { name: 'Vikram Joshi', grade: '10-B', risk: 82, issue: 'Assignments missing frequently' },
              { name: 'Arjun Singh', grade: '12-B', risk: 45, issue: 'Declining performance trend' },
              { name: 'Neha Verma', grade: '8-C', risk: 56, issue: 'Behavioral issues noted' },
            ].map((student, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {student.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900 truncate">{student.name}</span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      student.risk >= 70 ? 'bg-red-50 text-red-600' : student.risk >= 50 ? 'bg-orange-50 text-orange-600' : 'bg-yellow-50 text-yellow-600'
                    }`}>
                      {student.risk}% Risk
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-slate-400">{student.grade}</span>
                    <span className="text-xs text-slate-500 truncate">• {student.issue}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-2 py-2.5 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-xl transition-colors flex items-center justify-center gap-1">
            View all 47 at-risk students <ChevronRight size={14} />
          </button>
        </Card>
      </div>
    </div>
  );
}
