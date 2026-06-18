import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Bell,
  MessageSquare,
  Sun,
  Moon,
  Menu,
  ChevronDown,
  LogOut,
  User,
  Settings,
  Calendar,
  Globe,
  Check,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { recentNotifications } from '../../data/mockData';

interface TopBarProps {
  onMenuClick: () => void;
  onToggleCollapse: () => void;
}

export default function TopBar({ onMenuClick, onToggleCollapse }: TopBarProps) {
  const { user, logout } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showLang, setShowLang] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const notifRef = useRef<HTMLDivElement>(null);
  const msgRef = useRef<HTMLDivElement>(null);
  const profRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotifications(false);
      if (msgRef.current && !msgRef.current.contains(e.target as Node)) setShowMessages(false);
      if (profRef.current && !profRef.current.contains(e.target as Node)) setShowProfile(false);
      if (langRef.current && !langRef.current.contains(e.target as Node)) setShowLang(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const unreadCount = recentNotifications.filter(n => !n.read).length;

  return (
    <header className="h-16 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 sticky top-0 z-20 px-4 lg:px-6 flex items-center gap-4">
      {/* Mobile menu */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 hover:bg-slate-100 rounded-xl transition-colors"
      >
        <Menu size={22} className="text-slate-600" />
      </button>

      {/* Desktop collapse */}
      <button
        onClick={onToggleCollapse}
        className="hidden lg:flex p-2 hover:bg-slate-100 rounded-xl transition-colors"
      >
        <Menu size={20} className="text-slate-600" />
      </button>

      {/* Search */}
      <div className={`relative flex-1 max-w-xl ${searchFocused ? 'z-30' : ''}`}>
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          placeholder="Search students, teachers, classes, reports..."
          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200/60 rounded-xl text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300 focus:bg-white transition-all"
        />
        <AnimatePresence>
          {searchFocused && searchQuery.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-soft-lg border border-slate-200/60 p-2"
            >
              <div className="px-3 py-2 text-xs text-slate-500 font-medium">Search results...</div>
              {['Student: Aarav Sharma (Grade 10)', 'Teacher: Mrs. Meena Iyer (Mathematics)', 'Class: Grade 9-A', 'Report: Mid-term Analytics'].map((r, i) => (
                <div key={i} className="px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg cursor-pointer flex items-center gap-2">
                  <Search size={14} className="text-slate-400" />
                  {r}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-1 lg:gap-2 w-full">
        {/* Academic Year - desktop only */}
        <div className="hidden md:flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl text-sm">
          <Calendar size={14} className="text-blue-600" />
          <span className="font-medium text-slate-700">{user?.academicYear}</span>
        </div>


        {/* Divider */}
        <div className="ml-auto flex items-center gap-1 lg:gap-2">

          {/* Messages */}
          <div ref={msgRef} className="relative">
            <button
              onClick={() => { setShowMessages(!showMessages); setShowNotifications(false); setShowProfile(false); }}
              className="p-2.5 hover:bg-slate-100 rounded-xl transition-colors relative"
            >
              <MessageSquare size={20} className="text-slate-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full ring-2 ring-white" />
            </button>
            <AnimatePresence>
              {showMessages && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-soft-lg border border-slate-200/60 overflow-hidden"
                >
                  <div className="p-4 border-b border-slate-100">
                    <h3 className="font-semibold text-slate-900">Messages</h3>
                    <p className="text-xs text-slate-500 mt-0.5">3 new messages</p>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {[
                      { name: 'Mrs. Meena Iyer', msg: 'Regarding the math exam schedule...', time: '2m', avatar: 'MI' },
                      { name: 'Parent: Anil Sharma', msg: 'Thank you for the update!', time: '1h', avatar: 'AS' },
                      { name: 'Admin Office', msg: 'Staff meeting tomorrow at 10 AM', time: '3h', avatar: 'AD' },
                    ].map((m, i) => (
                      <div key={i} className="p-3 hover:bg-slate-50 cursor-pointer transition-colors border-b border-slate-50 last:border-0">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                            {m.avatar}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-slate-900">{m.name}</span>
                              <span className="text-[10px] text-slate-400">{m.time}</span>
                            </div>
                            <p className="text-xs text-slate-500 truncate mt-0.5">{m.msg}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="w-full p-3 text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors">
                    View all messages
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Notifications */}
          <div ref={notifRef} className="relative">
            <button
              onClick={() => { setShowNotifications(!showNotifications); setShowMessages(false); setShowProfile(false); }}
              className="p-2.5 hover:bg-slate-100 rounded-xl transition-colors relative"
            >
              <Bell size={20} className="text-slate-600" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">
                  {unreadCount}
                </span>
              )}
            </button>
            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute right-0 top-full mt-2 w-96 bg-white rounded-xl shadow-soft-lg border border-slate-200/60 overflow-hidden"
                >
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-slate-900">Notifications</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{unreadCount} unread notifications</p>
                    </div>
                    <button className="text-xs font-medium text-blue-600 hover:text-blue-700">Mark all read</button>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {recentNotifications.map(n => (
                      <div key={n.id} className={`p-4 hover:bg-slate-50 cursor-pointer transition-colors border-b border-slate-50 last:border-0 ${!n.read ? 'bg-blue-50/40' : ''}`}>
                        <div className="flex items-start gap-3">
                          <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${n.type === 'success' ? 'bg-emerald-500' : n.type === 'warning' ? 'bg-amber-500' : 'bg-blue-500'
                            }`} />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-medium text-slate-900">{n.title}</span>
                              <span className="text-[10px] text-slate-400 flex-shrink-0">{n.time}</span>
                            </div>
                            <p className="text-xs text-slate-500 mt-1 leading-relaxed">{n.message}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="w-full p-3 text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors">
                    View all notifications
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile */}
          <div ref={profRef} className="relative">
            <button
              onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); setShowMessages(false); }}
              className="flex items-center gap-2.5 p-1.5 pl-2 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <div className="hidden lg:block text-right mr-1">
                <div className="text-sm font-semibold text-slate-900 leading-tight">{user?.name.split(' ').slice(-2).join(' ')}</div>
                <div className="text-[11px] text-slate-500 leading-tight">{user?.roleDisplay}</div>
              </div>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold shadow-md shadow-blue-200">
                {user?.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <ChevronDown size={16} className="text-slate-400 hidden lg:block" />
            </button>
            <AnimatePresence>
              {showProfile && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-soft-lg border border-slate-200/60 overflow-hidden"
                >
                  <div className="p-4 bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center text-lg font-bold">
                        {user?.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div className="font-semibold text-sm">{user?.name}</div>
                        <div className="text-xs text-white/80">{user?.email}</div>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-[10px] bg-white/20 backdrop-blur px-2 py-0.5 rounded-full font-medium">
                        {user?.schoolName}
                      </span>
                    </div>
                  </div>
                  <div className="p-2">
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50 rounded-lg transition-colors">
                      <User size={16} className="text-slate-400" />
                      My Profile
                    </button>
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50 rounded-lg transition-colors">
                      <Settings size={16} className="text-slate-400" />
                      Settings
                    </button>
                    <div className="h-px bg-slate-100 my-1" />
                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <LogOut size={16} />
                      Sign Out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>



      </div>
    </header>
  );
}
