import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSidebarStore } from '@/store/sidebarStore';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export const SIDEBAR_EXPANDED = 260;
export const SIDEBAR_COLLAPSED = 72;

export interface MainLayoutProps {
  title?: string;
}

export function MainLayout({ title }: MainLayoutProps) {
  const { isCollapsed } = useSidebarStore();
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const sidebarWidth = isDesktop
    ? isCollapsed
      ? SIDEBAR_COLLAPSED
      : SIDEBAR_EXPANDED
    : 0;

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Sidebar />
      <div
        className="flex flex-col min-h-screen transition-[margin-left] duration-300 ease-out"
        style={{ marginLeft: sidebarWidth }}
      >
        <Topbar title={title} />
        <main className="flex-1 p-3 sm:p-5 lg:p-8 overflow-x-hidden">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
}
