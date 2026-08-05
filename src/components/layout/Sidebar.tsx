import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  GraduationCap,
  X,
} from 'lucide-react';
import { MenuItem } from '../../types';

interface SidebarProps {
  menuItems: MenuItem[];
  collapsed: boolean;
  onClose?: () => void;
  mobileOpen: boolean;
}

function MenuItemComponent({
  item,
  collapsed,
  level = 0,
}: {
  item: MenuItem;
  collapsed: boolean;
  level?: number;
}) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const hasChildren = item.children && item.children.length > 0;
  const isActive = item.path
    ? location.pathname === item.path
    : item.children?.some(c => c.path === location.pathname);

  const Icon = item.icon;

  if (hasChildren) {
    return (
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group
            ${isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
            ${collapsed ? 'justify-center' : ''}
          `}
        >
          {Icon && (
            <Icon
              size={20}
              className={`flex-shrink-0 transition-colors ${isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`}
            />
          )}
          {!collapsed && (
            <>
              <span className="text-sm font-medium flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className="text-[10px] font-semibold bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
              <motion.div animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronRight size={16} className="text-slate-400" />
              </motion.div>
            </>
          )}
        </button>
        <AnimatePresence initial={false}>
          {open && !collapsed && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden ml-4 border-l border-slate-100 pl-3 mt-1"
            >
              {item.children?.map((child, idx) => (
                <MenuItemComponent
                  key={idx}
                  item={child}
                  collapsed={collapsed}
                  level={level + 1}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <NavLink
      to={item.path || '#'}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200 group
    ${isActive
          ? 'bg-blue-500 text-white shadow-md'
          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
        }
    ${collapsed ? 'justify-center' : ''}
    ${level > 0 ? 'text-[13px]' : ''}
  `}
    >
      {Icon && (
        <Icon
          size={level > 0 ? 16 : 20}
          className={`flex-shrink-0 ${isActive
            ? 'text-white'
            : 'text-slate-400 group-hover:text-slate-600'
            }`}
        />
      )}
      {!collapsed && (
        <span className="font-medium flex-1">{item.label}</span>
      )}
    </NavLink>
  );
}

export default function Sidebar({ menuItems, collapsed, onClose, mobileOpen }: SidebarProps) {
  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div
        className={`flex items-center justify-between px-4 py-3 border-b border-slate-100 ${collapsed ? "justify-center" : ""
          }`}
      >
        <div className="flex flex-col items-center justify-center flex-1">
          <img
            src="./AARA-SMS.png"
            alt="AARA School Management Software"
            className="w-40 h-auto object-contain"
          />
          <p className="mt-1 text-[10px] text-slate-500 font-medium uppercase tracking-wider">
            Learning Intelligence
          </p>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100"
          >
            <X size={20} className="text-slate-500" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {menuItems.map((item, idx) => (
          <MenuItemComponent key={idx} item={item} collapsed={collapsed} />
        ))}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-slate-100">
          <div className=" rounded-2xl p-4 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-8 translate-x-8" />
            <div className="relative">
              <p className="text-xs text-black mb-3">Contact our support team for assistance.</p>
              <button className="text-xs font-medium bg-black backdrop-blur px-3 py-1.5 rounded-lg transition-colors w-full">
                Get Support
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 80 : 260 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="hidden lg:flex flex-col bg-white border-r border-slate-200/60 shadow-soft fixed left-0 top-0 bottom-0 z-30"
      >
        {sidebarContent}
      </motion.aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="fixed left-0 top-0 bottom-0 w-[280px] bg-white shadow-soft-lg z-50 lg:hidden"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
