import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Home, ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}

function Breadcrumbs() {
  const location = useLocation();
  const paths = location.pathname.split('/').filter(Boolean);

  return (
    <nav className="flex items-center gap-1 text-xs text-slate-500 mb-2">
      <Link to="/dashboard" className="flex items-center gap-1 hover:text-blue-600 transition-colors">
        <Home size={13} />
      </Link>
      {paths.map((path, idx) => {
        const fullPath = '/' + paths.slice(0, idx + 1).join('/');
        const isLast = idx === paths.length - 1;
        const label = path.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
        return (
          <div key={idx} className="flex items-center gap-1">
            <ChevronRight size={12} className="text-slate-300" />
            {isLast ? (
              <span className="text-slate-700 font-medium">{label}</span>
            ) : (
              <Link to={fullPath} className="hover:text-blue-600 transition-colors capitalize">
                {label}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}

export default function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6"
    >
      <Breadcrumbs />
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{title}</h1>
          {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
        </div>
        {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
      </div>
    </motion.div>
  );
}
