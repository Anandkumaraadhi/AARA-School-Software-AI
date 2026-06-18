import { useState, ReactNode } from 'react';
import { motion } from 'framer-motion';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import Footer from './Footer';
import { sidebarMenu } from '../../data/mockData';

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50/50">
      <Sidebar
        menuItems={sidebarMenu}
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div
        className="transition-all duration-300 min-h-screen flex flex-col"
        style={{
          paddingLeft: typeof window !== 'undefined' && window.innerWidth >= 1024
            ? (collapsed ? '80px' : '260px')
            : 0
        }}
      >
        <TopBar
          onMenuClick={() => setMobileOpen(true)}
          onToggleCollapse={() => setCollapsed(!collapsed)}
        />

        <main className="flex-1 p-4 lg:p-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {children}
          </motion.div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
