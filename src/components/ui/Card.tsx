import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  delay?: number;
  noPadding?: boolean;
}

export default function Card({
  children,
  className = '',
  title,
  subtitle,
  action,
  delay = 0,
  noPadding = false,
}: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={`bg-white rounded-2xl shadow-soft border border-slate-100 ${className}`}
    >
      {(title || action) && (
        <div className={`flex items-start justify-between ${noPadding ? 'p-5 pb-0' : 'px-5 pt-5 pb-3'}`}>
          <div>
            {title && <h3 className="text-base font-semibold text-slate-900">{title}</h3>}
            {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className={noPadding ? '' : (title ? 'p-5 pt-3' : 'p-5')}>
        {children}
      </div>
    </motion.div>
  );
}
