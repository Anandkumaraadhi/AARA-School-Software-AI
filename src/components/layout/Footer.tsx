export default function Footer() {
  return (
    <footer className="border-t border-slate-200/60 bg-white/60 backdrop-blur px-6 py-4 mt-auto">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span>© 2025 AARA SMS.</span>
          <span className="hidden sm:inline">All rights reserved.</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Support</a>
          <span className="text-slate-400">v2.4.0</span>
        </div>
      </div>
    </footer>
  );
}
