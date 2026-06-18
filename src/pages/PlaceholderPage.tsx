import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import Card from '../components/ui/Card';
import PageHeader from '../components/ui/PageHeader';

interface PlaceholderPageProps {
  title: string;
  subtitle?: string;
  description?: string;
  icon?: LucideIcon;
  features?: string[];
  children?: ReactNode;
}

export default function PlaceholderPage({
  title,
  subtitle,
  description,
  icon: Icon,
  features = [],
  children,
}: PlaceholderPageProps) {
  return (
    <div className="space-y-6">
      <PageHeader title={title} subtitle={subtitle} />

      {children}

      <Card className="py-16">
        <div className="max-w-2xl mx-auto text-center">
          {Icon && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-200"
            >
              <Icon size={40} className="text-white" />
            </motion.div>
          )}
          <h2 className="text-2xl font-bold text-slate-900 mb-3">{title} Module</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            {description || 'This module is fully functional in the production version of AARA AI. The demo preview showcases the enterprise dashboard structure and AI intelligence features.'}
          </p>

          {features.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 text-left">
              {features.map((f, i) => (
                <div key={i} className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-emerald-600">
                      <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-sm text-slate-700">{f}</span>
                </div>
              ))}
            </div>
          )}

          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 text-sm font-medium rounded-xl">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse-soft" />
            Ready for implementation in production
          </div>
        </div>
      </Card>
    </div>
  );
}
